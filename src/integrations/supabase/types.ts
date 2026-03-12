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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      failure_reasons: {
        Row: {
          category: string
          description: string
          id: string
          severity: Database["public"]["Enums"]["severity_type"]
          startup_id: string | null
        }
        Insert: {
          category: string
          description: string
          id?: string
          severity: Database["public"]["Enums"]["severity_type"]
          startup_id?: string | null
        }
        Update: {
          category?: string
          description?: string
          id?: string
          severity?: Database["public"]["Enums"]["severity_type"]
          startup_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "failure_reasons_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      startups: {
        Row: {
          amount_raised: number | null
          closed_year: number
          country: string
          country_code: string | null
          created_at: string | null
          founded_year: number
          id: string
          investors: string | null
          is_published: boolean | null
          key_lessons: string | null
          lessons_rating: number | null
          logo_url: string | null
          name: string
          primary_cause: string | null
          sector: Database["public"]["Enums"]["sector_type"]
          slug: string
          story: string | null
          team_size: number | null
          views: number | null
        }
        Insert: {
          amount_raised?: number | null
          closed_year: number
          country: string
          country_code?: string | null
          created_at?: string | null
          founded_year: number
          id?: string
          investors?: string | null
          is_published?: boolean | null
          key_lessons?: string | null
          lessons_rating?: number | null
          logo_url?: string | null
          name: string
          primary_cause?: string | null
          sector: Database["public"]["Enums"]["sector_type"]
          slug: string
          story?: string | null
          team_size?: number | null
          views?: number | null
        }
        Update: {
          amount_raised?: number | null
          closed_year?: number
          country?: string
          country_code?: string | null
          created_at?: string | null
          founded_year?: number
          id?: string
          investors?: string | null
          is_published?: boolean | null
          key_lessons?: string | null
          lessons_rating?: number | null
          logo_url?: string | null
          name?: string
          primary_cause?: string | null
          sector?: Database["public"]["Enums"]["sector_type"]
          slug?: string
          story?: string | null
          team_size?: number | null
          views?: number | null
        }
        Relationships: []
      }
      timeline_events: {
        Row: {
          event: string
          event_date: string
          id: string
          is_key_moment: boolean | null
          startup_id: string | null
        }
        Insert: {
          event: string
          event_date: string
          id?: string
          is_key_moment?: boolean | null
          startup_id?: string | null
        }
        Update: {
          event?: string
          event_date?: string
          id?: string
          is_key_moment?: boolean | null
          startup_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "timeline_events_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      sector_type:
        | "SaaS"
        | "Fintech"
        | "Marketplace"
        | "Hardware"
        | "Consumer"
        | "HealthTech"
        | "EdTech"
        | "Crypto"
        | "Other"
        | "Streaming"
        | "Social"
      severity_type: "Critical" | "Major" | "Contributing"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      sector_type: [
        "SaaS",
        "Fintech",
        "Marketplace",
        "Hardware",
        "Consumer",
        "HealthTech",
        "EdTech",
        "Crypto",
        "Other",
        "Streaming",
        "Social",
      ],
      severity_type: ["Critical", "Major", "Contributing"],
    },
  },
} as const
