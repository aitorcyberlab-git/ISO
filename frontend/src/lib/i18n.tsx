import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Locale = "es" | "en" | "fr" | "de";

export interface LocaleOption {
  code: Locale;
  label: string;
  flag: string;
}

export const localeOptions: LocaleOption[] = [
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
];

// Translation keys used across the app
export interface Translations {
  // Navigation
  nav_dashboard: string;
  nav_documents: string;
  nav_annex: string;
  nav_audit: string;
  nav_action_plan: string;
  nav_companies: string;
  nav_my_company: string;
  nav_navigation: string;
  nav_users: string;

  // Login
  login_title: string;
  login_subtitle: string;
  login_username: string;
  login_username_placeholder: string;
  login_password: string;
  login_password_placeholder: string;
  login_button: string;
  login_error_invalid: string;
  login_footer: string;

  // User Management
  users_title: string;
  users_subtitle: string;
  users_new: string;
  users_edit: string;
  users_access_denied: string;
  users_admin_only: string;
  users_no_users: string;
  users_col_username: string;
  users_col_name: string;
  users_col_email: string;
  users_col_role: string;
  users_col_status: string;
  users_col_actions: string;
  users_role_admin: string;
  users_role_user: string;
  users_status_active: string;
  users_status_inactive: string;
  users_activate: string;
  users_deactivate: string;
  users_new_password: string;
  users_password_placeholder_edit: string;
  users_name_placeholder: string;
  users_delete_title: string;
  users_delete_desc: string;

  // Common
  common_save: string;
  common_cancel: string;
  common_delete: string;
  common_edit: string;
  common_create: string;
  common_search: string;
  common_loading: string;
  common_confirm: string;
  common_back: string;
  common_next: string;
  common_previous: string;
  common_page_of: string;
  common_no_results: string;
  common_login: string;
  common_logout: string;
  common_error: string;
  common_success: string;
  common_download: string;
  common_generating: string;
  common_saved_ok: string;
  common_auto_saving: string;
  common_unsaved_changes: string;
  common_last_saved: string;
  common_save_progress: string;
  common_all: string;
  common_back_dashboard: string;
  common_no_assigned: string;
  common_no_date: string;
  common_no_description: string;
  common_overdue: string;

  // Dashboard / Index
  idx_badge: string;
  idx_title: string;
  idx_subtitle: string;
  idx_btn_documents: string;
  idx_btn_checklist: string;
  idx_btn_companies: string;
  idx_btn_new_audit: string;
  idx_docs_completed: string;
  idx_controls_completed: string;
  idx_controls_in_progress: string;
  idx_controls_pending: string;
  idx_doc_library: string;
  idx_doc_library_desc: string;
  idx_view_all_docs: string;
  idx_annex_checklist: string;
  idx_annex_desc: string;
  idx_view_full_checklist: string;
  idx_overall_progress: string;
  idx_overall_progress_desc: string;
  idx_documents_label: string;
  idx_annex_controls_label: string;
  idx_total_progress: string;
  idx_general_average: string;
  idx_footer_title: string;
  idx_footer_desc: string;
  idx_in_progress_badge: string;
  idx_pending_badge: string;
  idx_templates_desc: string;
  idx_93_controls: string;
  idx_completed_label: string;

  // Documents page
  docs_title: string;
  docs_subtitle: string;
  docs_search_placeholder: string;
  docs_mandatory_only: string;
  docs_all_tab: string;
  docs_mandatory: string;
  docs_recommended: string;
  docs_clause: string;
  docs_view_document: string;
  docs_no_docs: string;
  docs_no_docs_desc: string;

  // Document Detail
  doc_detail_back: string;
  doc_detail_download_word: string;
  doc_detail_mark_complete: string;
  doc_detail_mark_incomplete: string;
  doc_detail_completed: string;

  // Annex Checklist
  annex_title: string;
  annex_subtitle: string;
  annex_overall_progress: string;
  annex_completed: string;
  annex_in_progress: string;
  annex_pending: string;
  annex_search_placeholder: string;
  annex_filter_all: string;
  annex_filter_completed: string;
  annex_filter_in_progress: string;
  annex_filter_pending: string;
  annex_status_completed: string;
  annex_status_in_progress: string;
  annex_status_pending: string;
  annex_no_controls: string;
  annex_completed_count: string;

  // Audit Checklist
  audit_title: string;
  audit_subtitle: string;
  audit_company_audited: string;
  audit_select_company_desc: string;
  audit_loading_companies: string;
  audit_no_companies: string;
  audit_add_company: string;
  audit_select_company_placeholder: string;
  audit_total: string;
  audit_compliant: string;
  audit_partial: string;
  audit_non_compliant: string;
  audit_pending: string;
  audit_evaluation_progress: string;
  audit_compliance_level: string;
  audit_controls_evaluated: string;
  audit_controls_compliant: string;
  audit_download_report: string;
  audit_action_required: string;
  audit_notes_placeholder: string;
  audit_final_result: string;
  audit_result_compliant: string;
  audit_result_partial: string;
  audit_result_non_compliant: string;
  audit_save_all: string;
  audit_download_full_report: string;
  audit_generating: string;
  audit_status_compliant: string;
  audit_status_partial: string;
  audit_status_non_compliant: string;
  audit_status_pending: string;
  audit_sector: string;
  audit_auto_saving: string;
  audit_last_saved: string;
  audit_save_progress: string;
  audit_saved_success: string;
  audit_unsaved_changes: string;

  // Action Plan
  plan_title: string;
  plan_subtitle: string;
  plan_login_title: string;
  plan_login_desc: string;
  plan_loading: string;
  plan_total: string;
  plan_completed: string;
  plan_in_progress: string;
  plan_pending: string;
  plan_high_priority: string;
  plan_overdue: string;
  plan_progress: string;
  plan_generate_from_audit: string;
  plan_ai_summary: string;
  plan_add_manual: string;
  plan_download_word: string;
  plan_no_tasks: string;
  plan_no_tasks_desc: string;
  plan_go_audit: string;
  plan_edit_task: string;
  plan_new_task: string;
  plan_control_desc: string;
  plan_corrective_action: string;
  plan_priority: string;
  plan_status: string;
  plan_responsible: string;
  plan_deadline: string;
  plan_additional_notes: string;
  plan_priority_high: string;
  plan_priority_medium: string;
  plan_priority_low: string;
  plan_status_pending: string;
  plan_status_in_progress: string;
  plan_status_completed: string;
  plan_ai_executive_summary: string;
  plan_regenerate: string;
  plan_ai_generating: string;
  plan_ai_analyzing: string;
  plan_filter_priority: string;
  plan_filter_status: string;

  // Company Settings
  settings_title: string;
  settings_subtitle: string;
  settings_general_info: string;
  settings_org_name: string;
  settings_ceo: string;
  settings_ciso: string;
  settings_it_director: string;
  settings_ops_director: string;
  settings_commercial_director: string;
  settings_legal: string;
  settings_hr: string;
  settings_date: string;
  settings_version: string;
  settings_save_data: string;
  settings_saved_ok: string;
  settings_how_title: string;
  settings_how_1: string;
  settings_how_2: string;
  settings_how_3: string;
  settings_how_4: string;

  // Empresas page
  empresas_title: string;
  empresas_subtitle: string;
  empresas_new: string;
  empresas_new_audit: string;
  empresas_edit: string;
  empresas_search_placeholder: string;
  empresas_no_companies: string;
  empresas_no_companies_desc: string;
  empresas_add: string;
  empresas_audit_btn: string;
  empresas_total: string;
  empresas_pending: string;
  empresas_in_progress: string;
  empresas_completed: string;
  empresas_login_title: string;
  empresas_login_desc: string;
  empresas_delete_title: string;
  empresas_delete_desc: string;

  // Company form
  form_company_name: string;
  form_sector: string;
  form_address: string;
  form_phone: string;
  form_email: string;
  form_contact_person: string;
  form_audit_type: string;
  form_audit_date: string;
  form_audit_status: string;
  form_notes: string;
  form_select: string;

  // Audit statuses
  status_pending: string;
  status_in_progress: string;
  status_completed: string;
  status_not_started: string;

  // Audit types
  audit_type_internal: string;
  audit_type_external: string;
  audit_type_certification: string;
  audit_type_followup: string;
  audit_type_pre_audit: string;

  // Reports (Word)
  report_audit_title: string;
  report_audit_subtitle: string;
  report_audit_company: string;
  report_stats_summary: string;
  report_total_controls: string;
  report_compliant: string;
  report_partial: string;
  report_non_compliant: string;
  report_pending: string;
  report_progress_indicators: string;
  report_evaluation: string;
  report_compliance: string;
  report_section_breakdown: string;
  report_summary_label: string;
  report_non_compliance_summary: string;
  report_no_non_compliance: string;
  report_non_compliance_count: string;
  report_control: string;
  report_status: string;
  report_observations: string;
  report_section: string;
  report_action_required: string;
  report_generated_on: string;
  report_sgsi_footer: string;
  report_confidential: string;
  report_final_result: string;
  report_result_compliant: string;
  report_result_partial: string;
  report_result_non_compliant: string;
  report_header_audit: string;

  // Action Plan Report
  report_plan_title: string;
  report_plan_subtitle: string;
  report_plan_iso: string;
  report_plan_date: string;
  report_plan_stats: string;
  report_plan_total_tasks: string;
  report_plan_completed: string;
  report_plan_in_progress: string;
  report_plan_pending: string;
  report_plan_high_priority: string;
  report_plan_overdue: string;
  report_plan_overall_progress: string;
  report_plan_ai_summary: string;
  report_plan_ai_note: string;
  report_plan_tasks_table: string;
  report_plan_tasks_detail: string;
  report_plan_priority: string;
  report_plan_control: string;
  report_plan_corrective_action: string;
  report_plan_responsible: string;
  report_plan_deadline: string;
  report_plan_status: string;
  report_plan_no_assigned: string;
  report_plan_no_date: string;
  report_plan_no_description: string;
  report_plan_notes: string;
  report_plan_section: string;
  report_plan_audit_status: string;
  report_plan_task_status: string;
  report_plan_header: string;
  report_plan_priority_high: string;
  report_plan_priority_medium: string;
  report_plan_priority_low: string;
  report_plan_status_pending: string;
  report_plan_status_in_progress: string;
  report_plan_status_completed: string;
  report_plan_audit_no_comply: string;
  report_plan_audit_partial: string;

  // Document Report
  report_doc_clause: string;
  report_doc_mandatory: string;
  report_doc_recommended: string;
  report_doc_gen_date: string;
  report_doc_reference: string;
  report_doc_type: string;
  report_doc_confidential_notice: string;

  // Date locale
  date_locale: string;
}

