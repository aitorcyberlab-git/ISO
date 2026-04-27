export interface Document {
  id: string;
  title: string;
  clause: string;
  category: string;
  mandatory: boolean;
  description: string;
  content: string;
}

export const categories = [
  { id: "contexto", name: "4. Contexto de la Organización", icon: "🏢" },
  { id: "liderazgo", name: "5. Liderazgo", icon: "👔" },
  { id: "planificacion", name: "6. Planificación", icon: "📋" },
  { id: "soporte", name: "7. Soporte", icon: "🛠️" },
  { id: "operacion", name: "8. Operación", icon: "⚙️" },
  { id: "evaluacion", name: "9. Evaluación del Desempeño", icon: "📊" },
  { id: "mejora", name: "10. Mejora", icon: "🚀" },
];

export const documents: Document[] = [
  // 4. Contexto de la Organización
  {
    id: "doc-4-1",
    title: "Comprensión de la Organización y su Contexto",
    clause: "4.1",
    category: "contexto",
    mandatory: true,
    description: "Documento que identifica las cuestiones externas e internas relevantes para el SGSI.",
    content: `# Comprensión de la Organización y su Contexto

## 1. Objetivo
Identificar y documentar las cuestiones externas e internas que son relevantes para el propósito de la organización y que afectan su capacidad para lograr los resultados previstos del SGSI.

## 2. Alcance
Este documento aplica a todas las áreas y procesos de [Nombre de la Organización].

## 3. Análisis del Contexto Externo

### 3.1 Factores Políticos y Legales
- Legislación de protección de datos aplicable (GDPR, LOPD, etc.)
- Regulaciones sectoriales
- Requisitos contractuales con clientes y proveedores

### 3.2 Factores Económicos
- Situación económica del sector
- Presupuesto disponible para seguridad de la información
- Impacto económico de incidentes de seguridad

### 3.3 Factores Tecnológicos
- Evolución tecnológica relevante
- Amenazas cibernéticas emergentes
- Tendencias en seguridad de la información

### 3.4 Factores Sociales
- Cultura organizacional respecto a la seguridad
- Nivel de concienciación del personal
- Expectativas de las partes interesadas

## 4. Análisis del Contexto Interno

### 4.1 Estructura Organizacional
- Organigrama de la empresa
- Roles y responsabilidades clave
- Procesos de toma de decisiones

### 4.2 Recursos y Capacidades
- Infraestructura tecnológica actual
- Competencias del personal en seguridad
- Recursos financieros disponibles

### 4.3 Cultura y Valores
- Compromiso de la dirección con la seguridad
- Políticas existentes
- Historial de incidentes de seguridad

## 5. Análisis FODA de Seguridad de la Información

| Fortalezas | Debilidades |
|---|---|
| [Completar] | [Completar] |

| Oportunidades | Amenazas |
|---|---|
| [Completar] | [Completar] |

## 6. Revisión y Actualización
Este documento debe revisarse al menos anualmente o cuando ocurran cambios significativos.

**Fecha de elaboración:** [DD/MM/AAAA]
**Elaborado por:** [Nombre]
**Aprobado por:** [Nombre]
**Versión:** 1.0`,
  },
  {
    id: "doc-4-2",
    title: "Partes Interesadas y sus Requisitos",
    clause: "4.2",
    category: "contexto",
    mandatory: true,
    description: "Identificación de partes interesadas y sus requisitos relacionados con la seguridad de la información.",
    content: `# Partes Interesadas y sus Requisitos

## 1. Objetivo
Identificar las partes interesadas relevantes para el SGSI y sus requisitos relacionados con la seguridad de la información.

## 2. Registro de Partes Interesadas

### 2.1 Partes Interesadas Internas

| Parte Interesada | Requisitos/Expectativas | Prioridad |
|---|---|---|
| Alta Dirección | Protección de activos, cumplimiento normativo, continuidad del negocio | Alta |
| Empleados | Protección de datos personales, herramientas seguras, formación | Alta |
| Departamento de TI | Recursos adecuados, políticas claras, apoyo de la dirección | Alta |
| Departamento Legal | Cumplimiento regulatorio, gestión de contratos | Media |

### 2.2 Partes Interesadas Externas

| Parte Interesada | Requisitos/Expectativas | Prioridad |
|---|---|---|
| Clientes | Confidencialidad de datos, disponibilidad de servicios | Alta |
| Proveedores | Acuerdos de confidencialidad, requisitos de seguridad | Media |
| Reguladores | Cumplimiento de leyes y regulaciones | Alta |
| Socios comerciales | Protección de información compartida | Media |
| Organismos de certificación | Conformidad con ISO 27001 | Alta |

## 3. Requisitos Legales y Regulatorios
- Reglamento General de Protección de Datos (GDPR)
- Ley Orgánica de Protección de Datos (LOPD)
- [Otras regulaciones aplicables]

## 4. Requisitos Contractuales
- Acuerdos de nivel de servicio (SLA)
- Cláusulas de confidencialidad
- Requisitos de seguridad en contratos

## 5. Revisión
Revisión anual o ante cambios significativos en el entorno.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-4-3",
    title: "Alcance del SGSI",
    clause: "4.3",
    category: "contexto",
    mandatory: true,
    description: "Definición del alcance del Sistema de Gestión de Seguridad de la Información.",
    content: `# Alcance del Sistema de Gestión de Seguridad de la Información

## 1. Objetivo
Definir los límites y la aplicabilidad del SGSI para establecer su alcance.

## 2. Alcance del SGSI

### 2.1 Descripción General
El SGSI de [Nombre de la Organización] abarca [descripción general del alcance].

### 2.2 Límites Organizacionales
- **Departamentos incluidos:** [Listar departamentos]
- **Ubicaciones físicas:** [Listar ubicaciones]
- **Procesos de negocio:** [Listar procesos]

### 2.3 Límites Tecnológicos
- **Sistemas de información:** [Listar sistemas]
- **Infraestructura de red:** [Describir]
- **Servicios en la nube:** [Listar servicios]

### 2.4 Límites Físicos
- **Instalaciones:** [Listar instalaciones]
- **Centros de datos:** [Listar centros]
- **Oficinas remotas:** [Listar si aplica]

## 3. Exclusiones
[Documentar cualquier exclusión y su justificación]

## 4. Interfaces y Dependencias
- Proveedores de servicios TI
- Servicios externalizados
- Conexiones con terceros

## 5. Diagrama del Alcance
[Incluir diagrama visual del alcance]

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 5. Liderazgo
  {
    id: "doc-5-1",
    title: "Política de Seguridad de la Información",
    clause: "5.2",
    category: "liderazgo",
    mandatory: true,
    description: "Política principal que establece la dirección y el compromiso de la organización con la seguridad de la información.",
    content: `# Política de Seguridad de la Información

## 1. Declaración de la Dirección
La Alta Dirección de [Nombre de la Organización] reconoce la importancia de la seguridad de la información y se compromete a proteger los activos de información de la organización.

## 2. Objetivo
Establecer la dirección y el apoyo de la dirección para la seguridad de la información de acuerdo con los requisitos del negocio y las leyes y regulaciones pertinentes.

## 3. Principios de Seguridad

### 3.1 Confidencialidad
La información será accesible únicamente para aquellas personas autorizadas a tener acceso.

### 3.2 Integridad
Se salvaguardará la exactitud y completitud de la información y los métodos de procesamiento.

### 3.3 Disponibilidad
Se garantizará que los usuarios autorizados tengan acceso a la información y a los activos asociados cuando lo requieran.

## 4. Compromisos
La organización se compromete a:
- Cumplir los requisitos aplicables relacionados con la seguridad de la información
- Mejorar continuamente el SGSI
- Proporcionar los recursos necesarios para la implementación del SGSI
- Comunicar la importancia de la seguridad de la información a todo el personal
- Establecer objetivos de seguridad de la información medibles

## 5. Responsabilidades
- **Alta Dirección:** Aprobación de políticas, asignación de recursos
- **CISO/Responsable de Seguridad:** Implementación y mantenimiento del SGSI
- **Todos los empleados:** Cumplimiento de las políticas y procedimientos

## 6. Cumplimiento
El incumplimiento de esta política puede resultar en acciones disciplinarias.

## 7. Revisión
Esta política será revisada anualmente o cuando se produzcan cambios significativos.

**Aprobado por:** [Nombre del Director General]
**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-5-2",
    title: "Roles y Responsabilidades de Seguridad",
    clause: "5.3",
    category: "liderazgo",
    mandatory: true,
    description: "Asignación de roles, responsabilidades y autoridades organizacionales para la seguridad de la información.",
    content: `# Roles y Responsabilidades de Seguridad de la Información

## 1. Objetivo
Definir y comunicar los roles y responsabilidades relacionados con la seguridad de la información.

## 2. Estructura Organizacional del SGSI

### 2.1 Alta Dirección
**Responsabilidades:**
- Aprobar la política de seguridad de la información
- Asignar recursos para el SGSI
- Revisar el desempeño del SGSI
- Promover la mejora continua

### 2.2 Responsable de Seguridad de la Información (CISO)
**Responsabilidades:**
- Liderar la implementación del SGSI
- Coordinar las actividades de seguridad
- Reportar a la Alta Dirección sobre el desempeño del SGSI
- Gestionar incidentes de seguridad
- Supervisar evaluaciones de riesgos

### 2.3 Comité de Seguridad de la Información
**Responsabilidades:**
- Revisar y aprobar políticas y procedimientos
- Evaluar riesgos de seguridad
- Tomar decisiones sobre tratamiento de riesgos
- Supervisar la implementación de controles

### 2.4 Propietarios de Activos
**Responsabilidades:**
- Clasificar la información bajo su responsabilidad
- Definir controles de acceso apropiados
- Revisar periódicamente los permisos de acceso
- Reportar incidentes de seguridad

### 2.5 Todos los Empleados
**Responsabilidades:**
- Cumplir las políticas y procedimientos de seguridad
- Reportar incidentes y vulnerabilidades
- Proteger los activos de información
- Completar la formación en seguridad requerida

## 3. Matriz RACI

| Actividad | Alta Dirección | CISO | Comité | Propietarios | Empleados |
|---|---|---|---|---|---|
| Aprobación de políticas | A | R | C | I | I |
| Evaluación de riesgos | I | R | A | C | I |
| Gestión de incidentes | I | A | I | R | C |
| Formación y concienciación | A | R | C | C | I |
| Auditorías internas | I | A | R | C | I |

*R=Responsable, A=Aprobador, C=Consultado, I=Informado*

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 6. Planificación
  {
    id: "doc-6-1",
    title: "Metodología de Evaluación de Riesgos",
    clause: "6.1.2",
    category: "planificacion",
    mandatory: true,
    description: "Proceso de evaluación de riesgos de seguridad de la información.",
    content: `# Metodología de Evaluación de Riesgos

## 1. Objetivo
Establecer un proceso sistemático para la identificación, análisis y evaluación de riesgos de seguridad de la información.

## 2. Metodología

### 2.1 Identificación de Activos
Inventariar todos los activos de información:
- Información digital y física
- Software y aplicaciones
- Hardware e infraestructura
- Personas y conocimientos
- Servicios y procesos

### 2.2 Identificación de Amenazas
Categorías de amenazas:
- **Naturales:** Terremotos, inundaciones, incendios
- **Humanas intencionales:** Ataques cibernéticos, sabotaje, robo
- **Humanas no intencionales:** Errores humanos, negligencia
- **Técnicas:** Fallos de hardware, software, red

### 2.3 Identificación de Vulnerabilidades
- Vulnerabilidades técnicas
- Vulnerabilidades organizacionales
- Vulnerabilidades físicas
- Vulnerabilidades humanas

### 2.4 Análisis de Riesgos

**Probabilidad de Ocurrencia:**
| Nivel | Descripción | Valor |
|---|---|---|
| Muy Baja | Improbable que ocurra | 1 |
| Baja | Podría ocurrir ocasionalmente | 2 |
| Media | Probable que ocurra | 3 |
| Alta | Muy probable que ocurra | 4 |
| Muy Alta | Casi seguro que ocurrirá | 5 |

**Impacto:**
| Nivel | Descripción | Valor |
|---|---|---|
| Insignificante | Sin impacto significativo | 1 |
| Menor | Impacto limitado | 2 |
| Moderado | Impacto considerable | 3 |
| Mayor | Impacto severo | 4 |
| Catastrófico | Impacto crítico para el negocio | 5 |

**Nivel de Riesgo = Probabilidad × Impacto**

### 2.5 Criterios de Aceptación de Riesgos
- **Riesgo Bajo (1-5):** Aceptable, monitorear
- **Riesgo Medio (6-12):** Requiere plan de tratamiento
- **Riesgo Alto (13-19):** Acción inmediata requerida
- **Riesgo Crítico (20-25):** Escalación a Alta Dirección

## 3. Registro de Riesgos
[Plantilla de registro de riesgos con campos: ID, Activo, Amenaza, Vulnerabilidad, Probabilidad, Impacto, Nivel de Riesgo, Tratamiento]

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-6-2",
    title: "Plan de Tratamiento de Riesgos",
    clause: "6.1.3",
    category: "planificacion",
    mandatory: true,
    description: "Plan para el tratamiento de los riesgos identificados en la evaluación.",
    content: `# Plan de Tratamiento de Riesgos

## 1. Objetivo
Definir las acciones para tratar los riesgos de seguridad de la información identificados.

## 2. Opciones de Tratamiento

### 2.1 Mitigar
Implementar controles para reducir la probabilidad o el impacto del riesgo.

### 2.2 Transferir
Transferir el riesgo a un tercero (seguros, externalización).

### 2.3 Evitar
Eliminar la actividad que genera el riesgo.

### 2.4 Aceptar
Aceptar el riesgo cuando está dentro de los criterios de aceptación.

## 3. Registro de Tratamiento de Riesgos

| ID Riesgo | Descripción | Tratamiento | Control(es) | Responsable | Fecha Límite | Estado |
|---|---|---|---|---|---|---|
| R-001 | [Descripción] | Mitigar | [Control] | [Nombre] | [Fecha] | [Estado] |
| R-002 | [Descripción] | Transferir | [Acción] | [Nombre] | [Fecha] | [Estado] |

## 4. Riesgo Residual
Después de aplicar los controles, documentar el riesgo residual y obtener aprobación.

## 5. Seguimiento
- Revisión trimestral del plan de tratamiento
- Actualización ante nuevos riesgos identificados
- Reporte de progreso a la Alta Dirección

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-6-3",
    title: "Declaración de Aplicabilidad (SoA)",
    clause: "6.1.3 d)",
    category: "planificacion",
    mandatory: true,
    description: "Declaración de los controles del Anexo A aplicables y su justificación.",
    content: `# Declaración de Aplicabilidad (Statement of Applicability)

## 1. Objetivo
Documentar los controles del Anexo A de ISO 27001:2022 que son aplicables al SGSI, junto con la justificación de su inclusión o exclusión.

## 2. Criterios de Selección
Los controles se seleccionan basándose en:
- Resultados de la evaluación de riesgos
- Requisitos legales y regulatorios
- Requisitos contractuales
- Necesidades del negocio

## 3. Resumen de Controles

| Categoría | Total | Aplicables | Excluidos |
|---|---|---|---|
| A.5 Controles Organizacionales | 37 | [N] | [N] |
| A.6 Controles de Personas | 8 | [N] | [N] |
| A.7 Controles Físicos | 14 | [N] | [N] |
| A.8 Controles Tecnológicos | 34 | [N] | [N] |
| **Total** | **93** | **[N]** | **[N]** |

## 4. Detalle de Controles

### A.5 Controles Organizacionales
| Control | Descripción | Aplicable | Justificación | Estado |
|---|---|---|---|---|
| A.5.1 | Políticas de seguridad de la información | Sí/No | [Justificación] | [Implementado/En proceso/Planificado] |
| ... | ... | ... | ... | ... |

### A.6 Controles de Personas
[Tabla similar]

### A.7 Controles Físicos
[Tabla similar]

### A.8 Controles Tecnológicos
[Tabla similar]

## 5. Aprobación
Este documento ha sido revisado y aprobado por:

**Aprobado por:** [Nombre]
**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-6-4",
    title: "Objetivos de Seguridad de la Información",
    clause: "6.2",
    category: "planificacion",
    mandatory: true,
    description: "Objetivos medibles de seguridad de la información alineados con la política.",
    content: `# Objetivos de Seguridad de la Información

## 1. Objetivo
Establecer objetivos de seguridad de la información medibles y coherentes con la política de seguridad.

## 2. Objetivos

### Objetivo 1: Reducir Incidentes de Seguridad
- **Meta:** Reducir los incidentes de seguridad en un 20% respecto al año anterior
- **Indicador:** Número de incidentes reportados
- **Responsable:** CISO
- **Plazo:** 12 meses
- **Recursos:** Herramientas de monitoreo, formación del personal

### Objetivo 2: Mejorar la Concienciación
- **Meta:** 100% del personal completará la formación en seguridad
- **Indicador:** Porcentaje de personal formado
- **Responsable:** RRHH / CISO
- **Plazo:** 6 meses
- **Recursos:** Plataforma de e-learning, material de formación

### Objetivo 3: Cumplimiento Normativo
- **Meta:** Cumplir al 100% con los requisitos legales aplicables
- **Indicador:** Resultado de auditorías de cumplimiento
- **Responsable:** Departamento Legal / CISO
- **Plazo:** Continuo
- **Recursos:** Asesoría legal, herramientas de cumplimiento

### Objetivo 4: Tiempo de Respuesta a Incidentes
- **Meta:** Responder a incidentes críticos en menos de 1 hora
- **Indicador:** Tiempo medio de respuesta
- **Responsable:** Equipo de respuesta a incidentes
- **Plazo:** Continuo
- **Recursos:** Herramientas SIEM, personal de guardia

### Objetivo 5: Disponibilidad de Sistemas Críticos
- **Meta:** Mantener una disponibilidad del 99.9% en sistemas críticos
- **Indicador:** Porcentaje de disponibilidad
- **Responsable:** Director de TI
- **Plazo:** Continuo
- **Recursos:** Infraestructura redundante, planes de continuidad

## 3. Seguimiento
Los objetivos serán revisados trimestralmente en las reuniones del Comité de Seguridad.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 7. Soporte
  {
    id: "doc-7-1",
    title: "Procedimiento de Gestión de Recursos",
    clause: "7.1",
    category: "soporte",
    mandatory: false,
    description: "Procedimiento para la asignación y gestión de recursos del SGSI.",
    content: `# Procedimiento de Gestión de Recursos

## 1. Objetivo
Asegurar que la organización determina y proporciona los recursos necesarios para el SGSI.

## 2. Tipos de Recursos

### 2.1 Recursos Humanos
- Personal dedicado a seguridad de la información
- Formación y capacitación continua
- Contratación de especialistas cuando sea necesario

### 2.2 Recursos Tecnológicos
- Hardware y software de seguridad
- Herramientas de monitoreo y detección
- Infraestructura de respaldo

### 2.3 Recursos Financieros
- Presupuesto anual para seguridad
- Fondos de emergencia para incidentes
- Inversión en mejora continua

## 3. Proceso de Asignación
1. Identificación de necesidades
2. Evaluación de prioridades
3. Aprobación presupuestaria
4. Asignación de recursos
5. Seguimiento y control

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-7-2",
    title: "Plan de Competencia y Formación",
    clause: "7.2",
    category: "soporte",
    mandatory: true,
    description: "Plan de formación y competencia del personal en seguridad de la información.",
    content: `# Plan de Competencia y Formación en Seguridad de la Información

## 1. Objetivo
Asegurar que las personas que realizan trabajo bajo el control de la organización son competentes en seguridad de la información.

## 2. Requisitos de Competencia

| Rol | Competencias Requeridas | Formación |
|---|---|---|
| Alta Dirección | Gobernanza de seguridad, gestión de riesgos | Seminarios ejecutivos |
| CISO | ISO 27001, gestión de riesgos, respuesta a incidentes | Certificaciones (CISSP, CISM) |
| Personal TI | Seguridad de redes, hardening, monitoreo | Cursos técnicos especializados |
| Todos los empleados | Concienciación básica, phishing, contraseñas | E-learning anual |

## 3. Plan de Formación Anual

| Trimestre | Actividad | Audiencia | Método |
|---|---|---|---|
| Q1 | Concienciación general | Todos | E-learning |
| Q2 | Simulacro de phishing | Todos | Ejercicio práctico |
| Q3 | Formación técnica | TI | Curso presencial |
| Q4 | Revisión y actualización | SGSI Team | Taller |

## 4. Evaluación de Eficacia
- Tests de conocimiento post-formación
- Métricas de simulacros de phishing
- Evaluaciones de desempeño

## 5. Registros
Mantener registros de toda la formación impartida y sus resultados.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-7-3",
    title: "Procedimiento de Comunicación",
    clause: "7.4",
    category: "soporte",
    mandatory: true,
    description: "Procedimiento para las comunicaciones internas y externas del SGSI.",
    content: `# Procedimiento de Comunicación del SGSI

## 1. Objetivo
Determinar las comunicaciones internas y externas pertinentes al SGSI.

## 2. Matriz de Comunicaciones

| Qué comunicar | Cuándo | A quién | Quién comunica | Cómo |
|---|---|---|---|---|
| Política de seguridad | Anualmente / cambios | Todo el personal | CISO | Intranet, email |
| Incidentes de seguridad | Inmediatamente | Equipo de respuesta | Detector del incidente | Sistema de tickets |
| Cambios en el SGSI | Según ocurran | Partes afectadas | CISO | Reuniones, email |
| Resultados de auditoría | Post-auditoría | Alta Dirección | Auditor interno | Informe formal |
| Alertas de seguridad | Según ocurran | Personal afectado | Equipo de seguridad | Email, SMS |
| Informes de desempeño | Trimestralmente | Comité de Seguridad | CISO | Presentación |

## 3. Comunicaciones Externas
- Notificaciones a reguladores (brechas de datos)
- Comunicación con clientes sobre seguridad
- Coordinación con proveedores

## 4. Canales de Comunicación
- Correo electrónico corporativo
- Intranet
- Reuniones presenciales/virtuales
- Sistema de gestión de incidentes

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-7-4",
    title: "Procedimiento de Control de Documentos",
    clause: "7.5",
    category: "soporte",
    mandatory: true,
    description: "Procedimiento para la creación, actualización y control de la información documentada.",
    content: `# Procedimiento de Control de Información Documentada

## 1. Objetivo
Establecer los controles necesarios para la creación, actualización, almacenamiento y control de la información documentada del SGSI.

## 2. Creación y Actualización

### 2.1 Formato Estándar
Todos los documentos del SGSI deben incluir:
- Título del documento
- Código de identificación
- Versión y fecha
- Autor y aprobador
- Historial de cambios

### 2.2 Codificación
- POL-SGSI-XXX: Políticas
- PRO-SGSI-XXX: Procedimientos
- REG-SGSI-XXX: Registros
- FOR-SGSI-XXX: Formularios

## 3. Revisión y Aprobación

| Tipo de Documento | Revisado por | Aprobado por |
|---|---|---|
| Políticas | CISO | Alta Dirección |
| Procedimientos | CISO | Comité de Seguridad |
| Registros | Responsable del proceso | CISO |

## 4. Distribución y Acceso
- Documentos disponibles en el repositorio central
- Control de acceso basado en roles
- Versiones obsoletas claramente identificadas

## 5. Retención y Disposición
- Período mínimo de retención: 3 años
- Documentos obsoletos: archivar con marca "OBSOLETO"
- Destrucción segura de documentos confidenciales

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 8. Operación
  {
    id: "doc-8-1",
    title: "Plan de Implementación de Controles",
    clause: "8.1",
    category: "operacion",
    mandatory: true,
    description: "Planificación operacional y control de los procesos del SGSI.",
    content: `# Plan de Implementación de Controles

## 1. Objetivo
Planificar, implementar y controlar los procesos necesarios para cumplir los requisitos de seguridad de la información.

## 2. Controles Prioritarios

### Fase 1: Controles Críticos (0-3 meses)
1. Control de acceso a sistemas
2. Gestión de contraseñas
3. Respaldo de información
4. Protección contra malware
5. Gestión de parches

### Fase 2: Controles Importantes (3-6 meses)
1. Clasificación de información
2. Gestión de activos
3. Seguridad física
4. Registro y monitoreo
5. Gestión de incidentes

### Fase 3: Controles Complementarios (6-12 meses)
1. Gestión de proveedores
2. Continuidad del negocio
3. Cumplimiento legal
4. Criptografía
5. Seguridad en desarrollo

## 3. Seguimiento de Implementación

| Control | Responsable | Fecha Inicio | Fecha Fin | Estado | % Avance |
|---|---|---|---|---|---|
| [Control] | [Nombre] | [Fecha] | [Fecha] | [Estado] | [%] |

## 4. Gestión de Cambios
Todo cambio en los controles debe ser evaluado y aprobado por el Comité de Seguridad.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-8-2",
    title: "Informe de Evaluación de Riesgos",
    clause: "8.2",
    category: "operacion",
    mandatory: true,
    description: "Resultados de la evaluación de riesgos de seguridad de la información.",
    content: `# Informe de Evaluación de Riesgos

## 1. Resumen Ejecutivo
Este informe presenta los resultados de la evaluación de riesgos de seguridad de la información realizada en [fecha].

## 2. Metodología Utilizada
Se aplicó la metodología definida en el documento de Evaluación de Riesgos (Cláusula 6.1.2).

## 3. Inventario de Activos Evaluados

| ID | Activo | Tipo | Propietario | Clasificación |
|---|---|---|---|---|
| A-001 | Servidor de base de datos | Hardware | Dir. TI | Confidencial |
| A-002 | Sistema ERP | Software | Dir. Operaciones | Confidencial |
| A-003 | Datos de clientes | Información | Dir. Comercial | Altamente Confidencial |

## 4. Riesgos Identificados

| ID | Activo | Amenaza | Vulnerabilidad | Prob. | Impacto | Riesgo |
|---|---|---|---|---|---|---|
| R-001 | Servidor BD | Ataque cibernético | Parches pendientes | 4 | 5 | 20 (Crítico) |
| R-002 | Sistema ERP | Acceso no autorizado | Contraseñas débiles | 3 | 4 | 12 (Medio) |

## 5. Mapa de Calor de Riesgos
[Incluir matriz de riesgos visual]

## 6. Recomendaciones
- Riesgos críticos: Acción inmediata
- Riesgos altos: Plan de tratamiento en 30 días
- Riesgos medios: Plan de tratamiento en 90 días

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-8-3",
    title: "Procedimiento de Gestión de Incidentes",
    clause: "8.1",
    category: "operacion",
    mandatory: true,
    description: "Procedimiento para la gestión de incidentes de seguridad de la información.",
    content: `# Procedimiento de Gestión de Incidentes de Seguridad

## 1. Objetivo
Establecer un enfoque consistente y eficaz para la gestión de incidentes de seguridad de la información.

## 2. Clasificación de Incidentes

| Nivel | Descripción | Tiempo de Respuesta | Escalación |
|---|---|---|---|
| Crítico | Brecha de datos, ransomware | < 1 hora | Alta Dirección |
| Alto | Acceso no autorizado, malware | < 4 horas | CISO |
| Medio | Intento de phishing, violación de política | < 24 horas | Equipo de seguridad |
| Bajo | Spam, falsa alarma | < 72 horas | Soporte TI |

## 3. Proceso de Gestión

### 3.1 Detección y Reporte
- Cualquier empleado puede reportar un incidente
- Canal de reporte: [email/sistema de tickets]
- Información mínima: qué, cuándo, dónde, quién detectó

### 3.2 Evaluación y Clasificación
- El equipo de seguridad evalúa el incidente
- Se clasifica según la tabla de niveles
- Se asigna un responsable

### 3.3 Contención
- Aislar sistemas afectados
- Preservar evidencias
- Limitar el impacto

### 3.4 Erradicación y Recuperación
- Eliminar la causa raíz
- Restaurar sistemas afectados
- Verificar la integridad

### 3.5 Lecciones Aprendidas
- Análisis post-incidente
- Documentar lecciones aprendidas
- Actualizar controles si es necesario

## 4. Registro de Incidentes
Todos los incidentes deben registrarse con: ID, fecha, descripción, clasificación, acciones tomadas, resolución, lecciones aprendidas.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 9. Evaluación del Desempeño
  {
    id: "doc-9-1",
    title: "Procedimiento de Monitoreo y Medición",
    clause: "9.1",
    category: "evaluacion",
    mandatory: true,
    description: "Procedimiento para el monitoreo, medición, análisis y evaluación del SGSI.",
    content: `# Procedimiento de Monitoreo, Medición, Análisis y Evaluación

## 1. Objetivo
Evaluar el desempeño de la seguridad de la información y la eficacia del SGSI.

## 2. Indicadores Clave de Desempeño (KPIs)

| KPI | Fórmula | Meta | Frecuencia | Responsable |
|---|---|---|---|---|
| Incidentes de seguridad | Nº incidentes/mes | < 5 | Mensual | CISO |
| Tiempo de respuesta | Tiempo medio respuesta | < 1h (críticos) | Mensual | Equipo seguridad |
| Disponibilidad sistemas | % uptime | > 99.9% | Mensual | Dir. TI |
| Formación completada | % personal formado | 100% | Trimestral | RRHH |
| Vulnerabilidades | Nº vuln. sin parchear | < 10 | Semanal | Equipo TI |
| Cumplimiento de políticas | % cumplimiento | > 95% | Trimestral | CISO |

## 3. Métodos de Monitoreo
- Herramientas SIEM
- Escaneos de vulnerabilidades
- Revisiones de logs
- Encuestas de concienciación
- Pruebas de penetración

## 4. Análisis y Evaluación
- Informes mensuales de KPIs
- Tendencias trimestrales
- Comparación con objetivos
- Identificación de áreas de mejora

## 5. Reporte
Informes de desempeño presentados al Comité de Seguridad trimestralmente.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-9-2",
    title: "Procedimiento de Auditoría Interna",
    clause: "9.2",
    category: "evaluacion",
    mandatory: true,
    description: "Procedimiento para la realización de auditorías internas del SGSI.",
    content: `# Procedimiento de Auditoría Interna del SGSI

## 1. Objetivo
Establecer el proceso para realizar auditorías internas del SGSI para verificar su conformidad y eficacia.

## 2. Programa de Auditoría

### 2.1 Frecuencia
- Auditoría completa: Anualmente
- Auditorías parciales: Semestralmente
- Auditorías especiales: Según necesidad

### 2.2 Planificación

| Área/Proceso | Q1 | Q2 | Q3 | Q4 |
|---|---|---|---|---|
| Gestión de accesos | ✓ | | | ✓ |
| Gestión de incidentes | | ✓ | | |
| Continuidad del negocio | | | ✓ | |
| Seguridad física | ✓ | | | |
| Auditoría completa | | | | ✓ |

## 3. Proceso de Auditoría

### 3.1 Preparación
- Selección del equipo auditor (independiente del área auditada)
- Definición del alcance y criterios
- Elaboración del plan de auditoría
- Notificación a las áreas auditadas

### 3.2 Ejecución
- Reunión de apertura
- Recopilación de evidencias (entrevistas, documentos, observación)
- Identificación de hallazgos
- Clasificación: No conformidad mayor, menor, observación, oportunidad de mejora

### 3.3 Informe
- Resumen ejecutivo
- Hallazgos detallados
- Evidencias
- Recomendaciones

### 3.4 Seguimiento
- Plan de acciones correctivas
- Verificación de implementación
- Cierre de hallazgos

## 4. Competencia de Auditores
- Formación en ISO 27001
- Conocimiento de técnicas de auditoría
- Independencia del área auditada

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-9-3",
    title: "Procedimiento de Revisión por la Dirección",
    clause: "9.3",
    category: "evaluacion",
    mandatory: true,
    description: "Procedimiento para la revisión del SGSI por la Alta Dirección.",
    content: `# Procedimiento de Revisión por la Dirección

## 1. Objetivo
Asegurar que la Alta Dirección revisa el SGSI a intervalos planificados para asegurar su conveniencia, adecuación y eficacia.

## 2. Frecuencia
- Revisión completa: Anualmente (mínimo)
- Revisiones extraordinarias: Según necesidad

## 3. Entradas de la Revisión

### 3.1 Estado de acciones previas
- Seguimiento de decisiones anteriores
- Estado de acciones correctivas pendientes

### 3.2 Cambios relevantes
- Cambios en cuestiones externas e internas
- Cambios en necesidades y expectativas de partes interesadas
- Cambios en el perfil de riesgo

### 3.3 Desempeño del SGSI
- Resultados de auditorías internas
- Estado de no conformidades y acciones correctivas
- Resultados de monitoreo y medición
- Cumplimiento de objetivos de seguridad

### 3.4 Retroalimentación
- Comentarios de partes interesadas
- Resultados de evaluaciones de riesgos
- Oportunidades de mejora continua

## 4. Salidas de la Revisión
- Decisiones sobre oportunidades de mejora
- Necesidades de cambios en el SGSI
- Necesidades de recursos
- Actualización de la evaluación de riesgos

## 5. Acta de Revisión
Documentar todas las decisiones y acciones acordadas.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // 10. Mejora
  {
    id: "doc-10-1",
    title: "Procedimiento de No Conformidades y Acciones Correctivas",
    clause: "10.1",
    category: "mejora",
    mandatory: true,
    description: "Procedimiento para gestionar no conformidades e implementar acciones correctivas.",
    content: `# Procedimiento de No Conformidades y Acciones Correctivas

## 1. Objetivo
Establecer el proceso para identificar, documentar y resolver no conformidades, e implementar acciones correctivas eficaces.

## 2. Identificación de No Conformidades
Las no conformidades pueden identificarse a través de:
- Auditorías internas y externas
- Revisiones por la dirección
- Monitoreo del SGSI
- Incidentes de seguridad
- Quejas o reportes del personal

## 3. Proceso

### 3.1 Registro
- Descripción de la no conformidad
- Fecha de detección
- Área/proceso afectado
- Evidencia

### 3.2 Análisis de Causa Raíz
Métodos recomendados:
- 5 Porqués
- Diagrama de Ishikawa
- Análisis de árbol de fallos

### 3.3 Acción Correctiva
- Definir acciones para eliminar la causa raíz
- Asignar responsable y plazo
- Implementar las acciones
- Verificar la eficacia

### 3.4 Seguimiento
- Verificar que la acción correctiva fue implementada
- Evaluar si la no conformidad se ha eliminado
- Cerrar la no conformidad si es eficaz

## 4. Registro de No Conformidades

| ID | Fecha | Descripción | Causa Raíz | Acción Correctiva | Responsable | Plazo | Estado |
|---|---|---|---|---|---|---|---|
| NC-001 | [Fecha] | [Descripción] | [Causa] | [Acción] | [Nombre] | [Fecha] | [Estado] |

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-10-2",
    title: "Plan de Mejora Continua",
    clause: "10.2",
    category: "mejora",
    mandatory: true,
    description: "Plan para la mejora continua del SGSI.",
    content: `# Plan de Mejora Continua del SGSI

## 1. Objetivo
Mejorar continuamente la conveniencia, adecuación y eficacia del SGSI.

## 2. Fuentes de Mejora
- Resultados de auditorías
- Análisis de incidentes
- Revisiones por la dirección
- Retroalimentación de partes interesadas
- Cambios tecnológicos y de amenazas
- Benchmarking con mejores prácticas

## 3. Ciclo PDCA (Planificar-Hacer-Verificar-Actuar)

### Planificar
- Identificar oportunidades de mejora
- Establecer objetivos de mejora
- Definir acciones y recursos

### Hacer
- Implementar las acciones planificadas
- Documentar los cambios realizados

### Verificar
- Monitorear los resultados
- Comparar con los objetivos
- Evaluar la eficacia

### Actuar
- Estandarizar las mejoras exitosas
- Corregir desviaciones
- Identificar nuevas oportunidades

## 4. Registro de Mejoras

| ID | Origen | Descripción | Acción | Responsable | Estado | Resultado |
|---|---|---|---|---|---|---|
| M-001 | Auditoría | [Descripción] | [Acción] | [Nombre] | [Estado] | [Resultado] |

## 5. Indicadores de Mejora
- Número de mejoras implementadas por trimestre
- Reducción de no conformidades recurrentes
- Mejora en KPIs de seguridad
- Satisfacción de partes interesadas

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  // Documentos adicionales recomendados
  {
    id: "doc-extra-1",
    title: "Inventario de Activos de Información",
    clause: "A.5.9",
    category: "operacion",
    mandatory: false,
    description: "Inventario de activos de información y sus propietarios.",
    content: `# Inventario de Activos de Información

## 1. Objetivo
Identificar y mantener un inventario actualizado de los activos de información de la organización.

## 2. Clasificación de Activos

### 2.1 Información
- Bases de datos
- Archivos y documentos
- Contratos y acuerdos
- Manuales y procedimientos

### 2.2 Software
- Sistemas operativos
- Aplicaciones de negocio
- Herramientas de desarrollo
- Software de seguridad

### 2.3 Hardware
- Servidores
- Estaciones de trabajo
- Dispositivos de red
- Dispositivos móviles

### 2.4 Servicios
- Servicios en la nube
- Servicios de comunicación
- Servicios de terceros

## 3. Registro de Activos

| ID | Activo | Tipo | Propietario | Ubicación | Clasificación | Criticidad |
|---|---|---|---|---|---|---|
| A-001 | [Nombre] | [Tipo] | [Propietario] | [Ubicación] | [Nivel] | [Alta/Media/Baja] |

## 4. Revisión
El inventario debe actualizarse al menos semestralmente.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-extra-2",
    title: "Política de Control de Acceso",
    clause: "A.5.15",
    category: "operacion",
    mandatory: false,
    description: "Política para el control de acceso a la información y sistemas.",
    content: `# Política de Control de Acceso

## 1. Objetivo
Establecer las reglas para el control de acceso a la información y los sistemas de información.

## 2. Principios
- **Mínimo privilegio:** Los usuarios solo tendrán acceso a lo necesario para su función
- **Necesidad de conocer:** El acceso se otorga solo cuando es necesario
- **Segregación de funciones:** Separar funciones incompatibles

## 3. Gestión de Acceso de Usuarios

### 3.1 Alta de Usuarios
- Solicitud formal del responsable del área
- Aprobación del propietario del activo
- Creación de cuenta con permisos mínimos
- Entrega de credenciales de forma segura

### 3.2 Modificación de Acceso
- Solicitud formal justificada
- Aprobación del propietario del activo
- Registro del cambio

### 3.3 Baja de Usuarios
- Notificación inmediata al departamento de TI
- Revocación de todos los accesos en 24 horas
- Recuperación de activos asignados

## 4. Política de Contraseñas
- Longitud mínima: 12 caracteres
- Complejidad: mayúsculas, minúsculas, números, símbolos
- Cambio: cada 90 días
- Historial: no reutilizar las últimas 12 contraseñas
- Bloqueo: después de 5 intentos fallidos

## 5. Acceso Remoto
- VPN obligatoria para acceso remoto
- Autenticación multifactor (MFA)
- Registro de todas las conexiones remotas

## 6. Revisión de Accesos
Revisión trimestral de todos los permisos de acceso.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-extra-3",
    title: "Plan de Continuidad del Negocio",
    clause: "A.5.30",
    category: "operacion",
    mandatory: false,
    description: "Plan de continuidad del negocio para la seguridad de la información.",
    content: `# Plan de Continuidad del Negocio

## 1. Objetivo
Asegurar la continuidad de la seguridad de la información durante situaciones adversas.

## 2. Análisis de Impacto en el Negocio (BIA)

| Proceso | RTO | RPO | Impacto | Prioridad |
|---|---|---|---|---|
| Sistema ERP | 4 horas | 1 hora | Crítico | 1 |
| Correo electrónico | 8 horas | 4 horas | Alto | 2 |
| Sitio web | 24 horas | 12 horas | Medio | 3 |

*RTO: Recovery Time Objective / RPO: Recovery Point Objective*

## 3. Estrategias de Continuidad

### 3.1 Respaldo y Recuperación
- Respaldos diarios incrementales
- Respaldos semanales completos
- Almacenamiento offsite
- Pruebas de restauración mensuales

### 3.2 Alta Disponibilidad
- Servidores redundantes para sistemas críticos
- Balanceo de carga
- Failover automático

### 3.3 Sitio Alternativo
- Ubicación del sitio de recuperación
- Equipamiento disponible
- Procedimiento de activación

## 4. Procedimientos de Emergencia
1. Detección del evento
2. Activación del plan
3. Comunicación a partes interesadas
4. Ejecución de procedimientos de recuperación
5. Retorno a operación normal

## 5. Pruebas del Plan
- Pruebas de escritorio: Semestralmente
- Simulacros parciales: Anualmente
- Prueba completa: Cada 2 años

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
  {
    id: "doc-extra-4",
    title: "Política de Uso Aceptable",
    clause: "A.5.10",
    category: "soporte",
    mandatory: false,
    description: "Política de uso aceptable de la información y activos asociados.",
    content: `# Política de Uso Aceptable

## 1. Objetivo
Definir las reglas de uso aceptable de la información y los activos de información de la organización.

## 2. Alcance
Aplica a todos los empleados, contratistas y terceros que utilicen los recursos de la organización.

## 3. Uso de Equipos Informáticos
- Los equipos son propiedad de la organización y para uso profesional
- Se permite un uso personal limitado y razonable
- Prohibido instalar software no autorizado
- Mantener el equipo actualizado y protegido

## 4. Uso de Internet
- Uso principalmente profesional
- Prohibido acceder a contenido ilegal o inapropiado
- No descargar software de fuentes no confiables
- Precaución con enlaces y archivos adjuntos

## 5. Uso de Correo Electrónico
- Uso profesional del correo corporativo
- No enviar información confidencial sin cifrar
- Verificar destinatarios antes de enviar
- Reportar correos sospechosos

## 6. Dispositivos Móviles
- Proteger con PIN/biometría
- No conectar a redes WiFi públicas sin VPN
- Reportar pérdida o robo inmediatamente
- No almacenar información confidencial sin cifrar

## 7. Redes Sociales
- No divulgar información confidencial
- Separar perfiles personales y profesionales
- Seguir las directrices de comunicación corporativa

## 8. Consecuencias del Incumplimiento
El incumplimiento puede resultar en acciones disciplinarias, incluyendo la terminación del contrato.

**Fecha:** [DD/MM/AAAA] | **Versión:** 1.0`,
  },
];