export type AuditStatus = "cumple" | "no_cumple" | "parcial" | "pendiente";

export interface AuditItem {
  id: string;
  text: string;
}

export interface AuditSection {
  id: string;
  icon: string;
  title: string;
  items: AuditItem[];
}

export interface AuditItemProgress {
  status: AuditStatus;
  notes: string; // What's needed / what doesn't comply
}

export const auditSections: AuditSection[] = [
  {
    id: "proteccion_datos",
    icon: "🔐",
    title: "1. Protección de Datos (RGPD)",
    items: [
      { id: "pd_01", text: "Existe política de privacidad actualizada" },
      { id: "pd_02", text: "Se solicita consentimiento explícito a clientes" },
      { id: "pd_03", text: "Registro de actividades de tratamiento documentado" },
      { id: "pd_04", text: "Datos personales almacenados de forma segura" },
      { id: "pd_05", text: "Datos sensibles cifrados (DNI, pagos, etc.)" },
      { id: "pd_06", text: "Control de acceso a datos (solo personal autorizado)" },
      { id: "pd_07", text: "Procedimiento para eliminación de datos" },
      { id: "pd_08", text: "Contratos con encargados de tratamiento (proveedores IT, CRM, etc.)" },
    ],
  },
  {
    id: "web_sistemas",
    icon: "🌐",
    title: "2. Web y Sistemas Online",
    items: [
      { id: "ws_01", text: "Web con certificado SSL (HTTPS activo)" },
      { id: "ws_02", text: "CMS actualizado (WordPress, plugins, etc.)" },
      { id: "ws_03", text: "Formularios protegidos contra spam/ataques" },
      { id: "ws_04", text: "No se almacenan datos sensibles en texto plano" },
      { id: "ws_05", text: "Control de accesos al panel de administración" },
      { id: "ws_06", text: "Uso de contraseñas seguras" },
      { id: "ws_07", text: "Sistema de logs activado" },
    ],
  },
  {
    id: "pagos",
    icon: "💳",
    title: "3. Pagos y Transacciones",
    items: [
      { id: "pg_01", text: "Uso de pasarela de pago segura (Stripe, Redsys, etc.)" },
      { id: "pg_02", text: "No se almacenan datos de tarjetas" },
      { id: "pg_03", text: "Cumplimiento básico de PCI-DSS" },
      { id: "pg_04", text: "Confirmaciones de pago seguras" },
      { id: "pg_05", text: "Protección contra fraude" },
    ],
  },
  {
    id: "usuarios_accesos",
    icon: "👥",
    title: "4. Usuarios y Accesos",
    items: [
      { id: "ua_01", text: "Cada empleado tiene usuario propio" },
      { id: "ua_02", text: "No existen cuentas compartidas" },
      { id: "ua_03", text: "Políticas de contraseñas activas" },
      { id: "ua_04", text: "Accesos revisados periódicamente" },
      { id: "ua_05", text: "Baja inmediata de accesos al salir un empleado" },
      { id: "ua_06", text: "Uso de doble factor (2FA) donde sea posible" },
    ],
  },
  {
    id: "redes_wifi",
    icon: "📶",
    title: "5. Redes y WiFi",
    items: [
      { id: "rw_01", text: "WiFi de clientes separada de red interna" },
      { id: "rw_02", text: "Contraseñas seguras en routers" },
      { id: "rw_03", text: "Firmware actualizado" },
      { id: "rw_04", text: "Firewall activo" },
      { id: "rw_05", text: "Control de dispositivos conectados" },
    ],
  },
  {
    id: "backups",
    icon: "💾",
    title: "6. Copias de Seguridad (Backups)",
    items: [
      { id: "bk_01", text: "Backups automáticos configurados" },
      { id: "bk_02", text: "Copia en ubicación externa (cloud o física)" },
      { id: "bk_03", text: "Frecuencia adecuada (diaria/semanal)" },
      { id: "bk_04", text: "Pruebas de restauración realizadas" },
      { id: "bk_05", text: "Copias protegidas contra ransomware" },
    ],
  },
  {
    id: "equipos",
    icon: "🖥️",
    title: "7. Equipos y Dispositivos",
    items: [
      { id: "eq_01", text: "Antivirus/EDR instalado y actualizado" },
      { id: "eq_02", text: "Sistemas operativos actualizados" },
      { id: "eq_03", text: "Cifrado de discos (portátiles especialmente)" },
      { id: "eq_04", text: "Bloqueo automático de pantalla" },
      { id: "eq_05", text: "Uso controlado de USB/dispositivos externos" },
    ],
  },
  {
    id: "correo",
    icon: "📧",
    title: "8. Correo Electrónico",
    items: [
      { id: "co_01", text: "Uso de correo corporativo (no personal)" },
      { id: "co_02", text: "Protección contra phishing" },
      { id: "co_03", text: "Filtros de spam activos" },
      { id: "co_04", text: "Formación básica a empleados en ciberseguridad" },
    ],
  },
  {
    id: "incidentes",
    icon: "🚨",
    title: "9. Gestión de Incidentes",
    items: [
      { id: "in_01", text: "Procedimiento documentado de incidentes" },
      { id: "in_02", text: "Registro de incidentes de seguridad" },
      { id: "in_03", text: "Plan de respuesta ante brechas de datos" },
      { id: "in_04", text: "Notificación RGPD en caso de incidente" },
    ],
  },
  {
    id: "cumplimiento",
    icon: "📊",
    title: "10. Cumplimiento y Control",
    items: [
      { id: "cc_01", text: "Auditorías internas periódicas realizadas" },
      { id: "cc_02", text: "Seguimiento de acciones correctivas" },
      { id: "cc_03", text: "Documentación actualizada" },
      { id: "cc_04", text: "Responsable de seguridad definido" },
      { id: "cc_05", text: "Evaluación de riesgos realizada" },
    ],
  },
];