const es: Translations = {
  nav_dashboard: "Dashboard",
  nav_documents: "Documentos",
  nav_annex: "Anexo A",
  nav_audit: "Auditoría",
  nav_action_plan: "Plan de Acción",
  nav_companies: "Empresas",
  nav_my_company: "Mi Empresa",
  nav_navigation: "Navegación",
  nav_users: "Usuarios",

  // Login
  login_title: "Iniciar Sesión",
  login_subtitle: "Plataforma de gestión de seguridad de la información",
  login_username: "Usuario",
  login_username_placeholder: "Ingrese su usuario",
  login_password: "Contraseña",
  login_password_placeholder: "Ingrese su contraseña",
  login_button: "Iniciar Sesión",
  login_error_invalid: "Usuario o contraseña incorrectos",
  login_footer: "Sistema de Gestión ISO 27001:2022 — Acceso restringido",

  // User Management
  users_title: "Gestión de Usuarios",
  users_subtitle: "Administra los usuarios del sistema y sus permisos de acceso.",
  users_new: "Nuevo Usuario",
  users_edit: "Editar Usuario",
  users_access_denied: "Acceso Denegado",
  users_admin_only: "Solo los administradores pueden gestionar usuarios.",
  users_no_users: "No hay usuarios registrados",
  users_col_username: "Usuario",
  users_col_name: "Nombre",
  users_col_email: "Email",
  users_col_role: "Rol",
  users_col_status: "Estado",
  users_col_actions: "Acciones",
  users_role_admin: "Administrador",
  users_role_user: "Usuario",
  users_status_active: "Activo",
  users_status_inactive: "Inactivo",
  users_activate: "Activar",
  users_deactivate: "Desactivar",
  users_new_password: "Nueva Contraseña",
  users_password_placeholder_edit: "Dejar vacío para no cambiar",
  users_name_placeholder: "Nombre completo",
  users_delete_title: "Confirmar Eliminación",
  users_delete_desc: "¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.",

  common_save: "Guardar",
  common_cancel: "Cancelar",
  common_delete: "Eliminar",
  common_edit: "Editar",
  common_create: "Crear",
  common_search: "Buscar",
  common_loading: "Cargando...",
  common_confirm: "Confirmar",
  common_back: "Atrás",
  common_next: "Siguiente",
  common_previous: "Anterior",
  common_page_of: "Página {0} de {1}",
  common_no_results: "Sin resultados",
  common_login: "Iniciar Sesión",
  common_logout: "Cerrar Sesión",
  common_error: "Error",
  common_success: "Éxito",
  common_download: "Descargar",
  common_generating: "Generando...",
  common_saved_ok: "Guardado correctamente",
  common_auto_saving: "Auto-guardando...",
  common_unsaved_changes: "Cambios sin guardar",
  common_last_saved: "Último guardado:",
  common_save_progress: "Guardar Progreso",
  common_all: "Todos",
  common_back_dashboard: "Volver al Dashboard",
  common_no_assigned: "Sin asignar",
  common_no_date: "Sin fecha",
  common_no_description: "Sin descripción",
  common_overdue: "Vencida",

  // Dashboard
  idx_badge: "Sistema de Gestión de Seguridad de la Información",
  idx_title: "ISO 27001:2022",
  idx_subtitle: "Gestiona todos los documentos y controles del Anexo A necesarios para la implementación y certificación de tu SGSI.",
  idx_btn_documents: "Ver Documentos",
  idx_btn_checklist: "Checklist Anexo A",
  idx_btn_companies: "Empresas Auditadas",
  idx_btn_new_audit: "Nueva Auditoría",
  idx_docs_completed: "Documentos Completados",
  idx_controls_completed: "Controles Completados",
  idx_controls_in_progress: "Controles En Progreso",
  idx_controls_pending: "Controles Pendientes",
  idx_doc_library: "Biblioteca de Documentos",
  idx_doc_library_desc: "{0} plantillas de documentos organizadas por cláusulas ISO 27001:2022.",
  idx_view_all_docs: "Ver Todos los Documentos",
  idx_annex_checklist: "Checklist Anexo A",
  idx_annex_desc: "93 controles del Anexo A organizados en 4 categorías principales.",
  idx_view_full_checklist: "Ver Checklist Completo",
  idx_overall_progress: "Progreso General de Implementación",
  idx_overall_progress_desc: "Seguimiento del avance en la implementación del SGSI",
  idx_documents_label: "Documentos",
  idx_annex_controls_label: "Controles Anexo A",
  idx_total_progress: "Progreso Total",
  idx_general_average: "Promedio general",
  idx_footer_title: "ISO 27001:2022 - Sistema de Gestión de Seguridad de la Información",
  idx_footer_desc: "Las plantillas proporcionadas son guías de referencia. Adapte cada documento a las necesidades específicas de su organización.",
  idx_in_progress_badge: "En Curso",
  idx_pending_badge: "Pendientes",
  idx_templates_desc: "{0} plantillas de documentos para la implementación del SGSI",
  idx_93_controls: "93 controles de seguridad organizados en 4 categorías - ISO 27001:2022",
  idx_completed_label: "completados",

  // Documents
  docs_title: "Biblioteca de Documentos",
  docs_subtitle: "{0} plantillas de documentos para la implementación del SGSI",
  docs_search_placeholder: "Buscar por título, descripción o cláusula...",
  docs_mandatory_only: "Solo Obligatorios",
  docs_all_tab: "Todos",
  docs_mandatory: "Obligatorio",
  docs_recommended: "Recomendado",
  docs_clause: "Cláusula",
  docs_view_document: "Ver Documento",
  docs_no_docs: "No se encontraron documentos",
  docs_no_docs_desc: "Intenta ajustar los filtros de búsqueda",

  // Document Detail
  doc_detail_back: "Volver a Documentos",
  doc_detail_download_word: "Descargar Word",
  doc_detail_mark_complete: "Marcar como Completado",
  doc_detail_mark_incomplete: "Marcar como Incompleto",
  doc_detail_completed: "Completado",

  // Annex Checklist
  annex_title: "Checklist del Anexo A",
  annex_subtitle: "93 controles de seguridad organizados en 4 categorías - ISO 27001:2022",
  annex_overall_progress: "Progreso General",
  annex_completed: "Completados",
  annex_in_progress: "En Progreso",
  annex_pending: "Pendientes",
  annex_search_placeholder: "Buscar por código, título o descripción...",
  annex_filter_all: "Todos los estados",
  annex_filter_completed: "Completados",
  annex_filter_in_progress: "En Progreso",
  annex_filter_pending: "Pendientes",
  annex_status_completed: "Completado",
  annex_status_in_progress: "En Progreso",
  annex_status_pending: "Pendiente",
  annex_no_controls: "No se encontraron controles con los filtros actuales",
  annex_completed_count: "{0}/{1} completados ({2}%)",

  // Audit Checklist
  audit_title: "Checklist de Auditoría de Sistemas",
  audit_subtitle: "Evalúa cada control y documenta las acciones necesarias para los que no cumplan.",
  audit_company_audited: "Empresa Auditada",
  audit_select_company_desc: "Selecciona la empresa para esta auditoría",
  audit_loading_companies: "Cargando empresas...",
  audit_no_companies: "No hay empresas registradas.",
  audit_add_company: "+ Añadir Empresa",
  audit_select_company_placeholder: "Seleccionar empresa...",
  audit_total: "Total",
  audit_compliant: "Cumple",
  audit_partial: "Parcial",
  audit_non_compliant: "No Cumple",
  audit_pending: "Pendiente",
  audit_evaluation_progress: "Progreso de Evaluación",
  audit_compliance_level: "Nivel de Cumplimiento",
  audit_controls_evaluated: "{0} de {1} controles evaluados",
  audit_controls_compliant: "{0} de {1} controles cumplen",
  audit_download_report: "Descargar Informe",
  audit_action_required: "Acción requerida / Observaciones:",
  audit_notes_placeholder: "Describe qué se necesita para cumplir con este control...",
  audit_final_result: "Resultado Final de la Auditoría",
  audit_result_compliant: "🟢 Cumple Completamente",
  audit_result_partial: "🟡 Cumple Parcialmente",
  audit_result_non_compliant: "🔴 No Cumple",
  audit_save_all: "Guardar Todo",
  audit_download_full_report: "Descargar Informe Completo",
  audit_generating: "Generando...",
  audit_status_compliant: "Cumple",
  audit_status_partial: "Parcial",
  audit_status_non_compliant: "No Cumple",
  audit_status_pending: "Pendiente",
  audit_sector: "Sector",
  audit_auto_saving: "Guardando automáticamente...",
  audit_last_saved: "Último guardado:",
  audit_save_progress: "Guardar Progreso",
  audit_saved_success: "Progreso guardado correctamente",
  audit_unsaved_changes: "Cambios sin guardar",

  // Action Plan
  plan_title: "Plan de Acción",
  plan_subtitle: "Tareas priorizadas generadas automáticamente a partir de los controles que no cumplen en la auditoría.",
  plan_login_title: "Inicia sesión para continuar",
  plan_login_desc: "El Plan de Acción requiere autenticación para guardar y gestionar tus tareas en la nube.",
  plan_loading: "Cargando plan de acción...",
  plan_total: "Total",
  plan_completed: "Completadas",
  plan_in_progress: "En Progreso",
  plan_pending: "Pendientes",
  plan_high_priority: "Prioridad Alta",
  plan_overdue: "Vencidas",
  plan_progress: "Progreso del Plan de Acción",
  plan_generate_from_audit: "Generar desde Auditoría",
  plan_ai_summary: "Resumen Ejecutivo IA",
  plan_add_manual: "Añadir Tarea Manual",
  plan_download_word: "Descargar Word",
  plan_no_tasks: "No hay tareas en el plan de acción",
  plan_no_tasks_desc: "Primero completa la auditoría marcando controles como \"No Cumple\" o \"Parcial\", luego haz clic en \"Generar desde Auditoría\".",
  plan_go_audit: "Ir a la Auditoría",
  plan_edit_task: "Editar Tarea",
  plan_new_task: "Nueva Tarea",
  plan_control_desc: "Control / Descripción",
  plan_corrective_action: "Acción Correctiva",
  plan_priority: "Prioridad",
  plan_status: "Estado",
  plan_responsible: "Responsable",
  plan_deadline: "Fecha Límite",
  plan_additional_notes: "Notas Adicionales",
  plan_priority_high: "🔴 Alta",
  plan_priority_medium: "🟡 Media",
  plan_priority_low: "🔵 Baja",
  plan_status_pending: "Pendiente",
  plan_status_in_progress: "En Progreso",
  plan_status_completed: "Completada",
  plan_ai_executive_summary: "Resumen Ejecutivo con IA",
  plan_regenerate: "Regenerar",
  plan_ai_generating: "Generando...",
  plan_ai_analyzing: "Analizando controles y generando resumen ejecutivo...",
  plan_filter_priority: "Prioridad",
  plan_filter_status: "Estado",

  // Company Settings
  settings_title: "Datos de la Empresa",
  settings_subtitle: "Completa los datos de tu organización. Esta información se usará para auto-rellenar todos los documentos del SGSI.",
  settings_general_info: "Información General",
  settings_org_name: "Nombre de la Organización",
  settings_ceo: "Director General / CEO",
  settings_ciso: "CISO / Responsable de Seguridad",
  settings_it_director: "Director de TI",
  settings_ops_director: "Director de Operaciones",
  settings_commercial_director: "Director Comercial",
  settings_legal: "Responsable Legal",
  settings_hr: "Responsable de RRHH",
  settings_date: "Fecha de Elaboración",
  settings_version: "Versión del Documento",
  settings_save_data: "Guardar Datos",
  settings_saved_ok: "Datos guardados correctamente",
  settings_how_title: "💡 ¿Cómo funciona?",
  settings_how_1: "Rellena los datos de tu empresa en este formulario y guarda.",
  settings_how_2: "Ve a cualquier documento en la Biblioteca de Documentos.",
  settings_how_3: "Los campos editables aparecerán resaltados en azul. Haz clic para completarlos.",
  settings_how_4: "Una vez completado, descarga el documento con toda la información de tu empresa.",

  // Empresas page
  empresas_title: "Empresas Auditadas",
  empresas_subtitle: "Gestiona las empresas y sus auditorías de seguridad de la información.",
  empresas_new: "Nueva Empresa",
  empresas_new_audit: "Nueva Auditoría",
  empresas_edit: "Editar Empresa",
  empresas_search_placeholder: "Buscar empresas por nombre...",
  empresas_no_companies: "No hay empresas registradas",
  empresas_no_companies_desc: "Añade una empresa para comenzar a gestionar sus auditorías.",
  empresas_add: "Añadir Empresa",
  empresas_audit_btn: "Auditar",
  empresas_total: "Total Empresas",
  empresas_pending: "Pendientes",
  empresas_in_progress: "En Progreso",
  empresas_completed: "Completadas",
  empresas_login_title: "Inicia sesión para continuar",
  empresas_login_desc: "La gestión de empresas requiere autenticación para guardar y gestionar los datos en la nube.",
  empresas_delete_title: "Confirmar Eliminación",
  empresas_delete_desc: "¿Estás seguro de que deseas eliminar esta empresa? Esta acción no se puede deshacer.",

  // Company form
  form_company_name: "Nombre de la Empresa",
  form_sector: "Sector",
  form_address: "Dirección",
  form_phone: "Teléfono",
  form_email: "Email",
  form_contact_person: "Persona de Contacto",
  form_audit_type: "Tipo de Auditoría",
  form_audit_date: "Fecha de Auditoría",
  form_audit_status: "Estado de la Auditoría",
  form_notes: "Notas",
  form_select: "Seleccionar...",

  // Audit statuses
  status_pending: "Pendiente",
  status_in_progress: "En Progreso",
  status_completed: "Completada",
  status_not_started: "No Iniciada",

  // Audit types
  audit_type_internal: "Interna",
  audit_type_external: "Externa",
  audit_type_certification: "Certificación",
  audit_type_followup: "Seguimiento",
  audit_type_pre_audit: "Pre-auditoría",

  // Reports
  report_audit_title: "INFORME DE AUDITORÍA",
  report_audit_subtitle: "Checklist de Auditoría de Sistemas",
  report_audit_company: "Empresa Turística — ISO/IEC 27001:2022",
  report_stats_summary: "RESUMEN ESTADÍSTICO",
  report_total_controls: "Total Controles",
  report_compliant: "Cumple",
  report_partial: "Parcial",
  report_non_compliant: "No Cumple",
  report_pending: "Pendiente",
  report_progress_indicators: "Indicadores de Progreso",
  report_evaluation: "Evaluación",
  report_compliance: "Cumplimiento",
  report_section_breakdown: "DESGLOSE POR SECCIÓN",
  report_summary_label: "Resumen:",
  report_non_compliance_summary: "RESUMEN DE NO CONFORMIDADES",
  report_no_non_compliance: "No se encontraron no conformidades. Todos los controles evaluados cumplen.",
  report_non_compliance_count: "Se identificaron {0} no conformidades que requieren atención.",
  report_control: "Control",
  report_status: "Estado",
  report_observations: "Observaciones",
  report_section: "Sección",
  report_action_required: "Acción Requerida",
  report_generated_on: "Documento generado automáticamente el {0}",
  report_sgsi_footer: "Sistema de Gestión de Seguridad de la Información — ISO/IEC 27001:2022",
  report_confidential: "Confidencial",
  report_final_result: "RESULTADO FINAL:",
  report_result_compliant: "CUMPLE COMPLETAMENTE",
  report_result_partial: "CUMPLE PARCIALMENTE",
  report_result_non_compliant: "NO CUMPLE",
  report_header_audit: "Informe de Auditoría — ISO 27001:2022",

  // Action Plan Report
  report_plan_title: "PLAN DE ACCIÓN",
  report_plan_subtitle: "Auditoría de Sistemas de Información",
  report_plan_iso: "ISO/IEC 27001:2022",
  report_plan_date: "Fecha de generación: {0}",
  report_plan_stats: "RESUMEN ESTADÍSTICO",
  report_plan_total_tasks: "Total Tareas",
  report_plan_completed: "Completadas",
  report_plan_in_progress: "En Progreso",
  report_plan_pending: "Pendientes",
  report_plan_high_priority: "Prioridad Alta",
  report_plan_overdue: "Vencidas",
  report_plan_overall_progress: "Progreso General: {0}% completado",
  report_plan_ai_summary: "RESUMEN EJECUTIVO GENERADO POR IA",
  report_plan_ai_note: "ℹ️  Este resumen fue generado automáticamente mediante inteligencia artificial basándose en el estado actual del plan de acción y los controles no conformes identificados.",
  report_plan_tasks_table: "TABLA DE TAREAS",
  report_plan_tasks_detail: "DETALLE DE TAREAS",
  report_plan_priority: "Prioridad",
  report_plan_control: "Control",
  report_plan_corrective_action: "Acción Correctiva",
  report_plan_responsible: "Responsable",
  report_plan_deadline: "Fecha Límite",
  report_plan_status: "Estado",
  report_plan_no_assigned: "Sin asignar",
  report_plan_no_date: "Sin fecha",
  report_plan_no_description: "Sin descripción",
  report_plan_notes: "Notas:",
  report_plan_section: "Sección",
  report_plan_audit_status: "Estado Auditoría",
  report_plan_task_status: "Estado Tarea",
  report_plan_header: "Plan de Acción — ISO 27001:2022",
  report_plan_priority_high: "🔴 ALTA",
  report_plan_priority_medium: "🟡 MEDIA",
  report_plan_priority_low: "🔵 BAJA",
  report_plan_status_pending: "⏳ Pendiente",
  report_plan_status_in_progress: "🔄 En Progreso",
  report_plan_status_completed: "✅ Completada",
  report_plan_audit_no_comply: "❌ No Cumple",
  report_plan_audit_partial: "⚠️ Parcial",

  // Document Report
  report_doc_clause: "Cláusula",
  report_doc_mandatory: "DOCUMENTO OBLIGATORIO",
  report_doc_recommended: "DOCUMENTO RECOMENDADO",
  report_doc_gen_date: "Fecha de generación",
  report_doc_reference: "Norma de referencia",
  report_doc_type: "Tipo",
  report_doc_confidential_notice: "Este documento contiene información confidencial del Sistema de Gestión de Seguridad de la Información.",

  date_locale: "es-ES",
};

