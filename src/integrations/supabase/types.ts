export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      article_sources: {
        Row: {
          article_id: string
          created_at: string
          id: string
          published_at: string | null
          source_name: string
          source_url: string
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          published_at?: string | null
          source_name: string
          source_url: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          published_at?: string | null
          source_name?: string
          source_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_sources_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          author_id: string | null
          body: string | null
          category: string | null
          created_at: string
          id: string
          is_ai_generated: boolean
          news_item_id: string | null
          published_at: string | null
          read_mins: number | null
          region: string | null
          regulator: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          slug: string
          status: Database["public"]["Enums"]["article_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_ai_generated?: boolean
          news_item_id?: string | null
          published_at?: string | null
          read_mins?: number | null
          region?: string | null
          regulator?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug: string
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_ai_generated?: boolean
          news_item_id?: string | null
          published_at?: string | null
          read_mins?: number | null
          region?: string | null
          regulator?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_news_item_id_fkey"
            columns: ["news_item_id"]
            isOneToOne: false
            referencedRelation: "news_items"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_modules: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          hours: number | null
          id: string
          is_published: boolean
          lessons: Json
          level: Database["public"]["Enums"]["content_level"] | null
          outcomes: Json
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          hours?: number | null
          id?: string
          is_published?: boolean
          lessons?: Json
          level?: Database["public"]["Enums"]["content_level"] | null
          outcomes?: Json
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          hours?: number | null
          id?: string
          is_published?: boolean
          lessons?: Json
          level?: Database["public"]["Enums"]["content_level"] | null
          outcomes?: Json
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      mock_test_attempts: {
        Row: {
          answers: Json | null
          completed_at: string
          duration_secs: number | null
          id: string
          mock_test_slug: string
          score: number
          total: number
          user_id: string
        }
        Insert: {
          answers?: Json | null
          completed_at?: string
          duration_secs?: number | null
          id?: string
          mock_test_slug: string
          score: number
          total: number
          user_id: string
        }
        Update: {
          answers?: Json | null
          completed_at?: string
          duration_secs?: number | null
          id?: string
          mock_test_slug?: string
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      mock_test_questions: {
        Row: {
          correct_index: number
          created_at: string
          explanation: string | null
          id: string
          mock_test_id: string
          options: Json
          position: number
          prompt: string
          topic: string | null
        }
        Insert: {
          correct_index: number
          created_at?: string
          explanation?: string | null
          id?: string
          mock_test_id: string
          options: Json
          position?: number
          prompt: string
          topic?: string | null
        }
        Update: {
          correct_index?: number
          created_at?: string
          explanation?: string | null
          id?: string
          mock_test_id?: string
          options?: Json
          position?: number
          prompt?: string
          topic?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mock_test_questions_mock_test_id_fkey"
            columns: ["mock_test_id"]
            isOneToOne: false
            referencedRelation: "mock_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_test_sessions: {
        Row: {
          attempt_id: string | null
          id: string
          mock_test_id: string
          started_at: string
          submitted_at: string | null
          user_id: string
        }
        Insert: {
          attempt_id?: string | null
          id?: string
          mock_test_id: string
          started_at?: string
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          attempt_id?: string | null
          id?: string
          mock_test_id?: string
          started_at?: string
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mock_test_sessions_mock_test_id_fkey"
            columns: ["mock_test_id"]
            isOneToOne: false
            referencedRelation: "mock_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_tests: {
        Row: {
          created_at: string
          description: string | null
          difficulty: string | null
          duration_mins: number | null
          id: string
          instructions: Json
          is_published: boolean
          pass_mark: number | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          difficulty?: string | null
          duration_mins?: number | null
          id?: string
          instructions?: Json
          is_published?: boolean
          pass_mark?: number | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          difficulty?: string | null
          duration_mins?: number | null
          id?: string
          instructions?: Json
          is_published?: boolean
          pass_mark?: number | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      module_progress: {
        Row: {
          completed_lessons: number[]
          id: string
          module_slug: string
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_lessons?: number[]
          id?: string
          module_slug: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_lessons?: number[]
          id?: string
          module_slug?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      news_items: {
        Row: {
          category: string | null
          created_at: string
          fetched_at: string
          headline: string
          id: string
          published_at: string | null
          source_id: string | null
          source_name: string | null
          source_url: string
          status: Database["public"]["Enums"]["article_status"]
          summary: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          fetched_at?: string
          headline: string
          id?: string
          published_at?: string | null
          source_id?: string | null
          source_name?: string | null
          source_url: string
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          fetched_at?: string
          headline?: string
          id?: string
          published_at?: string | null
          source_id?: string | null
          source_name?: string | null
          source_url?: string
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_items_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      news_sources: {
        Row: {
          created_at: string
          feed_url: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          region: string | null
          regulator: string | null
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          feed_url?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          region?: string | null
          regulator?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          feed_url?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          region?: string | null
          regulator?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          job_title: string | null
          organisation: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          job_title?: string | null
          organisation?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          job_title?: string | null
          organisation?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          answers: Json | null
          completed_at: string
          id: string
          quiz_slug: string
          score: number
          total: number
          user_id: string
        }
        Insert: {
          answers?: Json | null
          completed_at?: string
          id?: string
          quiz_slug: string
          score: number
          total: number
          user_id: string
        }
        Update: {
          answers?: Json | null
          completed_at?: string
          id?: string
          quiz_slug?: string
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      quiz_questions: {
        Row: {
          correct_index: number
          created_at: string
          explanation: string | null
          id: string
          options: Json
          position: number
          prompt: string
          quiz_id: string
        }
        Insert: {
          correct_index: number
          created_at?: string
          explanation?: string | null
          id?: string
          options: Json
          position?: number
          prompt: string
          quiz_id: string
        }
        Update: {
          correct_index?: number
          created_at?: string
          explanation?: string | null
          id?: string
          options?: Json
          position?: number
          prompt?: string
          quiz_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          est_mins: number | null
          id: string
          is_published: boolean
          level: Database["public"]["Enums"]["content_level"] | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          est_mins?: number | null
          id?: string
          is_published?: boolean
          level?: Database["public"]["Enums"]["content_level"] | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          est_mins?: number | null
          id?: string
          is_published?: boolean
          level?: Database["public"]["Enums"]["content_level"] | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_activity: {
        Row: {
          activity_type: string
          created_at: string
          id: string
          metadata: Json | null
          reference_slug: string | null
          user_id: string
        }
        Insert: {
          activity_type: string
          created_at?: string
          id?: string
          metadata?: Json | null
          reference_slug?: string | null
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          reference_slug?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_mock_test_questions: {
        Args: { _slug: string }
        Returns: {
          id: string
          options: Json
          position: number
          prompt: string
          topic: string
        }[]
      }
      get_quiz_questions: {
        Args: { _slug: string }
        Returns: {
          id: string
          options: Json
          position: number
          prompt: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_published_mock_tests: {
        Args: never
        Returns: {
          description: string
          difficulty: string
          duration_mins: number
          instructions: Json
          pass_mark: number
          question_count: number
          slug: string
          title: string
        }[]
      }
      list_published_quizzes: {
        Args: never
        Returns: {
          category: string
          description: string
          est_mins: number
          level: Database["public"]["Enums"]["content_level"]
          question_count: number
          slug: string
          title: string
        }[]
      }
      start_mock_test: { Args: { _slug: string }; Returns: Json }
      submit_mock_test_attempt: {
        Args: { _answers: Json; _duration_secs?: number; _slug: string }
        Returns: Json
      }
      submit_mock_test_session: {
        Args: { _answers: Json; _session_id: string }
        Returns: Json
      }
      submit_quiz_attempt: {
        Args: { _answers: Json; _slug: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
      article_status:
        | "FETCHED"
        | "DRAFT"
        | "PENDING_REVIEW"
        | "PUBLISHED"
        | "REJECTED"
      content_level: "Foundation" | "Intermediate" | "Advanced"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      article_status: [
        "FETCHED",
        "DRAFT",
        "PENDING_REVIEW",
        "PUBLISHED",
        "REJECTED",
      ],
      content_level: ["Foundation", "Intermediate", "Advanced"],
    },
  },
} as const
