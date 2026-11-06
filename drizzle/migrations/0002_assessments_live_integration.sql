ALTER TABLE public.quizzes ADD COLUMN IF NOT EXISTS est_mins integer;
ALTER TABLE public.mock_tests ADD COLUMN IF NOT EXISTS difficulty text;
ALTER TABLE public.mock_tests ADD COLUMN IF NOT EXISTS instructions jsonb NOT NULL DEFAULT '[]'::jsonb;
CREATE UNIQUE INDEX IF NOT EXISTS quiz_questions_quiz_position_uniq ON public.quiz_questions(quiz_id, position);
CREATE UNIQUE INDEX IF NOT EXISTS mock_test_questions_test_position_uniq ON public.mock_test_questions(mock_test_id, position);

CREATE OR REPLACE FUNCTION public.list_published_quizzes()
RETURNS TABLE(slug text, title text, description text, category text, level content_level, est_mins integer, question_count integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT z.slug, z.title, z.description, z.category, z.level, z.est_mins,
    (SELECT count(*)::int FROM quiz_questions q WHERE q.quiz_id = z.id)
  FROM quizzes z WHERE z.is_published ORDER BY z.created_at, z.slug
$$;

CREATE OR REPLACE FUNCTION public.list_published_mock_tests()
RETURNS TABLE(slug text, title text, description text, difficulty text, instructions jsonb, duration_mins integer, pass_mark integer, question_count integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT t.slug, t.title, t.description, t.difficulty, t.instructions, t.duration_mins, t.pass_mark,
    (SELECT count(*)::int FROM mock_test_questions q WHERE q.mock_test_id = t.id)
  FROM mock_tests t WHERE t.is_published ORDER BY t.created_at, t.slug
$$;

CREATE TABLE IF NOT EXISTS public.mock_test_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  mock_test_id uuid NOT NULL REFERENCES public.mock_tests(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  submitted_at timestamptz,
  attempt_id uuid
);
CREATE INDEX IF NOT EXISTS mock_test_sessions_user_idx ON public.mock_test_sessions(user_id, started_at DESC);
GRANT SELECT ON public.mock_test_sessions TO authenticated;
GRANT ALL ON public.mock_test_sessions TO service_role;
ALTER TABLE public.mock_test_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own exam sessions" ON public.mock_test_sessions FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins read exam sessions" ON public.mock_test_sessions FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.start_mock_test(_slug text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE _uid uuid := auth.uid(); _test record; _id uuid; _started timestamptz;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501'; END IF;
  SELECT * INTO _test FROM mock_tests WHERE slug = _slug AND is_published;
  IF NOT FOUND THEN RAISE EXCEPTION 'Mock test not found or not published'; END IF;
  INSERT INTO mock_test_sessions(user_id, mock_test_id) VALUES (_uid, _test.id) RETURNING id, started_at INTO _id, _started;
  RETURN jsonb_build_object('session_id', _id, 'started_at', _started, 'duration_secs', COALESCE(_test.duration_mins, 600) * 60);
END $$;

CREATE OR REPLACE FUNCTION public.submit_mock_test_session(_session_id uuid, _answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE _uid uuid := auth.uid(); _s record; _test record; _key text; _val jsonb; _q record;
  _score int := 0; _total int; _id uuid; _review jsonb := '[]'::jsonb; _limit int; _elapsed int;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501'; END IF;
  SELECT * INTO _s FROM mock_test_sessions WHERE id = _session_id AND user_id = _uid FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Exam session not found'; END IF;
  IF _s.submitted_at IS NOT NULL THEN RAISE EXCEPTION 'This exam session has already been submitted'; END IF;
  SELECT * INTO _test FROM mock_tests WHERE id = _s.mock_test_id AND is_published;
  IF NOT FOUND THEN RAISE EXCEPTION 'Mock test not found or not published'; END IF;
  _limit := COALESCE(_test.duration_mins, 600) * 60;
  _elapsed := EXTRACT(EPOCH FROM (now() - _s.started_at))::int;
  IF _elapsed > _limit + 60 THEN RAISE EXCEPTION 'Time limit exceeded for this exam session'; END IF;
  IF _answers IS NULL OR jsonb_typeof(_answers) <> 'object' THEN RAISE EXCEPTION 'Answers must be an object'; END IF;
  FOR _key, _val IN SELECT * FROM jsonb_each(_answers) LOOP
    IF _key !~ '^[0-9a-fA-F-]{36}$' THEN RAISE EXCEPTION 'Invalid question id'; END IF;
    SELECT * INTO _q FROM mock_test_questions WHERE id = _key::uuid AND mock_test_id = _test.id;
    IF NOT FOUND THEN RAISE EXCEPTION 'Question does not belong to this mock test'; END IF;
    IF jsonb_typeof(_val) <> 'number' OR (_val::text)::numeric <> floor((_val::text)::numeric)
       OR (_val::text)::int < 0 OR (_val::text)::int >= jsonb_array_length(_q.options) THEN
      RAISE EXCEPTION 'Invalid answer index'; END IF;
  END LOOP;
  SELECT count(*) INTO _total FROM mock_test_questions WHERE mock_test_id = _test.id;
  FOR _q IN SELECT * FROM mock_test_questions WHERE mock_test_id = _test.id ORDER BY position LOOP
    IF (_answers->>_q.id::text)::int = _q.correct_index THEN _score := _score + 1; END IF;
    _review := _review || jsonb_build_object('question_id', _q.id, 'selected', _answers->_q.id::text,
      'correct_index', _q.correct_index, 'explanation', _q.explanation, 'topic', _q.topic);
  END LOOP;
  INSERT INTO mock_test_attempts(user_id, mock_test_slug, score, total, duration_secs, answers)
  VALUES (_uid, _test.slug, _score, _total, LEAST(_elapsed, _limit), _answers) RETURNING id INTO _id;
  UPDATE mock_test_sessions SET submitted_at = now(), attempt_id = _id WHERE id = _session_id;
  RETURN jsonb_build_object('attempt_id', _id, 'score', _score, 'total', _total,
    'pass_mark', _test.pass_mark, 'duration_secs', LEAST(_elapsed, _limit), 'review', _review);
END $$;

REVOKE ALL ON FUNCTION public.list_published_quizzes() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.list_published_mock_tests() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.start_mock_test(text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_mock_test_session(uuid, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_published_quizzes() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.list_published_mock_tests() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_mock_test(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_mock_test_session(uuid, jsonb) TO authenticated;

REVOKE EXECUTE ON FUNCTION public.submit_mock_test_attempt(text, jsonb, integer) FROM PUBLIC, anon, authenticated;
COMMENT ON FUNCTION public.submit_mock_test_attempt(text, jsonb, integer) IS 'DEPRECATED: replaced by start_mock_test + submit_mock_test_session (server-timed)';