const en: Translations = {
  nav_dashboard: "Dashboard",
  nav_documents: "Documents",
  nav_annex: "Annex A",
  nav_audit: "Audit",
  nav_action_plan: "Action Plan",
  nav_companies: "Companies",
  nav_my_company: "My Company",
  nav_navigation: "Navigation",
  nav_users: "Users",

  // Login
  login_title: "Log In",
  login_subtitle: "Information security management platform",
  login_username: "Username",
  login_username_placeholder: "Enter your username",
  login_password: "Password",
  login_password_placeholder: "Enter your password",
  login_button: "Log In",
  login_error_invalid: "Invalid username or password",
  login_footer: "ISO 27001:2022 Management System — Restricted access",

  // User Management
  users_title: "User Management",
  users_subtitle: "Manage system users and their access permissions.",
  users_new: "New User",
  users_edit: "Edit User",
  users_access_denied: "Access Denied",
  users_admin_only: "Only administrators can manage users.",
  users_no_users: "No users registered",
  users_col_username: "Username",
  users_col_name: "Name",
  users_col_email: "Email",
  users_col_role: "Role",
  users_col_status: "Status",
  users_col_actions: "Actions",
  users_role_admin: "Administrator",
  users_role_user: "User",
  users_status_active: "Active",
  users_status_inactive: "Inactive",
  users_activate: "Activate",
  users_deactivate: "Deactivate",
  users_new_password: "New Password",
  users_password_placeholder_edit: "Leave empty to keep current",
  users_name_placeholder: "Full name",
  users_delete_title: "Confirm Deletion",
  users_delete_desc: "Are you sure you want to delete this user? This action cannot be undone.",

  common_save: "Save",
  common_cancel: "Cancel",
  common_delete: "Delete",
  common_edit: "Edit",
  common_create: "Create",
  common_search: "Search",
  common_loading: "Loading...",
  common_confirm: "Confirm",
  common_back: "Back",
  common_next: "Next",
  common_previous: "Previous",
  common_page_of: "Page {0} of {1}",
  common_no_results: "No results",
  common_login: "Log In",
  common_logout: "Log Out",
  common_error: "Error",
  common_success: "Success",
  common_download: "Download",
  common_generating: "Generating...",
  common_saved_ok: "Saved successfully",
  common_auto_saving: "Auto-saving...",
  common_unsaved_changes: "Unsaved changes",
  common_last_saved: "Last saved:",
  common_save_progress: "Save Progress",
  common_all: "All",
  common_back_dashboard: "Back to Dashboard",
  common_no_assigned: "Unassigned",
  common_no_date: "No date",
  common_no_description: "No description",
  common_overdue: "Overdue",

  // Dashboard
  idx_badge: "Information Security Management System",
  idx_title: "ISO 27001:2022",
  idx_subtitle: "Manage all documents and Annex A controls needed for the implementation and certification of your ISMS.",
  idx_btn_documents: "View Documents",
  idx_btn_checklist: "Annex A Checklist",
  idx_btn_companies: "Audited Companies",
  idx_btn_new_audit: "New Audit",
  idx_docs_completed: "Documents Completed",
  idx_controls_completed: "Controls Completed",
  idx_controls_in_progress: "Controls In Progress",
  idx_controls_pending: "Controls Pending",
  idx_doc_library: "Document Library",
  idx_doc_library_desc: "{0} document templates organized by ISO 27001:2022 clauses.",
  idx_view_all_docs: "View All Documents",
  idx_annex_checklist: "Annex A Checklist",
  idx_annex_desc: "93 Annex A controls organized in 4 main categories.",
  idx_view_full_checklist: "View Full Checklist",
  idx_overall_progress: "Overall Implementation Progress",
  idx_overall_progress_desc: "Tracking ISMS implementation progress",
  idx_documents_label: "Documents",
  idx_annex_controls_label: "Annex A Controls",
  idx_total_progress: "Total Progress",
  idx_general_average: "Overall average",
  idx_footer_title: "ISO 27001:2022 - Information Security Management System",
  idx_footer_desc: "The templates provided are reference guides. Adapt each document to the specific needs of your organization.",
  idx_in_progress_badge: "In Progress",
  idx_pending_badge: "Pending",
  idx_templates_desc: "{0} document templates for ISMS implementation",
  idx_93_controls: "93 security controls organized in 4 categories - ISO 27001:2022",
  idx_completed_label: "completed",

  // Documents
  docs_title: "Document Library",
  docs_subtitle: "{0} document templates for ISMS implementation",
  docs_search_placeholder: "Search by title, description or clause...",
  docs_mandatory_only: "Mandatory Only",
  docs_all_tab: "All",
  docs_mandatory: "Mandatory",
  docs_recommended: "Recommended",
  docs_clause: "Clause",
  docs_view_document: "View Document",
  docs_no_docs: "No documents found",
  docs_no_docs_desc: "Try adjusting the search filters",

  // Document Detail
  doc_detail_back: "Back to Documents",
  doc_detail_download_word: "Download Word",
  doc_detail_mark_complete: "Mark as Complete",
  doc_detail_mark_incomplete: "Mark as Incomplete",
  doc_detail_completed: "Completed",

  // Annex Checklist
  annex_title: "Annex A Checklist",
  annex_subtitle: "93 security controls organized in 4 categories - ISO 27001:2022",
  annex_overall_progress: "Overall Progress",
  annex_completed: "Completed",
  annex_in_progress: "In Progress",
  annex_pending: "Pending",
  annex_search_placeholder: "Search by code, title or description...",
  annex_filter_all: "All statuses",
  annex_filter_completed: "Completed",
  annex_filter_in_progress: "In Progress",
  annex_filter_pending: "Pending",
  annex_status_completed: "Completed",
  annex_status_in_progress: "In Progress",
  annex_status_pending: "Pending",
  annex_no_controls: "No controls found with current filters",
  annex_completed_count: "{0}/{1} completed ({2}%)",

  // Audit Checklist
  audit_title: "Systems Audit Checklist",
  audit_subtitle: "Evaluate each control and document the actions needed for non-compliant ones.",
  audit_company_audited: "Audited Company",
  audit_select_company_desc: "Select the company for this audit",
  audit_loading_companies: "Loading companies...",
  audit_no_companies: "No companies registered.",
  audit_add_company: "+ Add Company",
  audit_select_company_placeholder: "Select company...",
  audit_total: "Total",
  audit_compliant: "Compliant",
  audit_partial: "Partial",
  audit_non_compliant: "Non-Compliant",
  audit_pending: "Pending",
  audit_evaluation_progress: "Evaluation Progress",
  audit_compliance_level: "Compliance Level",
  audit_controls_evaluated: "{0} of {1} controls evaluated",
  audit_controls_compliant: "{0} of {1} controls comply",
  audit_download_report: "Download Report",
  audit_action_required: "Action required / Observations:",
  audit_notes_placeholder: "Describe what is needed to comply with this control...",
  audit_final_result: "Final Audit Result",
  audit_result_compliant: "🟢 Fully Compliant",
  audit_result_partial: "🟡 Partially Compliant",
  audit_result_non_compliant: "🔴 Non-Compliant",
  audit_save_all: "Save All",
  audit_download_full_report: "Download Full Report",
  audit_generating: "Generating...",
  audit_status_compliant: "Compliant",
  audit_status_partial: "Partial",
  audit_status_non_compliant: "Non-Compliant",
  audit_status_pending: "Pending",
  audit_sector: "Sector",
  audit_auto_saving: "Auto-saving...",
  audit_last_saved: "Last saved:",
  audit_save_progress: "Save Progress",
  audit_saved_success: "Progress saved successfully",
  audit_unsaved_changes: "Unsaved changes",

  // Action Plan
  plan_title: "Action Plan",
  plan_subtitle: "Prioritized tasks automatically generated from non-compliant audit controls.",
  plan_login_title: "Log in to continue",
  plan_login_desc: "The Action Plan requires authentication to save and manage your tasks in the cloud.",
  plan_loading: "Loading action plan...",
  plan_total: "Total",
  plan_completed: "Completed",
  plan_in_progress: "In Progress",
  plan_pending: "Pending",
  plan_high_priority: "High Priority",
  plan_overdue: "Overdue",
  plan_progress: "Action Plan Progress",
  plan_generate_from_audit: "Generate from Audit",
  plan_ai_summary: "AI Executive Summary",
  plan_add_manual: "Add Manual Task",
  plan_download_word: "Download Word",
  plan_no_tasks: "No tasks in the action plan",
  plan_no_tasks_desc: "First complete the audit by marking controls as \"Non-Compliant\" or \"Partial\", then click \"Generate from Audit\".",
  plan_go_audit: "Go to Audit",
  plan_edit_task: "Edit Task",
  plan_new_task: "New Task",
  plan_control_desc: "Control / Description",
  plan_corrective_action: "Corrective Action",
  plan_priority: "Priority",
  plan_status: "Status",
  plan_responsible: "Responsible",
  plan_deadline: "Deadline",
  plan_additional_notes: "Additional Notes",
  plan_priority_high: "🔴 High",
  plan_priority_medium: "🟡 Medium",
  plan_priority_low: "🔵 Low",
  plan_status_pending: "Pending",
  plan_status_in_progress: "In Progress",
  plan_status_completed: "Completed",
  plan_ai_executive_summary: "AI Executive Summary",
  plan_regenerate: "Regenerate",
  plan_ai_generating: "Generating...",
  plan_ai_analyzing: "Analyzing controls and generating executive summary...",
  plan_filter_priority: "Priority",
  plan_filter_status: "Status",

  // Company Settings
  settings_title: "Company Data",
  settings_subtitle: "Complete your organization's data. This information will be used to auto-fill all ISMS documents.",
  settings_general_info: "General Information",
  settings_org_name: "Organization Name",
  settings_ceo: "CEO / General Director",
  settings_ciso: "CISO / Security Officer",
  settings_it_director: "IT Director",
  settings_ops_director: "Operations Director",
  settings_commercial_director: "Commercial Director",
  settings_legal: "Legal Officer",
  settings_hr: "HR Manager",
  settings_date: "Preparation Date",
  settings_version: "Document Version",
  settings_save_data: "Save Data",
  settings_saved_ok: "Data saved successfully",
  settings_how_title: "💡 How does it work?",
  settings_how_1: "Fill in your company data in this form and save.",
  settings_how_2: "Go to any document in the Document Library.",
  settings_how_3: "Editable fields will appear highlighted in blue. Click to complete them.",
  settings_how_4: "Once completed, download the document with all your company information.",

  // Empresas page
  empresas_title: "Audited Companies",
  empresas_subtitle: "Manage companies and their information security audits.",
  empresas_new: "New Company",
  empresas_new_audit: "New Audit",
  empresas_edit: "Edit Company",
  empresas_search_placeholder: "Search companies by name...",
  empresas_no_companies: "No companies registered",
  empresas_no_companies_desc: "Add a company to start managing their audits.",
  empresas_add: "Add Company",
  empresas_audit_btn: "Audit",
  empresas_total: "Total Companies",
  empresas_pending: "Pending",
  empresas_in_progress: "In Progress",
  empresas_completed: "Completed",
  empresas_login_title: "Log in to continue",
  empresas_login_desc: "Company management requires authentication to save and manage data in the cloud.",
  empresas_delete_title: "Confirm Deletion",
  empresas_delete_desc: "Are you sure you want to delete this company? This action cannot be undone.",

  // Company form
  form_company_name: "Company Name",
  form_sector: "Sector",
  form_address: "Address",
  form_phone: "Phone",
  form_email: "Email",
  form_contact_person: "Contact Person",
  form_audit_type: "Audit Type",
  form_audit_date: "Audit Date",
  form_audit_status: "Audit Status",
  form_notes: "Notes",
  form_select: "Select...",

  // Audit statuses
  status_pending: "Pending",
  status_in_progress: "In Progress",
  status_completed: "Completed",
  status_not_started: "Not Started",

  // Audit types
  audit_type_internal: "Internal",
  audit_type_external: "External",
  audit_type_certification: "Certification",
  audit_type_followup: "Follow-up",
  audit_type_pre_audit: "Pre-audit",

  // Reports
  report_audit_title: "AUDIT REPORT",
  report_audit_subtitle: "Systems Audit Checklist",
  report_audit_company: "Tourism Company — ISO/IEC 27001:2022",
  report_stats_summary: "STATISTICAL SUMMARY",
  report_total_controls: "Total Controls",
  report_compliant: "Compliant",
  report_partial: "Partial",
  report_non_compliant: "Non-Compliant",
  report_pending: "Pending",
  report_progress_indicators: "Progress Indicators",
  report_evaluation: "Evaluation",
  report_compliance: "Compliance",
  report_section_breakdown: "SECTION BREAKDOWN",
  report_summary_label: "Summary:",
  report_non_compliance_summary: "NON-COMPLIANCE SUMMARY",
  report_no_non_compliance: "No non-conformities found. All evaluated controls comply.",
  report_non_compliance_count: "{0} non-conformities identified that require attention.",
  report_control: "Control",
  report_status: "Status",
  report_observations: "Observations",
  report_section: "Section",
  report_action_required: "Action Required",
  report_generated_on: "Document automatically generated on {0}",
  report_sgsi_footer: "Information Security Management System — ISO/IEC 27001:2022",
  report_confidential: "Confidential",
  report_final_result: "FINAL RESULT:",
  report_result_compliant: "FULLY COMPLIANT",
  report_result_partial: "PARTIALLY COMPLIANT",
  report_result_non_compliant: "NON-COMPLIANT",
  report_header_audit: "Audit Report — ISO 27001:2022",

  // Action Plan Report
  report_plan_title: "ACTION PLAN",
  report_plan_subtitle: "Information Systems Audit",
  report_plan_iso: "ISO/IEC 27001:2022",
  report_plan_date: "Generation date: {0}",
  report_plan_stats: "STATISTICAL SUMMARY",
  report_plan_total_tasks: "Total Tasks",
  report_plan_completed: "Completed",
  report_plan_in_progress: "In Progress",
  report_plan_pending: "Pending",
  report_plan_high_priority: "High Priority",
  report_plan_overdue: "Overdue",
  report_plan_overall_progress: "Overall Progress: {0}% completed",
  report_plan_ai_summary: "AI-GENERATED EXECUTIVE SUMMARY",
  report_plan_ai_note: "ℹ️  This summary was automatically generated using artificial intelligence based on the current state of the action plan and identified non-compliant controls.",
  report_plan_tasks_table: "TASKS TABLE",
  report_plan_tasks_detail: "TASK DETAILS",
  report_plan_priority: "Priority",
  report_plan_control: "Control",
  report_plan_corrective_action: "Corrective Action",
  report_plan_responsible: "Responsible",
  report_plan_deadline: "Deadline",
  report_plan_status: "Status",
  report_plan_no_assigned: "Unassigned",
  report_plan_no_date: "No date",
  report_plan_no_description: "No description",
  report_plan_notes: "Notes:",
  report_plan_section: "Section",
  report_plan_audit_status: "Audit Status",
  report_plan_task_status: "Task Status",
  report_plan_header: "Action Plan — ISO 27001:2022",
  report_plan_priority_high: "🔴 HIGH",
  report_plan_priority_medium: "🟡 MEDIUM",
  report_plan_priority_low: "🔵 LOW",
  report_plan_status_pending: "⏳ Pending",
  report_plan_status_in_progress: "🔄 In Progress",
  report_plan_status_completed: "✅ Completed",
  report_plan_audit_no_comply: "❌ Non-Compliant",
  report_plan_audit_partial: "⚠️ Partial",

  // Document Report
  report_doc_clause: "Clause",
  report_doc_mandatory: "MANDATORY DOCUMENT",
  report_doc_recommended: "RECOMMENDED DOCUMENT",
  report_doc_gen_date: "Generation date",
  report_doc_reference: "Reference standard",
  report_doc_type: "Type",
  report_doc_confidential_notice: "This document contains confidential information from the Information Security Management System.",

  date_locale: "en-US",
};

