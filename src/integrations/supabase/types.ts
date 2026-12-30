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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      agenda_personal: {
        Row: {
          autor_empleado_id: string
          avisado: boolean
          avisar_en: string
          completado: boolean
          created_at: string
          detalle: string | null
          fecha_hora: string
          google_event_id: string | null
          id: string
          origen: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          autor_empleado_id: string
          avisado?: boolean
          avisar_en: string
          completado?: boolean
          created_at?: string
          detalle?: string | null
          fecha_hora: string
          google_event_id?: string | null
          id?: string
          origen?: string
          titulo: string
        }
        Update: {
          autor_empleado_id?: string
          avisado?: boolean
          avisar_en?: string
          completado?: boolean
          created_at?: string
          detalle?: string | null
          fecha_hora?: string
          google_event_id?: string | null
          id?: string
          origen?: string
          titulo?: string
        }
        Relationships: []
      }
      alertas_rrhh: {
        Row: {
          clave: string
          created_at: string
          detalle: string | null
          enlace: string | null
          id: string
          leida: boolean
          leida_at: string | null
          tipo: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          created_at?: string
          detalle?: string | null
          enlace?: string | null
          id?: string
          leida?: boolean
          leida_at?: string | null
          tipo: string
          titulo: string
        }
        Update: {
          clave?: string
          created_at?: string
          detalle?: string | null
          enlace?: string | null
          id?: string
          leida?: boolean
          leida_at?: string | null
          tipo?: string
          titulo?: string
        }
        Relationships: []
      }
      api_logs: {
        Row: {
          created_at: string
          duracion_ms: number | null
          empleado_id: string | null
          error_message: string | null
          exitoso: boolean
          id: string
          ip_address: unknown
          request_data: Json | null
          response_data: Json | null
          status_code: number | null
          timestamp: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duracion_ms?: number | null
          empleado_id?: string | null
          error_message?: string | null
          exitoso?: boolean
          id?: string
          ip_address?: unknown
          request_data?: Json | null
          response_data?: Json | null
          status_code?: number | null
          timestamp?: string
          tipo: string
        }
        Update: {
          created_at?: string
          duracion_ms?: number | null
          empleado_id?: string | null
          error_message?: string | null
          exitoso?: boolean
          id?: string
          ip_address?: unknown
          request_data?: Json | null
          response_data?: Json | null
          status_code?: number | null
          timestamp?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      app_pages: {
        Row: {
          created_at: string
          descripcion: string | null
          icon: string | null
          id: string
          mostrar_en_sidebar: boolean | null
          nombre: string
          orden: number
          parent_id: string | null
          path: string
          requiere_auth: boolean
          roles_permitidos: string[] | null
          tipo: string | null
          titulo_pagina: string | null
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descripcion?: string | null
          icon?: string | null
          id?: string
          mostrar_en_sidebar?: boolean | null
          nombre: string
          orden?: number
          parent_id?: string | null
          path: string
          requiere_auth?: boolean
          roles_permitidos?: string[] | null
          tipo?: string | null
          titulo_pagina?: string | null
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          icon?: string | null
          id?: string
          mostrar_en_sidebar?: boolean | null
          nombre?: string
          orden?: number
          parent_id?: string | null
          path?: string
          requiere_auth?: boolean
          roles_permitidos?: string[] | null
          tipo?: string | null
          titulo_pagina?: string | null
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "app_pages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "app_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      asignacion_empleado_sucursal: {
        Row: {
          created_at: string | null
          empleado_id: string
          fecha_desde: string
          fecha_hasta: string | null
          id: string
          porcentaje_distribucion: number
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          empleado_id: string
          fecha_desde: string
          fecha_hasta?: string | null
          id?: string
          porcentaje_distribucion: number
          sucursal_id: string
        }
        Update: {
          created_at?: string | null
          empleado_id?: string
          fecha_desde?: string
          fecha_hasta?: string | null
          id?: string
          porcentaje_distribucion?: number
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asignacion_empleado_sucursal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignacion_empleado_sucursal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignacion_empleado_sucursal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignacion_empleado_sucursal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignacion_empleado_sucursal_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      asignaciones_capacitacion: {
        Row: {
          capacitacion_id: string
          created_at: string
          empleado_id: string
          estado: string
          fecha_asignacion: string
          fecha_completada: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacitacion_id: string
          created_at?: string
          empleado_id: string
          estado?: string
          fecha_asignacion?: string
          fecha_completada?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          capacitacion_id?: string
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha_asignacion?: string
          fecha_completada?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asignaciones_capacitacion_capacitacion_id_fkey"
            columns: ["capacitacion_id"]
            isOneToOne: false
            referencedRelation: "capacitaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_capacitacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_capacitacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_capacitacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_capacitacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      asignaciones_documentos_obligatorios: {
        Row: {
          activa: boolean
          asignado_por: string | null
          created_at: string
          documento_id: string
          empleado_id: string
          fecha_asignacion: string
          fecha_limite_lectura: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          asignado_por?: string | null
          created_at?: string
          documento_id: string
          empleado_id: string
          fecha_asignacion?: string
          fecha_limite_lectura?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          asignado_por?: string | null
          created_at?: string
          documento_id?: string
          empleado_id?: string
          fecha_asignacion?: string
          fecha_limite_lectura?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      asignaciones_especiales: {
        Row: {
          confirmado_at: string | null
          confirmado_por: string | null
          costo_hora_estimado: number | null
          creado_por: string | null
          created_at: string
          empleado_id: string
          fecha: string
          hora_entrada: string
          hora_salida: string
          id: string
          sucursal_id: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmado_at?: string | null
          confirmado_por?: string | null
          costo_hora_estimado?: number | null
          creado_por?: string | null
          created_at?: string
          empleado_id: string
          fecha: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          sucursal_id: string
          tipo: string
          updated_at?: string
        }
        Update: {
          confirmado_at?: string | null
          confirmado_por?: string | null
          costo_hora_estimado?: number | null
          creado_por?: string | null
          created_at?: string
          empleado_id?: string
          fecha?: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          sucursal_id?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asignaciones_especiales_confirmado_por_fkey"
            columns: ["confirmado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_confirmado_por_fkey"
            columns: ["confirmado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_confirmado_por_fkey"
            columns: ["confirmado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_confirmado_por_fkey"
            columns: ["confirmado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_especiales_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      asignaciones_premio: {
        Row: {
          acreditado_sistema_comercial: boolean | null
          beneficiario_id: string
          beneficiario_tipo: Database["public"]["Enums"]["beneficiario_tipo"]
          comprobante_url: string | null
          costo_real: number | null
          created_at: string
          estado: Database["public"]["Enums"]["asignacion_estado"]
          fecha_acreditacion: string | null
          fecha_asignacion: string
          id: string
          premio_id: string
          respuesta_sistema_comercial: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acreditado_sistema_comercial?: boolean | null
          beneficiario_id: string
          beneficiario_tipo: Database["public"]["Enums"]["beneficiario_tipo"]
          comprobante_url?: string | null
          costo_real?: number | null
          created_at?: string
          estado?: Database["public"]["Enums"]["asignacion_estado"]
          fecha_acreditacion?: string | null
          fecha_asignacion?: string
          id?: string
          premio_id: string
          respuesta_sistema_comercial?: Json | null
          updated_at?: string
        }
        Update: {
          acreditado_sistema_comercial?: boolean | null
          beneficiario_id?: string
          beneficiario_tipo?: Database["public"]["Enums"]["beneficiario_tipo"]
          comprobante_url?: string | null
          costo_real?: number | null
          created_at?: string
          estado?: Database["public"]["Enums"]["asignacion_estado"]
          fecha_acreditacion?: string | null
          fecha_asignacion?: string
          id?: string
          premio_id?: string
          respuesta_sistema_comercial?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asignaciones_premio_premio_id_fkey"
            columns: ["premio_id"]
            isOneToOne: false
            referencedRelation: "premios"
            referencedColumns: ["id"]
          },
        ]
      }
      atencion_metricas: {
        Row: {
          chats: number
          chats_sin_respuesta: number
          created_at: string
          empleado_id: string
          fecha: string
          hora: number | null
          id: string
          primera_respuesta_min: number | null
          resolucion_min: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chats?: number
          chats_sin_respuesta?: number
          created_at?: string
          empleado_id: string
          fecha: string
          hora?: number | null
          id?: string
          primera_respuesta_min?: number | null
          resolucion_min?: number | null
          updated_at?: string
        }
        Update: {
          chats?: number
          chats_sin_respuesta?: number
          created_at?: string
          empleado_id?: string
          fecha?: string
          hora?: number | null
          id?: string
          primera_respuesta_min?: number | null
          resolucion_min?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "atencion_metricas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atencion_metricas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atencion_metricas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atencion_metricas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      ats_busquedas: {
        Row: {
          creado_por: string | null
          created_at: string
          descripcion: string | null
          estado: string
          id: string
          publica: boolean
          puesto_id: string | null
          requisitos: string | null
          sucursal_id: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: string
          id?: string
          publica?: boolean
          puesto_id?: string | null
          requisitos?: string | null
          sucursal_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: string
          id?: string
          publica?: boolean
          puesto_id?: string | null
          requisitos?: string | null
          sucursal_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ats_busquedas_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "reclutamiento_puestos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ats_busquedas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      ats_criterios: {
        Row: {
          busqueda_id: string
          created_at: string
          criterio: string
          descripcion: string | null
          id: string
          orden: number
          peso: number
        }
        ComputedFields: never
        Insert: {
          busqueda_id: string
          created_at?: string
          criterio: string
          descripcion?: string | null
          id?: string
          orden?: number
          peso?: number
        }
        Update: {
          busqueda_id?: string
          created_at?: string
          criterio?: string
          descripcion?: string | null
          id?: string
          orden?: number
          peso?: number
        }
        Relationships: [
          {
            foreignKeyName: "ats_criterios_busqueda_id_fkey"
            columns: ["busqueda_id"]
            isOneToOne: false
            referencedRelation: "ats_busquedas"
            referencedColumns: ["id"]
          },
        ]
      }
      ats_evaluaciones: {
        Row: {
          a_verificar: NonNullable<Json>
          created_at: string
          criterios: NonNullable<Json>
          datos_extraidos: Json | null
          experiencia: NonNullable<Json>
          fortalezas: NonNullable<Json>
          id: string
          modelo: string | null
          postulacion_id: string
          preguntas: NonNullable<Json>
          resumen: string | null
          score: number
        }
        ComputedFields: never
        Insert: {
          a_verificar?: NonNullable<Json>
          created_at?: string
          criterios?: NonNullable<Json>
          datos_extraidos?: Json | null
          experiencia?: NonNullable<Json>
          fortalezas?: NonNullable<Json>
          id?: string
          modelo?: string | null
          postulacion_id: string
          preguntas?: NonNullable<Json>
          resumen?: string | null
          score: number
        }
        Update: {
          a_verificar?: NonNullable<Json>
          created_at?: string
          criterios?: NonNullable<Json>
          datos_extraidos?: Json | null
          experiencia?: NonNullable<Json>
          fortalezas?: NonNullable<Json>
          id?: string
          modelo?: string | null
          postulacion_id?: string
          preguntas?: NonNullable<Json>
          resumen?: string | null
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "ats_evaluaciones_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "ats_postulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      ats_observaciones: {
        Row: {
          autor_id: string | null
          created_at: string
          id: string
          nota: string
          postulacion_id: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          created_at?: string
          id?: string
          nota: string
          postulacion_id: string
        }
        Update: {
          autor_id?: string | null
          created_at?: string
          id?: string
          nota?: string
          postulacion_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ats_observaciones_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "ats_postulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      ats_plantillas_whatsapp: {
        Row: {
          created_at: string
          id: string
          nombre: string
          predeterminada: boolean
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          predeterminada?: boolean
          texto: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          predeterminada?: boolean
          texto?: string
          updated_at?: string
        }
        Relationships: []
      }
      ats_postulaciones: {
        Row: {
          busqueda_id: string | null
          candidato_id: string
          created_at: string
          cv_nombre: string | null
          cv_path: string | null
          estado: string
          evaluado_at: string | null
          id: string
          lote: string | null
          mensaje: string | null
          origen: string
          score: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          busqueda_id?: string | null
          candidato_id: string
          created_at?: string
          cv_nombre?: string | null
          cv_path?: string | null
          estado?: string
          evaluado_at?: string | null
          id?: string
          lote?: string | null
          mensaje?: string | null
          origen?: string
          score?: number | null
          updated_at?: string
        }
        Update: {
          busqueda_id?: string | null
          candidato_id?: string
          created_at?: string
          cv_nombre?: string | null
          cv_path?: string | null
          estado?: string
          evaluado_at?: string | null
          id?: string
          lote?: string | null
          mensaje?: string | null
          origen?: string
          score?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ats_postulaciones_busqueda_id_fkey"
            columns: ["busqueda_id"]
            isOneToOne: false
            referencedRelation: "ats_busquedas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ats_postulaciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
        ]
      }
      ausencias_medicas: {
        Row: {
          certificado_url: string | null
          created_at: string
          empleado_id: string
          fecha_fin: string
          fecha_inicio: string
          id: string
          observaciones: string | null
          registrado_por: string | null
          tipo_enfermedad: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificado_url?: string | null
          created_at?: string
          empleado_id: string
          fecha_fin: string
          fecha_inicio: string
          id?: string
          observaciones?: string | null
          registrado_por?: string | null
          tipo_enfermedad?: string | null
          updated_at?: string
        }
        Update: {
          certificado_url?: string | null
          created_at?: string
          empleado_id?: string
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          observaciones?: string | null
          registrado_por?: string | null
          tipo_enfermedad?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ausencias_medicas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ausencias_medicas_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      auth_logs: {
        Row: {
          created_at: string
          datos_adicionales: Json | null
          email: string
          evento: string
          exitoso: boolean
          id: string
          ip_address: unknown
          mensaje_error: string | null
          metodo: string | null
          timestamp: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          datos_adicionales?: Json | null
          email: string
          evento: string
          exitoso?: boolean
          id?: string
          ip_address?: unknown
          mensaje_error?: string | null
          metodo?: string | null
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          datos_adicionales?: Json | null
          email?: string
          evento?: string
          exitoso?: boolean
          id?: string
          ip_address?: unknown
          mensaje_error?: string | null
          metodo?: string | null
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      autogestion_secciones: {
        Row: {
          activo: boolean
          clave: string
          descripcion: string | null
          id: string
          opciones: NonNullable<Json>
          orden: number
          puestos_ids: string[]
          sucursales_ids: string[]
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          clave: string
          descripcion?: string | null
          id?: string
          opciones?: NonNullable<Json>
          orden?: number
          puestos_ids?: string[]
          sucursales_ids?: string[]
          titulo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          clave?: string
          descripcion?: string | null
          id?: string
          opciones?: NonNullable<Json>
          orden?: number
          puestos_ids?: string[]
          sucursales_ids?: string[]
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      banco_horas_movimientos: {
        Row: {
          creado_por: string | null
          created_at: string
          empleado_id: string
          fecha: string
          id: string
          minutos: number
          motivo: string | null
          origen: string
          solicitud_id: string | null
        }
        ComputedFields: never
        Insert: {
          creado_por?: string | null
          created_at?: string
          empleado_id: string
          fecha: string
          id?: string
          minutos: number
          motivo?: string | null
          origen?: string
          solicitud_id?: string | null
        }
        Update: {
          creado_por?: string | null
          created_at?: string
          empleado_id?: string
          fecha?: string
          id?: string
          minutos?: number
          motivo?: string | null
          origen?: string
          solicitud_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "banco_horas_movimientos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "banco_horas_movimientos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_partners: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      brand_partners_v2: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      calendario_compartidos: {
        Row: {
          calendario_id: string
          created_at: string
          empleado_id: string
          id: string
          permiso: string
        }
        ComputedFields: never
        Insert: {
          calendario_id: string
          created_at?: string
          empleado_id: string
          id?: string
          permiso?: string
        }
        Update: {
          calendario_id?: string
          created_at?: string
          empleado_id?: string
          id?: string
          permiso?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendario_compartidos_calendario_id_fkey"
            columns: ["calendario_id"]
            isOneToOne: false
            referencedRelation: "calendarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_compartidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_compartidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_compartidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_compartidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calendario_empleados_afectados: {
        Row: {
          calendario_id: string
          created_at: string
          empleado_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          calendario_id: string
          created_at?: string
          empleado_id: string
          id?: string
        }
        Update: {
          calendario_id?: string
          created_at?: string
          empleado_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendario_empleados_afectados_calendario_id_fkey"
            columns: ["calendario_id"]
            isOneToOne: false
            referencedRelation: "calendarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_empleados_afectados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_empleados_afectados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_empleados_afectados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_empleados_afectados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calendario_evento_empleados: {
        Row: {
          created_at: string
          empleado_id: string
          evento_id: string
          id: string
          notificado_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          evento_id: string
          id?: string
          notificado_at?: string | null
        }
        Update: {
          created_at?: string
          empleado_id?: string
          evento_id?: string
          id?: string
          notificado_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendario_evento_empleados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_evento_empleados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_evento_empleados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_evento_empleados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_evento_empleados_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "calendario_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      calendario_eventos: {
        Row: {
          calendario_id: string
          color: string | null
          creado_por: string | null
          created_at: string
          descripcion: string | null
          estado: string
          fecha_fin: string
          fecha_inicio: string
          id: string
          notificar_kiosco: boolean
          tipo: string
          titulo: string
          todo_el_dia: boolean
          ubicacion: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calendario_id: string
          color?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: string
          fecha_fin: string
          fecha_inicio: string
          id?: string
          notificar_kiosco?: boolean
          tipo?: string
          titulo: string
          todo_el_dia?: boolean
          ubicacion?: string | null
          updated_at?: string
        }
        Update: {
          calendario_id?: string
          color?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: string
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          notificar_kiosco?: boolean
          tipo?: string
          titulo?: string
          todo_el_dia?: boolean
          ubicacion?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendario_eventos_calendario_id_fkey"
            columns: ["calendario_id"]
            isOneToOne: false
            referencedRelation: "calendarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_eventos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_eventos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_eventos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_eventos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calendario_notas: {
        Row: {
          activo: boolean
          creado_por: string | null
          created_at: string
          descripcion: string | null
          fecha: string
          id: string
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          fecha: string
          id?: string
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          fecha?: string
          id?: string
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendario_notas_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_notas_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_notas_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_notas_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calendario_notificaciones_config: {
        Row: {
          created_at: string
          id: string
          notif_in_app: boolean
          notif_kiosco: boolean
          notificar_rrhh: boolean
          scope: string
          target_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notif_in_app?: boolean
          notif_kiosco?: boolean
          notificar_rrhh?: boolean
          scope: string
          target_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notif_in_app?: boolean
          notif_kiosco?: boolean
          notificar_rrhh?: boolean
          scope?: string
          target_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      calendario_preferencias_usuario: {
        Row: {
          calendario_id: string
          created_at: string
          empleado_id: string
          id: string
          orden: number
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          calendario_id: string
          created_at?: string
          empleado_id: string
          id?: string
          orden?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          calendario_id?: string
          created_at?: string
          empleado_id?: string
          id?: string
          orden?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "calendario_preferencias_usuario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_preferencias_usuario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_preferencias_usuario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendario_preferencias_usuario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calendarios: {
        Row: {
          activo: boolean
          color: string
          created_at: string
          descripcion: string | null
          es_publico: boolean
          icono: string | null
          id: string
          nombre: string
          owner_id: string
          sucursal_id: string | null
          tipo_sistema: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          color?: string
          created_at?: string
          descripcion?: string | null
          es_publico?: boolean
          icono?: string | null
          id?: string
          nombre: string
          owner_id: string
          sucursal_id?: string | null
          tipo_sistema?: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          color?: string
          created_at?: string
          descripcion?: string | null
          es_publico?: boolean
          icono?: string | null
          id?: string
          nombre?: string
          owner_id?: string
          sucursal_id?: string | null
          tipo_sistema?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendarios_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendarios_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendarios_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendarios_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calificaciones_config: {
        Row: {
          clave: string
          descripcion: string | null
          id: string
          tipo: string | null
          updated_at: string | null
          updated_by: string | null
          valor: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          descripcion?: string | null
          id?: string
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor: string
        }
        Update: {
          clave?: string
          descripcion?: string | null
          id?: string
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "calificaciones_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      calificaciones_empleados: {
        Row: {
          calificacion: number
          calificacion_servicio: number | null
          cliente_dni: string | null
          cliente_nombre_completo: string | null
          cliente_telefono: string | null
          comentario: string | null
          created_at: string
          empleado_id: string
          fecha_calificacion: string
          id: string
          ip_address: unknown
          participa_sorteo: boolean | null
          sorteo_numero: number | null
          token_usado: string
          venta_id: string | null
        }
        ComputedFields: never
        Insert: {
          calificacion: number
          calificacion_servicio?: number | null
          cliente_dni?: string | null
          cliente_nombre_completo?: string | null
          cliente_telefono?: string | null
          comentario?: string | null
          created_at?: string
          empleado_id: string
          fecha_calificacion?: string
          id?: string
          ip_address?: unknown
          participa_sorteo?: boolean | null
          sorteo_numero?: number | null
          token_usado: string
          venta_id?: string | null
        }
        Update: {
          calificacion?: number
          calificacion_servicio?: number | null
          cliente_dni?: string | null
          cliente_nombre_completo?: string | null
          cliente_telefono?: string | null
          comentario?: string | null
          created_at?: string
          empleado_id?: string
          fecha_calificacion?: string
          id?: string
          ip_address?: unknown
          participa_sorteo?: boolean | null
          sorteo_numero?: number | null
          token_usado?: string
          venta_id?: string | null
        }
        Relationships: []
      }
      cambios_horario: {
        Row: {
          created_at: string
          empleado_id: string
          empleado_intercambio_id: string | null
          estado: string
          fecha: string
          hora_entrada_nueva: string | null
          hora_salida_nueva: string | null
          id: string
          justificacion: string
          origen: string
          planificacion_id: string | null
          solicitado_por: string
          tipo_cambio: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          empleado_intercambio_id?: string | null
          estado?: string
          fecha: string
          hora_entrada_nueva?: string | null
          hora_salida_nueva?: string | null
          id?: string
          justificacion: string
          origen?: string
          planificacion_id?: string | null
          solicitado_por: string
          tipo_cambio: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          empleado_intercambio_id?: string | null
          estado?: string
          fecha?: string
          hora_entrada_nueva?: string | null
          hora_salida_nueva?: string | null
          id?: string
          justificacion?: string
          origen?: string
          planificacion_id?: string | null
          solicitado_por?: string
          tipo_cambio?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cambios_horario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_intercambio_id_fkey"
            columns: ["empleado_intercambio_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_intercambio_id_fkey"
            columns: ["empleado_intercambio_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_intercambio_id_fkey"
            columns: ["empleado_intercambio_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_empleado_intercambio_id_fkey"
            columns: ["empleado_intercambio_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_planificacion_id_fkey"
            columns: ["planificacion_id"]
            isOneToOne: false
            referencedRelation: "planificacion_semanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_solicitado_por_fkey"
            columns: ["solicitado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_solicitado_por_fkey"
            columns: ["solicitado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_solicitado_por_fkey"
            columns: ["solicitado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cambios_horario_solicitado_por_fkey"
            columns: ["solicitado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      candidatos: {
        Row: {
          apellido: string | null
          consentimiento_at: string | null
          creado_por: string | null
          created_at: string
          cv_url: string | null
          datos_extraidos: Json | null
          dni: string | null
          email: string | null
          estado: Database["public"]["Enums"]["candidato_estado"]
          id: string
          localidad: string | null
          nombre: string
          notas: string | null
          origen: string
          puesto_id: string | null
          scoring: number | null
          telefono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apellido?: string | null
          consentimiento_at?: string | null
          creado_por?: string | null
          created_at?: string
          cv_url?: string | null
          datos_extraidos?: Json | null
          dni?: string | null
          email?: string | null
          estado?: Database["public"]["Enums"]["candidato_estado"]
          id?: string
          localidad?: string | null
          nombre: string
          notas?: string | null
          origen?: string
          puesto_id?: string | null
          scoring?: number | null
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          apellido?: string | null
          consentimiento_at?: string | null
          creado_por?: string | null
          created_at?: string
          cv_url?: string | null
          datos_extraidos?: Json | null
          dni?: string | null
          email?: string | null
          estado?: Database["public"]["Enums"]["candidato_estado"]
          id?: string
          localidad?: string | null
          nombre?: string
          notas?: string | null
          origen?: string
          puesto_id?: string | null
          scoring?: number | null
          telefono?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidatos_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "reclutamiento_puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      capacitaciones: {
        Row: {
          activa: boolean
          created_at: string
          descripcion: string | null
          duracion_estimada: number | null
          id: string
          obligatoria: boolean
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          created_at?: string
          descripcion?: string | null
          duracion_estimada?: number | null
          id?: string
          obligatoria?: boolean
          titulo: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          created_at?: string
          descripcion?: string | null
          duracion_estimada?: number | null
          id?: string
          obligatoria?: boolean
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      cargas_sociales_calculadas: {
        Row: {
          base_calculo: number
          created_at: string | null
          detalle_por_concepto: Json | null
          empleado_id: string
          id: string
          parametro_id: string | null
          periodo_id: string
          total_cargas: number
        }
        ComputedFields: never
        Insert: {
          base_calculo: number
          created_at?: string | null
          detalle_por_concepto?: Json | null
          empleado_id: string
          id?: string
          parametro_id?: string | null
          periodo_id: string
          total_cargas: number
        }
        Update: {
          base_calculo?: number
          created_at?: string | null
          detalle_por_concepto?: Json | null
          empleado_id?: string
          id?: string
          parametro_id?: string | null
          periodo_id?: string
          total_cargas?: number
        }
        Relationships: [
          {
            foreignKeyName: "cargas_sociales_calculadas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargas_sociales_calculadas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargas_sociales_calculadas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargas_sociales_calculadas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargas_sociales_calculadas_parametro_id_fkey"
            columns: ["parametro_id"]
            isOneToOne: false
            referencedRelation: "parametros_cargas_sociales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargas_sociales_calculadas_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
        ]
      }
      cartelera_novedades: {
        Row: {
          activa: boolean
          creado_por: string | null
          created_at: string
          enlace_texto: string | null
          enlace_url: string | null
          estilo: string
          fecha_desde: string
          fecha_hasta: string | null
          id: string
          mensaje: string
          orden: number
          sucursal_id: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          creado_por?: string | null
          created_at?: string
          enlace_texto?: string | null
          enlace_url?: string | null
          estilo?: string
          fecha_desde?: string
          fecha_hasta?: string | null
          id?: string
          mensaje?: string
          orden?: number
          sucursal_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          creado_por?: string | null
          created_at?: string
          enlace_texto?: string | null
          enlace_url?: string | null
          estilo?: string
          fecha_desde?: string
          fecha_hasta?: string | null
          id?: string
          mensaje?: string
          orden?: number
          sucursal_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartelera_novedades_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      categorias_justificacion_asistencia: {
        Row: {
          activa: boolean
          color: string
          created_at: string
          es_justificada: boolean
          frecuente: boolean
          id: string
          nombre: string
          orden: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          color?: string
          created_at?: string
          es_justificada?: boolean
          frecuente?: boolean
          id?: string
          nombre: string
          orden?: number
          updated_at?: string
        }
        Update: {
          activa?: boolean
          color?: string
          created_at?: string
          es_justificada?: boolean
          frecuente?: boolean
          id?: string
          nombre?: string
          orden?: number
          updated_at?: string
        }
        Relationships: []
      }
      centros_costo: {
        Row: {
          activo: boolean | null
          created_at: string | null
          id: string
          nombre: string
          sucursal_id: string | null
          tipo: Database["public"]["Enums"]["centro_costo_tipo"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string | null
          id?: string
          nombre: string
          sucursal_id?: string | null
          tipo?: Database["public"]["Enums"]["centro_costo_tipo"]
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          created_at?: string | null
          id?: string
          nombre?: string
          sucursal_id?: string | null
          tipo?: Database["public"]["Enums"]["centro_costo_tipo"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "centros_costo_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      charlas_rrhh: {
        Row: {
          created_at: string
          empleado_id: string
          estado: string
          fecha: string
          hora_fin: string
          hora_inicio: string
          id: string
          motivo: string | null
          notas_rrhh: string | null
          slot_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          estado?: string
          fecha: string
          hora_fin: string
          hora_inicio: string
          id?: string
          motivo?: string | null
          notas_rrhh?: string | null
          slot_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha?: string
          hora_fin?: string
          hora_inicio?: string
          id?: string
          motivo?: string | null
          notas_rrhh?: string | null
          slot_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "charlas_rrhh_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "charlas_rrhh_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "charlas_rrhh_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "charlas_rrhh_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "charlas_rrhh_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_control_actividades: {
        Row: {
          actividad: string
          asignado_por_id: string | null
          asignado_por_nombre: string | null
          control_id: string | null
          created_at: string
          empleado_id: string | null
          empleado_nombre: string | null
          id: string
          observaciones: string | null
          origen_asignacion: string
          recorrido_id: string | null
          registrado_at: string
          registrado_por: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actividad: string
          asignado_por_id?: string | null
          asignado_por_nombre?: string | null
          control_id?: string | null
          created_at?: string
          empleado_id?: string | null
          empleado_nombre?: string | null
          id?: string
          observaciones?: string | null
          origen_asignacion?: string
          recorrido_id?: string | null
          registrado_at?: string
          registrado_por?: string | null
          updated_at?: string
        }
        Update: {
          actividad?: string
          asignado_por_id?: string | null
          asignado_por_nombre?: string | null
          control_id?: string | null
          created_at?: string
          empleado_id?: string | null
          empleado_nombre?: string | null
          id?: string
          observaciones?: string | null
          origen_asignacion?: string
          recorrido_id?: string | null
          registrado_at?: string
          registrado_por?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_control_actividades_asignado_por_id_fkey"
            columns: ["asignado_por_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_asignado_por_id_fkey"
            columns: ["asignado_por_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_asignado_por_id_fkey"
            columns: ["asignado_por_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_asignado_por_id_fkey"
            columns: ["asignado_por_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "checklist_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_actividades_recorrido_id_fkey"
            columns: ["recorrido_id"]
            isOneToOne: false
            referencedRelation: "recorridos"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_control_encargados: {
        Row: {
          control_id: string
          created_at: string
          empleado_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          control_id: string
          created_at?: string
          empleado_id: string
          id?: string
        }
        Update: {
          control_id?: string
          created_at?: string
          empleado_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_control_encargados_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "checklist_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_encargados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_encargados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_encargados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_encargados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_control_items: {
        Row: {
          control_id: string
          created_at: string
          estado: Database["public"]["Enums"]["checklist_estado_item"] | null
          id: string
          observaciones: string | null
          orden: number
          punto_id: string | null
          seccion: string | null
          texto: string
          updated_at: string
          zona_id: string | null
        }
        ComputedFields: never
        Insert: {
          control_id: string
          created_at?: string
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          id?: string
          observaciones?: string | null
          orden?: number
          punto_id?: string | null
          seccion?: string | null
          texto: string
          updated_at?: string
          zona_id?: string | null
        }
        Update: {
          control_id?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          id?: string
          observaciones?: string | null
          orden?: number
          punto_id?: string | null
          seccion?: string | null
          texto?: string
          updated_at?: string
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_control_items_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "checklist_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_items_punto_id_fkey"
            columns: ["punto_id"]
            isOneToOne: false
            referencedRelation: "recorrido_puntos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_control_items_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "recorrido_zonas"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_controles: {
        Row: {
          cerrado_at: string | null
          cerrado_por: string | null
          created_at: string
          estado: string
          fecha_hora: string
          id: string
          observaciones_generales: string | null
          plantilla_id: string | null
          responsable_id: string | null
          sucursal_id: string
          titulo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          created_at?: string
          estado?: string
          fecha_hora?: string
          id?: string
          observaciones_generales?: string | null
          plantilla_id?: string | null
          responsable_id?: string | null
          sucursal_id: string
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          created_at?: string
          estado?: string
          fecha_hora?: string
          id?: string
          observaciones_generales?: string | null
          plantilla_id?: string | null
          responsable_id?: string | null
          sucursal_id?: string
          titulo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_controles_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "checklist_plantillas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_controles_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_item_fotos: {
        Row: {
          created_at: string
          id: string
          item_id: string
          storage_path: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_item_fotos_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "checklist_control_items"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_plantilla_items: {
        Row: {
          created_at: string
          id: string
          obligatorio: boolean
          orden: number
          plantilla_id: string
          seccion: string | null
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          obligatorio?: boolean
          orden?: number
          plantilla_id: string
          seccion?: string | null
          texto: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          obligatorio?: boolean
          orden?: number
          plantilla_id?: string
          seccion?: string | null
          texto?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_plantilla_items_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "checklist_plantillas"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_plantillas: {
        Row: {
          activo: boolean
          created_at: string
          created_by: string | null
          descripcion: string | null
          id: string
          nombre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: []
      }
      conceptos_liquidacion: {
        Row: {
          activo: boolean
          aplica_a_roles: string[] | null
          categoria: Database["public"]["Enums"]["concepto_categoria"]
          codigo: string
          convenio_id: string | null
          created_at: string
          formula: string | null
          id: string
          nombre: string
          orden_impresion: number
          requiere_cantidad: boolean
          tipo: Database["public"]["Enums"]["concepto_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          aplica_a_roles?: string[] | null
          categoria: Database["public"]["Enums"]["concepto_categoria"]
          codigo: string
          convenio_id?: string | null
          created_at?: string
          formula?: string | null
          id?: string
          nombre: string
          orden_impresion?: number
          requiere_cantidad?: boolean
          tipo: Database["public"]["Enums"]["concepto_tipo"]
          updated_at?: string
        }
        Update: {
          activo?: boolean
          aplica_a_roles?: string[] | null
          categoria?: Database["public"]["Enums"]["concepto_categoria"]
          codigo?: string
          convenio_id?: string | null
          created_at?: string
          formula?: string | null
          id?: string
          nombre?: string
          orden_impresion?: number
          requiere_cantidad?: boolean
          tipo?: Database["public"]["Enums"]["concepto_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conceptos_liquidacion_convenio_id_fkey"
            columns: ["convenio_id"]
            isOneToOne: false
            referencedRelation: "convenios_colectivos"
            referencedColumns: ["id"]
          },
        ]
      }
      config_dias_especiales: {
        Row: {
          activo: boolean | null
          created_at: string | null
          desactivar_controles: boolean | null
          hora_entrada_especial: string | null
          id: string
          pausa_especial_min: number | null
          tipo: string
          tolerancia_especial_min: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string | null
          desactivar_controles?: boolean | null
          hora_entrada_especial?: string | null
          id?: string
          pausa_especial_min?: number | null
          tipo: string
          tolerancia_especial_min?: number | null
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          created_at?: string | null
          desactivar_controles?: boolean | null
          hora_entrada_especial?: string | null
          id?: string
          pausa_especial_min?: number | null
          tipo?: string
          tolerancia_especial_min?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      configuracion_ia: {
        Row: {
          clave: string
          created_at: string | null
          descripcion: string | null
          id: string
          opciones: Json | null
          tipo: string | null
          updated_at: string | null
          updated_by: string | null
          valor: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          created_at?: string | null
          descripcion?: string | null
          id?: string
          opciones?: Json | null
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor: string
        }
        Update: {
          clave?: string
          created_at?: string | null
          descripcion?: string | null
          id?: string
          opciones?: Json | null
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "configuracion_ia_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "configuracion_ia_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "configuracion_ia_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "configuracion_ia_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      confirmaciones_lectura: {
        Row: {
          asignacion_id: string
          created_at: string
          documento_id: string
          empleado_id: string
          fecha_confirmacion: string
          id: string
          ip_confirmacion: unknown
        }
        ComputedFields: never
        Insert: {
          asignacion_id: string
          created_at?: string
          documento_id: string
          empleado_id: string
          fecha_confirmacion?: string
          id?: string
          ip_confirmacion?: unknown
        }
        Update: {
          asignacion_id?: string
          created_at?: string
          documento_id?: string
          empleado_id?: string
          fecha_confirmacion?: string
          id?: string
          ip_confirmacion?: unknown
        }
        Relationships: []
      }
      convenios_colectivos: {
        Row: {
          activo: boolean
          codigo: string
          created_at: string
          descripcion: string | null
          horas_mensuales: number
          id: string
          metadata: Json | null
          nombre: string
          porcentaje_he_100: number
          porcentaje_he_50: number
          updated_at: string
          valor_hora_base: number | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          codigo: string
          created_at?: string
          descripcion?: string | null
          horas_mensuales?: number
          id?: string
          metadata?: Json | null
          nombre: string
          porcentaje_he_100?: number
          porcentaje_he_50?: number
          updated_at?: string
          valor_hora_base?: number | null
        }
        Update: {
          activo?: boolean
          codigo?: string
          created_at?: string
          descripcion?: string | null
          horas_mensuales?: number
          id?: string
          metadata?: Json | null
          nombre?: string
          porcentaje_he_100?: number
          porcentaje_he_50?: number
          updated_at?: string
          valor_hora_base?: number | null
        }
        Relationships: []
      }
      dashboard_calendar_prefs: {
        Row: {
          created_at: string
          id: string
          prefs: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          prefs?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          prefs?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      desafios: {
        Row: {
          created_at: string
          dependencias: Json | null
          descripcion: string | null
          es_grupal: boolean
          estado: Database["public"]["Enums"]["desafio_estado"]
          fecha_fin: string
          fecha_inicio: string
          id: string
          objetivos: NonNullable<Json>
          puntos_por_objetivo: NonNullable<Json>
          tipo_periodo: Database["public"]["Enums"]["desafio_tipo_periodo"]
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dependencias?: Json | null
          descripcion?: string | null
          es_grupal?: boolean
          estado?: Database["public"]["Enums"]["desafio_estado"]
          fecha_fin: string
          fecha_inicio: string
          id?: string
          objetivos?: NonNullable<Json>
          puntos_por_objetivo?: NonNullable<Json>
          tipo_periodo: Database["public"]["Enums"]["desafio_tipo_periodo"]
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dependencias?: Json | null
          descripcion?: string | null
          es_grupal?: boolean
          estado?: Database["public"]["Enums"]["desafio_estado"]
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          objetivos?: NonNullable<Json>
          puntos_por_objetivo?: NonNullable<Json>
          tipo_periodo?: Database["public"]["Enums"]["desafio_tipo_periodo"]
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      desafios_tv_participantes: {
        Row: {
          configurado_por: string | null
          created_at: string
          empleado_id: string
          id: string
          motivo_exclusion: string | null
          participa: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          configurado_por?: string | null
          created_at?: string
          empleado_id: string
          id?: string
          motivo_exclusion?: string | null
          participa?: boolean
          updated_at?: string
        }
        Update: {
          configurado_por?: string | null
          created_at?: string
          empleado_id?: string
          id?: string
          motivo_exclusion?: string | null
          participa?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafios_tv_participantes_configurado_por_fkey"
            columns: ["configurado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_configurado_por_fkey"
            columns: ["configurado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_configurado_por_fkey"
            columns: ["configurado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_configurado_por_fkey"
            columns: ["configurado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafios_tv_participantes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      dias_feriados: {
        Row: {
          activo: boolean
          created_at: string
          desactivar_controles: boolean | null
          descripcion: string | null
          fecha: string
          hora_entrada_especial: string | null
          id: string
          nombre: string
          pausa_especial_min: number | null
          tolerancia_especial_min: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          desactivar_controles?: boolean | null
          descripcion?: string | null
          fecha: string
          hora_entrada_especial?: string | null
          id?: string
          nombre: string
          pausa_especial_min?: number | null
          tolerancia_especial_min?: number | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          desactivar_controles?: boolean | null
          descripcion?: string | null
          fecha?: string
          hora_entrada_especial?: string | null
          id?: string
          nombre?: string
          pausa_especial_min?: number | null
          tolerancia_especial_min?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      distribucion_costos_empleado: {
        Row: {
          centro_costo_id: string
          confirmado_por: string | null
          created_at: string
          empleado_id: string
          horas: number
          id: string
          origen: string
          periodo: string
          porcentaje: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_costo_id: string
          confirmado_por?: string | null
          created_at?: string
          empleado_id: string
          horas?: number
          id?: string
          origen?: string
          periodo: string
          porcentaje?: number
          updated_at?: string
        }
        Update: {
          centro_costo_id?: string
          confirmado_por?: string | null
          created_at?: string
          empleado_id?: string
          horas?: number
          id?: string
          origen?: string
          periodo?: string
          porcentaje?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "distribucion_costos_empleado_centro_costo_id_fkey"
            columns: ["centro_costo_id"]
            isOneToOne: false
            referencedRelation: "centros_costo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribucion_costos_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribucion_costos_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribucion_costos_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribucion_costos_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos_firmas: {
        Row: {
          created_at: string
          documento_id: string
          empleado_id: string
          fecha_firma: string
          firma_id: string
          id: string
          ip_address: unknown
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          documento_id: string
          empleado_id: string
          fecha_firma?: string
          firma_id: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
        }
        Update: {
          created_at?: string
          documento_id?: string
          empleado_id?: string
          fecha_firma?: string
          firma_id?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "documentos_firmas_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos_obligatorios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_firmas_firma_id_fkey"
            columns: ["firma_id"]
            isOneToOne: false
            referencedRelation: "empleados_firmas"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos_obligatorios: {
        Row: {
          activo: boolean
          contenido: string | null
          created_at: string
          descripcion: string | null
          fecha_vigencia_desde: string | null
          fecha_vigencia_hasta: string | null
          id: string
          puesto_id: string | null
          tipo_documento: string
          titulo: string
          updated_at: string
          url_archivo: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          contenido?: string | null
          created_at?: string
          descripcion?: string | null
          fecha_vigencia_desde?: string | null
          fecha_vigencia_hasta?: string | null
          id?: string
          puesto_id?: string | null
          tipo_documento?: string
          titulo: string
          updated_at?: string
          url_archivo?: string | null
        }
        Update: {
          activo?: boolean
          contenido?: string | null
          created_at?: string
          descripcion?: string | null
          fecha_vigencia_desde?: string | null
          fecha_vigencia_hasta?: string | null
          id?: string
          puesto_id?: string | null
          tipo_documento?: string
          titulo?: string
          updated_at?: string
          url_archivo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documentos_obligatorios_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      domingo_config: {
        Row: {
          dia_limite: number
          domingos_historial: number
          hora_limite: string
          horarios: NonNullable<Json>
          id: number
          sucursales_sin_domingo: string[]
          umbral_seguidos: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          dia_limite?: number
          domingos_historial?: number
          hora_limite?: string
          horarios?: NonNullable<Json>
          id?: number
          sucursales_sin_domingo?: string[]
          umbral_seguidos?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          dia_limite?: number
          domingos_historial?: number
          hora_limite?: string
          horarios?: NonNullable<Json>
          id?: number
          sucursales_sin_domingo?: string[]
          umbral_seguidos?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      domingo_confirmaciones: {
        Row: {
          confirmado_at: string
          encargado_id: string
          fecha: string
          id: string
        }
        ComputedFields: never
        Insert: {
          confirmado_at?: string
          encargado_id: string
          fecha: string
          id?: string
        }
        Update: {
          confirmado_at?: string
          encargado_id?: string
          fecha?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "domingo_confirmaciones_encargado_id_fkey"
            columns: ["encargado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_confirmaciones_encargado_id_fkey"
            columns: ["encargado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_confirmaciones_encargado_id_fkey"
            columns: ["encargado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_confirmaciones_encargado_id_fkey"
            columns: ["encargado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      domingo_fechas: {
        Row: {
          abre: boolean
          fecha: string
          horarios: Json | null
          nota: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          abre?: boolean
          fecha: string
          horarios?: Json | null
          nota?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          abre?: boolean
          fecha?: string
          horarios?: Json | null
          nota?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      domingo_no_convocados: {
        Row: {
          cargado_por: string | null
          created_at: string
          detalle: string | null
          empleado_id: string
          fecha: string
          id: string
          motivo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargado_por?: string | null
          created_at?: string
          detalle?: string | null
          empleado_id: string
          fecha: string
          id?: string
          motivo: string
          updated_at?: string
        }
        Update: {
          cargado_por?: string | null
          created_at?: string
          detalle?: string | null
          empleado_id?: string
          fecha?: string
          id?: string
          motivo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "domingo_no_convocados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_no_convocados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_no_convocados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_no_convocados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      domingo_personal: {
        Row: {
          cargado_por: string | null
          comentario_rrhh: string | null
          created_at: string
          empleado_id: string
          estado: string
          fecha: string
          hora_entrada: string
          hora_salida: string
          id: string
          observaciones: string | null
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargado_por?: string | null
          comentario_rrhh?: string | null
          created_at?: string
          empleado_id: string
          estado?: string
          fecha: string
          hora_entrada: string
          hora_salida: string
          id?: string
          observaciones?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          cargado_por?: string | null
          comentario_rrhh?: string | null
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha?: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          observaciones?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "domingo_personal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_personal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_personal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_personal_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "domingo_personal_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_access_log: {
        Row: {
          access_type: string | null
          accessed_empleado_id: string | null
          id: string
          timestamp: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_type?: string | null
          accessed_empleado_id?: string | null
          id?: string
          timestamp?: string | null
          user_id?: string | null
        }
        Update: {
          access_type?: string | null
          accessed_empleado_id?: string | null
          id?: string
          timestamp?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      empleado_centro_costo_fijo: {
        Row: {
          centro_costo_id: string
          created_at: string
          empleado_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          centro_costo_id: string
          created_at?: string
          empleado_id: string
          updated_at?: string
        }
        Update: {
          centro_costo_id?: string
          created_at?: string
          empleado_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_centro_costo_fijo_centro_costo_id_fkey"
            columns: ["centro_costo_id"]
            isOneToOne: false
            referencedRelation: "centros_costo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_centro_costo_fijo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_centro_costo_fijo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_centro_costo_fijo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_centro_costo_fijo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_cruces_rojas: {
        Row: {
          anulada: boolean | null
          anulada_por: string | null
          created_at: string | null
          empleado_id: string
          fecha_infraccion: string
          fichaje_id: string | null
          id: string
          minutos_diferencia: number | null
          motivo_anulacion: string | null
          observaciones: string | null
          tipo_infraccion: string
        }
        ComputedFields: never
        Insert: {
          anulada?: boolean | null
          anulada_por?: string | null
          created_at?: string | null
          empleado_id: string
          fecha_infraccion?: string
          fichaje_id?: string | null
          id?: string
          minutos_diferencia?: number | null
          motivo_anulacion?: string | null
          observaciones?: string | null
          tipo_infraccion: string
        }
        Update: {
          anulada?: boolean | null
          anulada_por?: string | null
          created_at?: string | null
          empleado_id?: string
          fecha_infraccion?: string
          fichaje_id?: string | null
          id?: string
          minutos_diferencia?: number | null
          motivo_anulacion?: string | null
          observaciones?: string | null
          tipo_infraccion?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_cruces_rojas_anulada_por_fkey"
            columns: ["anulada_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_anulada_por_fkey"
            columns: ["anulada_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_anulada_por_fkey"
            columns: ["anulada_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_anulada_por_fkey"
            columns: ["anulada_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_fichaje_id_fkey"
            columns: ["fichaje_id"]
            isOneToOne: false
            referencedRelation: "fichajes"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_documentos: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          empleado_id: string
          fecha_subida: string
          id: string
          nombre_archivo: string
          subido_por: string | null
          tipo_documento: string
          updated_at: string
          url_archivo: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          empleado_id: string
          fecha_subida?: string
          id?: string
          nombre_archivo: string
          subido_por?: string | null
          tipo_documento: string
          updated_at?: string
          url_archivo: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          empleado_id?: string
          fecha_subida?: string
          id?: string
          nombre_archivo?: string
          subido_por?: string | null
          tipo_documento?: string
          updated_at?: string
          url_archivo?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_documentos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_subido_por_fkey"
            columns: ["subido_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_subido_por_fkey"
            columns: ["subido_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_subido_por_fkey"
            columns: ["subido_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_documentos_subido_por_fkey"
            columns: ["subido_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_onboarding: {
        Row: {
          cambio_password_completado: boolean
          created_at: string
          documentos_firmados: boolean
          empleado_id: string
          entregas_confirmadas: boolean
          fecha_completado: string | null
          fecha_inicio: string
          foto_facial_subida: boolean
          id: string
          notas: string | null
          perfil_completado: boolean
          porcentaje_completado: number
          primera_capacitacion: boolean
          primera_tarea_completada: boolean
          tour_completado: boolean
          ultima_actualizacion: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cambio_password_completado?: boolean
          created_at?: string
          documentos_firmados?: boolean
          empleado_id: string
          entregas_confirmadas?: boolean
          fecha_completado?: string | null
          fecha_inicio?: string
          foto_facial_subida?: boolean
          id?: string
          notas?: string | null
          perfil_completado?: boolean
          porcentaje_completado?: number
          primera_capacitacion?: boolean
          primera_tarea_completada?: boolean
          tour_completado?: boolean
          ultima_actualizacion?: string
          updated_at?: string
        }
        Update: {
          cambio_password_completado?: boolean
          created_at?: string
          documentos_firmados?: boolean
          empleado_id?: string
          entregas_confirmadas?: boolean
          fecha_completado?: string | null
          fecha_inicio?: string
          foto_facial_subida?: boolean
          id?: string
          notas?: string | null
          perfil_completado?: boolean
          porcentaje_completado?: number
          primera_capacitacion?: boolean
          primera_tarea_completada?: boolean
          tour_completado?: boolean
          ultima_actualizacion?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_onboarding_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_onboarding_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_onboarding_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_onboarding_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_permisos: {
        Row: {
          asignado_por: string | null
          created_at: string
          empleado_id: string
          fecha_asignacion: string
          habilitado: boolean
          id: string
          modulo: string
          permiso: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asignado_por?: string | null
          created_at?: string
          empleado_id: string
          fecha_asignacion?: string
          habilitado?: boolean
          id?: string
          modulo: string
          permiso: string
          updated_at?: string
        }
        Update: {
          asignado_por?: string | null
          created_at?: string
          empleado_id?: string
          fecha_asignacion?: string
          habilitado?: boolean
          id?: string
          modulo?: string
          permiso?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_permisos_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_permisos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_puestos_habilitados: {
        Row: {
          created_at: string
          empleado_id: string
          puesto_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          puesto_id: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          puesto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleado_puestos_habilitados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_puestos_habilitados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_puestos_habilitados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_puestos_habilitados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_puestos_habilitados_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      empleado_turnos: {
        Row: {
          activo: boolean | null
          created_at: string | null
          empleado_id: string | null
          fecha_fin: string | null
          fecha_inicio: string
          id: string
          turno_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string | null
          empleado_id?: string | null
          fecha_fin?: string | null
          fecha_inicio: string
          id?: string
          turno_id?: string | null
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          created_at?: string | null
          empleado_id?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string
          id?: string
          turno_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "empleado_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_turnos_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: false
            referencedRelation: "fichado_turnos"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados: {
        Row: {
          activo: boolean
          antiguedad_reconocida: string | null
          apellido: string
          avatar_url: string | null
          centro_costo_id: string | null
          created_at: string
          cuil: string | null
          debe_cambiar_password: boolean
          debe_firmar_documentos_iniciales: boolean | null
          dias_laborales_semana: number
          dni: string | null
          email: string
          exento_fichaje: boolean
          fecha_baja: string | null
          fecha_ingreso: string
          fecha_prueba: string | null
          gps_obligatorio: boolean
          grupo_id: string | null
          horas_jornada_estandar: number | null
          horas_semanales_objetivo: number | null
          id: string
          legajo: string | null
          liveness_obligatorio: boolean
          nombre: string
          obra_social: string | null
          obra_social_desde: string | null
          puesto: string | null
          puesto_id: string | null
          retener_fotos_recientes: boolean
          retener_ubicaciones_recientes: boolean
          rol: Database["public"]["Enums"]["user_role"]
          solo_reporte_rapido: boolean
          sucursal_id: string | null
          tipo_jornada: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          antiguedad_reconocida?: string | null
          apellido: string
          avatar_url?: string | null
          centro_costo_id?: string | null
          created_at?: string
          cuil?: string | null
          debe_cambiar_password?: boolean
          debe_firmar_documentos_iniciales?: boolean | null
          dias_laborales_semana?: number
          dni?: string | null
          email: string
          exento_fichaje?: boolean
          fecha_baja?: string | null
          fecha_ingreso?: string
          fecha_prueba?: string | null
          gps_obligatorio?: boolean
          grupo_id?: string | null
          horas_jornada_estandar?: number | null
          horas_semanales_objetivo?: number | null
          id?: string
          legajo?: string | null
          liveness_obligatorio?: boolean
          nombre: string
          obra_social?: string | null
          obra_social_desde?: string | null
          puesto?: string | null
          puesto_id?: string | null
          retener_fotos_recientes?: boolean
          retener_ubicaciones_recientes?: boolean
          rol?: Database["public"]["Enums"]["user_role"]
          solo_reporte_rapido?: boolean
          sucursal_id?: string | null
          tipo_jornada?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          activo?: boolean
          antiguedad_reconocida?: string | null
          apellido?: string
          avatar_url?: string | null
          centro_costo_id?: string | null
          created_at?: string
          cuil?: string | null
          debe_cambiar_password?: boolean
          debe_firmar_documentos_iniciales?: boolean | null
          dias_laborales_semana?: number
          dni?: string | null
          email?: string
          exento_fichaje?: boolean
          fecha_baja?: string | null
          fecha_ingreso?: string
          fecha_prueba?: string | null
          gps_obligatorio?: boolean
          grupo_id?: string | null
          horas_jornada_estandar?: number | null
          horas_semanales_objetivo?: number | null
          id?: string
          legajo?: string | null
          liveness_obligatorio?: boolean
          nombre?: string
          obra_social?: string | null
          obra_social_desde?: string | null
          puesto?: string | null
          puesto_id?: string | null
          retener_fotos_recientes?: boolean
          retener_ubicaciones_recientes?: boolean
          rol?: Database["public"]["Enums"]["user_role"]
          solo_reporte_rapido?: boolean
          sucursal_id?: string | null
          tipo_jornada?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "empleados_centro_costo_id_fkey"
            columns: ["centro_costo_id"]
            isOneToOne: false
            referencedRelation: "centros_costo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_puesto"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_anotaciones: {
        Row: {
          archivos_adjuntos: string[] | null
          categoria: Database["public"]["Enums"]["anotacion_categoria"]
          creado_por: string
          created_at: string
          descripcion: string | null
          empleado_id: string
          es_critica: boolean | null
          fecha_anotacion: string
          fecha_seguimiento: string | null
          id: string
          requiere_seguimiento: boolean | null
          seguimiento_completado: boolean | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archivos_adjuntos?: string[] | null
          categoria: Database["public"]["Enums"]["anotacion_categoria"]
          creado_por: string
          created_at?: string
          descripcion?: string | null
          empleado_id: string
          es_critica?: boolean | null
          fecha_anotacion?: string
          fecha_seguimiento?: string | null
          id?: string
          requiere_seguimiento?: boolean | null
          seguimiento_completado?: boolean | null
          titulo: string
          updated_at?: string
        }
        Update: {
          archivos_adjuntos?: string[] | null
          categoria?: Database["public"]["Enums"]["anotacion_categoria"]
          creado_por?: string
          created_at?: string
          descripcion?: string | null
          empleado_id?: string
          es_critica?: boolean | null
          fecha_anotacion?: string
          fecha_seguimiento?: string | null
          id?: string
          requiere_seguimiento?: boolean | null
          seguimiento_completado?: boolean | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_anotaciones_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_anotaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_audit_log: {
        Row: {
          datos_accedidos: string[] | null
          empleado_accedido_id: string
          id: string
          ip_address: unknown
          timestamp_acceso: string
          tipo_acceso: string
          user_agent: string | null
          usuario_acceso_id: string | null
        }
        ComputedFields: never
        Insert: {
          datos_accedidos?: string[] | null
          empleado_accedido_id: string
          id?: string
          ip_address?: unknown
          timestamp_acceso?: string
          tipo_acceso: string
          user_agent?: string | null
          usuario_acceso_id?: string | null
        }
        Update: {
          datos_accedidos?: string[] | null
          empleado_accedido_id?: string
          id?: string
          ip_address?: unknown
          timestamp_acceso?: string
          tipo_acceso?: string
          user_agent?: string | null
          usuario_acceso_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_empleados_audit_empleado"
            columns: ["empleado_accedido_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_audit_empleado"
            columns: ["empleado_accedido_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_audit_empleado"
            columns: ["empleado_accedido_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_audit_empleado"
            columns: ["empleado_accedido_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_configuracion_payroll: {
        Row: {
          banco: string | null
          cargas_familia: number | null
          categoria: string | null
          cbu: string | null
          convenio_id: string | null
          empleado_id: string
          exento_ganancias: boolean | null
          forma_pago: Database["public"]["Enums"]["forma_pago"] | null
          obra_social_id: string | null
          otros_conceptos: Json | null
          porcentaje_obra_social: number | null
          porcentaje_sindicato: number | null
          sindicato_id: string | null
          tipo_cuenta: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          banco?: string | null
          cargas_familia?: number | null
          categoria?: string | null
          cbu?: string | null
          convenio_id?: string | null
          empleado_id: string
          exento_ganancias?: boolean | null
          forma_pago?: Database["public"]["Enums"]["forma_pago"] | null
          obra_social_id?: string | null
          otros_conceptos?: Json | null
          porcentaje_obra_social?: number | null
          porcentaje_sindicato?: number | null
          sindicato_id?: string | null
          tipo_cuenta?: string | null
          updated_at?: string
        }
        Update: {
          banco?: string | null
          cargas_familia?: number | null
          categoria?: string | null
          cbu?: string | null
          convenio_id?: string | null
          empleado_id?: string
          exento_ganancias?: boolean | null
          forma_pago?: Database["public"]["Enums"]["forma_pago"] | null
          obra_social_id?: string | null
          otros_conceptos?: Json | null
          porcentaje_obra_social?: number | null
          porcentaje_sindicato?: number | null
          sindicato_id?: string | null
          tipo_cuenta?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_configuracion_payroll_convenio_id_fkey"
            columns: ["convenio_id"]
            isOneToOne: false
            referencedRelation: "convenios_colectivos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_configuracion_payroll_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_configuracion_payroll_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_configuracion_payroll_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_configuracion_payroll_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_datos_sensibles: {
        Row: {
          created_at: string
          direccion: string | null
          dni: string | null
          emergencia_contacto_nombre: string | null
          emergencia_contacto_telefono: string | null
          empleado_id: string
          estado_civil: string | null
          face_descriptor: number[] | null
          fecha_nacimiento: string | null
          id: string
          id_centum: string | null
          salario: number | null
          telefono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direccion?: string | null
          dni?: string | null
          emergencia_contacto_nombre?: string | null
          emergencia_contacto_telefono?: string | null
          empleado_id: string
          estado_civil?: string | null
          face_descriptor?: number[] | null
          fecha_nacimiento?: string | null
          id?: string
          id_centum?: string | null
          salario?: number | null
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          direccion?: string | null
          dni?: string | null
          emergencia_contacto_nombre?: string | null
          emergencia_contacto_telefono?: string | null
          empleado_id?: string
          estado_civil?: string | null
          face_descriptor?: number[] | null
          fecha_nacimiento?: string | null
          id?: string
          id_centum?: string | null
          salario?: number | null
          telefono?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_empleados_datos_sensibles_empleado"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_datos_sensibles_empleado"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_datos_sensibles_empleado"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_empleados_datos_sensibles_empleado"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_firmas: {
        Row: {
          created_at: string
          empleado_id: string
          es_activa: boolean
          fecha_creacion: string
          firma_data: string
          id: string
          metadata: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          es_activa?: boolean
          fecha_creacion?: string
          firma_data: string
          id?: string
          metadata?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          es_activa?: boolean
          fecha_creacion?: string
          firma_data?: string
          id?: string
          metadata?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_firmas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_pin: {
        Row: {
          activo: boolean
          bloqueado_hasta: string | null
          creado_por: string | null
          created_at: string
          empleado_id: string
          id: string
          intentos_fallidos: number
          pin_hash: string
          ultimo_uso: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          bloqueado_hasta?: string | null
          creado_por?: string | null
          created_at?: string
          empleado_id: string
          id?: string
          intentos_fallidos?: number
          pin_hash: string
          ultimo_uso?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          bloqueado_hasta?: string | null
          creado_por?: string | null
          created_at?: string
          empleado_id?: string
          id?: string
          intentos_fallidos?: number
          pin_hash?: string
          ultimo_uso?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_pin_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_pin_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_rostros: {
        Row: {
          capture_metadata: Json | null
          confidence_score: number | null
          created_at: string | null
          empleado_id: string
          face_descriptor: number[]
          id: string
          is_active: boolean | null
          updated_at: string | null
          version_name: string
        }
        ComputedFields: never
        Insert: {
          capture_metadata?: Json | null
          confidence_score?: number | null
          created_at?: string | null
          empleado_id: string
          face_descriptor: number[]
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          version_name?: string
        }
        Update: {
          capture_metadata?: Json | null
          confidence_score?: number | null
          created_at?: string | null
          empleado_id?: string
          face_descriptor?: number[]
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          version_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_rostros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_rostros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_rostros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_rostros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_ubicaciones_recientes: {
        Row: {
          accuracy: number | null
          created_at: string
          empleado_id: string
          fichaje_id: string | null
          id: string
          lat: number | null
          lng: number | null
          metodo: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string
          empleado_id: string
          fichaje_id?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          metodo?: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string
          empleado_id?: string
          fichaje_id?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          metodo?: string
        }
        Relationships: [
          {
            foreignKeyName: "empleados_ubicaciones_recientes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_ubicaciones_recientes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_ubicaciones_recientes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_ubicaciones_recientes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      encargado_alerta_seguimiento: {
        Row: {
          alerta_id: string
          alerta_tipo: string
          created_at: string
          empleado_id: string
          hablado_at: string | null
          hablado_por: string | null
          id: string
          revision_pedida_at: string | null
        }
        ComputedFields: never
        Insert: {
          alerta_id: string
          alerta_tipo: string
          created_at?: string
          empleado_id: string
          hablado_at?: string | null
          hablado_por?: string | null
          id?: string
          revision_pedida_at?: string | null
        }
        Update: {
          alerta_id?: string
          alerta_tipo?: string
          created_at?: string
          empleado_id?: string
          hablado_at?: string | null
          hablado_por?: string | null
          id?: string
          revision_pedida_at?: string | null
        }
        Relationships: []
      }
      encargado_dashboard_accesos: {
        Row: {
          activo: boolean
          clave: string
          created_at: string
          descripcion: string
          icono: string
          id: string
          orden: number
          titulo: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          clave: string
          created_at?: string
          descripcion?: string
          icono?: string
          id?: string
          orden?: number
          titulo: string
          updated_at?: string
          url: string
        }
        Update: {
          activo?: boolean
          clave?: string
          created_at?: string
          descripcion?: string
          icono?: string
          id?: string
          orden?: number
          titulo?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      encargado_equipo: {
        Row: {
          created_at: string
          created_by: string | null
          empleado_id: string
          gerente_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          empleado_id: string
          gerente_id: string
          id?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          empleado_id?: string
          gerente_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "encargado_equipo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargado_equipo_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      encuesta_config: {
        Row: {
          agradecimiento: string
          bienvenida: string
          codigo_prefijo: string
          created_at: string
          descuento_texto: string
          descuento_vigencia_dias: number
          id: string
          pide_email: boolean
          pide_telefono: boolean
          singleton: boolean
          telefono_obligatorio: boolean
          titulo: string
          updated_at: string
          whatsapp_activo: boolean
          whatsapp_api_url: string
          whatsapp_mensaje: string
        }
        ComputedFields: never
        Insert: {
          agradecimiento?: string
          bienvenida?: string
          codigo_prefijo?: string
          created_at?: string
          descuento_texto?: string
          descuento_vigencia_dias?: number
          id?: string
          pide_email?: boolean
          pide_telefono?: boolean
          singleton?: boolean
          telefono_obligatorio?: boolean
          titulo?: string
          updated_at?: string
          whatsapp_activo?: boolean
          whatsapp_api_url?: string
          whatsapp_mensaje?: string
        }
        Update: {
          agradecimiento?: string
          bienvenida?: string
          codigo_prefijo?: string
          created_at?: string
          descuento_texto?: string
          descuento_vigencia_dias?: number
          id?: string
          pide_email?: boolean
          pide_telefono?: boolean
          singleton?: boolean
          telefono_obligatorio?: boolean
          titulo?: string
          updated_at?: string
          whatsapp_activo?: boolean
          whatsapp_api_url?: string
          whatsapp_mensaje?: string
        }
        Relationships: []
      }
      encuesta_preguntas: {
        Row: {
          activa: boolean
          created_at: string
          id: string
          obligatoria: boolean
          opciones: NonNullable<Json>
          orden: number
          texto: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          created_at?: string
          id?: string
          obligatoria?: boolean
          opciones?: NonNullable<Json>
          orden?: number
          texto: string
          tipo?: string
        }
        Update: {
          activa?: boolean
          created_at?: string
          id?: string
          obligatoria?: boolean
          opciones?: NonNullable<Json>
          orden?: number
          texto?: string
          tipo?: string
        }
        Relationships: []
      }
      encuesta_respuestas: {
        Row: {
          cliente_email: string | null
          cliente_nombre: string
          cliente_telefono: string | null
          codigo_descuento: string | null
          comentario: string | null
          control_id: string | null
          created_at: string
          descuento_texto: string | null
          descuento_vence: string | null
          id: string
          promedio_estrellas: number | null
          registrado_por: string | null
          respuestas: NonNullable<Json>
          sucursal_id: string | null
          whatsapp_estado: string
          whatsapp_respuesta: Json | null
        }
        ComputedFields: never
        Insert: {
          cliente_email?: string | null
          cliente_nombre: string
          cliente_telefono?: string | null
          codigo_descuento?: string | null
          comentario?: string | null
          control_id?: string | null
          created_at?: string
          descuento_texto?: string | null
          descuento_vence?: string | null
          id?: string
          promedio_estrellas?: number | null
          registrado_por?: string | null
          respuestas?: NonNullable<Json>
          sucursal_id?: string | null
          whatsapp_estado?: string
          whatsapp_respuesta?: Json | null
        }
        Update: {
          cliente_email?: string | null
          cliente_nombre?: string
          cliente_telefono?: string | null
          codigo_descuento?: string | null
          comentario?: string | null
          control_id?: string | null
          created_at?: string
          descuento_texto?: string | null
          descuento_vence?: string | null
          id?: string
          promedio_estrellas?: number | null
          registrado_por?: string | null
          respuestas?: NonNullable<Json>
          sucursal_id?: string | null
          whatsapp_estado?: string
          whatsapp_respuesta?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "encuesta_respuestas_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "checklist_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encuesta_respuestas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      entregas_elementos: {
        Row: {
          cantidad: number
          created_at: string
          descripcion: string | null
          empleado_id: string
          entregado_por: string
          estado: string
          fecha_confirmacion: string | null
          fecha_entrega: string
          firma_empleado: string | null
          id: string
          observaciones: string | null
          plantilla_id: string | null
          talla: string | null
          tipo_elemento: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cantidad?: number
          created_at?: string
          descripcion?: string | null
          empleado_id: string
          entregado_por: string
          estado?: string
          fecha_confirmacion?: string | null
          fecha_entrega?: string
          firma_empleado?: string | null
          id?: string
          observaciones?: string | null
          plantilla_id?: string | null
          talla?: string | null
          tipo_elemento: string
          updated_at?: string
        }
        Update: {
          cantidad?: number
          created_at?: string
          descripcion?: string | null
          empleado_id?: string
          entregado_por?: string
          estado?: string
          fecha_confirmacion?: string | null
          fecha_entrega?: string
          firma_empleado?: string | null
          id?: string
          observaciones?: string | null
          plantilla_id?: string | null
          talla?: string | null
          tipo_elemento?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entregas_elementos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_entregado_por_fkey"
            columns: ["entregado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_entregado_por_fkey"
            columns: ["entregado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_entregado_por_fkey"
            columns: ["entregado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_entregado_por_fkey"
            columns: ["entregado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_elementos_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "plantillas_elementos"
            referencedColumns: ["id"]
          },
        ]
      }
      entregas_empleado: {
        Row: {
          comprobante_impreso: boolean
          comprobante_impreso_at: string | null
          created_at: string
          detalle: string | null
          empleado_id: string
          estado: string
          fecha_entrega: string | null
          id: string
          item_id: string
          observaciones: string | null
          registrado_por: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comprobante_impreso?: boolean
          comprobante_impreso_at?: string | null
          created_at?: string
          detalle?: string | null
          empleado_id: string
          estado?: string
          fecha_entrega?: string | null
          id?: string
          item_id: string
          observaciones?: string | null
          registrado_por?: string | null
          updated_at?: string
        }
        Update: {
          comprobante_impreso?: boolean
          comprobante_impreso_at?: string | null
          created_at?: string
          detalle?: string | null
          empleado_id?: string
          estado?: string
          fecha_entrega?: string | null
          id?: string
          item_id?: string
          observaciones?: string | null
          registrado_por?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entregas_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "entregas_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entregas_empleado_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      entregas_items: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          id: string
          nombre: string
          orden: number
          plantilla_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre: string
          orden?: number
          plantilla_id?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre?: string
          orden?: number
          plantilla_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entregas_items_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "plantillas_elementos"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas: {
        Row: {
          candidato_id: string
          creado_por: string | null
          created_at: string
          direccion: string | null
          estado: Database["public"]["Enums"]["entrevista_estado"]
          fecha: string
          hora_fin: string
          hora_inicio: string
          id: string
          notas: string | null
          puesto_id: string | null
          reservado_at: string | null
          slot_id: string | null
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          candidato_id: string
          creado_por?: string | null
          created_at?: string
          direccion?: string | null
          estado?: Database["public"]["Enums"]["entrevista_estado"]
          fecha: string
          hora_fin: string
          hora_inicio: string
          id?: string
          notas?: string | null
          puesto_id?: string | null
          reservado_at?: string | null
          slot_id?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          candidato_id?: string
          creado_por?: string | null
          created_at?: string
          direccion?: string | null
          estado?: Database["public"]["Enums"]["entrevista_estado"]
          fecha?: string
          hora_fin?: string
          hora_inicio?: string
          id?: string
          notas?: string | null
          puesto_id?: string | null
          reservado_at?: string | null
          slot_id?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "reclutamiento_puestos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_config: {
        Row: {
          activo: boolean
          created_at: string
          direccion: string | null
          duracion_minutos: number
          id: string
          mensaje_whatsapp: string | null
          nombre: string
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          direccion?: string | null
          duracion_minutos?: number
          id?: string
          mensaje_whatsapp?: string | null
          nombre?: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          direccion?: string | null
          duracion_minutos?: number
          id?: string
          mensaje_whatsapp?: string | null
          nombre?: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_config_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_disponibilidad: {
        Row: {
          activo: boolean
          config_id: string
          created_at: string
          dia_semana: number
          hora_fin: string
          hora_inicio: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          config_id: string
          created_at?: string
          dia_semana: number
          hora_fin: string
          hora_inicio: string
          id?: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          config_id?: string
          created_at?: string
          dia_semana?: number
          hora_fin?: string
          hora_inicio?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_disponibilidad_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_config"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_excepciones: {
        Row: {
          config_id: string
          created_at: string
          fecha: string
          hora_fin: string | null
          hora_inicio: string | null
          id: string
          motivo: string | null
          tipo: Database["public"]["Enums"]["disponibilidad_excepcion_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_id: string
          created_at?: string
          fecha: string
          hora_fin?: string | null
          hora_inicio?: string | null
          id?: string
          motivo?: string | null
          tipo: Database["public"]["Enums"]["disponibilidad_excepcion_tipo"]
          updated_at?: string
        }
        Update: {
          config_id?: string
          created_at?: string
          fecha?: string
          hora_fin?: string | null
          hora_inicio?: string | null
          id?: string
          motivo?: string | null
          tipo?: Database["public"]["Enums"]["disponibilidad_excepcion_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_excepciones_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_config"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_invitaciones: {
        Row: {
          booked_at: string | null
          candidato_id: string | null
          config_id: string | null
          creado_por: string | null
          created_at: string
          entrevista_id: string | null
          estado: string
          etiqueta: string | null
          expira_at: string
          id: string
          invited_at: string
          tipo: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booked_at?: string | null
          candidato_id?: string | null
          config_id?: string | null
          creado_por?: string | null
          created_at?: string
          entrevista_id?: string | null
          estado?: string
          etiqueta?: string | null
          expira_at?: string
          id?: string
          invited_at?: string
          tipo?: string
          token: string
          updated_at?: string
        }
        Update: {
          booked_at?: string | null
          candidato_id?: string | null
          config_id?: string | null
          creado_por?: string | null
          created_at?: string
          entrevista_id?: string | null
          estado?: string
          etiqueta?: string | null
          expira_at?: string
          id?: string
          invited_at?: string
          tipo?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_invitaciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_invitaciones_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_config"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_invitaciones_entrevista_id_fkey"
            columns: ["entrevista_id"]
            isOneToOne: false
            referencedRelation: "entrevistas"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_slots: {
        Row: {
          config_id: string
          created_at: string
          entrevista_id: string | null
          estado: Database["public"]["Enums"]["slot_estado"]
          fecha: string
          hora_fin: string
          hora_inicio: string
          id: string
          updated_at: string
          uso: string
        }
        ComputedFields: never
        Insert: {
          config_id: string
          created_at?: string
          entrevista_id?: string | null
          estado?: Database["public"]["Enums"]["slot_estado"]
          fecha: string
          hora_fin: string
          hora_inicio: string
          id?: string
          updated_at?: string
          uso?: string
        }
        Update: {
          config_id?: string
          created_at?: string
          entrevista_id?: string | null
          estado?: Database["public"]["Enums"]["slot_estado"]
          fecha?: string
          hora_fin?: string
          hora_inicio?: string
          id?: string
          updated_at?: string
          uso?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_slots_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "entrevistas_config"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_slot_entrevista"
            columns: ["entrevista_id"]
            isOneToOne: false
            referencedRelation: "entrevistas"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluaciones_capacitacion: {
        Row: {
          activa: boolean
          capacitacion_id: string
          created_at: string
          descripcion: string | null
          id: string
          intentos_maximos: number
          puntaje_minimo: number
          tiempo_limite: number | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          capacitacion_id: string
          created_at?: string
          descripcion?: string | null
          id?: string
          intentos_maximos?: number
          puntaje_minimo?: number
          tiempo_limite?: number | null
          titulo: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          capacitacion_id?: string
          created_at?: string
          descripcion?: string | null
          id?: string
          intentos_maximos?: number
          puntaje_minimo?: number
          tiempo_limite?: number | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      evaluaciones_conceptos: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          id: string
          nombre: string
          orden: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre: string
          orden?: number
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre?: string
          orden?: number
          updated_at?: string
        }
        Relationships: []
      }
      evaluaciones_detalles: {
        Row: {
          comentario: string | null
          concepto_id: string
          created_at: string
          evaluacion_id: string
          id: string
          puntuacion: number
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          concepto_id: string
          created_at?: string
          evaluacion_id: string
          id?: string
          puntuacion: number
        }
        Update: {
          comentario?: string | null
          concepto_id?: string
          created_at?: string
          evaluacion_id?: string
          id?: string
          puntuacion?: number
        }
        Relationships: [
          {
            foreignKeyName: "evaluaciones_detalles_concepto_id_fkey"
            columns: ["concepto_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones_conceptos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_detalles_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones_mensuales"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluaciones_mensuales: {
        Row: {
          anio: number
          created_at: string
          empleado_id: string
          estado: string
          evaluador_id: string
          fecha_completada: string | null
          id: string
          mes: number
          observaciones: string | null
          puntuacion_promedio: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anio: number
          created_at?: string
          empleado_id: string
          estado?: string
          evaluador_id: string
          fecha_completada?: string | null
          id?: string
          mes: number
          observaciones?: string | null
          puntuacion_promedio?: number | null
          updated_at?: string
        }
        Update: {
          anio?: number
          created_at?: string
          empleado_id?: string
          estado?: string
          evaluador_id?: string
          fecha_completada?: string | null
          id?: string
          mes?: number
          observaciones?: string | null
          puntuacion_promedio?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluaciones_mensuales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_evaluador_id_fkey"
            columns: ["evaluador_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_evaluador_id_fkey"
            columns: ["evaluador_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_evaluador_id_fkey"
            columns: ["evaluador_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_mensuales_evaluador_id_fkey"
            columns: ["evaluador_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      facial_auth_rate_limit: {
        Row: {
          attempt_count: number
          blocked_until: string | null
          created_at: string
          id: string
          ip_address: unknown
          last_attempt: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          blocked_until?: string | null
          created_at?: string
          id?: string
          ip_address: unknown
          last_attempt?: string
          window_start?: string
        }
        Update: {
          attempt_count?: number
          blocked_until?: string | null
          created_at?: string
          id?: string
          ip_address?: unknown
          last_attempt?: string
          window_start?: string
        }
        Relationships: []
      }
      facial_photo_uploads: {
        Row: {
          comentarios: string | null
          created_at: string
          empleado_id: string
          estado: string
          fecha_revision: string | null
          id: string
          photo_url: string
          revisado_por: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comentarios?: string | null
          created_at?: string
          empleado_id: string
          estado?: string
          fecha_revision?: string | null
          id?: string
          photo_url: string
          revisado_por?: string | null
          updated_at?: string
        }
        Update: {
          comentarios?: string | null
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha_revision?: string | null
          id?: string
          photo_url?: string
          revisado_por?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facial_photo_uploads_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_revisado_por_fkey"
            columns: ["revisado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_revisado_por_fkey"
            columns: ["revisado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_revisado_por_fkey"
            columns: ["revisado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_photo_uploads_revisado_por_fkey"
            columns: ["revisado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      facial_recognition_config: {
        Row: {
          data_type: string | null
          description: string | null
          id: string
          key: string
          updated_at: string | null
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          data_type?: string | null
          description?: string | null
          id?: string
          key: string
          updated_at?: string | null
          updated_by?: string | null
          value: string
        }
        Update: {
          data_type?: string | null
          description?: string | null
          id?: string
          key?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      facial_recognition_logs: {
        Row: {
          confidence_score: number | null
          created_at: string
          descriptor_valid: boolean | null
          empleado_id: string | null
          error_message: string | null
          event_type: string
          id: string
          ip_address: unknown
          metadata: Json | null
          success: boolean
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          confidence_score?: number | null
          created_at?: string
          descriptor_valid?: boolean | null
          empleado_id?: string | null
          error_message?: string | null
          event_type: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          confidence_score?: number | null
          created_at?: string
          descriptor_valid?: boolean | null
          empleado_id?: string | null
          error_message?: string | null
          event_type?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facial_recognition_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_recognition_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_recognition_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facial_recognition_logs_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      facturacion_sucursal: {
        Row: {
          canal: string | null
          cantidad_tickets: number | null
          created_at: string | null
          fecha: string
          id: string
          iva: number | null
          monto_neto: number
          periodo_id: string
          sucursal_id: string
          total: number
        }
        ComputedFields: never
        Insert: {
          canal?: string | null
          cantidad_tickets?: number | null
          created_at?: string | null
          fecha: string
          id?: string
          iva?: number | null
          monto_neto: number
          periodo_id: string
          sucursal_id: string
          total: number
        }
        Update: {
          canal?: string | null
          cantidad_tickets?: number | null
          created_at?: string | null
          fecha?: string
          id?: string
          iva?: number | null
          monto_neto?: number
          periodo_id?: string
          sucursal_id?: string
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "facturacion_sucursal_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facturacion_sucursal_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      feriado_empleados_asignados: {
        Row: {
          asignado_por: string | null
          created_at: string
          empleado_id: string
          feriado_id: string
          id: string
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          asignado_por?: string | null
          created_at?: string
          empleado_id: string
          feriado_id: string
          id?: string
          sucursal_id: string
        }
        Update: {
          asignado_por?: string | null
          created_at?: string
          empleado_id?: string
          feriado_id?: string
          id?: string
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feriado_empleados_asignados_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_feriado_id_fkey"
            columns: ["feriado_id"]
            isOneToOne: false
            referencedRelation: "dias_feriados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feriado_empleados_asignados_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      fichado_configuracion: {
        Row: {
          clave: string
          descripcion: string | null
          id: string
          tipo: string | null
          updated_at: string | null
          updated_by: string | null
          valor: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          descripcion?: string | null
          id?: string
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor: string
        }
        Update: {
          clave?: string
          descripcion?: string | null
          id?: string
          tipo?: string | null
          updated_at?: string | null
          updated_by?: string | null
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "fichado_configuracion_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichado_configuracion_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichado_configuracion_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichado_configuracion_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      fichado_turnos: {
        Row: {
          activo: boolean | null
          created_at: string | null
          dias_semana: number[] | null
          duracion_pausa_minutos: number | null
          hora_entrada: string
          hora_pausa_fin: string | null
          hora_pausa_inicio: string | null
          hora_salida: string
          horarios_por_dia: Json | null
          id: string
          nombre: string
          permite_extras: boolean | null
          redondeo_minutos: number | null
          sucursal_id: string | null
          tipo: Database["public"]["Enums"]["turno_tipo"] | null
          tolerancia_entrada_minutos: number | null
          tolerancia_salida_minutos: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string | null
          dias_semana?: number[] | null
          duracion_pausa_minutos?: number | null
          hora_entrada: string
          hora_pausa_fin?: string | null
          hora_pausa_inicio?: string | null
          hora_salida: string
          horarios_por_dia?: Json | null
          id?: string
          nombre: string
          permite_extras?: boolean | null
          redondeo_minutos?: number | null
          sucursal_id?: string | null
          tipo?: Database["public"]["Enums"]["turno_tipo"] | null
          tolerancia_entrada_minutos?: number | null
          tolerancia_salida_minutos?: number | null
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          created_at?: string | null
          dias_semana?: number[] | null
          duracion_pausa_minutos?: number | null
          hora_entrada?: string
          hora_pausa_fin?: string | null
          hora_pausa_inicio?: string | null
          hora_salida?: string
          horarios_por_dia?: Json | null
          id?: string
          nombre?: string
          permite_extras?: boolean | null
          redondeo_minutos?: number | null
          sucursal_id?: string | null
          tipo?: Database["public"]["Enums"]["turno_tipo"] | null
          tolerancia_entrada_minutos?: number | null
          tolerancia_salida_minutos?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichado_turnos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      fichado_ubicaciones: {
        Row: {
          activa: boolean | null
          centro_costo_id: string | null
          created_at: string | null
          direccion: string | null
          id: string
          ip_whitelist: string[] | null
          latitud: number | null
          longitud: number | null
          nombre: string
          radio_metros: number | null
          sucursal_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          centro_costo_id?: string | null
          created_at?: string | null
          direccion?: string | null
          id?: string
          ip_whitelist?: string[] | null
          latitud?: number | null
          longitud?: number | null
          nombre: string
          radio_metros?: number | null
          sucursal_id?: string | null
          updated_at?: string | null
        }
        Update: {
          activa?: boolean | null
          centro_costo_id?: string | null
          created_at?: string | null
          direccion?: string | null
          id?: string
          ip_whitelist?: string[] | null
          latitud?: number | null
          longitud?: number | null
          nombre?: string
          radio_metros?: number | null
          sucursal_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichado_ubicaciones_centro_costo_id_fkey"
            columns: ["centro_costo_id"]
            isOneToOne: false
            referencedRelation: "centros_costo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichado_ubicaciones_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      fichaje_auditoria: {
        Row: {
          accion: string
          datos_anteriores: Json | null
          datos_nuevos: Json | null
          id: string
          ip_address: unknown
          registro_id: string
          tabla_afectada: string
          timestamp_accion: string | null
          user_agent: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          accion: string
          datos_anteriores?: Json | null
          datos_nuevos?: Json | null
          id?: string
          ip_address?: unknown
          registro_id: string
          tabla_afectada: string
          timestamp_accion?: string | null
          user_agent?: string | null
          usuario_id?: string | null
        }
        Update: {
          accion?: string
          datos_anteriores?: Json | null
          datos_nuevos?: Json | null
          id?: string
          ip_address?: unknown
          registro_id?: string
          tabla_afectada?: string
          timestamp_accion?: string | null
          user_agent?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichaje_auditoria_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_auditoria_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_auditoria_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_auditoria_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      fichaje_incidencias: {
        Row: {
          aprobado_por: string | null
          comentarios_aprobador: string | null
          created_at: string | null
          descripcion: string
          documentos_adjuntos: string[] | null
          empleado_id: string | null
          estado: Database["public"]["Enums"]["incidencia_estado"] | null
          fecha_aprobacion: string | null
          fecha_incidencia: string
          fichaje_id: string | null
          hora_propuesta: string | null
          id: string
          tipo: Database["public"]["Enums"]["incidencia_tipo"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          aprobado_por?: string | null
          comentarios_aprobador?: string | null
          created_at?: string | null
          descripcion: string
          documentos_adjuntos?: string[] | null
          empleado_id?: string | null
          estado?: Database["public"]["Enums"]["incidencia_estado"] | null
          fecha_aprobacion?: string | null
          fecha_incidencia: string
          fichaje_id?: string | null
          hora_propuesta?: string | null
          id?: string
          tipo: Database["public"]["Enums"]["incidencia_tipo"]
          updated_at?: string | null
        }
        Update: {
          aprobado_por?: string | null
          comentarios_aprobador?: string | null
          created_at?: string | null
          descripcion?: string
          documentos_adjuntos?: string[] | null
          empleado_id?: string | null
          estado?: Database["public"]["Enums"]["incidencia_estado"] | null
          fecha_aprobacion?: string | null
          fecha_incidencia?: string
          fichaje_id?: string | null
          hora_propuesta?: string | null
          id?: string
          tipo?: Database["public"]["Enums"]["incidencia_tipo"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichaje_incidencias_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichaje_incidencias_fichaje_id_fkey"
            columns: ["fichaje_id"]
            isOneToOne: false
            referencedRelation: "fichajes"
            referencedColumns: ["id"]
          },
        ]
      }
      fichajes: {
        Row: {
          confianza_facial: number | null
          created_at: string | null
          datos_adicionales: Json | null
          empleado_id: string | null
          estado: Database["public"]["Enums"]["fichaje_estado"] | null
          id: string
          ip_address: unknown
          latitud: number | null
          longitud: number | null
          metodo: Database["public"]["Enums"]["fichaje_metodo"] | null
          observaciones: string | null
          sincronizado: boolean | null
          timestamp_aplicado: string | null
          timestamp_real: string
          timestamp_teorico: string | null
          tipo: Database["public"]["Enums"]["fichaje_tipo"]
          ubicacion_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          confianza_facial?: number | null
          created_at?: string | null
          datos_adicionales?: Json | null
          empleado_id?: string | null
          estado?: Database["public"]["Enums"]["fichaje_estado"] | null
          id?: string
          ip_address?: unknown
          latitud?: number | null
          longitud?: number | null
          metodo?: Database["public"]["Enums"]["fichaje_metodo"] | null
          observaciones?: string | null
          sincronizado?: boolean | null
          timestamp_aplicado?: string | null
          timestamp_real: string
          timestamp_teorico?: string | null
          tipo: Database["public"]["Enums"]["fichaje_tipo"]
          ubicacion_id?: string | null
          updated_at?: string | null
        }
        Update: {
          confianza_facial?: number | null
          created_at?: string | null
          datos_adicionales?: Json | null
          empleado_id?: string | null
          estado?: Database["public"]["Enums"]["fichaje_estado"] | null
          id?: string
          ip_address?: unknown
          latitud?: number | null
          longitud?: number | null
          metodo?: Database["public"]["Enums"]["fichaje_metodo"] | null
          observaciones?: string | null
          sincronizado?: boolean | null
          timestamp_aplicado?: string | null
          timestamp_real?: string
          timestamp_teorico?: string | null
          tipo?: Database["public"]["Enums"]["fichaje_tipo"]
          ubicacion_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichajes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_ubicacion_id_fkey"
            columns: ["ubicacion_id"]
            isOneToOne: false
            referencedRelation: "fichado_ubicaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      fichajes_fotos_verificacion: {
        Row: {
          confianza_facial: number | null
          created_at: string
          empleado_id: string
          fichaje_id: string | null
          foto_storage_path: string
          foto_url: string
          id: string
          latitud: number | null
          longitud: number | null
          metodo_fichaje: string | null
          timestamp_captura: string
        }
        ComputedFields: never
        Insert: {
          confianza_facial?: number | null
          created_at?: string
          empleado_id: string
          fichaje_id?: string | null
          foto_storage_path: string
          foto_url: string
          id?: string
          latitud?: number | null
          longitud?: number | null
          metodo_fichaje?: string | null
          timestamp_captura?: string
        }
        Update: {
          confianza_facial?: number | null
          created_at?: string
          empleado_id?: string
          fichaje_id?: string | null
          foto_storage_path?: string
          foto_url?: string
          id?: string
          latitud?: number | null
          longitud?: number | null
          metodo_fichaje?: string | null
          timestamp_captura?: string
        }
        Relationships: [
          {
            foreignKeyName: "fichajes_fotos_verificacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_fotos_verificacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_fotos_verificacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_fotos_verificacion_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_fotos_verificacion_fichaje_id_fkey"
            columns: ["fichaje_id"]
            isOneToOne: false
            referencedRelation: "fichajes"
            referencedColumns: ["id"]
          },
        ]
      }
      fichajes_pausas_excedidas: {
        Row: {
          created_at: string | null
          duracion_minutos: number
          duracion_permitida_minutos: number
          empleado_id: string
          fecha_fichaje: string
          hora_fin_pausa: string
          hora_inicio_pausa: string
          id: string
          justificado: boolean | null
          minutos_exceso: number
          observaciones: string | null
          turno_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duracion_minutos: number
          duracion_permitida_minutos: number
          empleado_id: string
          fecha_fichaje: string
          hora_fin_pausa: string
          hora_inicio_pausa: string
          id?: string
          justificado?: boolean | null
          minutos_exceso: number
          observaciones?: string | null
          turno_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          duracion_minutos?: number
          duracion_permitida_minutos?: number
          empleado_id?: string
          fecha_fichaje?: string
          hora_fin_pausa?: string
          hora_inicio_pausa?: string
          id?: string
          justificado?: boolean | null
          minutos_exceso?: number
          observaciones?: string | null
          turno_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fichajes_pausas_excedidas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_pausas_excedidas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_pausas_excedidas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_pausas_excedidas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fichajes_pausas_excedidas_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: false
            referencedRelation: "fichado_turnos"
            referencedColumns: ["id"]
          },
        ]
      }
      fichajes_tardios: {
        Row: {
          created_at: string
          empleado_id: string
          fecha_fichaje: string
          hora_programada: string
          hora_real: string
          id: string
          justificado: boolean | null
          minutos_retraso: number
          observaciones: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          fecha_fichaje: string
          hora_programada: string
          hora_real: string
          id?: string
          justificado?: boolean | null
          minutos_retraso: number
          observaciones?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          fecha_fichaje?: string
          hora_programada?: string
          hora_real?: string
          id?: string
          justificado?: boolean | null
          minutos_retraso?: number
          observaciones?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_fichajes_tardios_empleado"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_fichajes_tardios_empleado"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_fichajes_tardios_empleado"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_fichajes_tardios_empleado"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      gastos_sucursal: {
        Row: {
          categoria: string
          centro_costo_id: string | null
          comprobante_url: string | null
          created_at: string | null
          descripcion: string | null
          fecha: string
          id: string
          impuestos: number | null
          monto_neto: number
          monto_total: number
          periodo_id: string
          proveedor: string | null
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          centro_costo_id?: string | null
          comprobante_url?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha: string
          id?: string
          impuestos?: number | null
          monto_neto: number
          monto_total: number
          periodo_id: string
          proveedor?: string | null
          sucursal_id: string
        }
        Update: {
          categoria?: string
          centro_costo_id?: string | null
          comprobante_url?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha?: string
          id?: string
          impuestos?: number | null
          monto_neto?: number
          monto_total?: number
          periodo_id?: string
          proveedor?: string | null
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gastos_sucursal_centro_costo_id_fkey"
            columns: ["centro_costo_id"]
            isOneToOne: false
            referencedRelation: "centros_costo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gastos_sucursal_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gastos_sucursal_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      gondolas: {
        Row: {
          brand: string | null
          category: string
          created_at: string | null
          end_date: string | null
          id: string
          image_url: string | null
          notes: string | null
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          section: string
          status: string
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category: string
          created_at?: string | null
          end_date?: string | null
          id: string
          image_url?: string | null
          notes?: string | null
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          section: string
          status: string
          type: string
          updated_at?: string | null
        }
        Update: {
          brand?: string | null
          category?: string
          created_at?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          notes?: string | null
          position_height?: number
          position_width?: number
          position_x?: number
          position_y?: number
          section?: string
          status?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      gondolas_display: {
        Row: {
          display_category: string | null
          id: string
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          section: string
          status: string
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          display_category?: string | null
          id: string
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          section: string
          status: string
          type: string
          updated_at?: string | null
        }
        Update: {
          display_category?: string | null
          id?: string
          position_height?: number
          position_width?: number
          position_x?: number
          position_y?: number
          section?: string
          status?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      gondolas_v2: {
        Row: {
          brand: string | null
          category: string
          created_at: string | null
          end_date: string | null
          id: string
          image_url: string | null
          notes: string | null
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          rotation: number
          section: string
          status: string
          sucursal_id: string | null
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category: string
          created_at?: string | null
          end_date?: string | null
          id: string
          image_url?: string | null
          notes?: string | null
          position_height: number
          position_width: number
          position_x: number
          position_y: number
          rotation?: number
          section: string
          status: string
          sucursal_id?: string | null
          type: string
          updated_at?: string | null
        }
        Update: {
          brand?: string | null
          category?: string
          created_at?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          notes?: string | null
          position_height?: number
          position_width?: number
          position_x?: number
          position_y?: number
          rotation?: number
          section?: string
          status?: string
          sucursal_id?: string | null
          type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gondolas_v2_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      graphic_elements: {
        Row: {
          color: string | null
          created_at: string
          fill_color: string | null
          font_family: string | null
          font_size: number | null
          font_style: string | null
          font_weight: string | null
          height: number | null
          id: string
          is_visible: boolean | null
          opacity: number | null
          position_x: number
          position_y: number
          rotation: number | null
          stroke_color: string | null
          stroke_width: number | null
          text_align: string | null
          text_content: string | null
          text_decoration: string | null
          type: string
          updated_at: string
          width: number | null
          z_index: number | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          fill_color?: string | null
          font_family?: string | null
          font_size?: number | null
          font_style?: string | null
          font_weight?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          opacity?: number | null
          position_x: number
          position_y: number
          rotation?: number | null
          stroke_color?: string | null
          stroke_width?: number | null
          text_align?: string | null
          text_content?: string | null
          text_decoration?: string | null
          type: string
          updated_at?: string
          width?: number | null
          z_index?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string
          fill_color?: string | null
          font_family?: string | null
          font_size?: number | null
          font_style?: string | null
          font_weight?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          opacity?: number | null
          position_x?: number
          position_y?: number
          rotation?: number | null
          stroke_color?: string | null
          stroke_width?: number | null
          text_align?: string | null
          text_content?: string | null
          text_decoration?: string | null
          type?: string
          updated_at?: string
          width?: number | null
          z_index?: number | null
        }
        Relationships: []
      }
      graphic_elements_v2: {
        Row: {
          color: string | null
          created_at: string
          fill_color: string | null
          font_family: string | null
          font_size: number | null
          font_style: string | null
          font_weight: string | null
          height: number | null
          id: string
          is_visible: boolean | null
          opacity: number | null
          position_x: number
          position_y: number
          rotation: number | null
          stroke_color: string | null
          stroke_width: number | null
          text_align: string | null
          text_content: string | null
          text_decoration: string | null
          type: string
          updated_at: string
          width: number | null
          z_index: number | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          fill_color?: string | null
          font_family?: string | null
          font_size?: number | null
          font_style?: string | null
          font_weight?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          opacity?: number | null
          position_x: number
          position_y: number
          rotation?: number | null
          stroke_color?: string | null
          stroke_width?: number | null
          text_align?: string | null
          text_content?: string | null
          text_decoration?: string | null
          type: string
          updated_at?: string
          width?: number | null
          z_index?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string
          fill_color?: string | null
          font_family?: string | null
          font_size?: number | null
          font_style?: string | null
          font_weight?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          opacity?: number | null
          position_x?: number
          position_y?: number
          rotation?: number | null
          stroke_color?: string | null
          stroke_width?: number | null
          text_align?: string | null
          text_content?: string | null
          text_decoration?: string | null
          type?: string
          updated_at?: string
          width?: number | null
          z_index?: number | null
        }
        Relationships: []
      }
      grupos: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          lider_id: string | null
          nombre: string
          sucursal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          lider_id?: string | null
          nombre: string
          sucursal_id: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          lider_id?: string | null
          nombre?: string
          sucursal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_grupos_lider"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_grupos_lider"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_grupos_lider"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_grupos_lider"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grupos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_empleados: {
        Row: {
          color: string | null
          compartido: boolean
          created_at: string
          created_by: string | null
          descripcion: string | null
          empleado_ids: string[] | null
          filtros: Json | null
          id: string
          modulos_sugeridos: string[] | null
          nombre: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          compartido?: boolean
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          empleado_ids?: string[] | null
          filtros?: Json | null
          id?: string
          modulos_sugeridos?: string[] | null
          nombre: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          compartido?: boolean
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          empleado_ids?: string[] | null
          filtros?: Json | null
          id?: string
          modulos_sugeridos?: string[] | null
          nombre?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      h2_aprobaciones: {
        Row: {
          created_at: string
          decision: string
          id: string
          observaciones: string | null
          plan_id: string
          usuario_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decision: string
          id?: string
          observaciones?: string | null
          plan_id: string
          usuario_id: string
          version: number
        }
        Update: {
          created_at?: string
          decision?: string
          id?: string
          observaciones?: string | null
          plan_id?: string
          usuario_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "h2_aprobaciones_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "h2_planes"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_config: {
        Row: {
          clave: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          clave: string
          updated_at?: string
          valor: number
        }
        Update: {
          clave?: string
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      h2_historial: {
        Row: {
          accion: string
          created_at: string
          detalle: Json | null
          id: string
          motivo: string | null
          plan_id: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          accion: string
          created_at?: string
          detalle?: Json | null
          id?: string
          motivo?: string | null
          plan_id?: string | null
          usuario_id?: string | null
        }
        Update: {
          accion?: string
          created_at?: string
          detalle?: Json | null
          id?: string
          motivo?: string | null
          plan_id?: string | null
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "h2_historial_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "h2_planes"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_planes: {
        Row: {
          creado_por: string | null
          created_at: string
          estado: string
          excepcion_motivo: string | null
          id: string
          motivo_version: string | null
          plan_anterior_id: string | null
          publicado_at: string | null
          publicado_por: string | null
          semana_inicio: string
          sucursal_id: string
          updated_at: string
          version: number
          vigente: boolean
        }
        ComputedFields: never
        Insert: {
          creado_por?: string | null
          created_at?: string
          estado?: string
          excepcion_motivo?: string | null
          id?: string
          motivo_version?: string | null
          plan_anterior_id?: string | null
          publicado_at?: string | null
          publicado_por?: string | null
          semana_inicio: string
          sucursal_id: string
          updated_at?: string
          version?: number
          vigente?: boolean
        }
        Update: {
          creado_por?: string | null
          created_at?: string
          estado?: string
          excepcion_motivo?: string | null
          id?: string
          motivo_version?: string | null
          plan_anterior_id?: string | null
          publicado_at?: string | null
          publicado_por?: string | null
          semana_inicio?: string
          sucursal_id?: string
          updated_at?: string
          version?: number
          vigente?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "h2_planes_plan_anterior_id_fkey"
            columns: ["plan_anterior_id"]
            isOneToOne: false
            referencedRelation: "h2_planes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_planes_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_plantilla_items: {
        Row: {
          created_at: string
          descanso_inicio: string | null
          dia_semana: number
          empleado_id: string
          hora_entrada: string
          hora_salida: string
          id: string
          plantilla_id: string
          puesto_id: string | null
          semana_n: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descanso_inicio?: string | null
          dia_semana: number
          empleado_id: string
          hora_entrada: string
          hora_salida: string
          id?: string
          plantilla_id: string
          puesto_id?: string | null
          semana_n?: number
        }
        Update: {
          created_at?: string
          descanso_inicio?: string | null
          dia_semana?: number
          empleado_id?: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          plantilla_id?: string
          puesto_id?: string | null
          semana_n?: number
        }
        Relationships: [
          {
            foreignKeyName: "h2_plantilla_items_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_plantilla_items_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_plantilla_items_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_plantilla_items_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_plantilla_items_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "h2_plantillas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_plantilla_items_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_plantillas: {
        Row: {
          activa: boolean
          created_at: string
          id: string
          nombre: string
          semanas: number
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          created_at?: string
          id?: string
          nombre: string
          semanas?: number
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          activa?: boolean
          created_at?: string
          id?: string
          nombre?: string
          semanas?: number
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "h2_plantillas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_reglas_cobertura: {
        Row: {
          created_at: string
          critico: boolean
          desde: string
          dia_semana: number
          hasta: string
          id: string
          minimo: number
          puesto_id: string
          sucursal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critico?: boolean
          desde: string
          dia_semana: number
          hasta: string
          id?: string
          minimo?: number
          puesto_id: string
          sucursal_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          critico?: boolean
          desde?: string
          dia_semana?: number
          hasta?: string
          id?: string
          minimo?: number
          puesto_id?: string
          sucursal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "h2_reglas_cobertura_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_reglas_cobertura_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      h2_turnos: {
        Row: {
          created_at: string
          descanso_fin: string | null
          descanso_inicio: string | null
          empleado_id: string
          fecha: string
          hora_entrada: string
          hora_salida: string
          id: string
          observaciones: string | null
          plan_id: string
          puesto_id: string | null
          sucursal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descanso_fin?: string | null
          descanso_inicio?: string | null
          empleado_id: string
          fecha: string
          hora_entrada: string
          hora_salida: string
          id?: string
          observaciones?: string | null
          plan_id: string
          puesto_id?: string | null
          sucursal_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descanso_fin?: string | null
          descanso_inicio?: string | null
          empleado_id?: string
          fecha?: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          observaciones?: string | null
          plan_id?: string
          puesto_id?: string | null
          sucursal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "h2_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "h2_planes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "h2_turnos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      horarios_excepcionales: {
        Row: {
          aprobado_por: string | null
          creado_por: string | null
          created_at: string
          empleado_id: string
          estado: string
          fecha: string
          hora_entrada: string | null
          hora_salida: string | null
          id: string
          motivo: string
          observaciones: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aprobado_por?: string | null
          creado_por?: string | null
          created_at?: string
          empleado_id: string
          estado?: string
          fecha: string
          hora_entrada?: string | null
          hora_salida?: string | null
          id?: string
          motivo: string
          observaciones?: string | null
          updated_at?: string
        }
        Update: {
          aprobado_por?: string | null
          creado_por?: string | null
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha?: string
          hora_entrada?: string | null
          hora_salida?: string | null
          id?: string
          motivo?: string
          observaciones?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "horarios_excepcionales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horarios_excepcionales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      horas_trabajadas_registro: {
        Row: {
          ausente: boolean | null
          created_at: string
          empleado_id: string
          es_domingo: boolean | null
          es_feriado: boolean | null
          fecha: string
          fichaje_entrada_id: string | null
          fichaje_salida_id: string | null
          hora_entrada_real: string | null
          hora_entrada_teorica: string | null
          hora_salida_real: string | null
          hora_salida_teorica: string | null
          horas_extras_100: number | null
          horas_extras_50: number | null
          horas_teoricas: number | null
          horas_trabajadas: number | null
          id: string
          justificado: boolean | null
          minutos_pausa: number | null
          minutos_tarde: number | null
          observaciones: string | null
          periodo: string
          tipo_ausencia: string | null
          turno_id: string | null
        }
        ComputedFields: never
        Insert: {
          ausente?: boolean | null
          created_at?: string
          empleado_id: string
          es_domingo?: boolean | null
          es_feriado?: boolean | null
          fecha: string
          fichaje_entrada_id?: string | null
          fichaje_salida_id?: string | null
          hora_entrada_real?: string | null
          hora_entrada_teorica?: string | null
          hora_salida_real?: string | null
          hora_salida_teorica?: string | null
          horas_extras_100?: number | null
          horas_extras_50?: number | null
          horas_teoricas?: number | null
          horas_trabajadas?: number | null
          id?: string
          justificado?: boolean | null
          minutos_pausa?: number | null
          minutos_tarde?: number | null
          observaciones?: string | null
          periodo: string
          tipo_ausencia?: string | null
          turno_id?: string | null
        }
        Update: {
          ausente?: boolean | null
          created_at?: string
          empleado_id?: string
          es_domingo?: boolean | null
          es_feriado?: boolean | null
          fecha?: string
          fichaje_entrada_id?: string | null
          fichaje_salida_id?: string | null
          hora_entrada_real?: string | null
          hora_entrada_teorica?: string | null
          hora_salida_real?: string | null
          hora_salida_teorica?: string | null
          horas_extras_100?: number | null
          horas_extras_50?: number | null
          horas_teoricas?: number | null
          horas_trabajadas?: number | null
          id?: string
          justificado?: boolean | null
          minutos_pausa?: number | null
          minutos_tarde?: number | null
          observaciones?: string | null
          periodo?: string
          tipo_ausencia?: string | null
          turno_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "horas_trabajadas_registro_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_fichaje_entrada_id_fkey"
            columns: ["fichaje_entrada_id"]
            isOneToOne: false
            referencedRelation: "fichajes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_fichaje_salida_id_fkey"
            columns: ["fichaje_salida_id"]
            isOneToOne: false
            referencedRelation: "fichajes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horas_trabajadas_registro_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: false
            referencedRelation: "fichado_turnos"
            referencedColumns: ["id"]
          },
        ]
      }
      imagenes_cumpleanos: {
        Row: {
          created_at: string | null
          empleado_id: string
          fecha_generacion: string | null
          id: string
          imagen_url: string
          nombre_completo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          empleado_id: string
          fecha_generacion?: string | null
          id?: string
          imagen_url: string
          nombre_completo: string
        }
        Update: {
          created_at?: string | null
          empleado_id?: string
          fecha_generacion?: string | null
          id?: string
          imagen_url?: string
          nombre_completo?: string
        }
        Relationships: [
          {
            foreignKeyName: "imagenes_cumpleanos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "imagenes_cumpleanos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "imagenes_cumpleanos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "imagenes_cumpleanos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: true
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      importacion_f931: {
        Row: {
          archivo_origen: string | null
          created_at: string | null
          cuil: string
          datos_importados: NonNullable<Json>
          diferencias: Json | null
          empleado_id: string | null
          errores: string[] | null
          estado: string | null
          id: string
          periodo_id: string
          validado: boolean | null
        }
        ComputedFields: never
        Insert: {
          archivo_origen?: string | null
          created_at?: string | null
          cuil: string
          datos_importados: NonNullable<Json>
          diferencias?: Json | null
          empleado_id?: string | null
          errores?: string[] | null
          estado?: string | null
          id?: string
          periodo_id: string
          validado?: boolean | null
        }
        Update: {
          archivo_origen?: string | null
          created_at?: string | null
          cuil?: string
          datos_importados?: NonNullable<Json>
          diferencias?: Json | null
          empleado_id?: string | null
          errores?: string[] | null
          estado?: string | null
          id?: string
          periodo_id?: string
          validado?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "importacion_f931_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "importacion_f931_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "importacion_f931_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "importacion_f931_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "importacion_f931_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
        ]
      }
      insignias: {
        Row: {
          activa: boolean
          created_at: string
          criterio: NonNullable<Json>
          descripcion: string | null
          icono: string | null
          id: string
          nombre: string
          puntos_valor: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          created_at?: string
          criterio: NonNullable<Json>
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre: string
          puntos_valor?: number | null
          updated_at?: string
        }
        Update: {
          activa?: boolean
          created_at?: string
          criterio?: NonNullable<Json>
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre?: string
          puntos_valor?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      insignias_empleado: {
        Row: {
          created_at: string
          empleado_id: string
          fecha_otorgada: string
          id: string
          insignia_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          fecha_otorgada?: string
          id?: string
          insignia_id: string
        }
        Update: {
          created_at?: string
          empleado_id?: string
          fecha_otorgada?: string
          id?: string
          insignia_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insignias_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insignias_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insignias_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insignias_empleado_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insignias_empleado_insignia_id_fkey"
            columns: ["insignia_id"]
            isOneToOne: false
            referencedRelation: "insignias"
            referencedColumns: ["id"]
          },
        ]
      }
      instructivo_screenshots: {
        Row: {
          created_at: string
          descripcion: string | null
          id: string
          imagen_url: string | null
          orden: number | null
          seccion: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descripcion?: string | null
          id?: string
          imagen_url?: string | null
          orden?: number | null
          seccion: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          id?: string
          imagen_url?: string | null
          orden?: number | null
          seccion?: string
          updated_at?: string
        }
        Relationships: []
      }
      instructivos_editables: {
        Row: {
          actualizado_en: string
          actualizado_por: string | null
          created_at: string
          descripcion: string | null
          id: string
          secciones: NonNullable<Json>
          slug: string
          titulo: string
          version: number
        }
        ComputedFields: never
        Insert: {
          actualizado_en?: string
          actualizado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          secciones?: NonNullable<Json>
          slug: string
          titulo: string
          version?: number
        }
        Update: {
          actualizado_en?: string
          actualizado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          secciones?: NonNullable<Json>
          slug?: string
          titulo?: string
          version?: number
        }
        Relationships: []
      }
      insumos_actividad: {
        Row: {
          accion: string
          created_at: string
          detalle: string | null
          empleado_id: string | null
          fecha: string
          id: string
          sucursal_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accion: string
          created_at?: string
          detalle?: string | null
          empleado_id?: string | null
          fecha?: string
          id?: string
          sucursal_id?: string | null
          user_id?: string
        }
        Update: {
          accion?: string
          created_at?: string
          detalle?: string | null
          empleado_id?: string | null
          fecha?: string
          id?: string
          sucursal_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insumos_actividad_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      insumos_catalogo: {
        Row: {
          activo: boolean
          categoria: string
          created_at: string
          id: string
          nombre: string
          orden: number
          unidad: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          unidad?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          unidad?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      insumos_control: {
        Row: {
          cantidad: number | null
          cerrado_at: string | null
          cerrado_por: string | null
          control_nro: number
          created_at: string
          estado: string
          fecha: string
          id: string
          insumo_id: string
          necesita_reposicion: boolean
          observaciones: string | null
          registrado_por: string | null
          sucursal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cantidad?: number | null
          cerrado_at?: string | null
          cerrado_por?: string | null
          control_nro?: number
          created_at?: string
          estado?: string
          fecha?: string
          id?: string
          insumo_id: string
          necesita_reposicion?: boolean
          observaciones?: string | null
          registrado_por?: string | null
          sucursal_id: string
          updated_at?: string
        }
        Update: {
          cantidad?: number | null
          cerrado_at?: string | null
          cerrado_por?: string | null
          control_nro?: number
          created_at?: string
          estado?: string
          fecha?: string
          id?: string
          insumo_id?: string
          necesita_reposicion?: boolean
          observaciones?: string | null
          registrado_por?: string | null
          sucursal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insumos_control_insumo_id_fkey"
            columns: ["insumo_id"]
            isOneToOne: false
            referencedRelation: "insumos_catalogo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insumos_control_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insumos_control_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insumos_control_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insumos_control_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insumos_control_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      intentos_evaluacion: {
        Row: {
          aprobado: boolean
          created_at: string
          empleado_id: string
          evaluacion_id: string
          fecha_finalizacion: string | null
          fecha_inicio: string
          id: string
          porcentaje: number
          puntaje_obtenido: number
          puntaje_total: number
          respuestas: NonNullable<Json>
          tiempo_empleado: number | null
        }
        ComputedFields: never
        Insert: {
          aprobado: boolean
          created_at?: string
          empleado_id: string
          evaluacion_id: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id?: string
          porcentaje: number
          puntaje_obtenido: number
          puntaje_total: number
          respuestas: NonNullable<Json>
          tiempo_empleado?: number | null
        }
        Update: {
          aprobado?: boolean
          created_at?: string
          empleado_id?: string
          evaluacion_id?: string
          fecha_finalizacion?: string | null
          fecha_inicio?: string
          id?: string
          porcentaje?: number
          puntaje_obtenido?: number
          puntaje_total?: number
          respuestas?: NonNullable<Json>
          tiempo_empleado?: number | null
        }
        Relationships: []
      }
      justificaciones_asistencia: {
        Row: {
          categoria_id: string
          creado_por: string | null
          created_at: string
          empleado_id: string
          evento_ref_id: string | null
          fecha_evento: string
          id: string
          observacion: string | null
          tipo_evento: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          creado_por?: string | null
          created_at?: string
          empleado_id: string
          evento_ref_id?: string | null
          fecha_evento: string
          id?: string
          observacion?: string | null
          tipo_evento: string
          updated_at?: string
        }
        Update: {
          categoria_id?: string
          creado_por?: string | null
          created_at?: string
          empleado_id?: string
          evento_ref_id?: string | null
          fecha_evento?: string
          id?: string
          observacion?: string | null
          tipo_evento?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "justificaciones_asistencia_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias_justificacion_asistencia"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "justificaciones_asistencia_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "justificaciones_asistencia_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "justificaciones_asistencia_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "justificaciones_asistencia_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      kiosk_devices: {
        Row: {
          allowed_ips: unknown[]
          created_at: string | null
          device_name: string
          device_token: string
          id: string
          is_active: boolean | null
          last_used_at: string | null
          sucursal_id: string | null
        }
        ComputedFields: never
        Insert: {
          allowed_ips?: unknown[]
          created_at?: string | null
          device_name: string
          device_token: string
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          sucursal_id?: string | null
        }
        Update: {
          allowed_ips?: unknown[]
          created_at?: string | null
          device_name?: string
          device_token?: string
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          sucursal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kiosk_devices_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      kiosk_rate_limit: {
        Row: {
          empleado_id: string
          fichaje_count: number | null
          id: string
          last_fichaje: string
          window_start: string | null
        }
        ComputedFields: never
        Insert: {
          empleado_id: string
          fichaje_count?: number | null
          id?: string
          last_fichaje?: string
          window_start?: string | null
        }
        Update: {
          empleado_id?: string
          fichaje_count?: number | null
          id?: string
          last_fichaje?: string
          window_start?: string | null
        }
        Relationships: []
      }
      layout_viewport: {
        Row: {
          created_at: string
          height: number
          id: string
          is_active: boolean
          updated_at: string
          width: number
          x: number
          y: number
          zoom: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          height?: number
          id?: string
          is_active?: boolean
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zoom?: number
        }
        Update: {
          created_at?: string
          height?: number
          id?: string
          is_active?: boolean
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zoom?: number
        }
        Relationships: []
      }
      layout_viewport_v2: {
        Row: {
          created_at: string
          height: number
          id: string
          is_active: boolean
          updated_at: string
          width: number
          x: number
          y: number
          zoom: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          height?: number
          id?: string
          is_active?: boolean
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zoom?: number
        }
        Update: {
          created_at?: string
          height?: number
          id?: string
          is_active?: boolean
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zoom?: number
        }
        Relationships: []
      }
      limpieza_asignaciones: {
        Row: {
          activo: boolean | null
          created_at: string | null
          dia_semana: number
          empleado_id: string
          id: string
          sucursal_id: string | null
          zona: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string | null
          dia_semana: number
          empleado_id: string
          id?: string
          sucursal_id?: string | null
          zona?: string
        }
        Update: {
          activo?: boolean | null
          created_at?: string | null
          dia_semana?: number
          empleado_id?: string
          id?: string
          sucursal_id?: string | null
          zona?: string
        }
        Relationships: [
          {
            foreignKeyName: "limpieza_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_asignaciones_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      limpieza_registros: {
        Row: {
          asignacion_id: string | null
          completada: boolean
          dispositivo: string | null
          empleado_id: string
          fecha: string
          id: string
          registrado_en: string | null
        }
        ComputedFields: never
        Insert: {
          asignacion_id?: string | null
          completada?: boolean
          dispositivo?: string | null
          empleado_id: string
          fecha?: string
          id?: string
          registrado_en?: string | null
        }
        Update: {
          asignacion_id?: string | null
          completada?: boolean
          dispositivo?: string | null
          empleado_id?: string
          fecha?: string
          id?: string
          registrado_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "limpieza_registros_asignacion_id_fkey"
            columns: ["asignacion_id"]
            isOneToOne: false
            referencedRelation: "limpieza_asignaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_registros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_registros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_registros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpieza_registros_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      liquidacion_listas_empleados: {
        Row: {
          created_at: string
          created_by: string
          empleado_ids: string[]
          id: string
          nombre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          empleado_ids?: string[]
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          empleado_ids?: string[]
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: []
      }
      liquidaciones_horas_extras: {
        Row: {
          cantidad_empleados: number
          cantidad_jornadas: number
          config_snapshot: NonNullable<Json>
          created_at: string
          created_by: string | null
          empleados_label: string
          estado: string
          fecha_desde: string
          fecha_hasta: string
          id: string
          observaciones: string | null
          sucursal_id: string | null
          sucursal_label: string
          total_hs_domingo: number
          total_hs_habil: number
          total_monto: number
        }
        ComputedFields: never
        Insert: {
          cantidad_empleados?: number
          cantidad_jornadas?: number
          config_snapshot?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          empleados_label?: string
          estado?: string
          fecha_desde: string
          fecha_hasta: string
          id?: string
          observaciones?: string | null
          sucursal_id?: string | null
          sucursal_label?: string
          total_hs_domingo?: number
          total_hs_habil?: number
          total_monto?: number
        }
        Update: {
          cantidad_empleados?: number
          cantidad_jornadas?: number
          config_snapshot?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          empleados_label?: string
          estado?: string
          fecha_desde?: string
          fecha_hasta?: string
          id?: string
          observaciones?: string | null
          sucursal_id?: string | null
          sucursal_label?: string
          total_hs_domingo?: number
          total_hs_habil?: number
          total_monto?: number
        }
        Relationships: []
      }
      liquidaciones_horas_extras_items: {
        Row: {
          base_hs: number
          created_at: string
          empleado_id: string
          empleado_nombre: string
          entrada: string | null
          es_domingo: boolean
          exceso_real_min: number
          extra_hs: number
          fecha: string
          id: string
          liquidacion_id: string
          monto: number
          redondeo_label: string | null
          salida: string | null
          sucursal_id: string | null
          sucursal_nombre: string | null
          valor_hora: number
        }
        ComputedFields: never
        Insert: {
          base_hs?: number
          created_at?: string
          empleado_id: string
          empleado_nombre: string
          entrada?: string | null
          es_domingo?: boolean
          exceso_real_min?: number
          extra_hs?: number
          fecha: string
          id?: string
          liquidacion_id: string
          monto?: number
          redondeo_label?: string | null
          salida?: string | null
          sucursal_id?: string | null
          sucursal_nombre?: string | null
          valor_hora?: number
        }
        Update: {
          base_hs?: number
          created_at?: string
          empleado_id?: string
          empleado_nombre?: string
          entrada?: string | null
          es_domingo?: boolean
          exceso_real_min?: number
          extra_hs?: number
          fecha?: string
          id?: string
          liquidacion_id?: string
          monto?: number
          redondeo_label?: string | null
          salida?: string | null
          sucursal_id?: string | null
          sucursal_nombre?: string | null
          valor_hora?: number
        }
        Relationships: [
          {
            foreignKeyName: "liquidaciones_horas_extras_items_liquidacion_id_fkey"
            columns: ["liquidacion_id"]
            isOneToOne: false
            referencedRelation: "liquidaciones_horas_extras"
            referencedColumns: ["id"]
          },
        ]
      }
      liquidaciones_mensuales: {
        Row: {
          aprobada_por: string | null
          created_at: string
          estado: Database["public"]["Enums"]["liquidacion_estado"]
          fecha_liquidacion: string
          fecha_pago: string | null
          id: string
          liquidada_por: string | null
          observaciones: string | null
          periodo: string
          total_deducciones: number | null
          total_neto: number | null
          total_no_remunerativo: number | null
          total_remunerativo: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aprobada_por?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["liquidacion_estado"]
          fecha_liquidacion: string
          fecha_pago?: string | null
          id?: string
          liquidada_por?: string | null
          observaciones?: string | null
          periodo: string
          total_deducciones?: number | null
          total_neto?: number | null
          total_no_remunerativo?: number | null
          total_remunerativo?: number | null
          updated_at?: string
        }
        Update: {
          aprobada_por?: string | null
          created_at?: string
          estado?: Database["public"]["Enums"]["liquidacion_estado"]
          fecha_liquidacion?: string
          fecha_pago?: string | null
          id?: string
          liquidada_por?: string | null
          observaciones?: string | null
          periodo?: string
          total_deducciones?: number | null
          total_neto?: number | null
          total_no_remunerativo?: number | null
          total_remunerativo?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "liquidaciones_mensuales_aprobada_por_fkey"
            columns: ["aprobada_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_aprobada_por_fkey"
            columns: ["aprobada_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_aprobada_por_fkey"
            columns: ["aprobada_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_aprobada_por_fkey"
            columns: ["aprobada_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_liquidada_por_fkey"
            columns: ["liquidada_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_liquidada_por_fkey"
            columns: ["liquidada_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_liquidada_por_fkey"
            columns: ["liquidada_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liquidaciones_mensuales_liquidada_por_fkey"
            columns: ["liquidada_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      materiales_capacitacion: {
        Row: {
          capacitacion_id: string
          created_at: string
          id: string
          nombre: string
          tamaño_archivo: number | null
          tipo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          capacitacion_id: string
          created_at?: string
          id?: string
          nombre: string
          tamaño_archivo?: number | null
          tipo: string
          url: string
        }
        Update: {
          capacitacion_id?: string
          created_at?: string
          id?: string
          nombre?: string
          tamaño_archivo?: number | null
          tipo?: string
          url?: string
        }
        Relationships: []
      }
      notificaciones: {
        Row: {
          created_at: string | null
          fijada: boolean
          id: string
          leida: boolean | null
          mensaje: string
          metadata: Json | null
          telegram_pendiente: boolean
          tipo: string
          titulo: string
          updated_at: string | null
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fijada?: boolean
          id?: string
          leida?: boolean | null
          mensaje: string
          metadata?: Json | null
          telegram_pendiente?: boolean
          tipo: string
          titulo: string
          updated_at?: string | null
          usuario_id?: string | null
        }
        Update: {
          created_at?: string | null
          fijada?: boolean
          id?: string
          leida?: boolean | null
          mensaje?: string
          metadata?: Json | null
          telegram_pendiente?: boolean
          tipo?: string
          titulo?: string
          updated_at?: string | null
          usuario_id?: string | null
        }
        Relationships: []
      }
      notificaciones_preferencias: {
        Row: {
          categoria: string
          habilitado: boolean
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          habilitado?: boolean
          updated_at?: string
          usuario_id: string
        }
        Update: {
          categoria?: string
          habilitado?: boolean
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      notificaciones_salida: {
        Row: {
          created_at: string
          empleado_id: string
          estado: string
          fecha_fichaje: string
          hora_notificacion: string
          hora_salida_esperada: string
          id: string
          mensaje_enviado: string
          numero_telefono: string
          respuesta_api: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empleado_id: string
          estado?: string
          fecha_fichaje: string
          hora_notificacion?: string
          hora_salida_esperada: string
          id?: string
          mensaje_enviado: string
          numero_telefono: string
          respuesta_api?: Json | null
        }
        Update: {
          created_at?: string
          empleado_id?: string
          estado?: string
          fecha_fichaje?: string
          hora_notificacion?: string
          hora_salida_esperada?: string
          id?: string
          mensaje_enviado?: string
          numero_telefono?: string
          respuesta_api?: Json | null
        }
        Relationships: []
      }
      novedades_alertas: {
        Row: {
          activa: boolean
          asignacion_tipo: string
          contenido: string
          created_at: string | null
          created_by: string | null
          empleados_asignados: string[] | null
          fecha_fin: string
          fecha_inicio: string
          id: string
          imprimible: boolean
          roles_asignados: string[] | null
          titulo: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          asignacion_tipo?: string
          contenido: string
          created_at?: string | null
          created_by?: string | null
          empleados_asignados?: string[] | null
          fecha_fin: string
          fecha_inicio?: string
          id?: string
          imprimible?: boolean
          roles_asignados?: string[] | null
          titulo: string
        }
        Update: {
          activa?: boolean
          asignacion_tipo?: string
          contenido?: string
          created_at?: string | null
          created_by?: string | null
          empleados_asignados?: string[] | null
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          imprimible?: boolean
          roles_asignados?: string[] | null
          titulo?: string
        }
        Relationships: []
      }
      novedades_estudio_borradores: {
        Row: {
          anotaciones: NonNullable<Json>
          archivo_path: string | null
          created_at: string
          enviada_at: string | null
          enviada_por: string | null
          estado: string
          filas_manuales: NonNullable<Json>
          id: string
          nombre: string
          ocultos: NonNullable<Json>
          origen: string
          overrides: NonNullable<Json>
          periodo: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          anotaciones?: NonNullable<Json>
          archivo_path?: string | null
          created_at?: string
          enviada_at?: string | null
          enviada_por?: string | null
          estado?: string
          filas_manuales?: NonNullable<Json>
          id?: string
          nombre?: string
          ocultos?: NonNullable<Json>
          origen?: string
          overrides?: NonNullable<Json>
          periodo: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          anotaciones?: NonNullable<Json>
          archivo_path?: string | null
          created_at?: string
          enviada_at?: string | null
          enviada_por?: string | null
          estado?: string
          filas_manuales?: NonNullable<Json>
          id?: string
          nombre?: string
          ocultos?: NonNullable<Json>
          origen?: string
          overrides?: NonNullable<Json>
          periodo?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      novedades_estudio_notas: {
        Row: {
          created_at: string
          created_by: string | null
          destino: string
          empleado_id: string
          id: string
          periodo: string
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          destino?: string
          empleado_id: string
          id?: string
          periodo: string
          texto: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          destino?: string
          empleado_id?: string
          id?: string
          periodo?: string
          texto?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "novedades_estudio_notas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_estudio_notas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_estudio_notas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_estudio_notas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      novedades_vistas: {
        Row: {
          created_at: string | null
          empleado_id: string | null
          fecha_vista: string
          id: string
          novedad_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          empleado_id?: string | null
          fecha_vista?: string
          id?: string
          novedad_id?: string | null
        }
        Update: {
          created_at?: string | null
          empleado_id?: string | null
          fecha_vista?: string
          id?: string
          novedad_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "novedades_vistas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_vistas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_vistas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_vistas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "novedades_vistas_novedad_id_fkey"
            columns: ["novedad_id"]
            isOneToOne: false
            referencedRelation: "novedades_alertas"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_tareas_puesto: {
        Row: {
          activa: boolean | null
          categoria: string | null
          created_at: string | null
          descripcion: string | null
          dias_limite: number | null
          id: string
          obligatoria: boolean | null
          orden: number | null
          puesto_id: string | null
          tarea_tipo: string
          titulo: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          categoria?: string | null
          created_at?: string | null
          descripcion?: string | null
          dias_limite?: number | null
          id?: string
          obligatoria?: boolean | null
          orden?: number | null
          puesto_id?: string | null
          tarea_tipo: string
          titulo: string
          updated_at?: string | null
        }
        Update: {
          activa?: boolean | null
          categoria?: string | null
          created_at?: string | null
          descripcion?: string | null
          dias_limite?: number | null
          id?: string
          obligatoria?: boolean | null
          orden?: number | null
          puesto_id?: string | null
          tarea_tipo?: string
          titulo?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_tareas_puesto_puesto_id_fkey"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      parametros_cargas_sociales: {
        Row: {
          alicuota_art: number | null
          alicuota_jubilacion: number | null
          alicuota_ley19032: number | null
          alicuota_obra_social: number | null
          created_at: string | null
          descripcion: string | null
          id: string
          otras_alicuotas: Json | null
          tipo_regimen: string
          tope_base: number | null
          vigencia_desde: string
          vigencia_hasta: string | null
        }
        ComputedFields: never
        Insert: {
          alicuota_art?: number | null
          alicuota_jubilacion?: number | null
          alicuota_ley19032?: number | null
          alicuota_obra_social?: number | null
          created_at?: string | null
          descripcion?: string | null
          id?: string
          otras_alicuotas?: Json | null
          tipo_regimen?: string
          tope_base?: number | null
          vigencia_desde: string
          vigencia_hasta?: string | null
        }
        Update: {
          alicuota_art?: number | null
          alicuota_jubilacion?: number | null
          alicuota_ley19032?: number | null
          alicuota_obra_social?: number | null
          created_at?: string | null
          descripcion?: string | null
          id?: string
          otras_alicuotas?: Json | null
          tipo_regimen?: string
          tope_base?: number | null
          vigencia_desde?: string
          vigencia_hasta?: string | null
        }
        Relationships: []
      }
      partes_horas: {
        Row: {
          ausencias: number | null
          created_at: string | null
          empleado_id: string
          fecha: string
          horas_extra: number | null
          horas_normales: number | null
          id: string
          observaciones: string | null
          periodo_id: string | null
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          ausencias?: number | null
          created_at?: string | null
          empleado_id: string
          fecha: string
          horas_extra?: number | null
          horas_normales?: number | null
          id?: string
          observaciones?: string | null
          periodo_id?: string | null
          sucursal_id: string
        }
        Update: {
          ausencias?: number | null
          created_at?: string | null
          empleado_id?: string
          fecha?: string
          horas_extra?: number | null
          horas_normales?: number | null
          id?: string
          observaciones?: string | null
          periodo_id?: string | null
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partes_horas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partes_horas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partes_horas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partes_horas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partes_horas_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partes_horas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      participaciones: {
        Row: {
          created_at: string
          desafio_id: string
          empleado_id: string | null
          evidencia_url: string | null
          fecha_validacion: string | null
          grupo_id: string | null
          id: string
          progreso: number
          updated_at: string
          validado_por: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          desafio_id: string
          empleado_id?: string | null
          evidencia_url?: string | null
          fecha_validacion?: string | null
          grupo_id?: string | null
          id?: string
          progreso?: number
          updated_at?: string
          validado_por?: string | null
        }
        Update: {
          created_at?: string
          desafio_id?: string
          empleado_id?: string | null
          evidencia_url?: string | null
          fecha_validacion?: string | null
          grupo_id?: string | null
          id?: string
          progreso?: number
          updated_at?: string
          validado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "participaciones_desafio_id_fkey"
            columns: ["desafio_id"]
            isOneToOne: false
            referencedRelation: "desafios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_validado_por_fkey"
            columns: ["validado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_validado_por_fkey"
            columns: ["validado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_validado_por_fkey"
            columns: ["validado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participaciones_validado_por_fkey"
            columns: ["validado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles_vista_usuario: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          es_default: boolean
          id: string
          nombre: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          es_default?: boolean
          id?: string
          nombre: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          es_default?: boolean
          id?: string
          nombre?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      periodos_contables: {
        Row: {
          cerrado_por: string | null
          created_at: string | null
          estado: Database["public"]["Enums"]["periodo_estado"] | null
          f931_aportes_os: number | null
          f931_aportes_ss: number | null
          f931_cant_empleados: number | null
          f931_contribuciones_os: number | null
          f931_contribuciones_ss: number | null
          f931_importado_at: string | null
          f931_lrt: number | null
          f931_remuneracion_total: number | null
          fecha_cierre: string | null
          fecha_fin: string
          fecha_inicio: string
          id: string
        }
        ComputedFields: never
        Insert: {
          cerrado_por?: string | null
          created_at?: string | null
          estado?: Database["public"]["Enums"]["periodo_estado"] | null
          f931_aportes_os?: number | null
          f931_aportes_ss?: number | null
          f931_cant_empleados?: number | null
          f931_contribuciones_os?: number | null
          f931_contribuciones_ss?: number | null
          f931_importado_at?: string | null
          f931_lrt?: number | null
          f931_remuneracion_total?: number | null
          fecha_cierre?: string | null
          fecha_fin: string
          fecha_inicio: string
          id: string
        }
        Update: {
          cerrado_por?: string | null
          created_at?: string | null
          estado?: Database["public"]["Enums"]["periodo_estado"] | null
          f931_aportes_os?: number | null
          f931_aportes_ss?: number | null
          f931_cant_empleados?: number | null
          f931_contribuciones_os?: number | null
          f931_contribuciones_ss?: number | null
          f931_importado_at?: string | null
          f931_lrt?: number | null
          f931_remuneracion_total?: number | null
          fecha_cierre?: string | null
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "periodos_contables_cerrado_por_fkey"
            columns: ["cerrado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "periodos_contables_cerrado_por_fkey"
            columns: ["cerrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "periodos_contables_cerrado_por_fkey"
            columns: ["cerrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "periodos_contables_cerrado_por_fkey"
            columns: ["cerrado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      pin_eventos: {
        Row: {
          created_at: string
          detalle: string | null
          empleado_id: string
          evento: string
          id: string
          intentos_fallidos: number | null
          realizado_por: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detalle?: string | null
          empleado_id: string
          evento: string
          id?: string
          intentos_fallidos?: number | null
          realizado_por?: string | null
        }
        Update: {
          created_at?: string
          detalle?: string | null
          empleado_id?: string
          evento?: string
          id?: string
          intentos_fallidos?: number | null
          realizado_por?: string | null
        }
        Relationships: []
      }
      planificacion_semanal: {
        Row: {
          aplicada_at: string | null
          aplicada_por: string | null
          aprobada_at: string | null
          aprobada_por: string | null
          creado_por: string | null
          created_at: string
          estado: string
          fecha_inicio_semana: string
          id: string
          motivo_rechazo: string | null
          nombre: string | null
          notas: string | null
          plantilla_base_id: string | null
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aplicada_at?: string | null
          aplicada_por?: string | null
          aprobada_at?: string | null
          aprobada_por?: string | null
          creado_por?: string | null
          created_at?: string
          estado?: string
          fecha_inicio_semana: string
          id?: string
          motivo_rechazo?: string | null
          nombre?: string | null
          notas?: string | null
          plantilla_base_id?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          aplicada_at?: string | null
          aplicada_por?: string | null
          aprobada_at?: string | null
          aprobada_por?: string | null
          creado_por?: string | null
          created_at?: string
          estado?: string
          fecha_inicio_semana?: string
          id?: string
          motivo_rechazo?: string | null
          nombre?: string | null
          notas?: string | null
          plantilla_base_id?: string | null
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planificacion_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_plantilla_base_id_fkey"
            columns: ["plantilla_base_id"]
            isOneToOne: false
            referencedRelation: "plantillas_trabajo_semanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      planificacion_semanal_detalle: {
        Row: {
          created_at: string
          dia_semana: number
          empleado_id: string
          fecha: string | null
          hora_entrada: string
          hora_salida: string
          horas_extras: number
          id: string
          notas: string | null
          pausa_minutos: number
          planificacion_id: string
          sucursal_id: string
          valor_hora_extra: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dia_semana: number
          empleado_id: string
          fecha?: string | null
          hora_entrada: string
          hora_salida: string
          horas_extras?: number
          id?: string
          notas?: string | null
          pausa_minutos?: number
          planificacion_id: string
          sucursal_id: string
          valor_hora_extra?: number | null
        }
        Update: {
          created_at?: string
          dia_semana?: number
          empleado_id?: string
          fecha?: string | null
          hora_entrada?: string
          hora_salida?: string
          horas_extras?: number
          id?: string
          notas?: string | null
          pausa_minutos?: number
          planificacion_id?: string
          sucursal_id?: string
          valor_hora_extra?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "planificacion_semanal_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_detalle_planificacion_id_fkey"
            columns: ["planificacion_id"]
            isOneToOne: false
            referencedRelation: "planificacion_semanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planificacion_semanal_detalle_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      planilla_descansos_asignaciones: {
        Row: {
          activo: boolean
          created_at: string
          created_by: string | null
          empleado_id: string
          id: string
          notas: string | null
          semana_fin: string
          semana_inicio: string
          sucursal_id: string
          turno_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          created_by?: string | null
          empleado_id: string
          id?: string
          notas?: string | null
          semana_fin: string
          semana_inicio: string
          sucursal_id: string
          turno_id: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          created_by?: string | null
          empleado_id?: string
          id?: string
          notas?: string | null
          semana_fin?: string
          semana_inicio?: string
          sucursal_id?: string
          turno_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planilla_descansos_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planilla_descansos_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planilla_descansos_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planilla_descansos_asignaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planilla_descansos_asignaciones_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planilla_descansos_asignaciones_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: false
            referencedRelation: "planilla_descansos_turnos"
            referencedColumns: ["id"]
          },
        ]
      }
      planilla_descansos_turnos: {
        Row: {
          activo: boolean
          created_at: string
          hora_desde: string
          hora_hasta: string
          id: string
          numero_turno: number
          permite_gerente: boolean
          sucursal_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          hora_desde: string
          hora_hasta: string
          id?: string
          numero_turno: number
          permite_gerente?: boolean
          sucursal_id: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          hora_desde?: string
          hora_hasta?: string
          id?: string
          numero_turno?: number
          permite_gerente?: boolean
          sucursal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planilla_descansos_turnos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      plantilla_trabajo_detalle: {
        Row: {
          created_at: string
          dia_semana: number
          empleado_id: string
          hora_entrada: string
          hora_salida: string
          id: string
          plantilla_id: string
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dia_semana: number
          empleado_id: string
          hora_entrada: string
          hora_salida: string
          id?: string
          plantilla_id: string
          sucursal_id: string
        }
        Update: {
          created_at?: string
          dia_semana?: number
          empleado_id?: string
          hora_entrada?: string
          hora_salida?: string
          id?: string
          plantilla_id?: string
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plantilla_trabajo_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantilla_trabajo_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantilla_trabajo_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantilla_trabajo_detalle_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantilla_trabajo_detalle_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "plantillas_trabajo_semanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantilla_trabajo_detalle_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      plantillas_documentos: {
        Row: {
          activa: boolean
          categoria: string
          ciudad_default: string
          codigo: string
          contenido_html: string
          created_at: string
          descripcion: string | null
          es_sistema: boolean
          id: string
          nombre: string
          tipo_elemento: string | null
          updated_at: string
          updated_by: string | null
          variables_extra: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          categoria?: string
          ciudad_default?: string
          codigo: string
          contenido_html: string
          created_at?: string
          descripcion?: string | null
          es_sistema?: boolean
          id?: string
          nombre: string
          tipo_elemento?: string | null
          updated_at?: string
          updated_by?: string | null
          variables_extra?: NonNullable<Json>
        }
        Update: {
          activa?: boolean
          categoria?: string
          ciudad_default?: string
          codigo?: string
          contenido_html?: string
          created_at?: string
          descripcion?: string | null
          es_sistema?: boolean
          id?: string
          nombre?: string
          tipo_elemento?: string | null
          updated_at?: string
          updated_by?: string | null
          variables_extra?: NonNullable<Json>
        }
        Relationships: []
      }
      plantillas_elementos: {
        Row: {
          activo: boolean | null
          campos_adicionales: Json | null
          created_at: string | null
          descripcion: string | null
          id: string
          nombre: string
          template_html: string | null
          tipo_elemento: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          campos_adicionales?: Json | null
          created_at?: string | null
          descripcion?: string | null
          id?: string
          nombre: string
          template_html?: string | null
          tipo_elemento: string
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          campos_adicionales?: Json | null
          created_at?: string | null
          descripcion?: string | null
          id?: string
          nombre?: string
          template_html?: string | null
          tipo_elemento?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      plantillas_trabajo_semanal: {
        Row: {
          activa: boolean
          creado_por: string | null
          created_at: string
          descripcion: string | null
          id: string
          nombre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre: string
          updated_at?: string
        }
        Update: {
          activa?: boolean
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plantillas_trabajo_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantillas_trabajo_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantillas_trabajo_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plantillas_trabajo_semanal_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      preguntas_evaluacion: {
        Row: {
          created_at: string
          evaluacion_id: string
          id: string
          opciones: NonNullable<Json>
          orden: number
          pregunta: string
          puntos: number
          respuesta_correcta: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evaluacion_id: string
          id?: string
          opciones: NonNullable<Json>
          orden?: number
          pregunta: string
          puntos?: number
          respuesta_correcta: number
        }
        Update: {
          created_at?: string
          evaluacion_id?: string
          id?: string
          opciones?: NonNullable<Json>
          orden?: number
          pregunta?: string
          puntos?: number
          respuesta_correcta?: number
        }
        Relationships: []
      }
      premios: {
        Row: {
          activo: boolean
          created_at: string
          criterios_eligibilidad: Json | null
          depende_de: Json | null
          descripcion: string | null
          id: string
          monto_presupuestado: number
          nombre: string
          participantes: Json | null
          stock: number | null
          tipo: Database["public"]["Enums"]["premio_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          criterios_eligibilidad?: Json | null
          depende_de?: Json | null
          descripcion?: string | null
          id?: string
          monto_presupuestado?: number
          nombre: string
          participantes?: Json | null
          stock?: number | null
          tipo: Database["public"]["Enums"]["premio_tipo"]
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          criterios_eligibilidad?: Json | null
          depende_de?: Json | null
          descripcion?: string | null
          id?: string
          monto_presupuestado?: number
          nombre?: string
          participantes?: Json | null
          stock?: number | null
          tipo?: Database["public"]["Enums"]["premio_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      presupuesto_empresa: {
        Row: {
          activo: boolean
          anio: number
          created_at: string
          descripcion: string | null
          id: string
          mes: number
          presupuesto_disponible: number
          presupuesto_inicial: number
          presupuesto_utilizado: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          anio: number
          created_at?: string
          descripcion?: string | null
          id?: string
          mes: number
          presupuesto_disponible?: number
          presupuesto_inicial?: number
          presupuesto_utilizado?: number
          updated_at?: string
        }
        Update: {
          activo?: boolean
          anio?: number
          created_at?: string
          descripcion?: string | null
          id?: string
          mes?: number
          presupuesto_disponible?: number
          presupuesto_inicial?: number
          presupuesto_utilizado?: number
          updated_at?: string
        }
        Relationships: []
      }
      prorrateo_gastos: {
        Row: {
          created_at: string | null
          gasto_id: string
          id: string
          monto: number
          porcentaje: number
          sucursal_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          gasto_id: string
          id?: string
          monto: number
          porcentaje: number
          sucursal_id: string
        }
        Update: {
          created_at?: string | null
          gasto_id?: string
          id?: string
          monto?: number
          porcentaje?: number
          sucursal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prorrateo_gastos_gasto_id_fkey"
            columns: ["gasto_id"]
            isOneToOne: false
            referencedRelation: "gastos_sucursal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prorrateo_gastos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      puesto_documentos: {
        Row: {
          activo: boolean
          archivo_storage_path: string | null
          contenido: string | null
          created_at: string
          descripcion: string | null
          id: string
          obligatorio: boolean | null
          orden: number | null
          puesto_id: string
          tipo_documento: string
          titulo: string
          updated_at: string
          url_archivo: string | null
          url_externo: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          archivo_storage_path?: string | null
          contenido?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          obligatorio?: boolean | null
          orden?: number | null
          puesto_id: string
          tipo_documento?: string
          titulo: string
          updated_at?: string
          url_archivo?: string | null
          url_externo?: string | null
        }
        Update: {
          activo?: boolean
          archivo_storage_path?: string | null
          contenido?: string | null
          created_at?: string
          descripcion?: string | null
          id?: string
          obligatorio?: boolean | null
          orden?: number | null
          puesto_id?: string
          tipo_documento?: string
          titulo?: string
          updated_at?: string
          url_archivo?: string | null
          url_externo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_puesto_documentos_puesto"
            columns: ["puesto_id"]
            isOneToOne: false
            referencedRelation: "puestos"
            referencedColumns: ["id"]
          },
        ]
      }
      puestos: {
        Row: {
          activo: boolean
          created_at: string
          departamento: string | null
          descripcion: string | null
          id: string
          nivel_jerarquico: number | null
          nombre: string
          requisitos: string | null
          responsabilidades: string | null
          salario_maximo: number | null
          salario_minimo: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          departamento?: string | null
          descripcion?: string | null
          id?: string
          nivel_jerarquico?: number | null
          nombre: string
          requisitos?: string | null
          responsabilidades?: string | null
          salario_maximo?: number | null
          salario_minimo?: number | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          departamento?: string | null
          descripcion?: string | null
          id?: string
          nivel_jerarquico?: number | null
          nombre?: string
          requisitos?: string | null
          responsabilidades?: string | null
          salario_maximo?: number | null
          salario_minimo?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      puntos: {
        Row: {
          created_at: string
          desafio_id: string | null
          empleado_id: string
          fecha: string
          id: string
          motivo: string
          puntos: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          desafio_id?: string | null
          empleado_id: string
          fecha?: string
          id?: string
          motivo: string
          puntos: number
        }
        Update: {
          created_at?: string
          desafio_id?: string | null
          empleado_id?: string
          fecha?: string
          id?: string
          motivo?: string
          puntos?: number
        }
        Relationships: [
          {
            foreignKeyName: "puntos_desafio_id_fkey"
            columns: ["desafio_id"]
            isOneToOne: false
            referencedRelation: "desafios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "puntos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "puntos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "puntos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "puntos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      recalculo_incidencias: {
        Row: {
          aplicadas: number
          creado_por: string
          created_at: string
          descartadas: number
          empleado_id: string | null
          id: string
          mes: string
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aplicadas?: number
          creado_por?: string
          created_at?: string
          descartadas?: number
          empleado_id?: string | null
          id?: string
          mes: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          aplicadas?: number
          creado_por?: string
          created_at?: string
          descartadas?: number
          empleado_id?: string | null
          id?: string
          mes?: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      recalculo_incidencias_items: {
        Row: {
          accion: string
          created_at: string
          decision: string
          empleado_id: string
          fecha: string
          fuente: string | null
          hora_programada_antes: string | null
          hora_programada_despues: string | null
          id: string
          incidencia_id: string | null
          minutos_antes: number | null
          minutos_despues: number | null
          recalculo_id: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accion: string
          created_at?: string
          decision: string
          empleado_id: string
          fecha: string
          fuente?: string | null
          hora_programada_antes?: string | null
          hora_programada_despues?: string | null
          id?: string
          incidencia_id?: string | null
          minutos_antes?: number | null
          minutos_despues?: number | null
          recalculo_id: string
          tipo: string
          updated_at?: string
        }
        Update: {
          accion?: string
          created_at?: string
          decision?: string
          empleado_id?: string
          fecha?: string
          fuente?: string | null
          hora_programada_antes?: string | null
          hora_programada_despues?: string | null
          id?: string
          incidencia_id?: string | null
          minutos_antes?: number | null
          minutos_despues?: number | null
          recalculo_id?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recalculo_incidencias_items_recalculo_id_fkey"
            columns: ["recalculo_id"]
            isOneToOne: false
            referencedRelation: "recalculo_incidencias"
            referencedColumns: ["id"]
          },
        ]
      }
      recibo_conceptos: {
        Row: {
          cantidad: number | null
          codigo_concepto: string
          concepto_id: string | null
          created_at: string
          descripcion: string
          es_remunerativo: boolean
          id: string
          orden: number
          recibo_id: string
          subtotal: number
          tipo: Database["public"]["Enums"]["recibo_concepto_tipo"]
          unitario: number | null
        }
        ComputedFields: never
        Insert: {
          cantidad?: number | null
          codigo_concepto: string
          concepto_id?: string | null
          created_at?: string
          descripcion: string
          es_remunerativo?: boolean
          id?: string
          orden?: number
          recibo_id: string
          subtotal: number
          tipo: Database["public"]["Enums"]["recibo_concepto_tipo"]
          unitario?: number | null
        }
        Update: {
          cantidad?: number | null
          codigo_concepto?: string
          concepto_id?: string | null
          created_at?: string
          descripcion?: string
          es_remunerativo?: boolean
          id?: string
          orden?: number
          recibo_id?: string
          subtotal?: number
          tipo?: Database["public"]["Enums"]["recibo_concepto_tipo"]
          unitario?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recibo_conceptos_concepto_id_fkey"
            columns: ["concepto_id"]
            isOneToOne: false
            referencedRelation: "conceptos_liquidacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recibo_conceptos_recibo_id_fkey"
            columns: ["recibo_id"]
            isOneToOne: false
            referencedRelation: "recibos_sueldo"
            referencedColumns: ["id"]
          },
        ]
      }
      recibos_sueldo: {
        Row: {
          ausencias_injustificadas: number | null
          ausencias_justificadas: number | null
          categoria: string | null
          created_at: string
          cuil: string | null
          datos_completos: Json | null
          dias_trabajados: number | null
          empleado_id: string
          fecha_firma: string | null
          fecha_ingreso: string | null
          firmado: boolean | null
          horas_extras_100: number | null
          horas_extras_50: number | null
          horas_trabajadas: number | null
          id: string
          legajo: string | null
          liquidacion_id: string
          llegadas_tarde: number | null
          neto_a_pagar: number
          pdf_url: string | null
          periodo: string
          sueldo_basico: number
          total_descuentos: number
          total_haberes: number
          total_no_remunerativo: number
          total_remunerativo: number
        }
        ComputedFields: never
        Insert: {
          ausencias_injustificadas?: number | null
          ausencias_justificadas?: number | null
          categoria?: string | null
          created_at?: string
          cuil?: string | null
          datos_completos?: Json | null
          dias_trabajados?: number | null
          empleado_id: string
          fecha_firma?: string | null
          fecha_ingreso?: string | null
          firmado?: boolean | null
          horas_extras_100?: number | null
          horas_extras_50?: number | null
          horas_trabajadas?: number | null
          id?: string
          legajo?: string | null
          liquidacion_id: string
          llegadas_tarde?: number | null
          neto_a_pagar?: number
          pdf_url?: string | null
          periodo: string
          sueldo_basico?: number
          total_descuentos?: number
          total_haberes?: number
          total_no_remunerativo?: number
          total_remunerativo?: number
        }
        Update: {
          ausencias_injustificadas?: number | null
          ausencias_justificadas?: number | null
          categoria?: string | null
          created_at?: string
          cuil?: string | null
          datos_completos?: Json | null
          dias_trabajados?: number | null
          empleado_id?: string
          fecha_firma?: string | null
          fecha_ingreso?: string | null
          firmado?: boolean | null
          horas_extras_100?: number | null
          horas_extras_50?: number | null
          horas_trabajadas?: number | null
          id?: string
          legajo?: string | null
          liquidacion_id?: string
          llegadas_tarde?: number | null
          neto_a_pagar?: number
          pdf_url?: string | null
          periodo?: string
          sueldo_basico?: number
          total_descuentos?: number
          total_haberes?: number
          total_no_remunerativo?: number
          total_remunerativo?: number
        }
        Relationships: [
          {
            foreignKeyName: "recibos_sueldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recibos_sueldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recibos_sueldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recibos_sueldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recibos_sueldo_liquidacion_id_fkey"
            columns: ["liquidacion_id"]
            isOneToOne: false
            referencedRelation: "liquidaciones_mensuales"
            referencedColumns: ["id"]
          },
        ]
      }
      reclutamiento_puestos: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          orden: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          updated_at?: string
        }
        Relationships: []
      }
      recorrido_criterios: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string | null
          id: string
          nombre: string
          obligatorio: boolean
          orden: number
          tipos_aplica: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre: string
          obligatorio?: boolean
          orden?: number
          tipos_aplica?: string[]
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string | null
          id?: string
          nombre?: string
          obligatorio?: boolean
          orden?: number
          tipos_aplica?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      recorrido_hallazgo_actividad: {
        Row: {
          accion: string
          created_at: string
          estado: Database["public"]["Enums"]["checklist_estado_item"] | null
          hallazgo_id: string
          id: string
          observaciones: string | null
          punto_id: string | null
          recorrido_id: string
          usuario_id: string | null
          zona_id: string | null
        }
        ComputedFields: never
        Insert: {
          accion: string
          created_at?: string
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          hallazgo_id: string
          id?: string
          observaciones?: string | null
          punto_id?: string | null
          recorrido_id: string
          usuario_id?: string | null
          zona_id?: string | null
        }
        Update: {
          accion?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          hallazgo_id?: string
          id?: string
          observaciones?: string | null
          punto_id?: string | null
          recorrido_id?: string
          usuario_id?: string | null
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_hallazgo_actividad_hallazgo_id_fkey"
            columns: ["hallazgo_id"]
            isOneToOne: false
            referencedRelation: "recorrido_hallazgos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgo_actividad_punto_id_fkey"
            columns: ["punto_id"]
            isOneToOne: false
            referencedRelation: "recorrido_puntos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgo_actividad_recorrido_id_fkey"
            columns: ["recorrido_id"]
            isOneToOne: false
            referencedRelation: "recorridos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgo_actividad_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "recorrido_zonas"
            referencedColumns: ["id"]
          },
        ]
      }
      recorrido_hallazgo_fotos: {
        Row: {
          created_at: string
          hallazgo_id: string
          id: string
          storage_path: string
          subido_por: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hallazgo_id: string
          id?: string
          storage_path: string
          subido_por?: string | null
        }
        Update: {
          created_at?: string
          hallazgo_id?: string
          id?: string
          storage_path?: string
          subido_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_hallazgo_fotos_hallazgo_id_fkey"
            columns: ["hallazgo_id"]
            isOneToOne: false
            referencedRelation: "recorrido_hallazgos"
            referencedColumns: ["id"]
          },
        ]
      }
      recorrido_hallazgos: {
        Row: {
          actualizado_por: string | null
          created_at: string
          criterio_id: string | null
          criterio_nombre: string | null
          estado: Database["public"]["Enums"]["checklist_estado_item"] | null
          estado_seguimiento: string
          id: string
          observaciones: string | null
          orden: number
          punto_id: string | null
          punto_nombre: string | null
          punto_x: number | null
          punto_y: number | null
          recorrido_id: string
          registrado_por: string | null
          resuelto_at: string | null
          sucursal_id: string | null
          tarea_id: string | null
          updated_at: string
          zona_id: string | null
          zona_nombre: string | null
        }
        ComputedFields: never
        Insert: {
          actualizado_por?: string | null
          created_at?: string
          criterio_id?: string | null
          criterio_nombre?: string | null
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          estado_seguimiento?: string
          id?: string
          observaciones?: string | null
          orden?: number
          punto_id?: string | null
          punto_nombre?: string | null
          punto_x?: number | null
          punto_y?: number | null
          recorrido_id: string
          registrado_por?: string | null
          resuelto_at?: string | null
          sucursal_id?: string | null
          tarea_id?: string | null
          updated_at?: string
          zona_id?: string | null
          zona_nombre?: string | null
        }
        Update: {
          actualizado_por?: string | null
          created_at?: string
          criterio_id?: string | null
          criterio_nombre?: string | null
          estado?: Database["public"]["Enums"]["checklist_estado_item"] | null
          estado_seguimiento?: string
          id?: string
          observaciones?: string | null
          orden?: number
          punto_id?: string | null
          punto_nombre?: string | null
          punto_x?: number | null
          punto_y?: number | null
          recorrido_id?: string
          registrado_por?: string | null
          resuelto_at?: string | null
          sucursal_id?: string | null
          tarea_id?: string | null
          updated_at?: string
          zona_id?: string | null
          zona_nombre?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_hallazgos_criterio_id_fkey"
            columns: ["criterio_id"]
            isOneToOne: false
            referencedRelation: "recorrido_criterios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgos_punto_id_fkey"
            columns: ["punto_id"]
            isOneToOne: false
            referencedRelation: "recorrido_puntos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgos_recorrido_id_fkey"
            columns: ["recorrido_id"]
            isOneToOne: false
            referencedRelation: "recorridos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgos_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorrido_hallazgos_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "recorrido_zonas"
            referencedColumns: ["id"]
          },
        ]
      }
      recorrido_planos: {
        Row: {
          activo: boolean
          alto: number
          ancho: number
          created_at: string
          fondo_gondolas: Json | null
          id: string
          imagen_path: string | null
          nombre: string
          sucursal_id: string
          updated_at: string
          usa_gondolas: boolean
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          alto?: number
          ancho?: number
          created_at?: string
          fondo_gondolas?: Json | null
          id?: string
          imagen_path?: string | null
          nombre: string
          sucursal_id: string
          updated_at?: string
          usa_gondolas?: boolean
        }
        Update: {
          activo?: boolean
          alto?: number
          ancho?: number
          created_at?: string
          fondo_gondolas?: Json | null
          id?: string
          imagen_path?: string | null
          nombre?: string
          sucursal_id?: string
          updated_at?: string
          usa_gondolas?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_planos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      recorrido_puntos: {
        Row: {
          created_at: string
          gondola_ref: string | null
          height: number
          id: string
          nombre: string
          orden: number
          rotation: number
          tipo_espacio: string | null
          updated_at: string
          width: number
          x: number
          y: number
          zona_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gondola_ref?: string | null
          height?: number
          id?: string
          nombre: string
          orden?: number
          rotation?: number
          tipo_espacio?: string | null
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zona_id: string
        }
        Update: {
          created_at?: string
          gondola_ref?: string | null
          height?: number
          id?: string
          nombre?: string
          orden?: number
          rotation?: number
          tipo_espacio?: string | null
          updated_at?: string
          width?: number
          x?: number
          y?: number
          zona_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_puntos_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "recorrido_zonas"
            referencedColumns: ["id"]
          },
        ]
      }
      recorrido_zonas: {
        Row: {
          created_at: string
          gondola_ref: string | null
          height: number
          id: string
          nombre: string
          orden: number
          plano_id: string
          rotation: number
          updated_at: string
          width: number
          x: number
          y: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gondola_ref?: string | null
          height?: number
          id?: string
          nombre: string
          orden?: number
          plano_id: string
          rotation?: number
          updated_at?: string
          width?: number
          x?: number
          y?: number
        }
        Update: {
          created_at?: string
          gondola_ref?: string | null
          height?: number
          id?: string
          nombre?: string
          orden?: number
          plano_id?: string
          rotation?: number
          updated_at?: string
          width?: number
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "recorrido_zonas_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "recorrido_planos"
            referencedColumns: ["id"]
          },
        ]
      }
      recorridos: {
        Row: {
          cerrado_at: string | null
          cerrado_por: string | null
          created_at: string
          created_by: string | null
          estado: string
          fecha_hora: string
          id: string
          observaciones_generales: string | null
          plano_id: string | null
          responsable_id: string | null
          sucursal_id: string
          titulo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          created_at?: string
          created_by?: string | null
          estado?: string
          fecha_hora?: string
          id?: string
          observaciones_generales?: string | null
          plano_id?: string | null
          responsable_id?: string | null
          sucursal_id: string
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          created_at?: string
          created_by?: string | null
          estado?: string
          fecha_hora?: string
          id?: string
          observaciones_generales?: string | null
          plano_id?: string | null
          responsable_id?: string | null
          sucursal_id?: string
          titulo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recorridos_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "recorrido_planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorridos_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorridos_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorridos_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorridos_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recorridos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      reportes_rapidos: {
        Row: {
          comentario: string | null
          created_at: string
          empleado_id: string
          estado: string
          id: string
          storage_path: string
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          created_at?: string
          empleado_id: string
          estado?: string
          id?: string
          storage_path: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          comentario?: string | null
          created_at?: string
          empleado_id?: string
          estado?: string
          id?: string
          storage_path?: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reportes_rapidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reportes_rapidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reportes_rapidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reportes_rapidos_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reportes_rapidos_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      reuniones_cierre: {
        Row: {
          created_at: string
          created_by: string | null
          empleado_id: string
          estado: string
          fecha: string
          hora_fin: string
          hora_inicio: string
          id: string
          informe_entregado: boolean
          nota: string | null
          origen: string
          reglamento_firmado: boolean
          temas_empleado: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          empleado_id: string
          estado?: string
          fecha: string
          hora_fin: string
          hora_inicio: string
          id?: string
          informe_entregado?: boolean
          nota?: string | null
          origen?: string
          reglamento_firmado?: boolean
          temas_empleado?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          empleado_id?: string
          estado?: string
          fecha?: string
          hora_fin?: string
          hora_inicio?: string
          id?: string
          informe_entregado?: boolean
          nota?: string | null
          origen?: string
          reglamento_firmado?: boolean
          temas_empleado?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reuniones_cierre_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reuniones_cierre_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reuniones_cierre_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reuniones_cierre_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      reuniones_disponibilidad: {
        Row: {
          created_at: string
          duracion_min: number
          fecha: string
          hora_fin: string
          hora_inicio: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duracion_min?: number
          fecha: string
          hora_fin: string
          hora_inicio: string
          id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          duracion_min?: number
          fecha?: string
          hora_fin?: string
          hora_inicio?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      role_change_audit: {
        Row: {
          changed_at: string | null
          changed_by: string | null
          id: string
          new_role: Database["public"]["Enums"]["user_role"]
          old_role: Database["public"]["Enums"]["user_role"] | null
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string | null
          changed_by?: string | null
          id?: string
          new_role: Database["public"]["Enums"]["user_role"]
          old_role?: Database["public"]["Enums"]["user_role"] | null
          reason?: string | null
          user_id: string
        }
        Update: {
          changed_at?: string | null
          changed_by?: string | null
          id?: string
          new_role?: Database["public"]["Enums"]["user_role"]
          old_role?: Database["public"]["Enums"]["user_role"] | null
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      role_dashboard_sections: {
        Row: {
          created_at: string | null
          habilitado: boolean | null
          id: string
          rol: string
          seccion_key: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          habilitado?: boolean | null
          id?: string
          rol: string
          seccion_key: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          habilitado?: boolean | null
          id?: string
          rol?: string
          seccion_key?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      sistema_comercial_config: {
        Row: {
          api_token: string | null
          api_url: string | null
          centum_base_url: string | null
          centum_clave_publica: string | null
          centum_suite_consumidor_api_publica_id: string | null
          created_at: string | null
          endpoint_acreditacion: string | null
          endpoint_consulta_saldo: string | null
          habilitado: boolean | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          api_token?: string | null
          api_url?: string | null
          centum_base_url?: string | null
          centum_clave_publica?: string | null
          centum_suite_consumidor_api_publica_id?: string | null
          created_at?: string | null
          endpoint_acreditacion?: string | null
          endpoint_consulta_saldo?: string | null
          habilitado?: boolean | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          api_token?: string | null
          api_url?: string | null
          centum_base_url?: string | null
          centum_clave_publica?: string | null
          centum_suite_consumidor_api_publica_id?: string | null
          created_at?: string | null
          endpoint_acreditacion?: string | null
          endpoint_consulta_saldo?: string | null
          habilitado?: boolean | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      snapshots_periodo: {
        Row: {
          costo_operativo_total: number | null
          created_at: string | null
          datos_completos: Json | null
          facturacion_total: number | null
          id: string
          margen_operativo: number | null
          periodo_id: string
          resultado_operativo: number | null
          sucursal_id: string
          total_cargas_sociales: number | null
          total_costo_laboral: number | null
          total_gastos: number | null
          total_sueldos: number | null
        }
        ComputedFields: never
        Insert: {
          costo_operativo_total?: number | null
          created_at?: string | null
          datos_completos?: Json | null
          facturacion_total?: number | null
          id?: string
          margen_operativo?: number | null
          periodo_id: string
          resultado_operativo?: number | null
          sucursal_id: string
          total_cargas_sociales?: number | null
          total_costo_laboral?: number | null
          total_gastos?: number | null
          total_sueldos?: number | null
        }
        Update: {
          costo_operativo_total?: number | null
          created_at?: string | null
          datos_completos?: Json | null
          facturacion_total?: number | null
          id?: string
          margen_operativo?: number | null
          periodo_id?: string
          resultado_operativo?: number | null
          sucursal_id?: string
          total_cargas_sociales?: number | null
          total_costo_laboral?: number | null
          total_gastos?: number | null
          total_sueldos?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "snapshots_periodo_periodo_id_fkey"
            columns: ["periodo_id"]
            isOneToOne: false
            referencedRelation: "periodos_contables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "snapshots_periodo_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitudes: {
        Row: {
          created_at: string
          descripcion: string | null
          empleado_id: string
          estado: string
          fecha_respuesta: string | null
          fecha_solicitud: string
          id: string
          monto_solicitado: number | null
          observaciones: string | null
          respondido_por: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descripcion?: string | null
          empleado_id: string
          estado?: string
          fecha_respuesta?: string | null
          fecha_solicitud?: string
          id?: string
          monto_solicitado?: number | null
          observaciones?: string | null
          respondido_por?: string | null
          tipo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          empleado_id?: string
          estado?: string
          fecha_respuesta?: string | null
          fecha_solicitud?: string
          id?: string
          monto_solicitado?: number | null
          observaciones?: string | null
          respondido_por?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_respondido_por_fkey"
            columns: ["respondido_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_respondido_por_fkey"
            columns: ["respondido_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_respondido_por_fkey"
            columns: ["respondido_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_respondido_por_fkey"
            columns: ["respondido_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitudes_configuracion: {
        Row: {
          activo: boolean
          created_at: string
          dias_anticipacion: number
          fecha_fin_ventana: string | null
          fecha_inicio_ventana: string | null
          id: string
          monto_maximo_mes: number | null
          tipo_solicitud: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          dias_anticipacion?: number
          fecha_fin_ventana?: string | null
          fecha_inicio_ventana?: string | null
          id?: string
          monto_maximo_mes?: number | null
          tipo_solicitud: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          dias_anticipacion?: number
          fecha_fin_ventana?: string | null
          fecha_inicio_ventana?: string | null
          id?: string
          monto_maximo_mes?: number | null
          tipo_solicitud?: string
          updated_at?: string
        }
        Relationships: []
      }
      solicitudes_generales: {
        Row: {
          aprobado_gerente_por: string | null
          aprobado_por: string | null
          archivo_adjunto: string | null
          comentario_gerente: string | null
          comentarios_aprobacion: string | null
          created_at: string
          datos: NonNullable<Json>
          descripcion: string | null
          empleado_id: string
          estado: string
          etapa: string
          fecha_aprobacion: string | null
          fecha_aprobacion_gerente: string | null
          fecha_solicitud: string
          id: string
          monto: number | null
          tipo_solicitud: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aprobado_gerente_por?: string | null
          aprobado_por?: string | null
          archivo_adjunto?: string | null
          comentario_gerente?: string | null
          comentarios_aprobacion?: string | null
          created_at?: string
          datos?: NonNullable<Json>
          descripcion?: string | null
          empleado_id: string
          estado?: string
          etapa?: string
          fecha_aprobacion?: string | null
          fecha_aprobacion_gerente?: string | null
          fecha_solicitud: string
          id?: string
          monto?: number | null
          tipo_solicitud: string
          updated_at?: string
        }
        Update: {
          aprobado_gerente_por?: string | null
          aprobado_por?: string | null
          archivo_adjunto?: string | null
          comentario_gerente?: string | null
          comentarios_aprobacion?: string | null
          created_at?: string
          datos?: NonNullable<Json>
          descripcion?: string | null
          empleado_id?: string
          estado?: string
          etapa?: string
          fecha_aprobacion?: string | null
          fecha_aprobacion_gerente?: string | null
          fecha_solicitud?: string
          id?: string
          monto?: number | null
          tipo_solicitud?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_generales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_generales_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitudes_vacaciones: {
        Row: {
          aprobado_gerente_por: string | null
          aprobado_por: string | null
          comentario_gerente: string | null
          comentarios_aprobacion: string | null
          created_at: string
          empleado_id: string
          estado: Database["public"]["Enums"]["solicitud_estado"]
          etapa: string
          fecha_aprobacion: string | null
          fecha_aprobacion_gerente: string | null
          fecha_fin: string
          fecha_inicio: string
          id: string
          motivo: string | null
          periodo_devengado: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aprobado_gerente_por?: string | null
          aprobado_por?: string | null
          comentario_gerente?: string | null
          comentarios_aprobacion?: string | null
          created_at?: string
          empleado_id: string
          estado?: Database["public"]["Enums"]["solicitud_estado"]
          etapa?: string
          fecha_aprobacion?: string | null
          fecha_aprobacion_gerente?: string | null
          fecha_fin: string
          fecha_inicio: string
          id?: string
          motivo?: string | null
          periodo_devengado?: number | null
          updated_at?: string
        }
        Update: {
          aprobado_gerente_por?: string | null
          aprobado_por?: string | null
          comentario_gerente?: string | null
          comentarios_aprobacion?: string | null
          created_at?: string
          empleado_id?: string
          estado?: Database["public"]["Enums"]["solicitud_estado"]
          etapa?: string
          fecha_aprobacion?: string | null
          fecha_aprobacion_gerente?: string | null
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          motivo?: string | null
          periodo_devengado?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_vacaciones_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_aprobado_por_fkey"
            columns: ["aprobado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_vacaciones_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      sucursales: {
        Row: {
          activa: boolean
          ciudad: string | null
          created_at: string
          cuit: string | null
          direccion: string | null
          id: string
          nombre: string
          provincia: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          ciudad?: string | null
          created_at?: string
          cuit?: string | null
          direccion?: string | null
          id?: string
          nombre: string
          provincia?: string | null
          updated_at?: string
        }
        Update: {
          activa?: boolean
          ciudad?: string | null
          created_at?: string
          cuit?: string | null
          direccion?: string | null
          id?: string
          nombre?: string
          provincia?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      tablero_columnas: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          id: string
          nombre: string
          orden: number
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          nombre: string
          orden?: number
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: [
          {
            foreignKeyName: "tablero_columnas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_columnas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_columnas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_columnas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      tablero_comentarios: {
        Row: {
          content: string
          created_at: string
          edited: boolean | null
          id: string
          tarjeta_id: string
          updated_at: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          edited?: boolean | null
          id?: string
          tarjeta_id: string
          updated_at?: string
          user_id: string
          user_name: string
        }
        Update: {
          content?: string
          created_at?: string
          edited?: boolean | null
          id?: string
          tarjeta_id?: string
          updated_at?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "tablero_comentarios_tarjeta_id_fkey"
            columns: ["tarjeta_id"]
            isOneToOne: false
            referencedRelation: "tablero_tarjetas"
            referencedColumns: ["id"]
          },
        ]
      }
      tablero_tarjetas: {
        Row: {
          categoria_id: string | null
          columna_id: string
          created_at: string | null
          created_by: string | null
          delegado_a: string | null
          descripcion: string | null
          es_obligatoria: boolean
          etiquetas: string[] | null
          fecha_limite: string | null
          id: string
          orden: number
          prioridad: Database["public"]["Enums"]["tarea_prioridad"] | null
          tarea_id: string | null
          titulo: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          categoria_id?: string | null
          columna_id: string
          created_at?: string | null
          created_by?: string | null
          delegado_a?: string | null
          descripcion?: string | null
          es_obligatoria?: boolean
          etiquetas?: string[] | null
          fecha_limite?: string | null
          id?: string
          orden?: number
          prioridad?: Database["public"]["Enums"]["tarea_prioridad"] | null
          tarea_id?: string | null
          titulo: string
          updated_at?: string | null
        }
        Update: {
          categoria_id?: string | null
          columna_id?: string
          created_at?: string | null
          created_by?: string | null
          delegado_a?: string | null
          descripcion?: string | null
          es_obligatoria?: boolean
          etiquetas?: string[] | null
          fecha_limite?: string | null
          id?: string
          orden?: number
          prioridad?: Database["public"]["Enums"]["tarea_prioridad"] | null
          tarea_id?: string | null
          titulo?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tablero_tarjetas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "tareas_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_columna_id_fkey"
            columns: ["columna_id"]
            isOneToOne: false
            referencedRelation: "tablero_columnas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_delegado_a_fkey"
            columns: ["delegado_a"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_delegado_a_fkey"
            columns: ["delegado_a"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_delegado_a_fkey"
            columns: ["delegado_a"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_delegado_a_fkey"
            columns: ["delegado_a"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tablero_tarjetas_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas: {
        Row: {
          asignado_a: string | null
          asignado_por: string | null
          categoria_id: string | null
          created_at: string
          descripcion: string | null
          estado: Database["public"]["Enums"]["tarea_estado"]
          fecha_completada: string | null
          fecha_limite: string | null
          fotos_evidencia: string[] | null
          id: string
          plantilla_id: string | null
          prioridad: Database["public"]["Enums"]["tarea_prioridad"]
          tipo_asignacion: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asignado_a?: string | null
          asignado_por?: string | null
          categoria_id?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: Database["public"]["Enums"]["tarea_estado"]
          fecha_completada?: string | null
          fecha_limite?: string | null
          fotos_evidencia?: string[] | null
          id?: string
          plantilla_id?: string | null
          prioridad?: Database["public"]["Enums"]["tarea_prioridad"]
          tipo_asignacion?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          asignado_a?: string | null
          asignado_por?: string | null
          categoria_id?: string | null
          created_at?: string
          descripcion?: string | null
          estado?: Database["public"]["Enums"]["tarea_estado"]
          fecha_completada?: string | null
          fecha_limite?: string | null
          fotos_evidencia?: string[] | null
          id?: string
          plantilla_id?: string | null
          prioridad?: Database["public"]["Enums"]["tarea_prioridad"]
          tipo_asignacion?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tareas_asignado_a_fkey"
            columns: ["asignado_a"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_a_fkey"
            columns: ["asignado_a"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_a_fkey"
            columns: ["asignado_a"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_a_fkey"
            columns: ["asignado_a"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_asignado_por_fkey"
            columns: ["asignado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "tareas_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "tareas_plantillas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_actividad_log: {
        Row: {
          created_at: string | null
          dispositivo: string | null
          empleado_id: string | null
          id: string
          metadata: Json | null
          tarea_id: string | null
          tipo_actividad: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          dispositivo?: string | null
          empleado_id?: string | null
          id?: string
          metadata?: Json | null
          tarea_id?: string | null
          tipo_actividad: string
        }
        Update: {
          created_at?: string | null
          dispositivo?: string | null
          empleado_id?: string | null
          id?: string
          metadata?: Json | null
          tarea_id?: string | null
          tipo_actividad?: string
        }
        Relationships: [
          {
            foreignKeyName: "tareas_actividad_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_actividad_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_actividad_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_actividad_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_actividad_log_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_categorias: {
        Row: {
          activa: boolean | null
          color: string | null
          created_at: string | null
          descripcion: string | null
          icono: string | null
          id: string
          nombre: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          color?: string | null
          created_at?: string | null
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre: string
          updated_at?: string | null
        }
        Update: {
          activa?: boolean | null
          color?: string | null
          created_at?: string | null
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      tareas_configuracion: {
        Row: {
          confirmar_tareas_al_salir: boolean | null
          created_at: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          confirmar_tareas_al_salir?: boolean | null
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          confirmar_tareas_al_salir?: boolean | null
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      tareas_generadas_log: {
        Row: {
          created_at: string | null
          empleado_id: string | null
          fecha_generacion: string
          id: string
          plantilla_id: string | null
          tarea_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          empleado_id?: string | null
          fecha_generacion?: string
          id?: string
          plantilla_id?: string | null
          tarea_id?: string | null
        }
        Update: {
          created_at?: string | null
          empleado_id?: string | null
          fecha_generacion?: string
          id?: string
          plantilla_id?: string | null
          tarea_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tareas_generadas_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_generadas_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_generadas_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_generadas_log_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_generadas_log_plantilla_id_fkey"
            columns: ["plantilla_id"]
            isOneToOne: false
            referencedRelation: "tareas_plantillas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_generadas_log_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_historial: {
        Row: {
          accion: string
          comentarios: string | null
          created_at: string | null
          empleado_destino_id: string | null
          empleado_origen_id: string | null
          estado_anterior: string | null
          estado_nuevo: string | null
          id: string
          metadata: Json | null
          realizado_por: string
          tarea_id: string
        }
        ComputedFields: never
        Insert: {
          accion: string
          comentarios?: string | null
          created_at?: string | null
          empleado_destino_id?: string | null
          empleado_origen_id?: string | null
          estado_anterior?: string | null
          estado_nuevo?: string | null
          id?: string
          metadata?: Json | null
          realizado_por: string
          tarea_id: string
        }
        Update: {
          accion?: string
          comentarios?: string | null
          created_at?: string | null
          empleado_destino_id?: string | null
          empleado_origen_id?: string | null
          estado_anterior?: string | null
          estado_nuevo?: string | null
          id?: string
          metadata?: Json | null
          realizado_por?: string
          tarea_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tareas_historial_empleado_destino_id_fkey"
            columns: ["empleado_destino_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_destino_id_fkey"
            columns: ["empleado_destino_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_destino_id_fkey"
            columns: ["empleado_destino_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_destino_id_fkey"
            columns: ["empleado_destino_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_origen_id_fkey"
            columns: ["empleado_origen_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_origen_id_fkey"
            columns: ["empleado_origen_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_origen_id_fkey"
            columns: ["empleado_origen_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_empleado_origen_id_fkey"
            columns: ["empleado_origen_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_historial_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_plantillas: {
        Row: {
          activa: boolean | null
          asignar_a_rol: string | null
          categoria_id: string | null
          created_at: string | null
          created_by: string | null
          descripcion: string | null
          dias_limite_default: number | null
          empleados_asignados: string[] | null
          frecuencia: string | null
          hora_generacion: string | null
          id: string
          prioridad: string | null
          recordatorio_fin_semana: boolean | null
          sucursal_id: string | null
          titulo: string
          ultima_generacion: string | null
          updated_at: string | null
          veces_por_semana: number | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          asignar_a_rol?: string | null
          categoria_id?: string | null
          created_at?: string | null
          created_by?: string | null
          descripcion?: string | null
          dias_limite_default?: number | null
          empleados_asignados?: string[] | null
          frecuencia?: string | null
          hora_generacion?: string | null
          id?: string
          prioridad?: string | null
          recordatorio_fin_semana?: boolean | null
          sucursal_id?: string | null
          titulo: string
          ultima_generacion?: string | null
          updated_at?: string | null
          veces_por_semana?: number | null
        }
        Update: {
          activa?: boolean | null
          asignar_a_rol?: string | null
          categoria_id?: string | null
          created_at?: string | null
          created_by?: string | null
          descripcion?: string | null
          dias_limite_default?: number | null
          empleados_asignados?: string[] | null
          frecuencia?: string | null
          hora_generacion?: string | null
          id?: string
          prioridad?: string | null
          recordatorio_fin_semana?: boolean | null
          sucursal_id?: string | null
          titulo?: string
          ultima_generacion?: string | null
          updated_at?: string | null
          veces_por_semana?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tareas_plantillas_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "tareas_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantillas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantillas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantillas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantillas_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_plantillas_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_sucursales: {
        Row: {
          created_at: string | null
          gerente_id: string | null
          id: string
          sucursal_id: string
          tarea_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          gerente_id?: string | null
          id?: string
          sucursal_id: string
          tarea_id: string
        }
        Update: {
          created_at?: string | null
          gerente_id?: string | null
          id?: string
          sucursal_id?: string
          tarea_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tareas_sucursales_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_sucursales_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_sucursales_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_sucursales_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_sucursales_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_sucursales_tarea_id_fkey"
            columns: ["tarea_id"]
            isOneToOne: false
            referencedRelation: "tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_autorizados: {
        Row: {
          activo: boolean
          autorizado_por: string | null
          chat_id: string
          created_at: string
          empleado_id: string
          puede_administrar: boolean
          puede_agenda: boolean
          puede_fichero: boolean
          puede_notas: boolean
          puede_vacaciones: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          autorizado_por?: string | null
          chat_id: string
          created_at?: string
          empleado_id: string
          puede_administrar?: boolean
          puede_agenda?: boolean
          puede_fichero?: boolean
          puede_notas?: boolean
          puede_vacaciones?: boolean
          updated_at?: string
        }
        Update: {
          activo?: boolean
          autorizado_por?: string | null
          chat_id?: string
          created_at?: string
          empleado_id?: string
          puede_administrar?: boolean
          puede_agenda?: boolean
          puede_fichero?: boolean
          puede_notas?: boolean
          puede_vacaciones?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_autorizados_autorizado_por_fkey"
            columns: ["autorizado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_autorizado_por_fkey"
            columns: ["autorizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_autorizado_por_fkey"
            columns: ["autorizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_autorizado_por_fkey"
            columns: ["autorizado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_autorizados_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_solicitudes: {
        Row: {
          chat_id: string
          created_at: string
          nombre: string | null
          updated_at: string
          username: string | null
          visto: boolean
        }
        ComputedFields: never
        Insert: {
          chat_id: string
          created_at?: string
          nombre?: string | null
          updated_at?: string
          username?: string | null
          visto?: boolean
        }
        Update: {
          chat_id?: string
          created_at?: string
          nombre?: string | null
          updated_at?: string
          username?: string | null
          visto?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          id: string
          is_active: boolean | null
          revoked_at: string | null
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          is_active?: boolean | null
          revoked_at?: string | null
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          is_active?: boolean | null
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_theme_preferences: {
        Row: {
          created_at: string | null
          custom_colors: Json | null
          font_size: string | null
          high_contrast: boolean | null
          id: string
          reduced_motion: boolean | null
          theme_mode: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          custom_colors?: Json | null
          font_size?: string | null
          high_contrast?: boolean | null
          id?: string
          reduced_motion?: boolean | null
          theme_mode?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          custom_colors?: Json | null
          font_size?: string | null
          high_contrast?: boolean | null
          id?: string
          reduced_motion?: boolean | null
          theme_mode?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      vacaciones_bloqueos: {
        Row: {
          activo: boolean
          creado_por: string | null
          created_at: string
          fecha_fin: string
          fecha_inicio: string
          id: string
          motivo: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          fecha_fin: string
          fecha_inicio: string
          id?: string
          motivo: string
          tipo?: string
        }
        Update: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          motivo?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacaciones_bloqueos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_bloqueos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_bloqueos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_bloqueos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      vacaciones_cobertura: {
        Row: {
          comentario_encargado: string | null
          comentario_rrhh: string | null
          creado_por: string | null
          created_at: string
          enviado_at: string | null
          estado: string
          id: string
          resuelto_at: string | null
          solicitud_id: string
          sucursal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comentario_encargado?: string | null
          comentario_rrhh?: string | null
          creado_por?: string | null
          created_at?: string
          enviado_at?: string | null
          estado?: string
          id?: string
          resuelto_at?: string | null
          solicitud_id: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Update: {
          comentario_encargado?: string | null
          comentario_rrhh?: string | null
          creado_por?: string | null
          created_at?: string
          enviado_at?: string | null
          estado?: string
          id?: string
          resuelto_at?: string | null
          solicitud_id?: string
          sucursal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacaciones_cobertura_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_solicitud_id_fkey"
            columns: ["solicitud_id"]
            isOneToOne: true
            referencedRelation: "solicitudes_vacaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      vacaciones_cobertura_comentarios: {
        Row: {
          autor_id: string | null
          autor_rol: string | null
          cobertura_id: string
          created_at: string
          id: string
          mensaje: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          autor_rol?: string | null
          cobertura_id: string
          created_at?: string
          id?: string
          mensaje: string
        }
        Update: {
          autor_id?: string | null
          autor_rol?: string | null
          cobertura_id?: string
          created_at?: string
          id?: string
          mensaje?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacaciones_cobertura_comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_comentarios_cobertura_id_fkey"
            columns: ["cobertura_id"]
            isOneToOne: false
            referencedRelation: "vacaciones_cobertura"
            referencedColumns: ["id"]
          },
        ]
      }
      vacaciones_cobertura_dias: {
        Row: {
          cobertura_id: string
          created_at: string
          empleado_cobertura_id: string | null
          fecha: string
          hora_entrada: string | null
          hora_salida: string | null
          id: string
          observaciones: string | null
          sucursal_origen_id: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cobertura_id: string
          created_at?: string
          empleado_cobertura_id?: string | null
          fecha: string
          hora_entrada?: string | null
          hora_salida?: string | null
          id?: string
          observaciones?: string | null
          sucursal_origen_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          cobertura_id?: string
          created_at?: string
          empleado_cobertura_id?: string | null
          fecha?: string
          hora_entrada?: string | null
          hora_salida?: string | null
          id?: string
          observaciones?: string | null
          sucursal_origen_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacaciones_cobertura_dias_cobertura_id_fkey"
            columns: ["cobertura_id"]
            isOneToOne: false
            referencedRelation: "vacaciones_cobertura"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_dias_empleado_cobertura_id_fkey"
            columns: ["empleado_cobertura_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_dias_empleado_cobertura_id_fkey"
            columns: ["empleado_cobertura_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_dias_empleado_cobertura_id_fkey"
            columns: ["empleado_cobertura_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_dias_empleado_cobertura_id_fkey"
            columns: ["empleado_cobertura_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_cobertura_dias_sucursal_origen_id_fkey"
            columns: ["sucursal_origen_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      vacaciones_saldo: {
        Row: {
          anio: number
          created_at: string
          dias_acumulados: number
          dias_pendientes: number
          dias_usados: number
          empleado_id: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anio: number
          created_at?: string
          dias_acumulados?: number
          dias_pendientes?: number
          dias_usados?: number
          empleado_id: string
          id?: string
          updated_at?: string
        }
        Update: {
          anio?: number
          created_at?: string
          dias_acumulados?: number
          dias_pendientes?: number
          dias_usados?: number
          empleado_id?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacaciones_saldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_saldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_saldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacaciones_saldo_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_envios: {
        Row: {
          created_at: string
          enviado_por: string | null
          error: string | null
          estado: string
          id: string
          mensaje: string
          nombre: string | null
          numero: string
          origen: string
          referencia_id: string | null
          respuesta: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enviado_por?: string | null
          error?: string | null
          estado?: string
          id?: string
          mensaje: string
          nombre?: string | null
          numero: string
          origen: string
          referencia_id?: string | null
          respuesta?: Json | null
        }
        Update: {
          created_at?: string
          enviado_por?: string | null
          error?: string | null
          estado?: string
          id?: string
          mensaje?: string
          nombre?: string | null
          numero?: string
          origen?: string
          referencia_id?: string | null
          respuesta?: Json | null
        }
        Relationships: []
      }
    }
    Views: {
      empleado_cruces_rojas_semana_actual: {
        Row: {
          apellido: string | null
          avatar_url: string | null
          detalles: Json | null
          empleado_id: string | null
          llegadas_tarde: number | null
          nombre: string | null
          pausas_excedidas: number | null
          salidas_tempranas: number | null
          total_cruces_rojas: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_basic"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_carga_trabajo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleado_cruces_rojas_empleado_id_fkey"
            columns: ["empleado_id"]
            isOneToOne: false
            referencedRelation: "empleados_payroll_completo"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_basic: {
        Row: {
          activo: boolean | null
          apellido: string | null
          avatar_url: string | null
          created_at: string | null
          email: string | null
          fecha_ingreso: string | null
          grupo_id: string | null
          id: string | null
          legajo: string | null
          nombre: string | null
          puesto: string | null
          rol: Database["public"]["Enums"]["user_role"] | null
          sucursal_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          apellido?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          fecha_ingreso?: string | null
          grupo_id?: string | null
          id?: string | null
          legajo?: string | null
          nombre?: string | null
          puesto?: string | null
          rol?: Database["public"]["Enums"]["user_role"] | null
          sucursal_id?: string | null
          updated_at?: string | null
        }
        Update: {
          activo?: boolean | null
          apellido?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          fecha_ingreso?: string | null
          grupo_id?: string | null
          id?: string | null
          legajo?: string | null
          nombre?: string | null
          puesto?: string | null
          rol?: Database["public"]["Enums"]["user_role"] | null
          sucursal_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "empleados_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_carga_trabajo: {
        Row: {
          apellido: string | null
          id: string | null
          nombre: string | null
          rol: Database["public"]["Enums"]["user_role"] | null
          sucursal_id: string | null
          sucursal_nombre: string | null
          tareas_completadas_semana: number | null
          tareas_en_progreso: number | null
          tareas_pendientes: number | null
          tareas_proximas_vencer: number | null
          tareas_vencidas: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "empleados_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      empleados_payroll_completo: {
        Row: {
          activo: boolean | null
          apellido: string | null
          banco: string | null
          cargas_familia: number | null
          categoria: string | null
          cbu: string | null
          convenio_codigo: string | null
          convenio_id: string | null
          convenio_nombre: string | null
          dni: string | null
          email: string | null
          exento_ganancias: boolean | null
          fecha_ingreso: string | null
          forma_pago: Database["public"]["Enums"]["forma_pago"] | null
          horas_mensuales: number | null
          id: string | null
          legajo: string | null
          nombre: string | null
          porcentaje_obra_social: number | null
          porcentaje_sindicato: number | null
          puesto: string | null
          rol: Database["public"]["Enums"]["user_role"] | null
          sucursal_id: string | null
          sueldo_basico: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "empleados_configuracion_payroll_convenio_id_fkey"
            columns: ["convenio_id"]
            isOneToOne: false
            referencedRelation: "convenios_colectivos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empleados_sucursal_id_fkey"
            columns: ["sucursal_id"]
            isOneToOne: false
            referencedRelation: "sucursales"
            referencedColumns: ["id"]
          },
        ]
      }
      historial_hallazgos_punto: {
        Row: {
          detalle: string | null
          estado: string | null
          estado_seguimiento: string | null
          fecha: string | null
          fotos: number | null
          id: string | null
          observaciones: string | null
          origen: string | null
          punto_id: string | null
          punto_nombre: string | null
          responsable_id: string | null
          sucursal_id: string | null
          zona_id: string | null
          zona_nombre: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      activar_reglamento_interno: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      actualizar_vacaciones_gozadas: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      admin_desbloquear_pin: {
        Args: { p_empleado_id: string }
        Returns: {
          mensaje: string
          success: boolean
        }[]
      }
      admin_set_empleado_pin: {
        Args: { p_empleado_id: string; p_nuevo_pin: string }
        Returns: {
          mensaje: string
          success: boolean
        }[]
      }
      admin_update_empleado_rol: {
        Args: {
          p_empleado_id: string
          p_nuevo_rol: Database["public"]["Enums"]["user_role"]
        }
        Returns: undefined
      }
      admin_update_sensitive_data:
        | {
            Args: {
              p_direccion?: string
              p_emergencia_contacto_nombre?: string
              p_emergencia_contacto_telefono?: string
              p_empleado_id: string
              p_estado_civil?: string
              p_fecha_nacimiento?: string
              p_salario?: number
              p_telefono?: string
            }
            Returns: undefined
          }
        | {
            Args: {
              p_direccion?: string
              p_emergencia_contacto_nombre?: string
              p_emergencia_contacto_telefono?: string
              p_empleado_id: string
              p_estado_civil?: string
              p_fecha_nacimiento?: string
              p_id_centum?: string
              p_salario?: number
              p_telefono?: string
            }
            Returns: undefined
          }
      aplicar_planificacion_semanal: {
        Args: { _planificacion_id: string }
        Returns: number
      }
      aplicar_recalculo_incidencias: {
        Args: {
          _empleado: string
          _items: Json
          _mes: string
          _sucursal: string
        }
        Returns: string
      }
      aplicar_redondeo_fichaje: {
        Args: { redondeo_minutos: number; timestamp_real: string }
        Returns: string
      }
      ats_busquedas_publicas: {
        Args: Record<PropertyKey, never>
        Returns: {
          descripcion: string
          id: string
          requisitos: string
          sucursal: string
          titulo: string
        }[]
      }
      authenticate_face_kiosk: {
        Args: { p_face_descriptor: number[]; p_threshold?: number }
        Returns: {
          apellido: string
          confidence_score: number
          email: string
          empleado_id: string
          nombre: string
          user_id: string
        }[]
      }
      blanquear_pins_con_dni: {
        Args: Record<PropertyKey, never>
        Returns: {
          out_apellido: string
          out_dni: string
          out_email: string
          out_empleado_id: string
          out_legajo: string
          out_nombre: string
          out_pin_asignado: string
        }[]
      }
      calcular_antiguedad_anios: {
        Args: { fecha_ingreso: string }
        Returns: number
      }
      calcular_dias_habiles: {
        Args: { fecha_fin: string; fecha_inicio: string }
        Returns: number
      }
      calcular_dias_laborables_antes: {
        Args: { dias_necesarios?: number; fecha_feriado: string }
        Returns: string
      }
      calcular_dias_laborales_antes: {
        Args: { dias_laborales: number; fecha_objetivo: string }
        Returns: string
      }
      calcular_distribucion_costos: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          centro_costo_id: string
          empleado_id: string
          horas: number
          tramos: number
          tramos_sin_ubicacion: number
        }[]
      }
      calcular_horas_mes: {
        Args: { p_empleado_id: string; p_periodo: string }
        Returns: {
          ausencias: number
          dias_trabajados: number
          horas_extras_100: number
          horas_extras_50: number
          horas_normales: number
          llegadas_tarde: number
        }[]
      }
      calcular_saldo_vacaciones: {
        Args: { p_anio: number; p_empleado_id: string }
        Returns: number
      }
      calcular_vacaciones_ley_argentina: {
        Args: { p_anio: number; p_empleado_id: string }
        Returns: number
      }
      can_edit_calendario: { Args: { _cal: string }; Returns: boolean }
      can_manage_calendario_afectados: {
        Args: { _calendario_id: string }
        Returns: boolean
      }
      can_manage_payroll: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_view_calendario: { Args: { _cal: string }; Returns: boolean }
      cfg_num: { Args: { _clave: string; _def: number }; Returns: number }
      check_facial_auth_rate_limit: {
        Args: {
          p_block_minutes?: number
          p_ip_address: unknown
          p_max_attempts?: number
          p_window_minutes?: number
        }
        Returns: {
          allowed: boolean
          attempts_remaining: number
          blocked_until: string
        }[]
      }
      cleanup_old_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      crear_tareas_feriados: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      current_empleado_id: { Args: Record<PropertyKey, never>; Returns: string }
      current_user_is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
      current_user_sucursal_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      dashboard_estado_personal_hoy: {
        Args: Record<PropertyKey, never>
        Returns: {
          apellido: string
          avatar_url: string
          empleado_id: string
          estado: string
          hora_entrada: string
          hora_evento: string
          nombre: string
          puesto: string
          sucursal_id: string
          sucursal_nombre: string
        }[]
      }
      delegacion_masiva_tareas: {
        Args: {
          p_comentarios?: string
          p_delegado_por: string
          p_empleado_destino_id: string
          p_tarea_ids: string[]
        }
        Returns: Json
      }
      distancia_metros: {
        Args: { lat1: number; lat2: number; lon1: number; lon2: number }
        Returns: number
      }
      docs_ingreso_empleado: {
        Args: { p_empleado_id: string }
        Returns: {
          contenido: string
          documento_id: string
          firmado: boolean
          tipo: string
          titulo: string
          url_archivo: string
        }[]
      }
      domingo_empleados: {
        Args: { p_fecha: string }
        Returns: {
          apellido: string
          ausencia: string
          id: string
          nombre: string
          sucursal: string
          sucursal_id: string
        }[]
      }
      domingo_es_encargado: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      domingo_historial: {
        Args: { p_fecha: string; p_semanas?: number }
        Returns: {
          empleado_id: string
          fecha: string
        }[]
      }
      empleado_activo_por_texto: { Args: { p_id: string }; Returns: boolean }
      encargado_empleados_visibles: {
        Args: { _gerente: string }
        Returns: string[]
      }
      entrevista_datos_invitacion: { Args: { _token: string }; Returns: Json }
      entrevista_generar_token: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      entrevista_liberar_slot: {
        Args: { _entrevista_id: string }
        Returns: boolean
      }
      entrevista_puestos_publicos: {
        Args: { _token: string }
        Returns: {
          id: string
          nombre: string
        }[]
      }
      entrevista_reservar: {
        Args: { _slot_id: string; _token: string }
        Returns: Json
      }
      entrevista_reservar_abierta: {
        Args: {
          _apellido: string
          _nombre: string
          _puesto_id?: string
          _slot_id: string
          _telefono: string
          _token: string
        }
        Returns: Json
      }
      entrevista_slots_publicos: {
        Args: { _token: string }
        Returns: {
          fecha: string
          hora_fin: string
          hora_inicio: string
          slot_id: string
        }[]
      }
      entrevistas_generar_slots: {
        Args: { _config_id: string; _desde: string; _hasta: string }
        Returns: number
      }
      enviar_planificacion_a_validacion: {
        Args: { p_planificacion_id: string }
        Returns: undefined
      }
      estado_firmas_reglamento: {
        Args: Record<PropertyKey, never>
        Returns: {
          descripcion_puesto: boolean
          empleado_id: string
          nombre: string
          puesto: string
          reglamento: boolean
          sucursal: string
          tiene_descripcion: boolean
        }[]
      }
      evaluar_puntualidad_mensual: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      generar_pins_masivo: {
        Args: Record<PropertyKey, never>
        Returns: {
          apellido: string
          empleado_id: string
          legajo: string
          nombre: string
          pin_generado: string
          ya_tenia_pin: boolean
        }[]
      }
      generar_tareas_justificacion_semana: {
        Args: { p_desde?: string; p_hasta?: string }
        Returns: number
      }
      gerente_resolver_solicitud: {
        Args: {
          p_aprobar: boolean
          p_comentario?: string
          p_id: string
          p_tipo: string
        }
        Returns: Json
      }
      get_clusters_fichajes_gps: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          cantidad: number
          lat: number
          lon: number
          punto_nombre: string
        }[]
      }
      get_cumpleanos_rango: {
        Args: { _desde: string; _hasta: string }
        Returns: {
          empleado_id: string
          fecha_cumple: string
          nombre: string
        }[]
      }
      get_current_date_argentina: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_current_empleado: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_current_empleado_full: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          avatar_url: string
          email: string
          fecha_ingreso: string
          grupo_id: string
          id: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
        }[]
      }
      get_current_empleado_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          email: string
          fecha_ingreso: string
          id: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
        }[]
      }
      get_empleado_basic_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          avatar_url: string
          email: string
          fecha_ingreso: string
          id: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
        }[]
      }
      get_empleado_for_rating: {
        Args: { empleado_uuid: string }
        Returns: {
          apellido: string
          avatar_url: string
          id: string
          nombre: string
          puesto: string
        }[]
      }
      get_empleado_full_admin_only: {
        Args: { empleado_uuid: string }
        Returns: {
          activo: boolean
          apellido: string
          avatar_url: string
          dni: string
          email: string
          face_descriptor: number[]
          fecha_ingreso: string
          grupo_id: string
          id: string
          legajo: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
        }[]
      }
      get_empleado_profile_limited: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          avatar_url: string
          email: string
          fecha_ingreso: string
          id: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
        }[]
      }
      get_empleado_sensitive_admin_only: {
        Args: { empleado_uuid: string }
        Returns: {
          direccion: string
          dni: string
          emergencia_contacto_nombre: string
          emergencia_contacto_telefono: string
          estado_civil: string
          fecha_nacimiento: string
          id: string
          salario: number
          telefono: string
        }[]
      }
      get_empleados_kiosk_minimal: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          avatar_url: string
          id: string
          nombre: string
        }[]
      }
      get_employees_for_kiosk: {
        Args: Record<PropertyKey, never>
        Returns: {
          apellido: string
          email: string
          id: string
          nombre: string
        }[]
      }
      get_estadisticas_puntualidad: {
        Args: {
          p_empleado_id: string
          p_fecha_fin?: string
          p_fecha_inicio?: string
        }
        Returns: {
          dias_puntuales: number
          porcentaje_puntualidad: number
          puede_obtener_insignia: boolean
          total_dias: number
        }[]
      }
      get_eventos_asistencia: {
        Args: {
          p_desde: string
          p_empleados?: string[]
          p_hasta: string
          p_sucursales?: string[]
          p_tipos?: string[]
        }
        Returns: {
          categoria_color: string
          categoria_id: string
          categoria_nombre: string
          detalle: string
          empleado_apellido: string
          empleado_id: string
          empleado_legajo: string
          empleado_nombre: string
          es_justificada: boolean
          evento_id: string
          fecha: string
          hora_programada: string
          hora_real: string
          justificacion_id: string
          minutos_retraso: number
          observacion: string
          sucursal_id: string
          sucursal_nombre: string
          tipo_evento: string
        }[]
      }
      get_facial_config: { Args: { config_key: string }; Returns: string }
      get_feriados_trabajados: {
        Args: {
          p_desde: string
          p_empleados?: string[]
          p_hasta: string
          p_sucursales?: string[]
        }
        Returns: {
          empleado_apellido: string
          empleado_id: string
          empleado_legajo: string
          empleado_nombre: string
          fecha: string
          feriado_nombre: string
          hora_entrada: string
          hora_salida: string
          horas_trabajadas: number
          sucursal_id: string
          sucursal_nombre: string
        }[]
      }
      get_fichajes_ubicaciones: {
        Args: { p_desde: string; p_empleados?: string[]; p_hasta: string }
        Returns: {
          centro_costo_id: string
          centro_costo_nombre: string
          dentro_radio: boolean
          distancia_metros: number
          empleado_apellido: string
          empleado_id: string
          empleado_nombre: string
          fichaje_id: string
          latitud: number
          longitud: number
          metodo: string
          punto_id: string
          punto_nombre: string
          punto_radio: number
          sucursal_id: string
          sucursal_nombre: string
          timestamp_real: string
          tipo: string
        }[]
      }
      get_indice_ausentismo: {
        Args: {
          p_desde: string
          p_empleados?: string[]
          p_excluir_vacaciones?: boolean
          p_hasta: string
          p_sucursales?: string[]
        }
        Returns: {
          categoria_color: string
          categoria_id: string
          categoria_nombre: string
          dia_semana: number
          empleado_apellido: string
          empleado_id: string
          empleado_legajo: string
          empleado_nombre: string
          es_ausente: boolean
          es_esperado: boolean
          es_justificada: boolean
          estado: string
          fecha: string
          horas_esperadas: number
          observacion: string
          sucursal_id: string
          sucursal_nombre: string
        }[]
      }
      get_kiosk_config_value: { Args: { p_clave: string }; Returns: string }
      get_manager_employee_view: {
        Args: Record<PropertyKey, never>
        Returns: {
          activo: boolean
          apellido: string
          created_at: string
          fecha_ingreso: string
          grupo_id: string
          id: string
          nombre: string
          rol: Database["public"]["Enums"]["user_role"]
          sucursal_id: string
          updated_at: string
        }[]
      }
      get_novedades_liquidacion: {
        Args: {
          p_desde: string
          p_empleados?: string[]
          p_hasta: string
          p_sucursales?: string[]
        }
        Returns: {
          detalle: string
          dia_semana: number
          empleado_apellido: string
          empleado_id: string
          empleado_legajo: string
          empleado_nombre: string
          estado: string
          fecha: string
          feriado_nombre: string
          hora_entrada_esperada: string
          hora_salida_esperada: string
          horas_esperadas: number
          horas_trabajadas: number
          justificacion_id: string
          sucursal_id: string
          sucursal_nombre: string
          turno_nombre: string
        }[]
      }
      get_presupuesto_resumen: {
        Args: Record<PropertyKey, never>
        Returns: {
          anual: number
          disponible_mes: number
          mes_actual: number
          porcentaje_utilizado: number
          utilizado_mes: number
        }[]
      }
      get_sugerencias_justificacion: {
        Args: { p_desde: string; p_empleados?: string[]; p_hasta: string }
        Returns: {
          detalle: string
          empleado_id: string
          fecha: string
          origen: string
        }[]
      }
      h2_aplicar_plantilla: {
        Args: { _destino: string; _plantilla: string; _semana_n: number }
        Returns: number
      }
      h2_copiar_semana: {
        Args: { _destino: string; _origen: string }
        Returns: number
      }
      h2_crear_plan: {
        Args: { _semana: string; _sucursal: string }
        Returns: string
      }
      h2_enviar: { Args: { _plan: string }; Returns: undefined }
      h2_es_gerente_de: { Args: { _suc: string }; Returns: boolean }
      h2_es_rrhh: { Args: Record<PropertyKey, never>; Returns: boolean }
      h2_nueva_version: {
        Args: { _motivo: string; _plan: string }
        Returns: string
      }
      h2_publicar: {
        Args: { _excepcion?: string; _plan: string }
        Returns: undefined
      }
      h2_quitar_importado_aprobado: {
        Args: { _motivo: string; _turno: string }
        Returns: string
      }
      h2_resolver: {
        Args: { _aprobar: boolean; _obs: string; _plan: string }
        Returns: undefined
      }
      h2_turno_publicado: {
        Args: { _empleado: string; _fecha: string }
        Returns: {
          descanso_fin: string
          descanso_inicio: string
          hora_entrada: string
          hora_salida: string
          sucursal_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hash_pin: { Args: { p_pin: string }; Returns: string }
      informe_puntualidad: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          apellido: string
          empleado_id: string
          fecha: string
          justificado: boolean
          minutos: number
          nombre: string
          programada: string
          real_fin: string
          real_inicio: string
          sucursal_id: string
          tipo: string
        }[]
      }
      insert_demo_cruces_rojas: {
        Args: { p_empleado_id: string }
        Returns: undefined
      }
      insert_fichaje_auditoria: {
        Args: {
          p_accion: string
          p_datos_anteriores?: Json
          p_datos_nuevos?: Json
          p_registro_id: string
          p_tabla_afectada: string
        }
        Returns: string
      }
      insumos_cerrar_control: {
        Args: { p_control_nro: number; p_fecha: string; p_sucursal_id: string }
        Returns: number
      }
      insumos_reabrir_control: {
        Args: { p_control_nro: number; p_fecha: string; p_sucursal_id: string }
        Returns: number
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_or_manager: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_admin_rrhh: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_authenticated_user: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_calendario_compartido_con_actual: {
        Args: { _calendario_id: string }
        Returns: boolean
      }
      is_gerente_de_sucursal: {
        Args: { _sucursal_id: string }
        Returns: boolean
      }
      is_gerente_sucursal: {
        Args: { sucursal_uuid?: string }
        Returns: boolean
      }
      is_manager_of_branch: { Args: { branch_id: string }; Returns: boolean }
      is_owner_calendario: {
        Args: { _calendario_id: string }
        Returns: boolean
      }
      is_valid_rating_token: { Args: { token_value: string }; Returns: boolean }
      kiosk_buscar_empleado: {
        Args: { p_termino: string }
        Returns: {
          apellido: string
          avatar_url: string
          id: string
          legajo: string
          nombre: string
          sucursal_nombre: string
          tiene_pin: boolean
        }[]
      }
      kiosk_check_vacaciones_conflictos: {
        Args: {
          p_empleado_id: string
          p_fecha_fin: string
          p_fecha_inicio: string
        }
        Returns: Json
      }
      kiosk_contador_exigencia: {
        Args: { p_empleado_id: string }
        Returns: Json
      }
      kiosk_es_primer_checkin_del_dia: {
        Args: { p_empleado_id: string }
        Returns: boolean
      }
      kiosk_fichaje_pin: {
        Args: {
          p_datos?: Json
          p_empleado_id: string
          p_foto_base64?: string
          p_lat?: number
          p_lng?: number
          p_pin: string
          p_tipo?: string
        }
        Returns: {
          fichaje_id: string
          mensaje: string
          success: boolean
          tipo_fichaje: string
        }[]
      }
      kiosk_get_acciones: {
        Args: { p_empleado_id: string }
        Returns: {
          accion: string
        }[]
      }
      kiosk_get_alert_config: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      kiosk_get_autogestion_secciones: {
        Args: { p_empleado_id: string }
        Returns: {
          activo: boolean
          clave: string
          descripcion: string | null
          id: string
          opciones: NonNullable<Json>
          orden: number
          puestos_ids: string[]
          sucursales_ids: string[]
          titulo: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "autogestion_secciones"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      kiosk_get_empleado_flags: {
        Args: { p_empleado_id: string }
        Returns: {
          gps_obligatorio: boolean
          liveness_obligatorio: boolean
        }[]
      }
      kiosk_get_limpieza_hoy: {
        Args: { p_empleado_id: string }
        Returns: {
          dia_semana: number
          id: string
          zona: string
        }[]
      }
      kiosk_get_minutos_pausa: {
        Args: { p_empleado_id: string }
        Returns: number
      }
      kiosk_get_novedades: {
        Args: { p_empleado_id: string }
        Returns: {
          contenido: string
          id: string
          imprimible: boolean
          titulo: string
        }[]
      }
      kiosk_get_pausa_activa: { Args: { p_empleado_id: string }; Returns: Json }
      kiosk_get_pausa_inicio: {
        Args: { p_desde: string; p_empleado_id: string }
        Returns: {
          id: string
          timestamp_real: string
        }[]
      }
      kiosk_get_tareas: {
        Args: { p_empleado_id: string; p_limit?: number }
        Returns: {
          descripcion: string
          estado: string
          fecha_limite: string
          id: string
          prioridad: string
          titulo: string
        }[]
      }
      kiosk_get_tareas_vencen_hoy: {
        Args: { p_empleado_id: string }
        Returns: {
          descripcion: string
          fecha_limite: string
          id: string
          prioridad: string
          titulo: string
        }[]
      }
      kiosk_get_turno_descanso: {
        Args: { p_empleado_id: string }
        Returns: {
          hora_desde: string
          hora_hasta: string
          numero_turno: number
          semana_fin: string
          semana_inicio: string
        }[]
      }
      kiosk_get_turno_empleado: {
        Args: { p_empleado_id: string }
        Returns: Json
      }
      kiosk_guardar_foto_verificacion: {
        Args: {
          p_empleado_id: string
          p_fichaje_id: string
          p_foto_storage_path: string
          p_foto_url: string
          p_latitud?: number
          p_longitud?: number
          p_metodo?: string
        }
        Returns: Json
      }
      kiosk_insert_fichaje: {
        Args: {
          p_confianza: number
          p_datos?: Json
          p_empleado_id: string
          p_lat?: number
          p_lng?: number
        }
        Returns: string
      }
      kiosk_insert_fichaje_secure: {
        Args: {
          p_confianza: number
          p_datos?: Json
          p_device_token?: string
          p_empleado_id: string
          p_lat?: number
          p_lng?: number
        }
        Returns: string
      }
      kiosk_items_elementos: {
        Args: Record<PropertyKey, never>
        Returns: {
          nombre: string
        }[]
      }
      kiosk_limpiar_fichajes_hoy: {
        Args: { p_empleado_id: string }
        Returns: Json
      }
      kiosk_marcar_novedad_vista: {
        Args: { p_empleado_id: string; p_novedad_id: string }
        Returns: undefined
      }
      kiosk_mis_metricas: {
        Args: { p_empleado_id: string; p_mes?: string }
        Returns: Json
      }
      kiosk_mis_pedidos: {
        Args: { p_empleado_id: string }
        Returns: {
          comentario: string
          created_at: string
          detalle: string
          estado: string
          etapa: string
          id: string
          tipo: string
        }[]
      }
      kiosk_preparar_pausa_excedida_test: {
        Args: { p_empleado_id: string; p_minutos_pausa?: number }
        Returns: Json
      }
      kiosk_registrar_cruz_roja: {
        Args: {
          p_empleado_id: string
          p_fichaje_id?: string
          p_minutos_diferencia?: number
          p_observaciones?: string
          p_tipo_infraccion: string
        }
        Returns: string
      }
      kiosk_registrar_limpieza: {
        Args: {
          p_asignacion_id: string
          p_completada: boolean
          p_empleado_id: string
        }
        Returns: undefined
      }
      kiosk_registrar_ubicacion_reciente: {
        Args: {
          p_accuracy?: number
          p_empleado_id: string
          p_fichaje_id?: string
          p_lat: number
          p_lng: number
          p_metodo?: string
        }
        Returns: undefined
      }
      kiosk_reglamento_pendiente: {
        Args: { p_empleado_id: string }
        Returns: boolean
      }
      kiosk_reservar_charla: {
        Args: { p_empleado_id: string; p_motivo?: string; p_slot_id: string }
        Returns: Json
      }
      kiosk_revertir_fichaje_sin_foto: {
        Args: { p_fichaje_id: string; p_motivo?: string }
        Returns: {
          mensaje: string
          success: boolean
        }[]
      }
      kiosk_slots_charla: {
        Args: Record<PropertyKey, never>
        Returns: {
          fecha: string
          hora_fin: string
          hora_inicio: string
          slot_id: string
        }[]
      }
      kiosk_solicitar_adelanto: {
        Args: { p_empleado_id: string; p_monto: number }
        Returns: Json
      }
      kiosk_solicitar_cambio_horario: {
        Args: {
          p_compensar?: boolean
          p_detalle: string
          p_empleado_id: string
          p_entrada: string
          p_fecha: string
          p_motivo: string
          p_salida: string
        }
        Returns: Json
      }
      kiosk_solicitar_elemento: {
        Args: {
          p_cantidad: number
          p_elemento: string
          p_empleado_id: string
          p_motivo: string
          p_talle: string
        }
        Returns: Json
      }
      kiosk_solicitar_vacaciones: {
        Args: {
          p_empleado_id: string
          p_fecha_fin: string
          p_fecha_inicio: string
          p_motivo?: string
        }
        Returns: Json
      }
      kiosk_upload_facial_photo: {
        Args: { p_empleado_id: string; p_photo_url: string }
        Returns: string
      }
      kiosk_validar_descanso_turno: {
        Args: { p_empleado_id: string; p_fichaje_id: string }
        Returns: Json
      }
      kiosk_verificar_pin: {
        Args: { p_empleado_id: string; p_pin: string }
        Returns: {
          apellido: string
          email: string
          empleado_id: string
          intentos_restantes: number
          mensaje: string
          nombre: string
          valido: boolean
        }[]
      }
      log_empleado_access: {
        Args: {
          p_datos_accedidos?: string[]
          p_empleado_id: string
          p_ip?: unknown
          p_tipo_acceso: string
          p_user_agent?: string
        }
        Returns: undefined
      }
      log_security_event: {
        Args: {
          p_details?: Json
          p_event_type: string
          p_ip?: unknown
          p_user_agent?: string
          p_user_id: string
        }
        Returns: undefined
      }
      mi_puntualidad_mes: { Args: { p_empleado_id: string }; Returns: Json }
      notificar_evento_calendario_a_empleado: {
        Args: { _empleado_id: string; _evento_id: string }
        Returns: undefined
      }
      obtener_calculo_vacaciones_todos: {
        Args: { p_anio: number }
        Returns: {
          antiguedad_anios: number
          antiguedad_meses: number
          apellido: string
          dias_en_sistema: number
          dias_segun_ley: number
          dias_usados: number
          empleado_id: string
          fecha_ingreso: string
          legajo: string
          nombre: string
          sucursal_id: string
        }[]
      }
      panel_encargado_alertas: {
        Args: { p_desde: string; p_gerente?: string }
        Returns: Json
      }
      panel_encargado_marcar_entregado: {
        Args: { p_id: string }
        Returns: undefined
      }
      panel_encargado_pedidos: { Args: { p_gerente?: string }; Returns: Json }
      panel_encargado_semana: {
        Args: { p_gerente?: string; p_semana: string }
        Returns: Json
      }
      personal_para_controles: {
        Args: Record<PropertyKey, never>
        Returns: {
          apellido: string
          id: string
          nombre: string
          sucursal_id: string
        }[]
      }
      programar_reuniones_auto: {
        Args: { p_sucursal_id?: string }
        Returns: number
      }
      puede_operar_checklist: { Args: { _control: string }; Returns: boolean }
      puede_operar_foto_control: { Args: { _path: string }; Returns: boolean }
      puede_operar_sucursal: {
        Args: { _modulo: string; _sucursal: string }
        Returns: boolean
      }
      recalcular_fichajes_tardios_empleado: {
        Args: { p_empleado_id: string; p_fecha_desde?: string }
        Returns: undefined
      }
      recalcular_incidencias_empleado: {
        Args: { p_empleado_id: string; p_fecha_desde?: string }
        Returns: Json
      }
      recalcular_incidencias_preview: {
        Args: { _empleado?: string; _mes: string; _sucursal?: string }
        Returns: {
          empleado: string
          empleado_id: string
          fecha: string
          fuente: string
          hora_fin: string
          hora_programada_antes: string
          hora_programada_despues: string
          hora_real: string
          incidencia_id: string
          justificado: boolean
          minutos_antes: number
          minutos_despues: number
          omitido: string
          tipo: string
        }[]
      }
      recalcular_pausas_excedidas_empleado: {
        Args: { p_empleado_id: string; p_fecha_desde?: string }
        Returns: undefined
      }
      recalcular_pausas_excedidas_fecha: {
        Args: { p_fecha?: string }
        Returns: {
          registros_creados: number
          registros_eliminados: number
        }[]
      }
      recalcular_todos_saldos_vacaciones: {
        Args: { p_anio: number }
        Returns: {
          actualizado: boolean
          apellido: string
          dias_anteriores: number
          dias_nuevos: number
          empleado_id: string
          nombre: string
        }[]
      }
      registrar_actividad_insumos: {
        Args: { p_accion: string; p_detalle?: string; p_sucursal_id: string }
        Returns: string
      }
      registrar_delegacion_tarea: {
        Args: {
          p_comentarios?: string
          p_empleado_destino_id: string
          p_tarea_id: string
        }
        Returns: string
      }
      registrar_intento_login:
        | {
            Args: {
              p_datos_adicionales?: Json
              p_email: string
              p_evento: string
              p_exitoso?: boolean
              p_mensaje_error?: string
              p_metodo?: string
              p_user_id?: string
            }
            Returns: string
          }
        | {
            Args: {
              p_datos_adicionales?: Json
              p_email: string
              p_evento: string
              p_exitoso: boolean
              p_mensaje_error?: string
              p_metodo: string
              p_user_id?: string
            }
            Returns: undefined
          }
      registrar_intento_login_v2: {
        Args: {
          p_datos_adicionales?: Json
          p_email: string
          p_evento: string
          p_exitoso: boolean
          p_mensaje_error?: string
          p_metodo: string
          p_user_id?: string
        }
        Returns: undefined
      }
      reset_facial_auth_rate_limit: {
        Args: { p_ip_address: unknown }
        Returns: undefined
      }
      resolver_grupo_empleados: {
        Args: { _grupo_id: string }
        Returns: string[]
      }
      resolver_horario_dia: {
        Args: { _empleado: string; _fecha: string }
        Returns: {
          fuente: string
          hora_entrada: string
          pausa_min: number
        }[]
      }
      resolver_planificacion: {
        Args: {
          p_aprobar: boolean
          p_motivo?: string
          p_planificacion_id: string
        }
        Returns: undefined
      }
      revertir_planificacion_semanal: {
        Args: { _planificacion_id: string }
        Returns: number
      }
      tiene_permiso_operativo: { Args: { _modulo: string }; Returns: boolean }
      user_has_admin_role: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      validar_geocerca: {
        Args: {
          lat_empleado: number
          lng_empleado: number
          ubicacion_id: string
        }
        Returns: boolean
      }
      validate_kiosk_device: {
        Args: { p_device_token: string }
        Returns: {
          device_id: string
          device_name: string
          is_valid: boolean
          sucursal_id: string
        }[]
      }
      verificar_empleados_sin_salida: {
        Args: Record<PropertyKey, never>
        Returns: {
          empleado_id: string
          hora_salida_esperada: string
          minutos_retraso: number
          nombre_completo: string
          telefono: string
        }[]
      }
    }
    Enums: {
      anotacion_categoria:
        | "apercibimiento"
        | "llamado_atencion"
        | "orden_no_acatada"
        | "no_uso_uniforme"
        | "uso_celular"
        | "tardanza"
        | "ausencia_injustificada"
        | "actitud_positiva"
        | "mejora_desempeno"
        | "otro"
      asignacion_estado: "pendiente" | "entregado"
      beneficiario_tipo: "empleado" | "grupo"
      candidato_estado:
        | "nuevo"
        | "preseleccionado"
        | "seleccionado_entrevista"
        | "invitacion_generada"
        | "pendiente_reserva"
        | "entrevista_confirmada"
        | "entrevistado"
        | "no_asistio"
        | "descartado"
        | "seleccionado"
      centro_costo_tipo:
        | "operativo"
        | "ventas"
        | "administrativo"
        | "deposito"
        | "otro"
      checklist_estado_item: "cumple" | "parcial" | "no_cumple"
      concepto_categoria: "haberes" | "descuentos" | "contribuciones"
      concepto_tipo: "remunerativo" | "no_remunerativo" | "deduccion"
      desafio_estado: "borrador" | "activo" | "finalizado"
      desafio_tipo_periodo: "semanal" | "mensual" | "semestral" | "anual"
      disponibilidad_excepcion_tipo: "bloqueo_dia" | "disponibilidad_extra"
      entrevista_estado:
        | "pendiente"
        | "confirmada"
        | "realizada"
        | "no_asistio"
        | "cancelada"
      fichaje_estado: "valido" | "pendiente" | "rechazado" | "corregido"
      fichaje_metodo: "facial" | "manual" | "automatico" | "pin"
      fichaje_tipo: "entrada" | "salida" | "pausa_inicio" | "pausa_fin"
      forma_pago: "transferencia" | "efectivo" | "cheque"
      incidencia_estado: "pendiente" | "aprobada" | "rechazada"
      incidencia_tipo:
        | "olvido"
        | "error_tecnico"
        | "justificacion"
        | "correccion"
        | "descanso_fuera_turno"
        | "descanso_sin_turno"
      liquidacion_estado:
        | "borrador"
        | "calculada"
        | "aprobada"
        | "pagada"
        | "cerrada"
      movimiento_tipo: "egreso" | "ajuste" | "ingreso"
      periodo_estado: "abierto" | "cerrado"
      premio_tipo:
        | "fisico"
        | "digital"
        | "experiencia"
        | "descuento"
        | "reconocimiento"
      recibo_concepto_tipo: "haber" | "descuento" | "contribucion"
      slot_estado: "disponible" | "reservado" | "bloqueado"
      solicitud_estado:
        | "pendiente"
        | "aprobada"
        | "rechazada"
        | "cancelada"
        | "gozadas"
      tarea_estado: "pendiente" | "en_progreso" | "completada" | "cancelada"
      tarea_prioridad: "baja" | "media" | "alta" | "urgente"
      turno_tipo: "normal" | "nocturno" | "partido" | "flexible"
      user_role: "admin_rrhh" | "gerente_sucursal" | "lider_grupo" | "empleado"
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
      anotacion_categoria: [
        "apercibimiento",
        "llamado_atencion",
        "orden_no_acatada",
        "no_uso_uniforme",
        "uso_celular",
        "tardanza",
        "ausencia_injustificada",
        "actitud_positiva",
        "mejora_desempeno",
        "otro",
      ],
      asignacion_estado: ["pendiente", "entregado"],
      beneficiario_tipo: ["empleado", "grupo"],
      candidato_estado: [
        "nuevo",
        "preseleccionado",
        "seleccionado_entrevista",
        "invitacion_generada",
        "pendiente_reserva",
        "entrevista_confirmada",
        "entrevistado",
        "no_asistio",
        "descartado",
        "seleccionado",
      ],
      centro_costo_tipo: [
        "operativo",
        "ventas",
        "administrativo",
        "deposito",
        "otro",
      ],
      checklist_estado_item: ["cumple", "parcial", "no_cumple"],
      concepto_categoria: ["haberes", "descuentos", "contribuciones"],
      concepto_tipo: ["remunerativo", "no_remunerativo", "deduccion"],
      desafio_estado: ["borrador", "activo", "finalizado"],
      desafio_tipo_periodo: ["semanal", "mensual", "semestral", "anual"],
      disponibilidad_excepcion_tipo: ["bloqueo_dia", "disponibilidad_extra"],
      entrevista_estado: [
        "pendiente",
        "confirmada",
        "realizada",
        "no_asistio",
        "cancelada",
      ],
      fichaje_estado: ["valido", "pendiente", "rechazado", "corregido"],
      fichaje_metodo: ["facial", "manual", "automatico", "pin"],
      fichaje_tipo: ["entrada", "salida", "pausa_inicio", "pausa_fin"],
      forma_pago: ["transferencia", "efectivo", "cheque"],
      incidencia_estado: ["pendiente", "aprobada", "rechazada"],
      incidencia_tipo: [
        "olvido",
        "error_tecnico",
        "justificacion",
        "correccion",
        "descanso_fuera_turno",
        "descanso_sin_turno",
      ],
      liquidacion_estado: [
        "borrador",
        "calculada",
        "aprobada",
        "pagada",
        "cerrada",
      ],
      movimiento_tipo: ["egreso", "ajuste", "ingreso"],
      periodo_estado: ["abierto", "cerrado"],
      premio_tipo: [
        "fisico",
        "digital",
        "experiencia",
        "descuento",
        "reconocimiento",
      ],
      recibo_concepto_tipo: ["haber", "descuento", "contribucion"],
      slot_estado: ["disponible", "reservado", "bloqueado"],
      solicitud_estado: [
        "pendiente",
        "aprobada",
        "rechazada",
        "cancelada",
        "gozadas",
      ],
      tarea_estado: ["pendiente", "en_progreso", "completada", "cancelada"],
      tarea_prioridad: ["baja", "media", "alta", "urgente"],
      turno_tipo: ["normal", "nocturno", "partido", "flexible"],
      user_role: ["admin_rrhh", "gerente_sucursal", "lider_grupo", "empleado"],
    },
  },
} as const
