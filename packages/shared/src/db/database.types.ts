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
      academies: {
        Row: {
          address: string | null
          city: string | null
          country: string
          created_at: string
          created_by: string | null
          currency: string
          email: string | null
          id: string
          logo_url: string | null
          name: string
          phone: string | null
          postcode: string | null
          registration_no: string | null
          slug: string
          sst_number: string | null
          sst_registered: boolean
          state: string | null
          status: Database["public"]["Enums"]["academy_status"]
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          email?: string | null
          id?: string
          logo_url?: string | null
          name: string
          phone?: string | null
          postcode?: string | null
          registration_no?: string | null
          slug: string
          sst_number?: string | null
          sst_registered?: boolean
          state?: string | null
          status?: Database["public"]["Enums"]["academy_status"]
          timezone?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          phone?: string | null
          postcode?: string | null
          registration_no?: string | null
          slug?: string
          sst_number?: string | null
          sst_registered?: boolean
          state?: string | null
          status?: Database["public"]["Enums"]["academy_status"]
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      academy_booking_settings: {
        Row: {
          academy_id: string
          assignment_mode: Database["public"]["Enums"]["appointment_assignment"]
          created_at: string
          horizon_days: number
          is_open: boolean
          max_open_per_student: number | null
          max_per_week_per_student: number | null
          min_notice_hours: number
          slot_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          assignment_mode?: Database["public"]["Enums"]["appointment_assignment"]
          created_at?: string
          horizon_days?: number
          is_open?: boolean
          max_open_per_student?: number | null
          max_per_week_per_student?: number | null
          min_notice_hours?: number
          slot_minutes?: number
          updated_at?: string
        }
        Update: {
          academy_id?: string
          assignment_mode?: Database["public"]["Enums"]["appointment_assignment"]
          created_at?: string
          horizon_days?: number
          is_open?: boolean
          max_open_per_student?: number | null
          max_per_week_per_student?: number | null
          min_notice_hours?: number
          slot_minutes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_booking_settings_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: true
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_enrollment_settings: {
        Row: {
          academy_id: string
          created_at: string
          intro: string | null
          is_open: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          intro?: string | null
          is_open?: boolean
          updated_at?: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          intro?: string | null
          is_open?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_enrollment_settings_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: true
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_invitations: {
        Row: {
          academy_id: string
          accepted_at: string | null
          accepted_user_id: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          instructor_id: string | null
          invited_by: string | null
          role: "admin" | "trainer" | "student"
          status: Database["public"]["Enums"]["invitation_status"]
          student_id: string | null
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          accepted_at?: string | null
          accepted_user_id?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          instructor_id?: string | null
          invited_by?: string | null
          role?: "admin" | "trainer" | "student"
          status?: Database["public"]["Enums"]["invitation_status"]
          student_id?: string | null
          token: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          accepted_at?: string | null
          accepted_user_id?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          instructor_id?: string | null
          invited_by?: string | null
          role?: "admin" | "trainer" | "student"
          status?: Database["public"]["Enums"]["invitation_status"]
          student_id?: string | null
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_invitations_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_invitations_academy_id_instructor_id_fkey"
            columns: ["academy_id", "instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "academy_invitations_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "academy_invitations_accepted_user_id_fkey"
            columns: ["accepted_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_invitations_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_members: {
        Row: {
          academy_id: string
          created_at: string
          id: string
          is_director: boolean
          is_system_admin: boolean
          joined_at: string
          role: "admin" | "trainer" | "student"
          status: Database["public"]["Enums"]["member_status"]
          student_no: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          id?: string
          is_director?: boolean
          is_system_admin?: boolean
          joined_at?: string
          role: "admin" | "trainer" | "student"
          status?: Database["public"]["Enums"]["member_status"]
          student_no?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          id?: string
          is_director?: boolean
          is_system_admin?: boolean
          joined_at?: string
          role?: "admin" | "trainer" | "student"
          status?: Database["public"]["Enums"]["member_status"]
          student_no?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_members_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_payment_settings: {
        Row: {
          academy_id: string
          allow_partial_payment: boolean
          billplz_enabled: boolean
          billplz_has_secret: boolean
          billplz_is_sandbox: boolean
          billplz_secret_last4: string | null
          billplz_secret_set_at: string | null
          billplz_secret_set_by: string | null
          created_at: string
          min_partial_sen: number | null
          provider: Database["public"]["Enums"]["payment_provider"]
          toyyibpay_category_code: string | null
          toyyibpay_charge_to_payor: boolean
          toyyibpay_enabled: boolean
          toyyibpay_has_secret: boolean
          toyyibpay_is_sandbox: boolean
          toyyibpay_secret_last4: string | null
          toyyibpay_secret_set_at: string | null
          toyyibpay_secret_set_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          allow_partial_payment?: boolean
          billplz_enabled?: boolean
          billplz_has_secret?: boolean
          billplz_is_sandbox?: boolean
          billplz_secret_last4?: string | null
          billplz_secret_set_at?: string | null
          billplz_secret_set_by?: string | null
          created_at?: string
          min_partial_sen?: number | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          toyyibpay_category_code?: string | null
          toyyibpay_charge_to_payor?: boolean
          toyyibpay_enabled?: boolean
          toyyibpay_has_secret?: boolean
          toyyibpay_is_sandbox?: boolean
          toyyibpay_secret_last4?: string | null
          toyyibpay_secret_set_at?: string | null
          toyyibpay_secret_set_by?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          allow_partial_payment?: boolean
          billplz_enabled?: boolean
          billplz_has_secret?: boolean
          billplz_is_sandbox?: boolean
          billplz_secret_last4?: string | null
          billplz_secret_set_at?: string | null
          billplz_secret_set_by?: string | null
          created_at?: string
          min_partial_sen?: number | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          toyyibpay_category_code?: string | null
          toyyibpay_charge_to_payor?: boolean
          toyyibpay_enabled?: boolean
          toyyibpay_has_secret?: boolean
          toyyibpay_is_sandbox?: boolean
          toyyibpay_secret_last4?: string | null
          toyyibpay_secret_set_at?: string | null
          toyyibpay_secret_set_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_payment_settings_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: true
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          academy_id: string
          author_name: string | null
          body: string
          course_id: string | null
          created_at: string
          created_by: string | null
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          author_name?: string | null
          body: string
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          title: string
        }
        Update: {
          academy_id?: string
          author_name?: string | null
          body?: string
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcements_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      app_min_versions: {
        Row: {
          app: string
          min_version: string
          platform: string
          store_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app: string
          min_version?: string
          platform: string
          store_url?: string | null
          updated_at?: string
        }
        Update: {
          app?: string
          min_version?: string
          platform?: string
          store_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          academy_id: string
          auto_assigned: boolean
          cancel_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          created_by: string | null
          ends_at: string
          id: string
          instructor_id: string
          instructor_notice_id: string | null
          note: string | null
          notice_sent_at: string | null
          reminder_id: string | null
          reminder_sent_at: string | null
          staff_note: string | null
          starts_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          student_id: string
          student_notice_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          auto_assigned?: boolean
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          ends_at: string
          id?: string
          instructor_id: string
          instructor_notice_id?: string | null
          note?: string | null
          notice_sent_at?: string | null
          reminder_id?: string | null
          reminder_sent_at?: string | null
          staff_note?: string | null
          starts_at: string
          status?: Database["public"]["Enums"]["appointment_status"]
          student_id: string
          student_notice_id?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          auto_assigned?: boolean
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          ends_at?: string
          id?: string
          instructor_id?: string
          instructor_notice_id?: string | null
          note?: string | null
          notice_sent_at?: string | null
          reminder_id?: string | null
          reminder_sent_at?: string | null
          staff_note?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["appointment_status"]
          student_id?: string
          student_notice_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_academy_id_instructor_id_fkey"
            columns: ["academy_id", "instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "appointments_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      assessment_attempts: {
        Row: {
          academy_id: string
          answers: Json | null
          assessment_id: string
          attempt_no: number
          created_at: string
          graded_at: string | null
          graded_by: string | null
          id: string
          max_score: number | null
          score: number | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          student_id: string
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          answers?: Json | null
          assessment_id: string
          attempt_no?: number
          created_at?: string
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          max_score?: number | null
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          student_id: string
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          answers?: Json | null
          assessment_id?: string
          attempt_no?: number
          created_at?: string
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          max_score?: number | null
          score?: number | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          student_id?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_attempts_academy_id_assessment_id_fkey"
            columns: ["academy_id", "assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assessment_attempts_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_attempts_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assessment_attempts_graded_by_fkey"
            columns: ["graded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_questions: {
        Row: {
          academy_id: string
          assessment_id: string
          correct_answer: Json | null
          created_at: string
          id: string
          options: Json | null
          points: number
          prompt: string
          question_type: Database["public"]["Enums"]["question_type"]
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          assessment_id: string
          correct_answer?: Json | null
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          prompt: string
          question_type: Database["public"]["Enums"]["question_type"]
          sort_order?: number
          updated_at?: string
        }
        Update: {
          academy_id?: string
          assessment_id?: string
          correct_answer?: Json | null
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          prompt?: string
          question_type?: Database["public"]["Enums"]["question_type"]
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_academy_id_assessment_id_fkey"
            columns: ["academy_id", "assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assessment_questions_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          academy_id: string
          available_from: string | null
          available_until: string | null
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          duration_minutes: number | null
          id: string
          instructions: NonNullable<Json>
          is_published: boolean
          max_attempts: number
          module_id: string
          sort_order: number
          title: string
          total_points: number
          type: Database["public"]["Enums"]["assessment_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          available_from?: string | null
          available_until?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          instructions?: NonNullable<Json>
          is_published?: boolean
          max_attempts?: number
          module_id: string
          sort_order?: number
          title: string
          total_points?: number
          type?: Database["public"]["Enums"]["assessment_type"]
          updated_at?: string
        }
        Update: {
          academy_id?: string
          available_from?: string | null
          available_until?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          instructions?: NonNullable<Json>
          is_published?: boolean
          max_attempts?: number
          module_id?: string
          sort_order?: number
          title?: string
          total_points?: number
          type?: Database["public"]["Enums"]["assessment_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assessments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_course_id_module_id_fkey"
            columns: ["course_id", "module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["course_id", "id"]
          },
          {
            foreignKeyName: "assessments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_submission_files: {
        Row: {
          academy_id: string
          created_at: string
          file_name: string
          file_path: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          file_name: string
          file_path: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          submission_id: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_submission_files_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "assignment_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_submissions: {
        Row: {
          academy_id: string
          assignment_id: string
          attachment_url: string | null
          content: string | null
          created_at: string
          feedback: string | null
          grade: number | null
          graded_at: string | null
          graded_by: string | null
          id: string
          status: Database["public"]["Enums"]["submission_status"]
          student_id: string
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          assignment_id: string
          attachment_url?: string | null
          content?: string | null
          created_at?: string
          feedback?: string | null
          grade?: number | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          status?: Database["public"]["Enums"]["submission_status"]
          student_id: string
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          assignment_id?: string
          attachment_url?: string | null
          content?: string | null
          created_at?: string
          feedback?: string | null
          grade?: number | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          status?: Database["public"]["Enums"]["submission_status"]
          student_id?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_submissions_academy_id_assignment_id_fkey"
            columns: ["academy_id", "assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assignment_submissions_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_submissions_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assignment_submissions_graded_by_fkey"
            columns: ["graded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          academy_id: string
          allow_late: boolean
          course_id: string
          created_at: string
          created_by: string | null
          due_at: string | null
          id: string
          instructions: NonNullable<Json>
          is_published: boolean
          module_id: string
          sort_order: number
          title: string
          total_points: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          allow_late?: boolean
          course_id: string
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          id?: string
          instructions?: NonNullable<Json>
          is_published?: boolean
          module_id: string
          sort_order?: number
          title: string
          total_points?: number
          updated_at?: string
        }
        Update: {
          academy_id?: string
          allow_late?: boolean
          course_id?: string
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          id?: string
          instructions?: NonNullable<Json>
          is_published?: boolean
          module_id?: string
          sort_order?: number
          title?: string
          total_points?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "assignments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_course_id_module_id_fkey"
            columns: ["course_id", "module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["course_id", "id"]
          },
          {
            foreignKeyName: "assignments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_hours: {
        Row: {
          academy_id: string
          created_at: string
          end_time: string
          id: string
          start_time: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          end_time: string
          id?: string
          start_time: string
          weekday: number
        }
        Update: {
          academy_id?: string
          created_at?: string
          end_time?: string
          id?: string
          start_time?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "booking_hours_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_time_off: {
        Row: {
          academy_id: string
          created_at: string
          created_by: string | null
          ends_at: string
          id: string
          instructor_id: string | null
          reason: string | null
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          created_by?: string | null
          ends_at: string
          id?: string
          instructor_id?: string | null
          reason?: string | null
          starts_at: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          created_by?: string | null
          ends_at?: string
          id?: string
          instructor_id?: string | null
          reason?: string | null
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_time_off_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_time_off_academy_id_instructor_id_fkey"
            columns: ["academy_id", "instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      course_enrollment_settings: {
        Row: {
          academy_id: string
          access_email_body: string | null
          capacity: number | null
          closes_at: string | null
          course_id: string
          created_at: string
          is_open: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          access_email_body?: string | null
          capacity?: number | null
          closes_at?: string | null
          course_id: string
          created_at?: string
          is_open?: boolean
          updated_at?: string
        }
        Update: {
          academy_id?: string
          access_email_body?: string | null
          capacity?: number | null
          closes_at?: string | null
          course_id?: string
          created_at?: string
          is_open?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollment_settings_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "course_enrollment_settings_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      course_instructors: {
        Row: {
          academy_id: string
          course_id: string
          created_at: string
          id: string
          instructor_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          course_id: string
          created_at?: string
          id?: string
          instructor_id: string
        }
        Update: {
          academy_id?: string
          course_id?: string
          created_at?: string
          id?: string
          instructor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_instructors_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "course_instructors_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_instructors_academy_id_instructor_id_fkey"
            columns: ["academy_id", "instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      course_materials: {
        Row: {
          academy_id: string
          course_id: string
          created_at: string
          created_by: string | null
          file_name: string
          file_path: string
          id: string
          is_published: boolean
          mime_type: string | null
          module_id: string
          size_bytes: number | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          course_id: string
          created_at?: string
          created_by?: string | null
          file_name: string
          file_path: string
          id?: string
          is_published?: boolean
          mime_type?: string | null
          module_id: string
          size_bytes?: number | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          course_id?: string
          created_at?: string
          created_by?: string | null
          file_name?: string
          file_path?: string
          id?: string
          is_published?: boolean
          mime_type?: string | null
          module_id?: string
          size_bytes?: number | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_materials_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "course_materials_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_materials_course_id_module_id_fkey"
            columns: ["course_id", "module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["course_id", "id"]
          },
          {
            foreignKeyName: "course_materials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          academy_id: string
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_published: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          course_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_published?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "course_modules_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_modules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          academy_id: string
          appointments_enabled: boolean
          code: string | null
          cover_url: string | null
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          end_date: string | null
          id: string
          lpkc_stages: Database["public"]["Enums"]["lpkc_stage"][]
          price_sen: number
          start_date: string | null
          status: Database["public"]["Enums"]["course_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          appointments_enabled?: boolean
          code?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          end_date?: string | null
          id?: string
          lpkc_stages?: Database["public"]["Enums"]["lpkc_stage"][]
          price_sen?: number
          start_date?: string | null
          status?: Database["public"]["Enums"]["course_status"]
          title: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          appointments_enabled?: boolean
          code?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          end_date?: string | null
          id?: string
          lpkc_stages?: Database["public"]["Enums"]["lpkc_stage"][]
          price_sen?: number
          start_date?: string | null
          status?: Database["public"]["Enums"]["course_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courses_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollment_events: {
        Row: {
          academy_id: string
          actor_id: string | null
          actor_name: string | null
          course_id: string | null
          course_title: string
          created_at: string
          from_course_id: string | null
          from_course_title: string | null
          from_status: Database["public"]["Enums"]["enrollment_status"] | null
          id: string
          kind: string
          status: Database["public"]["Enums"]["enrollment_status"] | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          actor_id?: string | null
          actor_name?: string | null
          course_id?: string | null
          course_title: string
          created_at?: string
          from_course_id?: string | null
          from_course_title?: string | null
          from_status?: Database["public"]["Enums"]["enrollment_status"] | null
          id?: string
          kind: string
          status?: Database["public"]["Enums"]["enrollment_status"] | null
          student_id: string
        }
        Update: {
          academy_id?: string
          actor_id?: string | null
          actor_name?: string | null
          course_id?: string | null
          course_title?: string
          created_at?: string
          from_course_id?: string | null
          from_course_title?: string | null
          from_status?: Database["public"]["Enums"]["enrollment_status"] | null
          id?: string
          kind?: string
          status?: Database["public"]["Enums"]["enrollment_status"] | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_events_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_events_course_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "enrollment_events_from_course_fkey"
            columns: ["academy_id", "from_course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "enrollment_events_student_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      enrollments: {
        Row: {
          academy_id: string
          access_email_at: string | null
          access_email_id: string | null
          approved_at: string | null
          completed_at: string | null
          course_id: string
          created_at: string
          enrolled_at: string
          id: string
          status: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          access_email_at?: string | null
          access_email_id?: string | null
          approved_at?: string | null
          completed_at?: string | null
          course_id: string
          created_at?: string
          enrolled_at?: string
          id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          access_email_at?: string | null
          access_email_id?: string | null
          approved_at?: string | null
          completed_at?: string | null
          course_id?: string
          created_at?: string
          enrolled_at?: string
          id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "enrollments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      incentive_batches: {
        Row: {
          academy_id: string
          amount_sen: number
          billplz_collection_id: string | null
          callback_nonce: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_sandbox: boolean
          sent_at: string | null
          status: Database["public"]["Enums"]["incentive_batch_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          amount_sen: number
          billplz_collection_id?: string | null
          callback_nonce?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_sandbox?: boolean
          sent_at?: string | null
          status?: Database["public"]["Enums"]["incentive_batch_status"]
          title: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          amount_sen?: number
          billplz_collection_id?: string | null
          callback_nonce?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_sandbox?: boolean
          sent_at?: string | null
          status?: Database["public"]["Enums"]["incentive_batch_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "incentive_batches_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      incentive_payouts: {
        Row: {
          academy_id: string
          account_holder_name: string
          amount_sen: number
          bank_account_last4: string | null
          bank_account_number: string
          bank_code: string
          batch_id: string
          billplz_payment_order_id: string | null
          completed_at: string | null
          created_at: string
          failure_reason: string | null
          id: string
          provider_status: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["incentive_payout_status"]
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          account_holder_name: string
          amount_sen: number
          bank_account_last4?: never
          bank_account_number: string
          bank_code: string
          batch_id: string
          billplz_payment_order_id?: string | null
          completed_at?: string | null
          created_at?: string
          failure_reason?: string | null
          id?: string
          provider_status?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["incentive_payout_status"]
          student_id: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          account_holder_name?: string
          amount_sen?: number
          bank_account_last4?: never
          bank_account_number?: string
          bank_code?: string
          batch_id?: string
          billplz_payment_order_id?: string | null
          completed_at?: string | null
          created_at?: string
          failure_reason?: string | null
          id?: string
          provider_status?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["incentive_payout_status"]
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "incentive_payouts_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incentive_payouts_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "incentive_payouts_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "incentive_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      instructors: {
        Row: {
          academy_id: string
          address: string | null
          archived_at: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          created_by: string | null
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          gender: Database["public"]["Enums"]["gender"] | null
          ic_number: string | null
          id: string
          instructor_no: string
          is_bookable: boolean
          is_report_checker: boolean
          phone: string | null
          specialization: string | null
          status: Database["public"]["Enums"]["instructor_status"]
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          address?: string | null
          archived_at?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          ic_number?: string | null
          id?: string
          instructor_no: string
          is_bookable?: boolean
          is_report_checker?: boolean
          phone?: string | null
          specialization?: string | null
          status?: Database["public"]["Enums"]["instructor_status"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          academy_id?: string
          address?: string | null
          archived_at?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          ic_number?: string | null
          id?: string
          instructor_no?: string
          is_bookable?: boolean
          is_report_checker?: boolean
          phone?: string | null
          specialization?: string | null
          status?: Database["public"]["Enums"]["instructor_status"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instructors_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructors_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructors_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          academy_id: string
          amount_sen: number
          created_at: string
          description: string
          id: string
          invoice_id: string
          quantity: number
          unit_price_sen: number
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          amount_sen?: number
          created_at?: string
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          unit_price_sen?: number
        }
        Update: {
          academy_id?: string
          amount_sen?: number
          created_at?: string
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          unit_price_sen?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_academy_id_invoice_id_fkey"
            columns: ["academy_id", "invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      invoices: {
        Row: {
          academy_id: string
          allow_partial_payment: boolean | null
          amount_paid_sen: number
          balance_sen: number | null
          charge_to_payor: boolean | null
          collected_sen: number | null
          course_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          due_at: string | null
          enrollment_id: string | null
          id: string
          invoice_no: string
          issued_at: string | null
          kwsp_paid_sen: number
          min_partial_sen: number | null
          notes: string | null
          owed_sen: number | null
          pay_token: string | null
          pay_token_created_at: string | null
          status: Database["public"]["Enums"]["invoice_status"]
          student_id: string
          subtotal_sen: number
          tax_sen: number
          total_sen: number
          uncollected_sen: number | null
          unreceipted_sen: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          allow_partial_payment?: boolean | null
          amount_paid_sen?: number
          balance_sen?: never
          charge_to_payor?: boolean | null
          collected_sen?: never
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          due_at?: string | null
          enrollment_id?: string | null
          id?: string
          invoice_no: string
          issued_at?: string | null
          kwsp_paid_sen?: number
          min_partial_sen?: number | null
          notes?: string | null
          owed_sen?: never
          pay_token?: string | null
          pay_token_created_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          student_id: string
          subtotal_sen?: number
          tax_sen?: number
          total_sen?: number
          uncollected_sen?: never
          unreceipted_sen?: number
          updated_at?: string
        }
        Update: {
          academy_id?: string
          allow_partial_payment?: boolean | null
          amount_paid_sen?: number
          balance_sen?: never
          charge_to_payor?: boolean | null
          collected_sen?: never
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          due_at?: string | null
          enrollment_id?: string | null
          id?: string
          invoice_no?: string
          issued_at?: string | null
          kwsp_paid_sen?: number
          min_partial_sen?: number | null
          notes?: string | null
          owed_sen?: never
          pay_token?: string | null
          pay_token_created_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          student_id?: string
          subtotal_sen?: number
          tax_sen?: number
          total_sen?: number
          uncollected_sen?: never
          unreceipted_sen?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "invoices_academy_id_enrollment_id_fkey"
            columns: ["academy_id", "enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "invoices_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "invoices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      login_events: {
        Row: {
          created_at: string
          id: number
          is_sign_in: boolean
          session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          is_sign_in: boolean
          session_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: never
          is_sign_in?: boolean
          session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          academy_id: string
          body: NonNullable<Json>
          content: string
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          is_published: boolean
          module_id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          body?: NonNullable<Json>
          content?: string
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_published?: boolean
          module_id: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          body?: NonNullable<Json>
          content?: string
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_published?: boolean
          module_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "notes_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_course_id_module_id_fkey"
            columns: ["course_id", "module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["course_id", "id"]
          },
          {
            foreignKeyName: "notes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          academy_id: string
          created_at: string
          data: NonNullable<Json>
          id: string
          kind: Database["public"]["Enums"]["notification_kind"]
          read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          kind: Database["public"]["Enums"]["notification_kind"]
          read_at?: string | null
          user_id: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          kind?: Database["public"]["Enums"]["notification_kind"]
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_intents: {
        Row: {
          academy_id: string
          amount_sen: number
          bill_code: string | null
          charge_to_payor: boolean
          created_at: string
          expires_at: string | null
          fee_sen: number
          host: string
          id: string
          invoice_id: string
          needs_reconciliation: boolean
          nonce: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_ref: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          amount_sen: number
          bill_code?: string | null
          charge_to_payor?: boolean
          created_at?: string
          expires_at?: string | null
          fee_sen?: number
          host: string
          id?: string
          invoice_id: string
          needs_reconciliation?: boolean
          nonce?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_ref?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          academy_id?: string
          amount_sen?: number
          bill_code?: string | null
          charge_to_payor?: boolean
          created_at?: string
          expires_at?: string | null
          fee_sen?: number
          host?: string
          id?: string
          invoice_id?: string
          needs_reconciliation?: boolean
          nonce?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_ref?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_intents_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_intents_academy_id_invoice_id_fkey"
            columns: ["academy_id", "invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      payment_receipts: {
        Row: {
          academy_id: string
          confirmed_at: string | null
          confirmed_by: string | null
          confirmed_by_name: string | null
          created_at: string
          file_name: string
          file_path: string
          flag_reasons: string[]
          flagged_at: string | null
          flagged_by: string | null
          flagged_by_name: string | null
          mime_type: string
          payment_id: string
          size_bytes: number
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          file_name: string
          file_path: string
          flag_reasons?: string[]
          flagged_at?: string | null
          flagged_by?: string | null
          flagged_by_name?: string | null
          mime_type: string
          payment_id: string
          size_bytes: number
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          academy_id?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          file_name?: string
          file_path?: string
          flag_reasons?: string[]
          flagged_at?: string | null
          flagged_by?: string | null
          flagged_by_name?: string | null
          mime_type?: string
          payment_id?: string
          size_bytes?: number
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_receipts_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_receipts_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          academy_id: string
          amount_sen: number
          created_at: string
          created_by: string | null
          currency: string
          has_receipt: boolean
          id: string
          invoice_id: string
          method: Database["public"]["Enums"]["payment_method"]
          note: string | null
          paid_at: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_ref: string | null
          status: Database["public"]["Enums"]["payment_status"]
          student_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          amount_sen: number
          created_at?: string
          created_by?: string | null
          currency?: string
          has_receipt?: boolean
          id?: string
          invoice_id: string
          method?: Database["public"]["Enums"]["payment_method"]
          note?: string | null
          paid_at?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_ref?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          student_id?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          amount_sen?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          has_receipt?: boolean
          id?: string
          invoice_id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          note?: string | null
          paid_at?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_ref?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          student_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_academy_id_invoice_id_fkey"
            columns: ["academy_id", "invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "payments_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "payments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      push_devices: {
        Row: {
          app: string
          created_at: string
          id: string
          lang: string
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app: string
          created_at?: string
          id?: string
          lang?: string
          platform: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          app?: string
          created_at?: string
          id?: string
          lang?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      report_events: {
        Row: {
          academy_id: string
          actor_id: string | null
          actor_name: string | null
          actor_role: string
          body: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["report_event_kind"]
          report_id: string
          staff_only: boolean
          to_status: Database["public"]["Enums"]["report_status"] | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role: string
          body?: string | null
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["report_event_kind"]
          report_id: string
          staff_only?: boolean
          to_status?: Database["public"]["Enums"]["report_status"] | null
          version?: number | null
        }
        Update: {
          academy_id?: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string
          body?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["report_event_kind"]
          report_id?: string
          staff_only?: boolean
          to_status?: Database["public"]["Enums"]["report_status"] | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "report_events_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_events_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "report_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      report_files: {
        Row: {
          academy_id: string
          created_at: string
          event_id: string
          file_name: string
          file_path: string
          id: string
          mime_type: string | null
          report_id: string
          size_bytes: number | null
          version: number
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          event_id: string
          file_name: string
          file_path: string
          id?: string
          mime_type?: string | null
          report_id: string
          size_bytes?: number | null
          version: number
        }
        Update: {
          academy_id?: string
          created_at?: string
          event_id?: string
          file_name?: string
          file_path?: string
          id?: string
          mime_type?: string | null
          report_id?: string
          size_bytes?: number | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "report_files_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_files_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "report_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_files_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "report_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      report_submissions: {
        Row: {
          academy_id: string
          approved_at: string | null
          auto_assigned: boolean
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          instructor_id: string | null
          introduction: string | null
          lpkc_stage: Database["public"]["Enums"]["lpkc_stage"]
          objectives: string | null
          problem_statement: string | null
          reviewed_at: string | null
          status: Database["public"]["Enums"]["report_status"]
          student_id: string
          submitted_at: string
          title: string
          updated_at: string
          version: number
          report_stage: string | null
          report_stage_rank: number | null
        }
        ComputedFields: "report_stage" | "report_stage_rank"
        Insert: {
          academy_id: string
          approved_at?: string | null
          auto_assigned?: boolean
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          instructor_id?: string | null
          introduction?: string | null
          lpkc_stage: Database["public"]["Enums"]["lpkc_stage"]
          objectives?: string | null
          problem_statement?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          student_id: string
          submitted_at?: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          academy_id?: string
          approved_at?: string | null
          auto_assigned?: boolean
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          instructor_id?: string | null
          introduction?: string | null
          lpkc_stage?: Database["public"]["Enums"]["lpkc_stage"]
          objectives?: string | null
          problem_statement?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          student_id?: string
          submitted_at?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "report_submissions_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "report_submissions_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_submissions_academy_id_instructor_id_fkey"
            columns: ["academy_id", "instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "report_submissions_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      student_bank_accounts: {
        Row: {
          academy_id: string
          account_holder_ic: string | null
          account_holder_name: string
          bank_account_number: string
          bank_code: string
          created_at: string
          student_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          account_holder_ic?: string | null
          account_holder_name: string
          bank_account_number: string
          bank_code: string
          created_at?: string
          student_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          academy_id?: string
          account_holder_ic?: string | null
          account_holder_name?: string
          bank_account_number?: string
          bank_code?: string
          created_at?: string
          student_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_bank_accounts_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_bank_accounts_academy_id_student_id_fkey"
            columns: ["academy_id", "student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["academy_id", "id"]
          },
        ]
      }
      student_employment_letters: {
        Row: {
          academy_id: string
          created_at: string
          file_name: string
          file_path: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewed_by_name: string | null
          size_bytes: number
          status: string
          student_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          file_name: string
          file_path: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          size_bytes: number
          status?: string
          student_id: string
          uploaded_by?: string | null
        }
        Update: {
          academy_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          size_bytes?: number
          status?: string
          student_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_employment_letters_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_employment_letters_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_ic_copies: {
        Row: {
          academy_id: string
          created_at: string
          file_name: string
          file_path: string
          size_bytes: number
          student_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          file_name: string
          file_path: string
          size_bytes: number
          student_id: string
          uploaded_by?: string | null
        }
        Update: {
          academy_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          size_bytes?: number
          student_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_ic_copies_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_ic_copies_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_kwsp_applications: {
        Row: {
          academy_id: string
          created_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          student_id: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_kwsp_applications_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_kwsp_applications_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_kwsp_letters: {
        Row: {
          academy_id: string
          created_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          created_at?: string
          student_id: string
        }
        Update: {
          academy_id?: string
          created_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_kwsp_letters_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_kwsp_letters_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_kwsp_refunds: {
        Row: {
          academy_id: string
          bank_account_number: string
          bank_name: string
          created_at: string
          created_by: string | null
          fee_sen: number
          kwsp_reference: string
          kwsp_sen: number
          letter_date: string
          paid_sen: number
          refund_date: string
          refund_sen: number
          signature: string | null
          signed_at: string | null
          student_id: string
          transaction_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          bank_account_number: string
          bank_name: string
          created_at?: string
          created_by?: string | null
          fee_sen: number
          kwsp_reference: string
          kwsp_sen: number
          letter_date: string
          paid_sen: number
          refund_date: string
          refund_sen?: never
          signature?: string | null
          signed_at?: string | null
          student_id: string
          transaction_ref?: string | null
          updated_at?: string
        }
        Update: {
          academy_id?: string
          bank_account_number?: string
          bank_name?: string
          created_at?: string
          created_by?: string | null
          fee_sen?: number
          kwsp_reference?: string
          kwsp_sen?: number
          letter_date?: string
          paid_sen?: number
          refund_date?: string
          refund_sen?: never
          signature?: string | null
          signed_at?: string | null
          student_id?: string
          transaction_ref?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_kwsp_refunds_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_kwsp_refunds_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_offer_acceptances: {
        Row: {
          academy_id: string
          accepted_at: string
          signature: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          accepted_at?: string
          signature: string
          student_id: string
        }
        Update: {
          academy_id?: string
          accepted_at?: string
          signature?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_offer_acceptances_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_offer_acceptances_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          academy_id: string
          address: string | null
          archived_at: string | null
          avatar_url: string | null
          created_at: string
          created_by: string | null
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          gender: Database["public"]["Enums"]["gender"] | null
          ic_number: string | null
          id: string
          organization: string | null
          personal_address: string | null
          phone: string | null
          status: Database["public"]["Enums"]["student_status"]
          student_no: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          academy_id: string
          address?: string | null
          archived_at?: string | null
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          ic_number?: string | null
          id?: string
          organization?: string | null
          personal_address?: string | null
          phone?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          student_no: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          academy_id?: string
          address?: string | null
          archived_at?: string | null
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          ic_number?: string | null
          id?: string
          organization?: string | null
          personal_address?: string | null
          phone?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          student_no?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "students_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      course_enrollment_stats: {
        Row: {
          academy_id: string | null
          active_students: number | null
          course_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "enrollments_academy_id_course_id_fkey"
            columns: ["academy_id", "course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["academy_id", "id"]
          },
          {
            foreignKeyName: "enrollments_academy_id_fkey"
            columns: ["academy_id"]
            isOneToOne: false
            referencedRelation: "academies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_employment_letter: {
        Args: { _student_id: string }
        Returns: undefined
      }
      accept_invitation: { Args: { _token: string }; Returns: Json }
      accept_pending_invitation: {
        Args: { _kind: string; _record_id: string }
        Returns: Json
      }
      apply_for_kwsp_letter: { Args: { _student_id: string }; Returns: string }
      appointment_reminders_due: {
        Args: { _at?: string }
        Returns: {
          academy_name: string
          appointment_id: string
          cancel_reason: string
          ends_at: string
          instructor_name: string
          note: string
          starts_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          student_email: string
          student_id: string
          student_name: string
          tz: string
        }[]
      }
      appointment_reminders_secret: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      approve_enrollment: { Args: { _enrollment_id: string }; Returns: Json }
      attach_submission_file: {
        Args: { _file: Json; _submission_id: string }
        Returns: string
      }
      bank_transfer_receipt_counts: {
        Args: { _academy: string; _search?: string }
        Returns: {
          pending_count: number
          pending_sen: number
          uploaded_count: number
          uploaded_sen: number
        }[]
      }
      bank_transfer_receipts_page: {
        Args: {
          _academy: string
          _limit?: number
          _offset?: number
          _search?: string
          _state?: string
        }
        Returns: {
          amount_sen: number
          course_title: string
          created_at: string
          id: string
          invoice_id: string
          invoice_no: string
          note: string
          paid_at: string
          receipt_file_name: string
          receipt_mime_type: string
          receipt_uploaded_at: string
          receipt_uploaded_by_name: string
          recorded_by_name: string
          student_full_name: string
          student_id: string
          student_no: string
        }[]
      }
      book_appointment: {
        Args: {
          _academy_id: string
          _instructor_id?: string
          _note?: string
          _starts_at: string
          _student_id?: string
        }
        Returns: Json
      }
      can_view_analytics: { Args: { _academy_id: string }; Returns: boolean }
      cancel_appointment: {
        Args: { _id: string; _reason?: string }
        Returns: Json
      }
      claim_incentive_payouts: {
        Args: { _batch: string; _limit: number }
        Returns: {
          academy_id: string
          account_holder_name: string
          amount_sen: number
          bank_account_last4: string | null
          bank_account_number: string
          bank_code: string
          batch_id: string
          billplz_payment_order_id: string | null
          completed_at: string | null
          created_at: string
          failure_reason: string | null
          id: string
          provider_status: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["incentive_payout_status"]
          student_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "incentive_payouts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      comment_on_report: {
        Args: {
          _body: string
          _files?: Json
          _report_id: string
          _to_status?: Database["public"]["Enums"]["report_status"]
        }
        Returns: Json
      }
      confirm_payment_receipt: {
        Args: { _payment: string }
        Returns: undefined
      }
      course_billing_roster: {
        Args: {
          _academy: string
          _course: string
          _limit?: number
          _offset?: number
          _search?: string
          _status?: string
        }
        Returns: {
          billed_sen: number
          due_at: string
          email: string
          enrolled_at: string
          enrollment_status: Database["public"]["Enums"]["enrollment_status"]
          full_name: string
          invoice_count: number
          last_invoice_id: string
          last_invoice_no: string
          outstanding_sen: number
          paid_sen: number
          pay_status: string
          phone: string
          student_id: string
          student_no: string
          total_count: number
        }[]
      }
      course_billing_summary: {
        Args: { _academy: string; _course?: string }
        Returns: {
          billed_sen: number
          course_code: string
          course_id: string
          course_status: Database["public"]["Enums"]["course_status"]
          course_title: string
          outstanding_sen: number
          paid_count: number
          paid_sen: number
          partial_count: number
          student_count: number
          uninvoiced_count: number
          unpaid_count: number
        }[]
      }
      create_incentive_batch: {
        Args: {
          _academy: string
          _amount_sen: number
          _description: string
          _title: string
        }
        Returns: string
      }
      create_instructor_invitation: {
        Args: { _instructor_id: string }
        Returns: Json
      }
      create_invitation: { Args: { _student_id: string }; Returns: Json }
      create_kwsp_letters: { Args: { _student_ids: string[] }; Returns: number }
      delete_announcement: { Args: { _id: string }; Returns: undefined }
      delete_incentive_batch: { Args: { _batch: string }; Returns: undefined }
      delete_my_account: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      duplicate_course: {
        Args: { _code?: string; _course_id: string; _title?: string }
        Returns: string
      }
      ensure_pay_token: { Args: { _invoice: string }; Returns: string }
      flag_payment_receipt: {
        Args: { _payment: string; _reasons: string[] }
        Returns: undefined
      }
      get_academy_availability: {
        Args: { _academy_id: string; _from: string; _to: string }
        Returns: Json
      }
      get_academy_enrollment: { Args: { _slug: string }; Returns: Json }
      get_attempt: { Args: { _attempt_id: string }; Returns: Json }
      get_billplz_credentials: { Args: { _academy: string }; Returns: Json }
      get_booking_options: {
        Args: { _academy_id: string; _from: string; _to: string }
        Returns: Json
      }
      get_my_appointments: { Args: { _academy_id: string }; Returns: Json }
      get_pay_status: {
        Args: { _token: string }
        Returns: {
          intent_status: string
          invoice_status: string
        }[]
      }
      get_public_invoice: {
        Args: { _token: string }
        Returns: {
          academy_logo_url: string
          academy_name: string
          allow_partial: boolean
          amount_paid_sen: number
          charge_to_payor: boolean
          currency: string
          due_sen: number
          gateway_enabled: boolean
          invoice_no: string
          min_pay_sen: number
          status: Database["public"]["Enums"]["invoice_status"]
          total_sen: number
        }[]
      }
      get_report: { Args: { _report_id: string }; Returns: Json }
      get_toyyibpay_secret: { Args: { _academy: string }; Returns: string }
      incentive_candidates: {
        Args: { _academy: string; _course?: string }
        Returns: {
          bank_code: string
          email: string
          full_name: string
          has_bank: boolean
          masked_account: string
          status: Database["public"]["Enums"]["student_status"]
          student_id: string
          student_no: string
        }[]
      }
      invoice_report: {
        Args: {
          _academy: string
          _course?: string
          _dim?: string
          _from?: string
          _no_course?: boolean
          _student?: string
          _to?: string
        }
        Returns: {
          billed_sen: number
          collected_sen: number
          group_count: number
          invoice_count: number
          key: string
          kwsp_sen: number
          label: string
          outstanding_sen: number
          paid_sen: number
          sublabel: string
        }[]
      }
      invoice_report_page: {
        Args: {
          _academy: string
          _course?: string
          _from?: string
          _limit?: number
          _no_course?: boolean
          _offset?: number
          _student?: string
          _to?: string
        }
        Returns: {
          amount_paid_sen: number
          balance_sen: number
          collected_sen: number
          course_id: string
          course_title: string
          due_at: string
          id: string
          invoice_no: string
          issued_at: string
          kwsp_sen: number
          status: Database["public"]["Enums"]["invoice_status"]
          student_full_name: string
          student_id: string
          student_no: string
          total_sen: number
          uncollected_sen: number
        }[]
      }
      invoice_totals: {
        Args: {
          _academy: string
          _course?: string
          _from?: string
          _no_course?: boolean
          _student?: string
          _to?: string
        }
        Returns: {
          collected_count: number
          collected_sen: number
          invoice_count: number
          invoiced_sen: number
          kwsp_count: number
          kwsp_sen: number
          outstanding_count: number
          outstanding_sen: number
          overdue_sen: number
          owed_count: number
          owed_sen: number
          uncollected_count: number
          uncollected_sen: number
          unreceipted_sen: number
        }[]
      }
      join_academy: {
        Args: { _course_id: string; _slug: string }
        Returns: Json
      }
      kwsp_refund_basis: {
        Args: { _student_id: string }
        Returns: {
          fee_sen: number
          paid_sen: number
          unreceipted_sen: number
        }[]
      }
      link_instructor_account: {
        Args: { _email: string; _instructor_id: string }
        Returns: Json
      }
      link_student_account: {
        Args: { _email: string; _student_id: string }
        Returns: Json
      }
      list_academy_staff: {
        Args: { _academy_id: string }
        Returns: {
          avatar_url: string
          courses_taught: number
          email: string
          full_name: string
          instructor_id: string
          instructor_no: string
          instructor_status: Database["public"]["Enums"]["instructor_status"]
          is_director: boolean
          joined_at: string
          phone: string
          role: "admin" | "trainer" | "student"
          status: Database["public"]["Enums"]["member_status"]
          student_id: string
          student_no: string
          user_id: string
        }[]
      }
      list_user_logins: {
        Args: { _academy_id: string; _course_id?: string }
        Returns: {
          course: string
          email: string
          full_name: string
          last_login_at: string
          student_id: string
          user_id: string
        }[]
      }
      login_analytics: {
        Args: { _academy_id: string; _course_id?: string; _month?: string }
        Returns: Json
      }
      mark_all_notifications_read: {
        Args: { _academy_id: string }
        Returns: number
      }
      mark_notifications_read: { Args: { _ids: string[] }; Returns: number }
      material_download: {
        Args: { _material_id: string }
        Returns: {
          file_name: string
          file_path: string
          mime_type: string
        }[]
      }
      my_appointments_enabled: {
        Args: { _academy_id: string }
        Returns: boolean
      }
      my_pending_invitations: {
        Args: Record<PropertyKey, never>
        Returns: {
          academy_id: string
          academy_logo_url: string
          academy_name: string
          academy_slug: string
          invited_at: string
          kind: string
          record_id: string
          role: string
        }[]
      }
      my_reports: { Args: { _academy_id: string }; Returns: Json }
      payment_log_page: {
        Args: {
          _academy: string
          _course?: string
          _from?: string
          _limit?: number
          _method?: Database["public"]["Enums"]["payment_method"]
          _no_course?: boolean
          _offset?: number
          _search?: string
          _sort?: string
          _status?: Database["public"]["Enums"]["payment_status"]
          _student?: string
          _to?: string
        }
        Returns: {
          amount_sen: number
          course_id: string
          course_title: string
          created_at: string
          id: string
          invoice_id: string
          invoice_no: string
          method: Database["public"]["Enums"]["payment_method"]
          note: string
          paid_at: string
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_ref: string
          recorded_by_name: string
          status: Database["public"]["Enums"]["payment_status"]
          student_full_name: string
          student_id: string
          student_no: string
        }[]
      }
      payment_log_totals: {
        Args: {
          _academy: string
          _course?: string
          _from?: string
          _method?: Database["public"]["Enums"]["payment_method"]
          _no_course?: boolean
          _search?: string
          _status?: Database["public"]["Enums"]["payment_status"]
          _student?: string
          _to?: string
        }
        Returns: {
          bank_transfer_count: number
          bank_transfer_sen: number
          cash_count: number
          cash_sen: number
          collected_count: number
          fpx_count: number
          fpx_sen: number
          kwsp_sen: number
          other_count: number
          other_sen: number
          received_sen: number
          total_count: number
          unreceipted_count: number
          unreceipted_sen: number
        }[]
      }
      payment_report: {
        Args: {
          _academy: string
          _course?: string
          _dim?: string
          _from?: string
          _no_course?: boolean
          _student?: string
          _to?: string
        }
        Returns: {
          amount_sen: number
          group_count: number
          key: string
          kwsp_sen: number
          label: string
          payment_count: number
          sublabel: string
          unreceipted_sen: number
        }[]
      }
      post_announcement: {
        Args: {
          _academy_id: string
          _body: string
          _course_id: string
          _title: string
        }
        Returns: string
      }
      push_dispatch_secret: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      reassign_report: {
        Args: { _instructor_id?: string; _report_id: string }
        Returns: Json
      }
      receipt_queue_counts: {
        Args: { _academy: string; _search?: string }
        Returns: {
          confirmed_count: number
          confirmed_sen: number
          flagged_count: number
          flagged_sen: number
          pending_count: number
          pending_sen: number
          uploaded_count: number
          uploaded_sen: number
        }[]
      }
      receipt_queue_page: {
        Args: {
          _academy: string
          _limit?: number
          _offset?: number
          _search?: string
          _sort?: string
          _state?: string
        }
        Returns: {
          amount_sen: number
          course_title: string
          created_at: string
          id: string
          invoice_id: string
          invoice_no: string
          note: string
          paid_at: string
          receipt_confirmed_at: string
          receipt_confirmed_by_name: string
          receipt_file_name: string
          receipt_flag_reasons: string[]
          receipt_flagged_at: string
          receipt_flagged_by_name: string
          receipt_mime_type: string
          receipt_uploaded_at: string
          receipt_uploaded_by_name: string
          recorded_by_name: string
          student_full_name: string
          student_id: string
          student_no: string
        }[]
      }
      record_gateway_payment: {
        Args: {
          _amount_sen: number
          _intent_id: string
          _paid_at: string
          _provider_ref: string
        }
        Returns: string
      }
      register_push_device: {
        Args: {
          _app: string
          _lang?: string
          _platform: string
          _token: string
        }
        Returns: undefined
      }
      reject_employment_letter: {
        Args: { _note: string; _student_id: string }
        Returns: undefined
      }
      remove_billplz_credentials: {
        Args: { _academy: string }
        Returns: undefined
      }
      remove_kwsp_applications: {
        Args: { _student_ids: string[] }
        Returns: number
      }
      remove_kwsp_letters: { Args: { _student_ids: string[] }; Returns: number }
      remove_kwsp_refund: { Args: { _student_id: string }; Returns: undefined }
      remove_submission_file: { Args: { _file_id: string }; Returns: undefined }
      remove_toyyibpay_credentials: {
        Args: { _academy: string }
        Returns: undefined
      }
      reorder_course_modules: {
        Args: { p_course_id: string; p_ordered_ids: string[] }
        Returns: undefined
      }
      reorder_module_items: {
        Args: { p_kind: string; p_module_id: string; p_ordered_ids: string[] }
        Returns: undefined
      }
      report_counts: {
        Args: { _academy_id: string }
        Returns: {
          n: number
          status: Database["public"]["Enums"]["report_status"]
        }[]
      }
      report_course_part_counts: {
        Args: { _academy_id: string }
        Returns: {
          course_id: string
          course_title: string
          n: number
          part: Database["public"]["Enums"]["lpkc_stage"]
          stage: string
        }[]
      }
      report_download: {
        Args: { _file_id: string }
        Returns: {
          file_name: string
          file_path: string
          mime_type: string
        }[]
      }
      report_part_counts: {
        Args: { _academy_id: string }
        Returns: {
          n: number
          part: Database["public"]["Enums"]["lpkc_stage"]
          stage: string
        }[]
      }
      report_stage: {
        Args: {
          _r: Omit<
            Database["public"]["Tables"]["report_submissions"]["Row"],
            Database["public"]["Tables"]["report_submissions"]["ComputedFields"]
          >
        }
        Returns: string
      }
      report_stage_counts: {
        Args: { _academy_id: string }
        Returns: {
          n: number
          stage: string
        }[]
      }
      report_stage_rank: {
        Args: {
          _r: Omit<
            Database["public"]["Tables"]["report_submissions"]["Row"],
            Database["public"]["Tables"]["report_submissions"]["ComputedFields"]
          >
        }
        Returns: number
      }
      resend_invitation: { Args: { _invitation_id: string }; Returns: Json }
      revoke_invitation: {
        Args: { _invitation_id: string }
        Returns: undefined
      }
      save_attempt_answers: {
        Args: { _answers: Json; _attempt_id: string }
        Returns: Json
      }
      save_kwsp_refund: {
        Args: {
          _bank_account_number: string
          _bank_name: string
          _kwsp_reference: string
          _kwsp_sen: number
          _letter_date: string
          _refund_date: string
          _student_id: string
          _transaction_ref?: string
        }
        Returns: undefined
      }
      set_billplz_credentials: {
        Args: {
          _academy: string
          _enabled: boolean
          _is_sandbox: boolean
          _secret: string
          _xsign: string
        }
        Returns: Json
      }
      set_incentive_recipients: {
        Args: { _batch: string; _student_ids: string[] }
        Returns: Json
      }
      set_report_brief: {
        Args: {
          _introduction?: string
          _objectives?: string
          _problem_statement?: string
          _report_id: string
        }
        Returns: Json
      }
      set_toyyibpay_credentials: {
        Args: {
          _academy: string
          _category: string
          _enabled: boolean
          _is_sandbox: boolean
          _secret: string
        }
        Returns: Json
      }
      sign_kwsp_refund: {
        Args: { _refund_sen: number; _signature: string; _student_id: string }
        Returns: string
      }
      sign_offer_letter: {
        Args: { _signature: string; _student_id: string }
        Returns: string
      }
      start_attempt: { Args: { _assessment_id: string }; Returns: Json }
      submission_download: {
        Args: { _file_id: string }
        Returns: {
          file_name: string
          file_path: string
          mime_type: string
        }[]
      }
      submit_attempt: { Args: { _attempt_id: string }; Returns: Json }
      submit_report:
        | {
            Args: {
              _academy_id: string
              _course_id: string
              _files: Json
              _introduction: string
              _objectives: string
              _problem_statement: string
              _stage: Database["public"]["Enums"]["lpkc_stage"]
              _title: string
            }
            Returns: Json
          }
        | {
            Args: {
              _academy_id: string
              _course_id: string
              _files: Json
              _title: string
            }
            Returns: Json
          }
        | {
            Args: {
              _academy_id: string
              _course_id: string
              _files: Json
              _introduction: string
              _objectives: string
              _problem_statement: string
              _title: string
            }
            Returns: Json
          }
      unlink_instructor_account: {
        Args: { _instructor_id: string }
        Returns: Json
      }
      unregister_all_push_devices: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      unregister_push_device: { Args: { _token: string }; Returns: undefined }
      update_my_billing_details: {
        Args: { _address: string; _organization: string; _student_id: string }
        Returns: {
          academy_id: string
          address: string | null
          archived_at: string | null
          avatar_url: string | null
          created_at: string
          created_by: string | null
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          gender: Database["public"]["Enums"]["gender"] | null
          ic_number: string | null
          id: string
          organization: string | null
          personal_address: string | null
          phone: string | null
          status: Database["public"]["Enums"]["student_status"]
          student_no: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "students"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_my_student_details:
        | {
            Args: {
              _address: string
              _ic_number: string
              _organization: string
              _student_id: string
            }
            Returns: {
              academy_id: string
              address: string | null
              archived_at: string | null
              avatar_url: string | null
              created_at: string
              created_by: string | null
              date_of_birth: string | null
              email: string | null
              full_name: string | null
              gender: Database["public"]["Enums"]["gender"] | null
              ic_number: string | null
              id: string
              organization: string | null
              personal_address: string | null
              phone: string | null
              status: Database["public"]["Enums"]["student_status"]
              student_no: string
              updated_at: string
              user_id: string | null
            }
            SetofOptions: {
              from: "*"
              to: "students"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: {
              _address: string
              _ic_number: string
              _organization: string
              _personal_address: string
              _student_id: string
            }
            Returns: {
              academy_id: string
              address: string | null
              archived_at: string | null
              avatar_url: string | null
              created_at: string
              created_by: string | null
              date_of_birth: string | null
              email: string | null
              full_name: string | null
              gender: Database["public"]["Enums"]["gender"] | null
              ic_number: string | null
              id: string
              organization: string | null
              personal_address: string | null
              phone: string | null
              status: Database["public"]["Enums"]["student_status"]
              student_no: string
              updated_at: string
              user_id: string | null
            }
            SetofOptions: {
              from: "*"
              to: "students"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      withdraw_kwsp_application: {
        Args: { _student_id: string }
        Returns: boolean
      }
    }
    Enums: {
      academy_status: "active" | "suspended" | "cancelled"
      appointment_assignment: "student_choice" | "round_robin"
      appointment_status: "booked" | "completed" | "cancelled" | "no_show"
      assessment_type: "quiz" | "exam" | "survey"
      attempt_status: "in_progress" | "submitted" | "graded"
      course_status: "draft" | "published" | "archived"
      enrollment_status:
        | "active"
        | "pending"
        | "completed"
        | "dropped"
        | "cancelled"
      gender: "male" | "female"
      incentive_batch_status: "draft" | "sending" | "sent" | "cancelled"
      incentive_payout_status:
        | "pending"
        | "sending"
        | "processing"
        | "completed"
        | "failed"
        | "cancelled"
      instructor_status: "active" | "on_leave" | "inactive"
      invitation_status: "pending" | "accepted" | "revoked" | "expired"
      invoice_status:
        | "draft"
        | "issued"
        | "partially_paid"
        | "paid"
        | "overdue"
        | "void"
        | "cancelled"
      lpkc_stage: "summary" | "report" | "slide"
      member_status: "active" | "invited" | "suspended"
      notification_kind:
        | "appointment_booked"
        | "appointment_reassigned"
        | "appointment_cancelled"
        | "report_submitted"
        | "report_comment"
        | "report_status"
        | "report_assigned"
        | "work_marked"
        | "work_due"
        | "invoice_issued"
        | "payment_received"
        | "appointment_reminder"
        | "announcement"
        | "employment_letter_rejected"
      payment_method:
        | "cash"
        | "bank_transfer"
        | "fpx"
        | "card"
        | "ewallet"
        | "kwsp"
        | "other"
      payment_provider: "manual" | "billplz" | "toyyibpay" | "stripe"
      payment_status: "pending" | "succeeded" | "failed" | "refunded"
      question_type:
        | "single_choice"
        | "multiple_choice"
        | "true_false"
        | "short_text"
        | "essay"
        | "matching"
      report_event_kind: "submitted" | "comment" | "status" | "assigned"
      report_status:
        | "submitted"
        | "in_review"
        | "changes_requested"
        | "approved"
      student_status:
        | "active"
        | "trial"
        | "inactive"
        | "withdrawn"
        | "unenrolled"
      submission_status: "draft" | "submitted" | "graded" | "returned"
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
      academy_status: ["active", "suspended", "cancelled"],
      appointment_assignment: ["student_choice", "round_robin"],
      appointment_status: ["booked", "completed", "cancelled", "no_show"],
      assessment_type: ["quiz", "exam", "survey"],
      attempt_status: ["in_progress", "submitted", "graded"],
      course_status: ["draft", "published", "archived"],
      enrollment_status: [
        "active",
        "pending",
        "completed",
        "dropped",
        "cancelled",
      ],
      gender: ["male", "female"],
      incentive_batch_status: ["draft", "sending", "sent", "cancelled"],
      incentive_payout_status: [
        "pending",
        "sending",
        "processing",
        "completed",
        "failed",
        "cancelled",
      ],
      instructor_status: ["active", "on_leave", "inactive"],
      invitation_status: ["pending", "accepted", "revoked", "expired"],
      invoice_status: [
        "draft",
        "issued",
        "partially_paid",
        "paid",
        "overdue",
        "void",
        "cancelled",
      ],
      lpkc_stage: ["summary", "report", "slide"],
      member_status: ["active", "invited", "suspended"],
      notification_kind: [
        "appointment_booked",
        "appointment_reassigned",
        "appointment_cancelled",
        "report_submitted",
        "report_comment",
        "report_status",
        "report_assigned",
        "work_marked",
        "work_due",
        "invoice_issued",
        "payment_received",
        "appointment_reminder",
        "announcement",
        "employment_letter_rejected",
      ],
      payment_method: [
        "cash",
        "bank_transfer",
        "fpx",
        "card",
        "ewallet",
        "kwsp",
        "other",
      ],
      payment_provider: ["manual", "billplz", "toyyibpay", "stripe"],
      payment_status: ["pending", "succeeded", "failed", "refunded"],
      question_type: [
        "single_choice",
        "multiple_choice",
        "true_false",
        "short_text",
        "essay",
        "matching",
      ],
      report_event_kind: ["submitted", "comment", "status", "assigned"],
      report_status: [
        "submitted",
        "in_review",
        "changes_requested",
        "approved",
      ],
      student_status: [
        "active",
        "trial",
        "inactive",
        "withdrawn",
        "unenrolled",
      ],
      submission_status: ["draft", "submitted", "graded", "returned"],
    },
  },
} as const
