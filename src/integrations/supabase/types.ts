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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          id: boolean
          notes: string | null
          paystack_plan_amount_kobo: number
          paystack_plan_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          notes?: string | null
          paystack_plan_amount_kobo?: number
          paystack_plan_code?: string | null
          updated_at?: string
        }
        Update: {
          id?: boolean
          notes?: string | null
          paystack_plan_amount_kobo?: number
          paystack_plan_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      app_user_connections: {
        Row: {
          account_email: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at: string
          docs_folder_id: string | null
          folder_id: string | null
          id: string
          images_folder_id: string | null
          reconnect_required: boolean
          updated_at: string
          user_id: string
          videos_folder_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_email?: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at?: string
          docs_folder_id?: string | null
          folder_id?: string | null
          id?: string
          images_folder_id?: string | null
          reconnect_required?: boolean
          updated_at?: string
          user_id: string
          videos_folder_id?: string | null
        }
        Update: {
          account_email?: string | null
          connection_key_ciphertext?: string
          connector_id?: string
          created_at?: string
          docs_folder_id?: string | null
          folder_id?: string | null
          id?: string
          images_folder_id?: string | null
          reconnect_required?: boolean
          updated_at?: string
          user_id?: string
          videos_folder_id?: string | null
        }
        Relationships: []
      }
      cloud_saved_files: {
        Row: {
          created_at: string
          error_message: string | null
          file_name: string
          folder_kind: string
          id: string
          mime_type: string
          provider: string
          provider_file_id: string | null
          save_key: string
          status: string
          updated_at: string
          user_id: string
          web_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          file_name: string
          folder_kind: string
          id?: string
          mime_type: string
          provider: string
          provider_file_id?: string | null
          save_key: string
          status?: string
          updated_at?: string
          user_id: string
          web_url?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          file_name?: string
          folder_kind?: string
          id?: string
          mime_type?: string
          provider?: string
          provider_file_id?: string | null
          save_key?: string
          status?: string
          updated_at?: string
          user_id?: string
          web_url?: string | null
        }
        Relationships: []
      }
      drive_saved_files: {
        Row: {
          created_at: string
          drive_file_id: string | null
          error_message: string | null
          file_name: string
          folder_kind: string
          id: string
          mime_type: string
          save_key: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drive_file_id?: string | null
          error_message?: string | null
          file_name: string
          folder_kind: string
          id?: string
          mime_type: string
          save_key: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          drive_file_id?: string | null
          error_message?: string | null
          file_name?: string
          folder_kind?: string
          id?: string
          mime_type?: string
          save_key?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      error_reports: {
        Row: {
          app_version: string | null
          created_at: string
          details: NonNullable<Json>
          device: string | null
          error_type: string
          feature: string | null
          id: string
          message: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          details?: NonNullable<Json>
          device?: string | null
          error_type?: string
          feature?: string | null
          id?: string
          message?: string
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          details?: NonNullable<Json>
          device?: string | null
          error_type?: string
          feature?: string | null
          id?: string
          message?: string
          user_id?: string | null
        }
        Relationships: []
      }
      link_read_events: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      message_feedback: {
        Row: {
          created_at: string
          id: string
          message_id: string
          note: string | null
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          note?: string | null
          rating: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          note?: string | null
          rating?: number
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachments: NonNullable<Json>
          audio_url: string | null
          content: string
          created_at: string
          edited: boolean
          edited_at: string | null
          id: string
          image_url: string | null
          media_model: string | null
          media_prompt: string | null
          role: string
          thread_id: string
          user_id: string
          video_url: string | null
          watermarked: boolean
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          audio_url?: string | null
          content?: string
          created_at?: string
          edited?: boolean
          edited_at?: string | null
          id?: string
          image_url?: string | null
          media_model?: string | null
          media_prompt?: string | null
          role: string
          thread_id: string
          user_id: string
          video_url?: string | null
          watermarked?: boolean
        }
        Update: {
          attachments?: NonNullable<Json>
          audio_url?: string | null
          content?: string
          created_at?: string
          edited?: boolean
          edited_at?: string | null
          id?: string
          image_url?: string | null
          media_model?: string | null
          media_prompt?: string | null
          role?: string
          thread_id?: string
          user_id?: string
          video_url?: string | null
          watermarked?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
        ]
      }
      music_history: {
        Row: {
          audio_path: string
          created_at: string
          duration_seconds: number | null
          id: string
          prompt: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_path: string
          created_at?: string
          duration_seconds?: number | null
          id?: string
          prompt?: string
          title?: string
          user_id: string
        }
        Update: {
          audio_path?: string
          created_at?: string
          duration_seconds?: number | null
          id?: string
          prompt?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          audience: string
          body: string
          created_at: string
          id: string
          kind: string
          read: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          body?: string
          created_at?: string
          id?: string
          kind?: string
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          audience?: string
          body?: string
          created_at?: string
          id?: string
          kind?: string
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      nova_hub_config: {
        Row: {
          app_id: string | null
          app_secret: string | null
          connected_at: string | null
          id: boolean
          last_error: string | null
          server_url: string | null
          updated_at: string
          updated_by: string | null
          webhook_secret: string | null
        }
        ComputedFields: never
        Insert: {
          app_id?: string | null
          app_secret?: string | null
          connected_at?: string | null
          id?: boolean
          last_error?: string | null
          server_url?: string | null
          updated_at?: string
          updated_by?: string | null
          webhook_secret?: string | null
        }
        Update: {
          app_id?: string | null
          app_secret?: string | null
          connected_at?: string | null
          id?: boolean
          last_error?: string | null
          server_url?: string | null
          updated_at?: string
          updated_by?: string | null
          webhook_secret?: string | null
        }
        Relationships: []
      }
      onboarding_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          properties: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          properties?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          properties?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      payment_events: {
        Row: {
          amount_kobo: number | null
          created_at: string
          event_type: string
          id: string
          raw: Json | null
          reference: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_kobo?: number | null
          created_at?: string
          event_type: string
          id?: string
          raw?: Json | null
          reference?: string | null
          user_id?: string | null
        }
        Update: {
          amount_kobo?: number | null
          created_at?: string
          event_type?: string
          id?: string
          raw?: Json | null
          reference?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pinned_messages: {
        Row: {
          created_at: string
          id: string
          message_id: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          thread_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          discovery_source: string | null
          display_name: string | null
          dropbox_enabled: boolean
          email: string | null
          id: string
          language: string
          onboarding_completed_at: string | null
          paystack_customer_code: string | null
          paystack_subscription_code: string | null
          plan: string
          plan_expires_at: string | null
          plan_status: string
          premium_tier: string | null
          promo_used: boolean
          puter_linked_at: string | null
          puter_username: string | null
          referral_code: string | null
          referred_by: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          discovery_source?: string | null
          display_name?: string | null
          dropbox_enabled?: boolean
          email?: string | null
          id: string
          language?: string
          onboarding_completed_at?: string | null
          paystack_customer_code?: string | null
          paystack_subscription_code?: string | null
          plan?: string
          plan_expires_at?: string | null
          plan_status?: string
          premium_tier?: string | null
          promo_used?: boolean
          puter_linked_at?: string | null
          puter_username?: string | null
          referral_code?: string | null
          referred_by?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          discovery_source?: string | null
          display_name?: string | null
          dropbox_enabled?: boolean
          email?: string | null
          id?: string
          language?: string
          onboarding_completed_at?: string | null
          paystack_customer_code?: string | null
          paystack_subscription_code?: string | null
          plan?: string
          plan_expires_at?: string | null
          plan_status?: string
          premium_tier?: string | null
          promo_used?: boolean
          puter_linked_at?: string | null
          puter_username?: string | null
          referral_code?: string | null
          referred_by?: string | null
          username?: string | null
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          image_limit: number | null
          max_redemptions: number | null
          per_user_limit: number
          reward_days: number
          starts_at: string | null
          text_limit: number | null
          unlock_chat: boolean
          unlock_images: boolean
          unlock_total: boolean
          unlock_video: boolean
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          image_limit?: number | null
          max_redemptions?: number | null
          per_user_limit?: number
          reward_days?: number
          starts_at?: string | null
          text_limit?: number | null
          unlock_chat?: boolean
          unlock_images?: boolean
          unlock_total?: boolean
          unlock_video?: boolean
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          image_limit?: number | null
          max_redemptions?: number | null
          per_user_limit?: number
          reward_days?: number
          starts_at?: string | null
          text_limit?: number | null
          unlock_chat?: boolean
          unlock_images?: boolean
          unlock_total?: boolean
          unlock_video?: boolean
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          id: string
          promo_code_id: string
          redeemed_at: string
          reward_expires_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          promo_code_id: string
          redeemed_at?: string
          reward_expires_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          promo_code_id?: string
          redeemed_at?: string
          reward_expires_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          admin_reply: string | null
          ai_reply: string | null
          archived: boolean
          body: string
          created_at: string
          escalated: boolean
          id: string
          rating: number
          screenshot_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          ai_reply?: string | null
          archived?: boolean
          body?: string
          created_at?: string
          escalated?: boolean
          id?: string
          rating: number
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_reply?: string | null
          ai_reply?: string | null
          archived?: boolean
          body?: string
          created_at?: string
          escalated?: boolean
          id?: string
          rating?: number
          screenshot_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_requests: {
        Row: {
          admin_reply: string | null
          archived: boolean
          created_at: string
          diagnostics: NonNullable<Json>
          id: string
          message: string
          screenshot_url: string | null
          source: string
          status: string
          subject: string
          thread_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          archived?: boolean
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          message: string
          screenshot_url?: string | null
          source?: string
          status?: string
          subject: string
          thread_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_reply?: string | null
          archived?: boolean
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          message?: string
          screenshot_url?: string | null
          source?: string
          status?: string
          subject?: string
          thread_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      threads: {
        Row: {
          created_at: string
          id: string
          pinned: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      usage: {
        Row: {
          image_count: number
          image_window_start: string
          text_count: number
          text_window_start: string
          user_id: string
          video_edit_count: number
          video_edit_window_start: string
        }
        ComputedFields: never
        Insert: {
          image_count?: number
          image_window_start?: string
          text_count?: number
          text_window_start?: string
          user_id: string
          video_edit_count?: number
          video_edit_window_start?: string
        }
        Update: {
          image_count?: number
          image_window_start?: string
          text_count?: number
          text_window_start?: string
          user_id?: string
          video_edit_count?: number
          video_edit_window_start?: string
        }
        Relationships: []
      }
      user_memory: {
        Row: {
          created_at: string
          id: string
          key: string
          kind: string
          source_message_id: string | null
          updated_at: string
          user_id: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          kind?: string
          source_message_id?: string | null
          updated_at?: string
          user_id: string
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          kind?: string
          source_message_id?: string | null
          updated_at?: string
          user_id?: string
          value?: string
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
        ComputedFields: never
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
      claim_daily_image_credit: {
        Args: Record<PropertyKey, never>
        Returns: {
          allowed: boolean
          image_limit: number
          reset_at: string
          used: number
        }[]
      }
      claim_daily_video_edit: {
        Args: Record<PropertyKey, never>
        Returns: {
          allowed: boolean
          edit_limit: number
          reset_at: string
          used: number
        }[]
      }
      consume_link_read_quota: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    },
  },
} as const