const fr: Translations = {
  nav_dashboard: "Tableau de bord",
  nav_documents: "Documents",
  nav_annex: "Annexe A",
  nav_audit: "Audit",
  nav_action_plan: "Plan d'action",
  nav_companies: "Entreprises",
  nav_my_company: "Mon Entreprise",
  nav_navigation: "Navigation",
  nav_users: "Utilisateurs",

  // Login
  login_title: "Connexion",
  login_subtitle: "Plateforme de gestion de la sécurité de l'information",
  login_username: "Nom d'utilisateur",
  login_username_placeholder: "Entrez votre nom d'utilisateur",
  login_password: "Mot de passe",
  login_password_placeholder: "Entrez votre mot de passe",
  login_button: "Se connecter",
  login_error_invalid: "Nom d'utilisateur ou mot de passe incorrect",
  login_footer: "Système de Management ISO 27001:2022 — Accès restreint",

  // User Management
  users_title: "Gestion des Utilisateurs",
  users_subtitle: "Gérez les utilisateurs du système et leurs permissions d'accès.",
  users_new: "Nouvel Utilisateur",
  users_edit: "Modifier l'Utilisateur",
  users_access_denied: "Accès Refusé",
  users_admin_only: "Seuls les administrateurs peuvent gérer les utilisateurs.",
  users_no_users: "Aucun utilisateur enregistré",
  users_col_username: "Nom d'utilisateur",
  users_col_name: "Nom",
  users_col_email: "Email",
  users_col_role: "Rôle",
  users_col_status: "Statut",
  users_col_actions: "Actions",
  users_role_admin: "Administrateur",
  users_role_user: "Utilisateur",
  users_status_active: "Actif",
  users_status_inactive: "Inactif",
  users_activate: "Activer",
  users_deactivate: "Désactiver",
  users_new_password: "Nouveau Mot de Passe",
  users_password_placeholder_edit: "Laisser vide pour ne pas changer",
  users_name_placeholder: "Nom complet",
  users_delete_title: "Confirmer la Suppression",
  users_delete_desc: "Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.",

  common_save: "Enregistrer",
  common_cancel: "Annuler",
  common_delete: "Supprimer",
  common_edit: "Modifier",
  common_create: "Créer",
  common_search: "Rechercher",
  common_loading: "Chargement...",
  common_confirm: "Confirmer",
  common_back: "Retour",
  common_next: "Suivant",
  common_previous: "Précédent",
  common_page_of: "Page {0} sur {1}",
  common_no_results: "Aucun résultat",
  common_login: "Se connecter",
  common_logout: "Se déconnecter",
  common_error: "Erreur",
  common_success: "Succès",
  common_download: "Télécharger",
  common_generating: "Génération...",
  common_saved_ok: "Enregistré avec succès",
  common_auto_saving: "Sauvegarde auto...",
  common_unsaved_changes: "Modifications non enregistrées",
  common_last_saved: "Dernier enregistrement :",
  common_save_progress: "Enregistrer le progrès",
  common_all: "Tous",
  common_back_dashboard: "Retour au tableau de bord",
  common_no_assigned: "Non assigné",
  common_no_date: "Pas de date",
  common_no_description: "Pas de description",
  common_overdue: "En retard",

  // Dashboard
  idx_badge: "Système de Management de la Sécurité de l'Information",
  idx_title: "ISO 27001:2022",
  idx_subtitle: "Gérez tous les documents et contrôles de l'Annexe A nécessaires à la mise en œuvre et à la certification de votre SMSI.",
  idx_btn_documents: "Voir les Documents",
  idx_btn_checklist: "Checklist Annexe A",
  idx_btn_companies: "Entreprises Auditées",
  idx_btn_new_audit: "Nouvel Audit",
  idx_docs_completed: "Documents Complétés",
  idx_controls_completed: "Contrôles Complétés",
  idx_controls_in_progress: "Contrôles En Cours",
  idx_controls_pending: "Contrôles En Attente",
  idx_doc_library: "Bibliothèque de Documents",
  idx_doc_library_desc: "{0} modèles de documents organisés par clauses ISO 27001:2022.",
  idx_view_all_docs: "Voir Tous les Documents",
  idx_annex_checklist: "Checklist Annexe A",
  idx_annex_desc: "93 contrôles de l'Annexe A organisés en 4 catégories principales.",
  idx_view_full_checklist: "Voir la Checklist Complète",
  idx_overall_progress: "Progrès Général de Mise en Œuvre",
  idx_overall_progress_desc: "Suivi de l'avancement de la mise en œuvre du SMSI",
  idx_documents_label: "Documents",
  idx_annex_controls_label: "Contrôles Annexe A",
  idx_total_progress: "Progrès Total",
  idx_general_average: "Moyenne générale",
  idx_footer_title: "ISO 27001:2022 - Système de Management de la Sécurité de l'Information",
  idx_footer_desc: "Les modèles fournis sont des guides de référence. Adaptez chaque document aux besoins spécifiques de votre organisation.",
  idx_in_progress_badge: "En Cours",
  idx_pending_badge: "En Attente",
  idx_templates_desc: "{0} modèles de documents pour la mise en œuvre du SMSI",
  idx_93_controls: "93 contrôles de sécurité organisés en 4 catégories - ISO 27001:2022",
  idx_completed_label: "complétés",

  // Documents
  docs_title: "Bibliothèque de Documents",
  docs_subtitle: "{0} modèles de documents pour la mise en œuvre du SMSI",
  docs_search_placeholder: "Rechercher par titre, description ou clause...",
  docs_mandatory_only: "Obligatoires uniquement",
  docs_all_tab: "Tous",
  docs_mandatory: "Obligatoire",
  docs_recommended: "Recommandé",
  docs_clause: "Clause",
  docs_view_document: "Voir le Document",
  docs_no_docs: "Aucun document trouvé",
  docs_no_docs_desc: "Essayez d'ajuster les filtres de recherche",

  // Document Detail
  doc_detail_back: "Retour aux Documents",
  doc_detail_download_word: "Télécharger Word",
  doc_detail_mark_complete: "Marquer comme Terminé",
  doc_detail_mark_incomplete: "Marquer comme Incomplet",
  doc_detail_completed: "Terminé",

  // Annex Checklist
  annex_title: "Checklist de l'Annexe A",
  annex_subtitle: "93 contrôles de sécurité organisés en 4 catégories - ISO 27001:2022",
  annex_overall_progress: "Progrès Général",
  annex_completed: "Complétés",
  annex_in_progress: "En Cours",
  annex_pending: "En Attente",
  annex_search_placeholder: "Rechercher par code, titre ou description...",
  annex_filter_all: "Tous les statuts",
  annex_filter_completed: "Complétés",
  annex_filter_in_progress: "En Cours",
  annex_filter_pending: "En Attente",
  annex_status_completed: "Complété",
  annex_status_in_progress: "En Cours",
  annex_status_pending: "En Attente",
  annex_no_controls: "Aucun contrôle trouvé avec les filtres actuels",
  annex_completed_count: "{0}/{1} complétés ({2}%)",

  // Audit Checklist
  audit_title: "Checklist d'Audit des Systèmes",
  audit_subtitle: "Évaluez chaque contrôle et documentez les actions nécessaires pour ceux qui ne sont pas conformes.",
  audit_company_audited: "Entreprise Auditée",
  audit_select_company_desc: "Sélectionnez l'entreprise pour cet audit",
  audit_loading_companies: "Chargement des entreprises...",
  audit_no_companies: "Aucune entreprise enregistrée.",
  audit_add_company: "+ Ajouter une Entreprise",
  audit_select_company_placeholder: "Sélectionner une entreprise...",
  audit_total: "Total",
  audit_compliant: "Conforme",
  audit_partial: "Partiel",
  audit_non_compliant: "Non Conforme",
  audit_pending: "En Attente",
  audit_evaluation_progress: "Progrès d'Évaluation",
  audit_compliance_level: "Niveau de Conformité",
  audit_controls_evaluated: "{0} sur {1} contrôles évalués",
  audit_controls_compliant: "{0} sur {1} contrôles conformes",
  audit_download_report: "Télécharger le Rapport",
  audit_action_required: "Action requise / Observations :",
  audit_notes_placeholder: "Décrivez ce qui est nécessaire pour se conformer à ce contrôle...",
  audit_final_result: "Résultat Final de l'Audit",
  audit_result_compliant: "🟢 Entièrement Conforme",
  audit_result_partial: "🟡 Partiellement Conforme",
  audit_result_non_compliant: "🔴 Non Conforme",
  audit_save_all: "Tout Enregistrer",
  audit_download_full_report: "Télécharger le Rapport Complet",
  audit_generating: "Génération en cours...",
  audit_status_compliant: "Conforme",
  audit_status_partial: "Partiel",
  audit_status_non_compliant: "Non Conforme",
  audit_status_pending: "En Attente",
  audit_sector: "Secteur",
  audit_auto_saving: "Sauvegarde automatique...",
  audit_last_saved: "Dernière sauvegarde :",
  audit_save_progress: "Sauvegarder le Progrès",
  audit_saved_success: "Progrès sauvegardé avec succès",
  audit_unsaved_changes: "Modifications non sauvegardées",

  // Action Plan
  plan_title: "Plan d'Action",
  plan_subtitle: "Tâches prioritaires générées automatiquement à partir des contrôles non conformes de l'audit.",
  plan_login_title: "Connectez-vous pour continuer",
  plan_login_desc: "Le Plan d'Action nécessite une authentification pour sauvegarder et gérer vos tâches dans le cloud.",
  plan_loading: "Chargement du plan d'action...",
  plan_total: "Total",
  plan_completed: "Terminées",
  plan_in_progress: "En Cours",
  plan_pending: "En Attente",
  plan_high_priority: "Priorité Haute",
  plan_overdue: "En Retard",
  plan_progress: "Progrès du Plan d'Action",
  plan_generate_from_audit: "Générer depuis l'Audit",
  plan_ai_summary: "Résumé Exécutif IA",
  plan_add_manual: "Ajouter une Tâche Manuelle",
  plan_download_word: "Télécharger Word",
  plan_no_tasks: "Aucune tâche dans le plan d'action",
  plan_no_tasks_desc: "Complétez d'abord l'audit en marquant les contrôles comme \"Non Conforme\" ou \"Partiel\", puis cliquez sur \"Générer depuis l'Audit\".",
  plan_go_audit: "Aller à l'Audit",
  plan_edit_task: "Modifier la Tâche",
  plan_new_task: "Nouvelle Tâche",
  plan_control_desc: "Contrôle / Description",
  plan_corrective_action: "Action Corrective",
  plan_priority: "Priorité",
  plan_status: "Statut",
  plan_responsible: "Responsable",
  plan_deadline: "Date Limite",
  plan_additional_notes: "Notes Supplémentaires",
  plan_priority_high: "🔴 Haute",
  plan_priority_medium: "🟡 Moyenne",
  plan_priority_low: "🔵 Basse",
  plan_status_pending: "En Attente",
  plan_status_in_progress: "En Cours",
  plan_status_completed: "Terminée",
  plan_ai_executive_summary: "Résumé Exécutif avec IA",
  plan_regenerate: "Régénérer",
  plan_ai_generating: "Génération...",
  plan_ai_analyzing: "Analyse des contrôles et génération du résumé exécutif...",
  plan_filter_priority: "Priorité",
  plan_filter_status: "Statut",

  // Company Settings
  settings_title: "Données de l'Entreprise",
  settings_subtitle: "Complétez les données de votre organisation. Ces informations seront utilisées pour remplir automatiquement tous les documents du SMSI.",
  settings_general_info: "Informations Générales",
  settings_org_name: "Nom de l'Organisation",
  settings_ceo: "Directeur Général / PDG",
  settings_ciso: "RSSI / Responsable Sécurité",
  settings_it_director: "Directeur IT",
  settings_ops_director: "Directeur des Opérations",
  settings_commercial_director: "Directeur Commercial",
  settings_legal: "Responsable Juridique",
  settings_hr: "Responsable RH",
  settings_date: "Date d'Élaboration",
  settings_version: "Version du Document",
  settings_save_data: "Enregistrer les Données",
  settings_saved_ok: "Données enregistrées avec succès",
  settings_how_title: "💡 Comment ça marche ?",
  settings_how_1: "Remplissez les données de votre entreprise dans ce formulaire et enregistrez.",
  settings_how_2: "Allez dans n'importe quel document de la Bibliothèque de Documents.",
  settings_how_3: "Les champs modifiables apparaîtront surlignés en bleu. Cliquez pour les compléter.",
  settings_how_4: "Une fois complété, téléchargez le document avec toutes les informations de votre entreprise.",

  // Empresas page
  empresas_title: "Entreprises Auditées",
  empresas_subtitle: "Gérez les entreprises et leurs audits de sécurité de l'information.",
  empresas_new: "Nouvelle Entreprise",
  empresas_new_audit: "Nouvel Audit",
  empresas_edit: "Modifier l'Entreprise",
  empresas_search_placeholder: "Rechercher des entreprises par nom...",
  empresas_no_companies: "Aucune entreprise enregistrée",
  empresas_no_companies_desc: "Ajoutez une entreprise pour commencer à gérer ses audits.",
  empresas_add: "Ajouter une Entreprise",
  empresas_audit_btn: "Auditer",
  empresas_total: "Total Entreprises",
  empresas_pending: "En attente",
  empresas_in_progress: "En cours",
  empresas_completed: "Terminées",
  empresas_login_title: "Connectez-vous pour continuer",
  empresas_login_desc: "La gestion des entreprises nécessite une authentification pour sauvegarder les données dans le cloud.",
  empresas_delete_title: "Confirmer la suppression",
  empresas_delete_desc: "Êtes-vous sûr de vouloir supprimer cette entreprise ? Cette action est irréversible.",

  // Company form
  form_company_name: "Nom de l'Entreprise",
  form_sector: "Secteur",
  form_address: "Adresse",
  form_phone: "Téléphone",
  form_email: "Email",
  form_contact_person: "Personne de contact",
  form_audit_type: "Type d'Audit",
  form_audit_date: "Date d'Audit",
  form_audit_status: "Statut de l'Audit",
  form_notes: "Notes",
  form_select: "Sélectionner...",

  // Audit statuses
  status_pending: "En attente",
  status_in_progress: "En cours",
  status_completed: "Terminé",
  status_not_started: "Non commencé",

  // Audit types
  audit_type_internal: "Interne",
  audit_type_external: "Externe",
  audit_type_certification: "Certification",
  audit_type_followup: "Suivi",
  audit_type_pre_audit: "Pré-audit",

  // Reports
  report_audit_title: "RAPPORT D'AUDIT",
  report_audit_subtitle: "Checklist d'Audit des Systèmes",
  report_audit_company: "Entreprise Touristique — ISO/IEC 27001:2022",
  report_stats_summary: "RÉSUMÉ STATISTIQUE",
  report_total_controls: "Total Contrôles",
  report_compliant: "Conforme",
  report_partial: "Partiel",
  report_non_compliant: "Non Conforme",
  report_pending: "En Attente",
  report_progress_indicators: "Indicateurs de Progrès",
  report_evaluation: "Évaluation",
  report_compliance: "Conformité",
  report_section_breakdown: "DÉTAIL PAR SECTION",
  report_summary_label: "Résumé :",
  report_non_compliance_summary: "RÉSUMÉ DES NON-CONFORMITÉS",
  report_no_non_compliance: "Aucune non-conformité trouvée. Tous les contrôles évalués sont conformes.",
  report_non_compliance_count: "{0} non-conformités identifiées nécessitant une attention.",
  report_control: "Contrôle",
  report_status: "Statut",
  report_observations: "Observations",
  report_section: "Section",
  report_action_required: "Action Requise",
  report_generated_on: "Document généré automatiquement le {0}",
  report_sgsi_footer: "Système de Management de la Sécurité de l'Information — ISO/IEC 27001:2022",
  report_confidential: "Confidentiel",
  report_final_result: "RÉSULTAT FINAL :",
  report_result_compliant: "ENTIÈREMENT CONFORME",
  report_result_partial: "PARTIELLEMENT CONFORME",
  report_result_non_compliant: "NON CONFORME",
  report_header_audit: "Rapport d'Audit — ISO 27001:2022",

  // Action Plan Report
  report_plan_title: "PLAN D'ACTION",
  report_plan_subtitle: "Audit des Systèmes d'Information",
  report_plan_iso: "ISO/IEC 27001:2022",
  report_plan_date: "Date de génération : {0}",
  report_plan_stats: "RÉSUMÉ STATISTIQUE",
  report_plan_total_tasks: "Total Tâches",
  report_plan_completed: "Terminées",
  report_plan_in_progress: "En Cours",
  report_plan_pending: "En Attente",
  report_plan_high_priority: "Priorité Haute",
  report_plan_overdue: "En Retard",
  report_plan_overall_progress: "Progrès Général : {0}% complété",
  report_plan_ai_summary: "RÉSUMÉ EXÉCUTIF GÉNÉRÉ PAR IA",
  report_plan_ai_note: "ℹ️  Ce résumé a été généré automatiquement par intelligence artificielle basé sur l'état actuel du plan d'action et les contrôles non conformes identifiés.",
  report_plan_tasks_table: "TABLEAU DES TÂCHES",
  report_plan_tasks_detail: "DÉTAIL DES TÂCHES",
  report_plan_priority: "Priorité",
  report_plan_control: "Contrôle",
  report_plan_corrective_action: "Action Corrective",
  report_plan_responsible: "Responsable",
  report_plan_deadline: "Date Limite",
  report_plan_status: "Statut",
  report_plan_no_assigned: "Non assigné",
  report_plan_no_date: "Pas de date",
  report_plan_no_description: "Pas de description",
  report_plan_notes: "Notes :",
  report_plan_section: "Section",
  report_plan_audit_status: "Statut Audit",
  report_plan_task_status: "Statut Tâche",
  report_plan_header: "Plan d'Action — ISO 27001:2022",
  report_plan_priority_high: "🔴 HAUTE",
  report_plan_priority_medium: "🟡 MOYENNE",
  report_plan_priority_low: "🔵 BASSE",
  report_plan_status_pending: "⏳ En Attente",
  report_plan_status_in_progress: "🔄 En Cours",
  report_plan_status_completed: "✅ Terminée",
  report_plan_audit_no_comply: "❌ Non Conforme",
  report_plan_audit_partial: "⚠️ Partiel",

  // Document Report
  report_doc_clause: "Clause",
  report_doc_mandatory: "DOCUMENT OBLIGATOIRE",
  report_doc_recommended: "DOCUMENT RECOMMANDÉ",
  report_doc_gen_date: "Date de génération",
  report_doc_reference: "Norme de référence",
  report_doc_type: "Type",
  report_doc_confidential_notice: "Ce document contient des informations confidentielles du Système de Management de la Sécurité de l'Information.",

  date_locale: "fr-FR",
};

