DROP POLICY IF EXISTS "Users add own quiz attempts" ON public.quiz_attempts;
DROP POLICY IF EXISTS "Users add own mock attempts" ON public.mock_test_attempts;
REVOKE INSERT, UPDATE, DELETE ON public.quiz_attempts FROM authenticated, anon;
REVOKE INSERT, UPDATE, DELETE ON public.mock_test_attempts FROM authenticated, anon;
REVOKE INSERT, UPDATE, DELETE ON public.user_roles FROM anon;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE INDEX IF NOT EXISTS quiz_questions_quiz_id_idx ON public.quiz_questions(quiz_id, position);
CREATE INDEX IF NOT EXISTS mock_test_questions_mock_test_id_idx ON public.mock_test_questions(mock_test_id, position);

-- Questions without answers, published assessments only
CREATE OR REPLACE FUNCTION public.get_quiz_questions(_slug text)
RETURNS TABLE(id uuid, "position" integer, prompt text, options jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT q.id, q.position, q.prompt, q.options FROM public.quiz_questions q
  JOIN public.quizzes z ON z.id = q.quiz_id
  WHERE z.slug = _slug AND z.is_published ORDER BY q.position
$$;

CREATE OR REPLACE FUNCTION public.get_mock_test_questions(_slug text)
RETURNS TABLE(id uuid, "position" integer, prompt text, options jsonb, topic text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT q.id, q.position, q.prompt, q.options, q.topic FROM public.mock_test_questions q
  JOIN public.mock_tests t ON t.id = q.mock_test_id
  WHERE t.slug = _slug AND t.is_published ORDER BY q.position
$$;

-- _answers: {"<question uuid>": <option index>, ...}
CREATE OR REPLACE FUNCTION public.submit_quiz_attempt(_slug text, _answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _uid uuid := auth.uid(); _quiz uuid; _key text; _val jsonb; _q record;
  _score int := 0; _total int; _id uuid; _review jsonb := '[]'::jsonb;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501'; END IF;
  IF _answers IS NULL OR jsonb_typeof(_answers) <> 'object' THEN RAISE EXCEPTION 'Answers must be an object'; END IF;
  SELECT id INTO _quiz FROM quizzes WHERE slug = _slug AND is_published;
  IF _quiz IS NULL THEN RAISE EXCEPTION 'Quiz not found or not published'; END IF;
  FOR _key, _val IN SELECT * FROM jsonb_each(_answers) LOOP
    IF _key !~ '^[0-9a-fA-F-]{36}$' THEN RAISE EXCEPTION 'Invalid question id'; END IF;
    SELECT * INTO _q FROM quiz_questions WHERE id = _key::uuid AND quiz_id = _quiz;
    IF NOT FOUND THEN RAISE EXCEPTION 'Question does not belong to this quiz'; END IF;
    IF jsonb_typeof(_val) <> 'number' OR (_val::text)::numeric <> floor((_val::text)::numeric)
       OR (_val::text)::int < 0 OR (_val::text)::int >= jsonb_array_length(_q.options) THEN
      RAISE EXCEPTION 'Invalid answer index'; END IF;
  END LOOP;
  SELECT count(*) INTO _total FROM quiz_questions WHERE quiz_id = _quiz;
  FOR _q IN SELECT * FROM quiz_questions WHERE quiz_id = _quiz ORDER BY position LOOP
    IF (_answers->>_q.id::text)::int = _q.correct_index THEN _score := _score + 1; END IF;
    _review := _review || jsonb_build_object('question_id', _q.id, 'selected', _answers->_q.id::text,
      'correct_index', _q.correct_index, 'explanation', _q.explanation);
  END LOOP;
  INSERT INTO quiz_attempts(user_id, quiz_slug, score, total, answers)
  VALUES (_uid, _slug, _score, _total, _answers) RETURNING id INTO _id;
  RETURN jsonb_build_object('attempt_id', _id, 'score', _score, 'total', _total, 'review', _review);
END $$;

CREATE OR REPLACE FUNCTION public.submit_mock_test_attempt(_slug text, _answers jsonb, _duration_secs integer DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _uid uuid := auth.uid(); _test record; _key text; _val jsonb; _q record;
  _score int := 0; _total int; _id uuid; _review jsonb := '[]'::jsonb; _dur int;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501'; END IF;
  IF _answers IS NULL OR jsonb_typeof(_answers) <> 'object' THEN RAISE EXCEPTION 'Answers must be an object'; END IF;
  SELECT * INTO _test FROM mock_tests WHERE slug = _slug AND is_published;
  IF NOT FOUND THEN RAISE EXCEPTION 'Mock test not found or not published'; END IF;
  FOR _key, _val IN SELECT * FROM jsonb_each(_answers) LOOP
    IF _key !~ '^[0-9a-fA-F-]{36}$' THEN RAISE EXCEPTION 'Invalid question id'; END IF;
    SELECT * INTO _q FROM mock_test_questions WHERE id = _key::uuid AND mock_test_id = _test.id;
    IF NOT FOUND THEN RAISE EXCEPTION 'Question does not belong to this mock test'; END IF;
    IF jsonb_typeof(_val) <> 'number' OR (_val::text)::numeric <> floor((_val::text)::numeric)
       OR (_val::text)::int < 0 OR (_val::text)::int >= jsonb_array_length(_q.options) THEN
      RAISE EXCEPTION 'Invalid answer index'; END IF;
  END LOOP;
  _dur := CASE WHEN _duration_secs IS NULL OR _duration_secs < 0 THEN NULL
    ELSE LEAST(_duration_secs, COALESCE(_test.duration_mins, 600) * 60) END;
  SELECT count(*) INTO _total FROM mock_test_questions WHERE mock_test_id = _test.id;
  FOR _q IN SELECT * FROM mock_test_questions WHERE mock_test_id = _test.id ORDER BY position LOOP
    IF (_answers->>_q.id::text)::int = _q.correct_index THEN _score := _score + 1; END IF;
    _review := _review || jsonb_build_object('question_id', _q.id, 'selected', _answers->_q.id::text,
      'correct_index', _q.correct_index, 'explanation', _q.explanation, 'topic', _q.topic);
  END LOOP;
  INSERT INTO mock_test_attempts(user_id, mock_test_slug, score, total, duration_secs, answers)
  VALUES (_uid, _slug, _score, _total, _dur, _answers) RETURNING id INTO _id;
  RETURN jsonb_build_object('attempt_id', _id, 'score', _score, 'total', _total,
    'pass_mark', _test.pass_mark, 'review', _review);
END $$;

REVOKE EXECUTE ON FUNCTION public.get_quiz_questions(text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.get_mock_test_questions(text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.submit_quiz_attempt(text, jsonb) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.submit_mock_test_attempt(text, jsonb, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_quiz_questions(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_mock_test_questions(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quiz_attempt(text, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_mock_test_attempt(text, jsonb, integer) TO authenticated;