// Default non-compliance notes for each item
export const defaultNonComplianceNotes: Record<string, string> = {
  // 1. Protección de Datos
  pd_01: "Falta redactar/actualizar la política de privacidad conforme al RGPD vigente. Debe incluir: finalidad del tratamiento, base legal, derechos del interesado, periodo de conservación y datos del DPO.",
  pd_02: "No se recoge consentimiento explícito e informado. Implementar casillas de verificación (no premarcadas) en formularios de reserva, check-in y newsletter con texto legal claro.",
  pd_03: "No existe registro de actividades de tratamiento (RAT). Crear documento con: categorías de datos, finalidades, destinatarios, transferencias internacionales y plazos de supresión.",
  pd_04: "Los datos personales no están almacenados de forma segura. Implementar cifrado en reposo, control de acceso por roles y auditoría de accesos a bases de datos.",
  pd_05: "Datos sensibles (DNI, tarjetas, datos de salud) sin cifrar. Implementar cifrado AES-256 para datos en reposo y TLS 1.3 para datos en tránsito.",
  pd_06: "No hay control de acceso basado en roles (RBAC). Definir perfiles de acceso por departamento, implementar principio de mínimo privilegio y auditar accesos.",
  pd_07: "No existe procedimiento de eliminación de datos. Crear protocolo de borrado seguro con plazos definidos, método de destrucción y registro de eliminaciones.",
  pd_08: "Faltan contratos de encargado de tratamiento con proveedores (CRM, hosting, email marketing, PMS). Firmar DPA con cada proveedor que trate datos personales.",

  // 2. Web y Sistemas Online
  ws_01: "La web no tiene certificado SSL válido o está caducado. Instalar certificado SSL/TLS (Let's Encrypt o comercial) y forzar redirección HTTPS en todo el sitio.",
  ws_02: "CMS desactualizado con vulnerabilidades conocidas. Actualizar WordPress/plugins/themes a última versión, eliminar plugins no usados y configurar actualizaciones automáticas.",
  ws_03: "Formularios sin protección contra bots/spam. Implementar reCAPTCHA v3, validación server-side, rate limiting y protección contra inyección SQL/XSS.",
  ws_04: "Se almacenan datos sensibles en texto plano en la base de datos. Cifrar campos sensibles, usar hashing para contraseñas (bcrypt/argon2) y eliminar logs con datos personales.",
  ws_05: "Panel de administración accesible sin restricciones. Cambiar URL por defecto, limitar IPs de acceso, implementar 2FA y bloqueo tras intentos fallidos.",
  ws_06: "No hay política de contraseñas seguras. Exigir mínimo 12 caracteres, mayúsculas, minúsculas, números y símbolos. Implementar gestor de contraseñas corporativo.",
  ws_07: "No hay sistema de logs/registro de actividad. Activar logging de accesos, cambios y errores. Configurar retención mínima de 6 meses y monitorización de alertas.",

  // 3. Pagos y Transacciones
  pg_01: "No se usa pasarela de pago certificada. Implementar Stripe, Redsys o similar con certificación PCI-DSS. No procesar pagos directamente en el servidor propio.",
  pg_02: "Se almacenan datos de tarjetas en sistemas propios. Eliminar inmediatamente cualquier dato de tarjeta almacenado y delegar todo el procesamiento a la pasarela de pago.",
  pg_03: "No se cumple con PCI-DSS. Completar cuestionario SAQ-A (si solo se usa pasarela externa) o SAQ correspondiente. Documentar medidas de seguridad de pagos.",
  pg_04: "Las confirmaciones de pago no son seguras. Implementar confirmaciones por email cifrado, tokens de verificación únicos y registro auditable de transacciones.",
  pg_05: "No hay medidas antifraude. Implementar 3D Secure 2.0, verificación de dirección (AVS), alertas de transacciones sospechosas y límites de importe.",

  // 4. Usuarios y Accesos
  ua_01: "Empleados comparten credenciales genéricas. Crear cuenta individual para cada empleado con nombre real, email corporativo y permisos según su rol.",
  ua_02: "Existen cuentas compartidas (admin, recepción, etc.). Eliminar cuentas genéricas, crear usuarios individuales y asignar permisos específicos por persona.",
  ua_03: "No hay política de contraseñas activa. Configurar requisitos mínimos: 12+ caracteres, complejidad, caducidad cada 90 días, historial de 5 contraseñas anteriores.",
  ua_04: "No se revisan los accesos periódicamente. Establecer revisión trimestral de permisos, auditar accesos activos y documentar cambios en una matriz de accesos.",
  ua_05: "No hay procedimiento de baja de accesos. Crear checklist de offboarding: desactivar cuenta en 24h, revocar accesos remotos, cambiar contraseñas compartidas, recuperar dispositivos.",
  ua_06: "No se usa autenticación de doble factor. Activar 2FA (TOTP o push) en: email, CRM, PMS, panel web, VPN y cualquier sistema con datos sensibles.",

  // 5. Redes y WiFi
  rw_01: "La red WiFi de clientes y la interna son la misma. Crear VLAN separada para huéspedes con aislamiento de red, sin acceso a recursos internos ni impresoras.",
  rw_02: "Contraseñas de routers son las de fábrica o débiles. Cambiar todas las credenciales de administración de routers/APs por contraseñas únicas de 16+ caracteres.",
  rw_03: "Firmware de equipos de red desactualizado. Actualizar firmware de todos los routers, switches y access points. Programar revisiones trimestrales de actualizaciones.",
  rw_04: "No hay firewall activo o está mal configurado. Implementar firewall perimetral con reglas restrictivas (deny by default), IDS/IPS y segmentación de red.",
  rw_05: "No hay control de dispositivos en la red. Implementar NAC (Network Access Control), inventario de dispositivos autorizados y alertas de dispositivos desconocidos.",

  // 6. Copias de Seguridad
  bk_01: "No hay backups automáticos configurados. Configurar copias automáticas diarias de: bases de datos, archivos del servidor, configuraciones y correo electrónico.",
  bk_02: "Las copias solo están en el mismo servidor/ubicación. Implementar regla 3-2-1: 3 copias, 2 medios diferentes, 1 fuera del sitio (cloud cifrado o ubicación remota).",
  bk_03: "La frecuencia de backup no es adecuada. Configurar: backup completo semanal, incremental diario, y backup de bases de datos cada 6 horas como mínimo.",
  bk_04: "Nunca se han probado las restauraciones. Realizar prueba de restauración completa trimestral, documentar tiempos (RTO) y verificar integridad de datos recuperados.",
  bk_05: "Las copias no están protegidas contra ransomware. Implementar copias inmutables, air-gapped o con retención temporal. Usar almacenamiento WORM o versionado.",

  // 7. Equipos y Dispositivos
  eq_01: "No hay antivirus/EDR o está desactualizado. Instalar solución EDR corporativa en todos los equipos, configurar actualizaciones automáticas y consola de gestión centralizada.",
  eq_02: "Sistemas operativos sin actualizar. Aplicar todas las actualizaciones de seguridad pendientes, configurar Windows Update/apt automático y retirar equipos con SO sin soporte.",
  eq_03: "Discos sin cifrar, especialmente portátiles. Activar BitLocker (Windows) o FileVault (Mac) en todos los equipos. Custodiar claves de recuperación de forma segura.",
  eq_04: "No hay bloqueo automático de pantalla. Configurar bloqueo automático tras 5 minutos de inactividad en todos los equipos y dispositivos móviles corporativos.",
  eq_05: "No hay control sobre USB/dispositivos externos. Implementar política de bloqueo de USB por GPO/MDM, permitir solo dispositivos autorizados y cifrados.",

  // 8. Correo Electrónico
  co_01: "Empleados usan correo personal para trabajo. Migrar a correo corporativo (Google Workspace, Microsoft 365), prohibir uso de email personal para comunicaciones de empresa.",
  co_02: "No hay protección contra phishing. Implementar SPF, DKIM y DMARC en el dominio. Activar filtros anti-phishing avanzados y simulacros de phishing trimestrales.",
  co_03: "Filtros de spam insuficientes o desactivados. Configurar filtros de spam avanzados, listas negras/blancas, cuarentena de correos sospechosos y reportes semanales.",
  co_04: "No se ha formado a empleados en ciberseguridad. Programar formación anual obligatoria: phishing, contraseñas, ingeniería social, uso seguro de dispositivos y reporte de incidentes.",

  // 9. Gestión de Incidentes
  in_01: "No existe procedimiento documentado de incidentes. Crear plan de respuesta: clasificación de incidentes, roles y responsabilidades, escalado, comunicación y lecciones aprendidas.",
  in_02: "No se registran los incidentes de seguridad. Implementar sistema de registro (ticketing) con: fecha, descripción, impacto, acciones tomadas y estado de resolución.",
  in_03: "No hay plan de respuesta ante brechas de datos. Crear protocolo: detección, contención, evaluación de impacto, notificación a AEPD (72h), comunicación a afectados y remediación.",
  in_04: "No se conoce la obligación de notificación RGPD. Documentar procedimiento de notificación a la AEPD en 72h y a los afectados cuando haya alto riesgo para sus derechos.",

  // 10. Cumplimiento y Control
  cc_01: "No se realizan auditorías internas. Programar auditoría anual de sistemas, semestral de accesos y trimestral de backups. Documentar hallazgos y plan de acción.",
  cc_02: "No hay seguimiento de acciones correctivas. Crear registro de no conformidades con: descripción, responsable, plazo, acción correctiva y verificación de eficacia.",
  cc_03: "Documentación desactualizada o inexistente. Actualizar/crear: política de seguridad, procedimientos operativos, inventario de activos, análisis de riesgos y planes de continuidad.",
  cc_04: "No hay responsable de seguridad definido. Designar formalmente un responsable de seguridad (CISO o equivalente) con funciones, autoridad y recursos documentados.",
  cc_05: "No se ha realizado evaluación de riesgos. Realizar análisis de riesgos: identificar activos, amenazas, vulnerabilidades, calcular riesgo y definir plan de tratamiento.",
};