const de: Translations = {
  nav_dashboard: "Dashboard",
  nav_documents: "Dokumente",
  nav_annex: "Anhang A",
  nav_audit: "Audit",
  nav_action_plan: "Aktionsplan",
  nav_companies: "Unternehmen",
  nav_my_company: "Mein Unternehmen",
  nav_navigation: "Navigation",
  nav_users: "Benutzer",

  // Login
  login_title: "Anmelden",
  login_subtitle: "Plattform für Informationssicherheitsmanagement",
  login_username: "Benutzername",
  login_username_placeholder: "Geben Sie Ihren Benutzernamen ein",
  login_password: "Passwort",
  login_password_placeholder: "Geben Sie Ihr Passwort ein",
  login_button: "Anmelden",
  login_error_invalid: "Ungültiger Benutzername oder Passwort",
  login_footer: "ISO 27001:2022 Managementsystem — Eingeschränkter Zugang",

  // User Management
  users_title: "Benutzerverwaltung",
  users_subtitle: "Verwalten Sie Systembenutzer und ihre Zugriffsberechtigungen.",
  users_new: "Neuer Benutzer",
  users_edit: "Benutzer bearbeiten",
  users_access_denied: "Zugriff verweigert",
  users_admin_only: "Nur Administratoren können Benutzer verwalten.",
  users_no_users: "Keine Benutzer registriert",
  users_col_username: "Benutzername",
  users_col_name: "Name",
  users_col_email: "E-Mail",
  users_col_role: "Rolle",
  users_col_status: "Status",
  users_col_actions: "Aktionen",
  users_role_admin: "Administrator",
  users_role_user: "Benutzer",
  users_status_active: "Aktiv",
  users_status_inactive: "Inaktiv",
  users_activate: "Aktivieren",
  users_deactivate: "Deaktivieren",
  users_new_password: "Neues Passwort",
  users_password_placeholder_edit: "Leer lassen, um nicht zu ändern",
  users_name_placeholder: "Vollständiger Name",
  users_delete_title: "Löschung bestätigen",
  users_delete_desc: "Sind Sie sicher, dass Sie diesen Benutzer löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",

  common_save: "Speichern",
  common_cancel: "Abbrechen",
  common_delete: "Löschen",
  common_edit: "Bearbeiten",
  common_create: "Erstellen",
  common_search: "Suchen",
  common_loading: "Laden...",
  common_confirm: "Bestätigen",
  common_back: "Zurück",
  common_next: "Weiter",
  common_previous: "Zurück",
  common_page_of: "Seite {0} von {1}",
  common_no_results: "Keine Ergebnisse",
  common_login: "Anmelden",
  common_logout: "Abmelden",
  common_error: "Fehler",
  common_success: "Erfolg",
  common_download: "Herunterladen",
  common_generating: "Wird generiert...",
  common_saved_ok: "Erfolgreich gespeichert",
  common_auto_saving: "Automatisch speichern...",
  common_unsaved_changes: "Ungespeicherte Änderungen",
  common_last_saved: "Zuletzt gespeichert:",
  common_save_progress: "Fortschritt speichern",
  common_all: "Alle",
  common_back_dashboard: "Zurück zum Dashboard",
  common_no_assigned: "Nicht zugewiesen",
  common_no_date: "Kein Datum",
  common_no_description: "Keine Beschreibung",
  common_overdue: "Überfällig",

  // Dashboard
  idx_badge: "Informationssicherheits-Managementsystem",
  idx_title: "ISO 27001:2022",
  idx_subtitle: "Verwalten Sie alle Dokumente und Anhang-A-Kontrollen, die für die Implementierung und Zertifizierung Ihres ISMS erforderlich sind.",
  idx_btn_documents: "Dokumente anzeigen",
  idx_btn_checklist: "Anhang A Checkliste",
  idx_btn_companies: "Geprüfte Unternehmen",
  idx_btn_new_audit: "Neues Audit",
  idx_docs_completed: "Dokumente abgeschlossen",
  idx_controls_completed: "Kontrollen abgeschlossen",
  idx_controls_in_progress: "Kontrollen in Bearbeitung",
  idx_controls_pending: "Kontrollen ausstehend",
  idx_doc_library: "Dokumentenbibliothek",
  idx_doc_library_desc: "{0} Dokumentvorlagen nach ISO 27001:2022 Klauseln organisiert.",
  idx_view_all_docs: "Alle Dokumente anzeigen",
  idx_annex_checklist: "Anhang A Checkliste",
  idx_annex_desc: "93 Anhang-A-Kontrollen in 4 Hauptkategorien organisiert.",
  idx_view_full_checklist: "Vollständige Checkliste anzeigen",
  idx_overall_progress: "Gesamtfortschritt der Implementierung",
  idx_overall_progress_desc: "Verfolgung des ISMS-Implementierungsfortschritts",
  idx_documents_label: "Dokumente",
  idx_annex_controls_label: "Anhang A Kontrollen",
  idx_total_progress: "Gesamtfortschritt",
  idx_general_average: "Gesamtdurchschnitt",
  idx_footer_title: "ISO 27001:2022 - Informationssicherheits-Managementsystem",
  idx_footer_desc: "Die bereitgestellten Vorlagen sind Referenzleitfäden. Passen Sie jedes Dokument an die spezifischen Bedürfnisse Ihrer Organisation an.",
  idx_in_progress_badge: "In Bearbeitung",
  idx_pending_badge: "Ausstehend",
  idx_templates_desc: "{0} Dokumentvorlagen für die ISMS-Implementierung",
  idx_93_controls: "93 Sicherheitskontrollen in 4 Kategorien organisiert - ISO 27001:2022",
  idx_completed_label: "abgeschlossen",

  // Documents
  docs_title: "Dokumentenbibliothek",
  docs_subtitle: "{0} Dokumentvorlagen für die ISMS-Implementierung",
  docs_search_placeholder: "Suche nach Titel, Beschreibung oder Klausel...",
  docs_mandatory_only: "Nur Pflichtdokumente",
  docs_all_tab: "Alle",
  docs_mandatory: "Pflicht",
  docs_recommended: "Empfohlen",
  docs_clause: "Klausel",
  docs_view_document: "Dokument anzeigen",
  docs_no_docs: "Keine Dokumente gefunden",
  docs_no_docs_desc: "Versuchen Sie, die Suchfilter anzupassen",

  // Document Detail
  doc_detail_back: "Zurück zu Dokumenten",
  doc_detail_download_word: "Word herunterladen",
  doc_detail_mark_complete: "Als abgeschlossen markieren",
  doc_detail_mark_incomplete: "Als unvollständig markieren",
  doc_detail_completed: "Abgeschlossen",

  // Annex Checklist
  annex_title: "Anhang A Checkliste",
  annex_subtitle: "93 Sicherheitskontrollen in 4 Kategorien organisiert - ISO 27001:2022",
  annex_overall_progress: "Gesamtfortschritt",
  annex_completed: "Abgeschlossen",
  annex_in_progress: "In Bearbeitung",
  annex_pending: "Ausstehend",
  annex_search_placeholder: "Suche nach Code, Titel oder Beschreibung...",
  annex_filter_all: "Alle Status",
  annex_filter_completed: "Abgeschlossen",
  annex_filter_in_progress: "In Bearbeitung",
  annex_filter_pending: "Ausstehend",
  annex_status_completed: "Abgeschlossen",
  annex_status_in_progress: "In Bearbeitung",
  annex_status_pending: "Ausstehend",
  annex_no_controls: "Keine Kontrollen mit aktuellen Filtern gefunden",
  annex_completed_count: "{0}/{1} abgeschlossen ({2}%)",

  // Audit Checklist
  audit_title: "System-Audit-Checkliste",
  audit_subtitle: "Bewerten Sie jede Kontrolle und dokumentieren Sie die erforderlichen Maßnahmen für nicht konforme.",
  audit_company_audited: "Geprüftes Unternehmen",
  audit_select_company_desc: "Wählen Sie das Unternehmen für dieses Audit",
  audit_loading_companies: "Unternehmen werden geladen...",
  audit_no_companies: "Keine Unternehmen registriert.",
  audit_add_company: "+ Unternehmen hinzufügen",
  audit_select_company_placeholder: "Unternehmen auswählen...",
  audit_total: "Gesamt",
  audit_compliant: "Konform",
  audit_partial: "Teilweise",
  audit_non_compliant: "Nicht Konform",
  audit_pending: "Ausstehend",
  audit_evaluation_progress: "Bewertungsfortschritt",
  audit_compliance_level: "Konformitätsniveau",
  audit_controls_evaluated: "{0} von {1} Kontrollen bewertet",
  audit_controls_compliant: "{0} von {1} Kontrollen konform",
  audit_download_report: "Bericht herunterladen",
  audit_action_required: "Erforderliche Maßnahme / Beobachtungen:",
  audit_notes_placeholder: "Beschreiben Sie, was zur Einhaltung dieser Kontrolle erforderlich ist...",
  audit_final_result: "Endgültiges Audit-Ergebnis",
  audit_result_compliant: "🟢 Vollständig Konform",
  audit_result_partial: "🟡 Teilweise Konform",
  audit_result_non_compliant: "🔴 Nicht Konform",
  audit_save_all: "Alles Speichern",
  audit_download_full_report: "Vollständigen Bericht herunterladen",
  audit_generating: "Wird generiert...",
  audit_status_compliant: "Konform",
  audit_status_partial: "Teilweise",
  audit_status_non_compliant: "Nicht Konform",
  audit_status_pending: "Ausstehend",
  audit_sector: "Branche",
  audit_auto_saving: "Automatisch speichern...",
  audit_last_saved: "Zuletzt gespeichert:",
  audit_save_progress: "Fortschritt Speichern",
  audit_saved_success: "Fortschritt erfolgreich gespeichert",
  audit_unsaved_changes: "Nicht gespeicherte Änderungen",

  // Action Plan
  plan_title: "Aktionsplan",
  plan_subtitle: "Priorisierte Aufgaben, automatisch aus nicht konformen Audit-Kontrollen generiert.",
  plan_login_title: "Melden Sie sich an, um fortzufahren",
  plan_login_desc: "Der Aktionsplan erfordert eine Authentifizierung, um Ihre Aufgaben in der Cloud zu speichern und zu verwalten.",
  plan_loading: "Aktionsplan wird geladen...",
  plan_total: "Gesamt",
  plan_completed: "Abgeschlossen",
  plan_in_progress: "In Bearbeitung",
  plan_pending: "Ausstehend",
  plan_high_priority: "Hohe Priorität",
  plan_overdue: "Überfällig",
  plan_progress: "Aktionsplan-Fortschritt",
  plan_generate_from_audit: "Aus Audit generieren",
  plan_ai_summary: "KI-Zusammenfassung",
  plan_add_manual: "Manuelle Aufgabe hinzufügen",
  plan_download_word: "Word herunterladen",
  plan_no_tasks: "Keine Aufgaben im Aktionsplan",
  plan_no_tasks_desc: "Schließen Sie zuerst das Audit ab, indem Sie Kontrollen als \"Nicht Konform\" oder \"Teilweise\" markieren, dann klicken Sie auf \"Aus Audit generieren\".",
  plan_go_audit: "Zum Audit gehen",
  plan_edit_task: "Aufgabe bearbeiten",
  plan_new_task: "Neue Aufgabe",
  plan_control_desc: "Kontrolle / Beschreibung",
  plan_corrective_action: "Korrekturmaßnahme",
  plan_priority: "Priorität",
  plan_status: "Status",
  plan_responsible: "Verantwortlich",
  plan_deadline: "Frist",
  plan_additional_notes: "Zusätzliche Notizen",
  plan_priority_high: "🔴 Hoch",
  plan_priority_medium: "🟡 Mittel",
  plan_priority_low: "🔵 Niedrig",
  plan_status_pending: "Ausstehend",
  plan_status_in_progress: "In Bearbeitung",
  plan_status_completed: "Abgeschlossen",
  plan_ai_executive_summary: "KI-Zusammenfassung",
  plan_regenerate: "Neu generieren",
  plan_ai_generating: "Wird generiert...",
  plan_ai_analyzing: "Kontrollen werden analysiert und Zusammenfassung wird erstellt...",
  plan_filter_priority: "Priorität",
  plan_filter_status: "Status",

  // Company Settings
  settings_title: "Unternehmensdaten",
  settings_subtitle: "Vervollständigen Sie die Daten Ihrer Organisation. Diese Informationen werden verwendet, um alle ISMS-Dokumente automatisch auszufüllen.",
  settings_general_info: "Allgemeine Informationen",
  settings_org_name: "Organisationsname",
  settings_ceo: "Geschäftsführer / CEO",
  settings_ciso: "CISO / Sicherheitsbeauftragter",
  settings_it_director: "IT-Direktor",
  settings_ops_director: "Betriebsleiter",
  settings_commercial_director: "Vertriebsleiter",
  settings_legal: "Rechtsabteilung",
  settings_hr: "Personalleiter",
  settings_date: "Erstellungsdatum",
  settings_version: "Dokumentversion",
  settings_save_data: "Daten speichern",
  settings_saved_ok: "Daten erfolgreich gespeichert",
  settings_how_title: "💡 Wie funktioniert es?",
  settings_how_1: "Füllen Sie Ihre Unternehmensdaten in diesem Formular aus und speichern Sie.",
  settings_how_2: "Gehen Sie zu einem beliebigen Dokument in der Dokumentenbibliothek.",
  settings_how_3: "Bearbeitbare Felder werden blau hervorgehoben. Klicken Sie zum Ausfüllen.",
  settings_how_4: "Nach Abschluss laden Sie das Dokument mit allen Unternehmensinformationen herunter.",

  // Empresas page
  empresas_title: "Geprüfte Unternehmen",
  empresas_subtitle: "Verwalten Sie Unternehmen und ihre Informationssicherheitsaudits.",
  empresas_new: "Neues Unternehmen",
  empresas_new_audit: "Neues Audit",
  empresas_edit: "Unternehmen bearbeiten",
  empresas_search_placeholder: "Unternehmen nach Name suchen...",
  empresas_no_companies: "Keine Unternehmen registriert",
  empresas_no_companies_desc: "Fügen Sie ein Unternehmen hinzu, um mit der Verwaltung seiner Audits zu beginnen.",
  empresas_add: "Unternehmen hinzufügen",
  empresas_audit_btn: "Prüfen",
  empresas_total: "Gesamt Unternehmen",
  empresas_pending: "Ausstehend",
  empresas_in_progress: "In Bearbeitung",
  empresas_completed: "Abgeschlossen",
  empresas_login_title: "Melden Sie sich an, um fortzufahren",
  empresas_login_desc: "Die Unternehmensverwaltung erfordert eine Authentifizierung, um Daten in der Cloud zu speichern.",
  empresas_delete_title: "Löschung bestätigen",
  empresas_delete_desc: "Sind Sie sicher, dass Sie dieses Unternehmen löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",

  // Company form
  form_company_name: "Unternehmensname",
  form_sector: "Branche",
  form_address: "Adresse",
  form_phone: "Telefon",
  form_email: "E-Mail",
  form_contact_person: "Ansprechpartner",
  form_audit_type: "Audit-Typ",
  form_audit_date: "Audit-Datum",
  form_audit_status: "Audit-Status",
  form_notes: "Notizen",
  form_select: "Auswählen...",

  // Audit statuses
  status_pending: "Ausstehend",
  status_in_progress: "In Bearbeitung",
  status_completed: "Abgeschlossen",
  status_not_started: "Nicht begonnen",

  // Audit types
  audit_type_internal: "Intern",
  audit_type_external: "Extern",
  audit_type_certification: "Zertifizierung",
  audit_type_followup: "Nachverfolgung",
  audit_type_pre_audit: "Voraudit",

  // Reports
  report_audit_title: "AUDITBERICHT",
  report_audit_subtitle: "System-Audit-Checkliste",
  report_audit_company: "Tourismusunternehmen — ISO/IEC 27001:2022",
  report_stats_summary: "STATISTISCHE ZUSAMMENFASSUNG",
  report_total_controls: "Kontrollen Gesamt",
  report_compliant: "Konform",
  report_partial: "Teilweise",
  report_non_compliant: "Nicht Konform",
  report_pending: "Ausstehend",
  report_progress_indicators: "Fortschrittsindikatoren",
  report_evaluation: "Bewertung",
  report_compliance: "Konformität",
  report_section_breakdown: "AUFSCHLÜSSELUNG NACH ABSCHNITT",
  report_summary_label: "Zusammenfassung:",
  report_non_compliance_summary: "ZUSAMMENFASSUNG DER NICHTKONFORMITÄTEN",
  report_no_non_compliance: "Keine Nichtkonformitäten gefunden. Alle bewerteten Kontrollen sind konform.",
  report_non_compliance_count: "{0} Nichtkonformitäten identifiziert, die Aufmerksamkeit erfordern.",
  report_control: "Kontrolle",
  report_status: "Status",
  report_observations: "Beobachtungen",
  report_section: "Abschnitt",
  report_action_required: "Erforderliche Maßnahme",
  report_generated_on: "Dokument automatisch generiert am {0}",
  report_sgsi_footer: "Informationssicherheits-Managementsystem — ISO/IEC 27001:2022",
  report_confidential: "Vertraulich",
  report_final_result: "ENDERGEBNIS:",
  report_result_compliant: "VOLLSTÄNDIG KONFORM",
  report_result_partial: "TEILWEISE KONFORM",
  report_result_non_compliant: "NICHT KONFORM",
  report_header_audit: "Auditbericht — ISO 27001:2022",

  // Action Plan Report
  report_plan_title: "AKTIONSPLAN",
  report_plan_subtitle: "Informationssystem-Audit",
  report_plan_iso: "ISO/IEC 27001:2022",
  report_plan_date: "Erstellungsdatum: {0}",
  report_plan_stats: "STATISTISCHE ZUSAMMENFASSUNG",
  report_plan_total_tasks: "Aufgaben Gesamt",
  report_plan_completed: "Abgeschlossen",
  report_plan_in_progress: "In Bearbeitung",
  report_plan_pending: "Ausstehend",
  report_plan_high_priority: "Hohe Priorität",
  report_plan_overdue: "Überfällig",
  report_plan_overall_progress: "Gesamtfortschritt: {0}% abgeschlossen",
  report_plan_ai_summary: "KI-GENERIERTE ZUSAMMENFASSUNG",
  report_plan_ai_note: "ℹ️  Diese Zusammenfassung wurde automatisch durch künstliche Intelligenz basierend auf dem aktuellen Stand des Aktionsplans und den identifizierten nicht konformen Kontrollen erstellt.",
  report_plan_tasks_table: "AUFGABENTABELLE",
  report_plan_tasks_detail: "AUFGABENDETAILS",
  report_plan_priority: "Priorität",
  report_plan_control: "Kontrolle",
  report_plan_corrective_action: "Korrekturmaßnahme",
  report_plan_responsible: "Verantwortlich",
  report_plan_deadline: "Frist",
  report_plan_status: "Status",
  report_plan_no_assigned: "Nicht zugewiesen",
  report_plan_no_date: "Kein Datum",
  report_plan_no_description: "Keine Beschreibung",
  report_plan_notes: "Notizen:",
  report_plan_section: "Abschnitt",
  report_plan_audit_status: "Audit-Status",
  report_plan_task_status: "Aufgaben-Status",
  report_plan_header: "Aktionsplan — ISO 27001:2022",
  report_plan_priority_high: "🔴 HOCH",
  report_plan_priority_medium: "🟡 MITTEL",
  report_plan_priority_low: "🔵 NIEDRIG",
  report_plan_status_pending: "⏳ Ausstehend",
  report_plan_status_in_progress: "🔄 In Bearbeitung",
  report_plan_status_completed: "✅ Abgeschlossen",
  report_plan_audit_no_comply: "❌ Nicht Konform",
  report_plan_audit_partial: "⚠️ Teilweise",

  // Document Report
  report_doc_clause: "Klausel",
  report_doc_mandatory: "PFLICHTDOKUMENT",
  report_doc_recommended: "EMPFOHLENES DOKUMENT",
  report_doc_gen_date: "Erstellungsdatum",
  report_doc_reference: "Referenznorm",
  report_doc_type: "Typ",
  report_doc_confidential_notice: "Dieses Dokument enthält vertrauliche Informationen des Informationssicherheits-Managementsystems.",

  date_locale: "de-DE",
};

const translations: Record<Locale, Translations> = { es, en, fr, de };

// Export translations for use in non-React contexts (like report generators)
export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const STORAGE_KEY = "iso27001_locale";

const I18nContext = createContext<I18nContextValue>({
  locale: "es",
  setLocale: () => {},
  t: es,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && (stored === "es" || stored === "en" || stored === "fr" || stored === "de")) {
        return stored as Locale;
      }
    } catch {
      // ignore
    }
    return "es";
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

/**
 * Helper to interpolate placeholders like {0}, {1} in translation strings.
 */
export function interpolate(template: string, ...args: (string | number)[]): string {
  return template.replace(/\{(\d+)\}/g, (_, index) => String(args[Number(index)] ?? ""));
}

/**
 * Get the stored locale without React context (for use in non-component code).
 */
export function getStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && (stored === "es" || stored === "en" || stored === "fr" || stored === "de")) {
      return stored as Locale;
    }
  } catch {
    // ignore
  }
  return "es";
}