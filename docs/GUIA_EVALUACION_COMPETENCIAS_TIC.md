# GUÍA DE EVALUACIÓN DE COMPETENCIAS TIC
## Sistema de Entrevistas Basado en Metodología STAR

---

## 📋 ÍNDICE

1. [Introducción al Sistema](#introducción)
2. [Metodología STAR](#metodología-star)
3. [Competencias para Practicantes TIC](#competencias-practicantes)
4. [Competencias para Profesionales con Experiencia](#competencias-experiencia)
5. [Criterios de Puntuación (Escala 1-5)](#criterios-puntuación)
6. [Guía de Uso del Sistema](#guía-uso)

---

## 🎯 INTRODUCCIÓN AL SISTEMA

Este sistema evalúa candidatos del área TIC mediante:
- **6 competencias clave** adaptadas al nivel del candidato
- **18 preguntas totales** (3 por competencia) usando metodología STAR
- **Criterios observables específicos** para roles tecnológicos
- **Puntuación objetiva** basada en comportamientos demostrados

**Principio fundamental:** El comportamiento pasado es el mejor predictor del desempeño futuro.

---

## 📖 METODOLOGÍA STAR

### ¿Qué es STAR?

**S** - Situación: Contexto específico de un evento pasado  
**T** - Tarea: Rol y responsabilidad del candidato  
**A** - Acción: Pasos concretos que tomó el candidato  
**R** - Resultado: Desenlace y aprendizajes obtenidos

### Cómo aplicar STAR en entrevistas TIC

1. **Situación**: Pedir un ejemplo CONCRETO y TÉCNICO
   - ✅ "Cuéntame sobre un bug específico que resolviste en tu último proyecto"
   - ❌ "¿Eres bueno resolviendo problemas?"

2. **Tarea**: Identificar el rol específico
   - ¿Era trabajo individual o en equipo?
   - ¿Qué se esperaba lograr?

3. **Acción**: DETALLES TÉCNICOS ESPECÍFICOS
   - ¿Qué herramientas usó?
   - ¿Qué pasos siguió?
   - ¿Cómo documentó el proceso?

4. **Resultado**: Impacto medible
   - ¿Se resolvió el problema?
   - ¿Qué aprendió?
   - ¿Cómo aplicó ese aprendizaje después?

---

## 👨‍🎓 COMPETENCIAS PARA PRACTICANTES TIC (Sin Experiencia)

### 1️⃣ PENSAMIENTO ANALÍTICO TÉCNICO

**Definición**: Capacidad para descomponer problemas técnicos, identificar patrones y proponer soluciones lógicas usando razonamiento estructurado.

**Comportamientos Observables:**
- ✅ Descompone problemas complejos en partes manejables
- ✅ Identifica patrones y relaciones entre datos/código
- ✅ Utiliza debugging sistemático (no prueba y error aleatorio)
- ✅ Consulta documentación oficial y recursos confiables
- ✅ Documenta su proceso de análisis

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre un proyecto de programación donde te enfrentaste a un error o bug que no podías resolver fácilmente. ¿Qué estabas desarrollando y cuál era el problema?"

**Qué evaluar:**
- Complejidad técnica del problema
- Especificidad de la descripción (¿menciona tecnologías, lenguajes, frameworks?)
- Contexto del proyecto (académico, personal, hackathon)

**Respuesta 5/5:** "En mi proyecto final de Python para análisis de datos, tenía un error de `MemoryError` al procesar un CSV de 2GB. El programa funcionaba con archivos pequeños pero crasheaba con datasets grandes."

**Respuesta 1/5:** "Tuve un problema en un proyecto. No funcionaba bien."

---

**P2 - Tarea/Acción:**
"¿Qué estrategia seguiste para diagnosticar el problema? ¿Qué herramientas o recursos utilizaste? Cuéntame tu proceso paso a paso."

**Qué evaluar:**
- Metodología sistemática (no aleatoria)
- Uso de herramientas de debugging (print, breakpoints, logs)
- Consulta de recursos (Stack Overflow, documentación, foros)
- Experimentación controlada (hipótesis y pruebas)

**Respuesta 5/5:** "Primero, revisé los logs y encontré la línea exacta del error. Luego busqué 'Python MemoryError large CSV' en Stack Overflow y encontré que pandas carga todo en memoria. Probé usar `chunksize` para leer por bloques. Documenté cada solución que probé en un archivo markdown."

**Respuesta 1/5:** "Intenté varias cosas hasta que funcionó. Cambié algunas líneas."

---

**P3 - Resultado:**
"¿Lograste resolver el problema? ¿Cuál fue la causa raíz? ¿Qué aprendiste sobre debugging y análisis de problemas?"

**Qué evaluar:**
- Resolución exitosa (o aprendizaje del fracaso)
- Identificación de causa raíz técnica
- Documentación de la solución
- Aprendizaje aplicable a futuro

**Respuesta 5/5:** "Sí, la causa raíz era que pandas.read_csv() carga todo el archivo en RAM. La solución fue usar `chunksize=10000` para procesar por bloques. Aprendí a optimizar memoria en Python y ahora siempre considero el tamaño de datos antes de cargarlos. Documenté la solución en mi GitHub."

**Respuesta 1/5:** "Sí, lo arreglé. No recuerdo exactamente cómo."

---

### 2️⃣ APRENDIZAJE CONTINUO Y AUTOAPRENDIZAJE

**Definición**: Disposición y capacidad para adquirir nuevas tecnologías, lenguajes y herramientas de forma autónoma y efectiva.

**Comportamientos Observables:**
- ✅ Aprende tecnologías por iniciativa propia
- ✅ Utiliza múltiples recursos de aprendizaje (cursos, docs, proyectos)
- ✅ Aplica el conocimiento en proyectos prácticos
- ✅ Persiste ante dificultades técnicas
- ✅ Comparte conocimiento con otros

**Preguntas STAR:**

**P1 - Situación:**
"Describe una tecnología, lenguaje o framework que hayas aprendido completamente por tu cuenta (fuera del currículo académico). ¿Qué te motivó a aprenderlo?"

**Qué evaluar:**
- Motivación intrínseca (curiosidad vs obligación)
- Relevancia de la tecnología para TIC
- Contexto de aprendizaje

**Respuesta 5/5:** "Aprendí React porque quería crear una app web interactiva para mi portafolio. Vi que era muy demandado en ofertas laborales y me gustó el concepto de componentes."

**Respuesta 1/5:** "Aprendí algo pero no recuerdo qué."

---

**P2 - Tarea/Acción:**
"¿Cómo organizaste tu proceso de aprendizaje? ¿Qué recursos utilizaste? ¿Enfrentaste dificultades y cómo las superaste?"

**Qué evaluar:**
- Estrategia de aprendizaje estructurada
- Variedad de recursos (docs oficiales, tutoriales, proyectos)
- Persistencia ante obstáculos
- Práctica hands-on

**Respuesta 5/5:** "Seguí la documentación oficial de React primero, luego hice el tutorial interactivo. Cuando no entendí hooks, vi videos en YouTube y pregunté en el servidor de Discord de React. Creé 3 mini-proyectos para practicar: un todo-list, un fetcher de APIs y un dashboard."

**Respuesta 1/5:** "Vi algunos videos en YouTube."

---

**P3 - Resultado:**
"¿Cómo aplicaste ese conocimiento? ¿Qué tan efectivo fue tu método de aprendizaje? ¿Sigues usando esa tecnología?"

**Qué evaluar:**
- Aplicación práctica del conocimiento
- Proyectos completados
- Nivel de dominio alcanzado
- Continuidad en el uso

**Respuesta 5/5:** "Construí mi portafolio personal en React y lo desplegué en Vercel. Ahora puedo crear SPAs complejas con hooks y context API. Lo uso en todos mis proyectos frontend y estoy aprendiendo Next.js para mejorar."

**Respuesta 1/5:** "Hice algo pequeño pero no lo terminé."

---

### 3️⃣ MANEJO DIGITAL Y TECNOLÓGICO

**Definición**: Familiaridad con herramientas digitales, capacidad de adoptar nuevas tecnologías y participación activa en comunidades tech.

**Comportamientos Observables:**
- ✅ Usa herramientas profesionales (Git, IDEs, terminal)
- ✅ Adopta tecnologías emergentes antes que su grupo
- ✅ Participa en comunidades tech (GitHub, foros, hackathons)
- ✅ Automatiza tareas repetitivas
- ✅ Configura y personaliza su entorno de desarrollo

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre una herramienta o tecnología que descubriste y adoptaste antes que tus compañeros de clase o grupo. ¿Cómo la encontraste?"

**Qué evaluar:**
- Proactividad en explorar nuevas tecnologías
- Relevancia de la herramienta
- Fuente de descubrimiento (curiosidad vs asignación)

**Respuesta 5/5:** "Descubrí VS Code Copilot cuando salió. Leí sobre IA para coding en Reddit r/programming y quise probarlo. Nadie en mi clase lo usaba todavía."

**Respuesta 1/5:** "No recuerdo haber sido el primero en usar algo."

---

**P2 - Tarea/Acción:**
"¿Cómo aprendiste a usar esa herramienta? ¿La compartiste con otros? ¿Hubo resistencia o dudas?"

**Qué evaluar:**
- Curva de aprendizaje y adaptación
- Evangelización de la tecnología
- Manejo de resistencia al cambio

**Respuesta 5/5:** "Instalé Copilot, experimenté con diferentes prompts para entender cómo sugerir código. Hice una presentación rápida a mi grupo de proyecto mostrando casos de uso. Algunos dudaban de la calidad del código generado, así que les mostré cómo validarlo."

**Respuesta 1/5:** "Lo usé pero no se lo conté a nadie."

---

**P3 - Resultado:**
"¿Qué impacto tuvo en tu trabajo o proyectos? ¿Otros adoptaron la herramienta? ¿Sigues usándola?"

**Qué evaluar:**
- Impacto medible en productividad
- Adopción por el equipo
- Continuidad en el uso

**Respuesta 5/5:** "Mi velocidad de desarrollo aumentó ~30%, especialmente en boilerplate. Tres compañeros lo adoptaron después de mi demo. Lo uso diariamente y he aprendido a hacer mejores prompts."

**Respuesta 1/5:** "Creo que ayudó un poco."

---

### 4️⃣ TRABAJO EN EQUIPO Y COLABORACIÓN

**Definición**: Capacidad para colaborar efectivamente en proyectos técnicos grupales, manejar conflictos de opinión y contribuir constructivamente.

**Comportamientos Observables:**
- ✅ Usa herramientas colaborativas (Git, Trello, Slack)
- ✅ Comunica ideas técnicas claramente
- ✅ Acepta feedback y code reviews
- ✅ Resuelve conflictos técnicos con datos, no ego
- ✅ Contribuye activamente sin monopolizar decisiones

**Preguntas STAR:**

**P1 - Situación:**
"Describe un proyecto grupal donde hubo desacuerdo sobre una decisión técnica importante (ej: qué framework usar, cómo estructurar el código). ¿Qué pasó?"

**Qué evaluar:**
- Naturaleza del conflicto técnico
- Complejidad de la decisión
- Contexto del equipo

**Respuesta 5/5:** "En un proyecto web, yo quería usar React porque lo conocía, pero dos compañeros preferían Vue. Ambas opciones eran válidas y teníamos poco tiempo para decidir."

**Respuesta 1/5:** "Todos estaban de acuerdo en todo siempre."

---

**P2 - Tarea/Acción:**
"¿Cuál fue tu rol en resolver el desacuerdo? ¿Qué estrategia usaste? ¿Cómo llegaron a una decisión?"

**Qué evaluar:**
- Aproximación basada en datos (no emociones)
- Escucha activa de otros puntos
- Búsqueda de consenso
- Documentación de decisión

**Respuesta 5/5:** "Propuse hacer una matriz de comparación: evaluamos curva de aprendizaje, documentación, ecosistema y tiempo disponible. Cada uno defendió su opción con datos. Al final, Vue ganó porque 3/5 del equipo ya lo conocían y el tiempo era crítico. Documentamos la decisión en un ADR (Architecture Decision Record)."

**Respuesta 1/5:** "Dejé que otros decidieran."

---

**P3 - Resultado:**
"¿Cómo resultó el proyecto? ¿La decisión fue correcta? ¿Qué aprendiste sobre trabajar con otros?"

**Qué evaluar:**
- Resultado del proyecto
- Evaluación de la decisión
- Aprendizaje sobre colaboración

**Respuesta 5/5:** "El proyecto fue exitoso, Vue fue una buena elección porque el equipo colaboró más fluidamente. Aprendí que las decisiones técnicas deben ser pragmáticas, no por preferencia personal. También que documentar decisiones ayuda a mantener alineación."

**Respuesta 1/5:** "Salió bien, supongo."

---

### 5️⃣ ADAPTABILIDAD Y GESTIÓN DEL CAMBIO

**Definición**: Flexibilidad para cambiar de enfoque técnico cuando la solución inicial no funciona y capacidad de aprender de fracasos.

**Comportamientos Observables:**
- ✅ Pivotea rápidamente cuando algo no funciona
- ✅ No se aferra a soluciones que fallan
- ✅ Aprende de errores sin desmoralizarse
- ✅ Busca ayuda cuando está bloqueado
- ✅ Acepta feedback técnico constructivamente

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre un proyecto donde tuviste que cambiar completamente tu enfoque técnico porque tu plan inicial falló. ¿Qué estabas intentando hacer?"

**Qué evaluar:**
- Magnitud del cambio requerido
- Razones del fracaso inicial
- Contexto de presión (deadlines, expectativas)

**Respuesta 5/5:** "Estaba construyendo un bot de Discord con Python, pero después de 2 semanas descubrí que discord.py estaba discontinuado. Mi código completo estaba en esa librería."

**Respuesta 1/5:** "Cambié algo pero no fue gran cosa."

---

**P2 - Tarea/Acción:**
"¿Cómo reaccionaste? ¿Qué pasos tomaste para adaptarte? ¿Pediste ayuda?"

**Qué evaluar:**
- Respuesta emocional (frustración vs resiliencia)
- Plan de acción concreto
- Búsqueda de soporte
- Tiempo de pivote

**Respuesta 5/5:** "Inicialmente me frustré porque perdí tiempo. Investigué alternativas: pycord, disnake, o migrar a Node.js. Consulté en r/discordapp qué recomendaban. Decidí usar pycord porque la migración era más sencilla (fork de discord.py). Reescribí el código en 3 días usando la nueva documentación."

**Respuesta 1/5:** "Me di por vencido y cambié de proyecto."

---

**P3 - Resultado:**
"¿Completaste el proyecto? ¿La nueva solución fue mejor? ¿Qué aprendiste sobre adaptabilidad?"

**Qué evaluar:**
- Finalización exitosa
- Evaluación comparativa
- Lección aprendida aplicable

**Respuesta 5/5:** "Sí, completé el bot con pycord. La nueva librería tenía mejor documentación y comunidad activa. Aprendí a verificar el estado de librerías antes de empezar proyectos (última actualización, issues activos) y a no depender de una sola tecnología."

**Respuesta 1/5:** "Sí, funcionó al final."

---

### 6️⃣ PROACTIVIDAD E INICIATIVA TÉCNICA

**Definición**: Identificación de oportunidades de mejora técnica y toma de acción sin esperar instrucciones.

**Comportamientos Observables:**
- ✅ Identifica problemas técnicos sin que se los señalen
- ✅ Propone mejoras al código/proceso
- ✅ Contribuye a proyectos open-source
- ✅ Crea side-projects por iniciativa propia
- ✅ Automatiza tareas manuales repetitivas

**Preguntas STAR:**

**P1 - Situación:**
"Describe una situación donde identificaste una oportunidad de mejora técnica en un proyecto y tomaste la iniciativa de implementarla sin que nadie te lo pidiera."

**Qué evaluar:**
- Identificación proactiva del problema
- Relevancia de la mejora
- Contexto (proyecto personal vs grupal)

**Respuesta 5/5:** "En un proyecto grupal, noté que hacíamos merge manualmente y siempre había conflictos. Vi que perdíamos ~30 minutos cada vez sincronizando."

**Respuesta 1/5:** "No recuerdo haber hecho algo así."

---

**P2 - Tarea/Acción:**
"¿Qué te motivó a actuar? ¿Cómo implementaste la mejora? ¿Cómo la presentaste al equipo?"

**Qué evaluar:**
- Motivación (eficiencia, aprendizaje, frustración)
- Plan de implementación
- Comunicación de la propuesta
- Consideración del impacto en otros

**Respuesta 5/5:** "Me motivó la ineficiencia y curiosidad por CI/CD. Investigué GitHub Actions, creé un workflow básico en una rama de prueba. Preparé un doc con: problema actual, solución propuesta, beneficios y guía de uso. Lo presenté en nuestra daily standup mostrando un demo."

**Respuesta 1/5:** "Simplemente lo hice."

---

**P3 - Resultado:**
"¿Tu iniciativa fue adoptada? ¿Qué impacto tuvo? ¿Qué feedback recibiste?"

**Qué evaluar:**
- Adopción por el equipo
- Impacto medible
- Feedback recibido
- Mejora continua

**Respuesta 5/5:** "El equipo lo adoptó inmediatamente. Los conflictos de merge disminuyeron ~80% y nuestro flujo fue más rápido. El profesor destacó nuestra organización. Después agregué tests automáticos al workflow."

**Respuesta 1/5:** "Creo que les gustó."

### 7️⃣ PENSAMIENTO LATERAL Y CREATIVIDAD

**Definición**: Capacidad para resolver problemas de forma no convencional, cuestionar supuestos y generar soluciones creativas fuera de patrones establecidos.

**Comportamientos Observables:**
- ✅ Cuestiona suposiciones iniciales del problema
- ✅ Genera múltiples soluciones alternativas
- ✅ Combina conceptos de formas inusuales
- ✅ Encuentra analogías entre dominios diferentes
- ✅ No se limita a la primera solución obvia

**Preguntas de Pensamiento Lateral:**

**P1 - El Servidor Caído:**
"Imagina que eres el único desarrollador disponible un sábado a las 3 AM. El servidor de producción está caído y no responde. NO tienes acceso físico al servidor, el equipo de infraestructura no contesta, y los clientes están reportando errores. Tu jefe te llama urgentemente. ¿Qué harías?"

**Qué evaluar:**
- Pensamiento bajo presión
- Creatividad en buscar alternativas
- Priorización de acciones
- Recursos no convencionales considerados

**Respuesta 5/5:** "Primero revisaría el estado desde herramientas de monitoring externas (Pingdom, UptimeRobot). Buscaría en Twitter/Reddit si hay outages del proveedor de hosting. Intentaría acceso desde diferentes redes (quizá es mi ISP). Revisaría logs en servicios de logging externos (si existen). Prepararía página de status para clientes. Buscaría contactos alternativos de infraestructura en Slack/email. Como último recurso, evaluaría hacer rollback desde panel de control del hosting o activar servidor de respaldo si existe. Documentaría todo para el postmortem."

**Respuesta 1/5:** "Esperaría a que alguien del equipo despierte" o "No sé, nunca me ha pasado."

---

**P2 - El Proyecto Imposible:**
"Tu jefe te pide construir un 'dashboard en tiempo real' para el CEO, que debe estar listo en 3 días. Normalmente esto tomaría 3 semanas. El CEO lo presentará a inversores el viernes. ¿Cómo abordarías esto?"

**Qué evaluar:**
- Negociación de scope
- Identificación de MVP (Minimum Viable Product)
- Uso de herramientas/atajos inteligentes
- Comunicación de limitaciones

**Respuesta 5/5:** "Tendría una conversación urgente con mi jefe y el CEO para entender QUÉ métricas específicas son críticas para los inversores (no todas las métricas). Propondría un MVP con solo 3-4 KPIs clave. Usaría herramientas no-code/low-code como Google Data Studio, Retool o Tableau para acelerar desarrollo. Conectaría directamente a base de datos (si es seguro) o usaría APIs existentes. Para 'tiempo real', definiría si realmente necesitan 1 segundo o si 5 minutos es aceptable (casi siempre lo es). Haría un prototipo en 1 día para validar con el CEO. Documentaría limitaciones técnicas y plan para versión completa post-presentación."

**Respuesta 1/5:** "Trabajaría día y noche sin dormir para hacerlo" o "Le diría que es imposible y me negaría."

---

**P3 - La Optimización Creativa:**
"Tienes un script de Python que procesa 10,000 archivos CSV y tarda 6 horas en ejecutarse. Necesitas reducir este tiempo drásticamente pero NO puedes cambiar de lenguaje ni usar más hardware. ¿Qué ideas se te ocurren?"

**Qué evaluar:**
- Conocimiento de técnicas de optimización
- Creatividad en encontrar soluciones múltiples
- Cuestionamiento de supuestos ("¿realmente necesito procesar TODOS los archivos?")
- Pensamiento en paralelo

**Respuesta 5/5:** "Exploraría varias opciones: 1) ¿Realmente necesito procesar los 10k archivos o puedo filtrar por fecha/tipo? 2) Procesamiento paralelo con multiprocessing/concurrent.futures. 3) Optimizar lectura: usar pandas con usecols para leer solo columnas necesarias, chunksize para archivos grandes. 4) Cachear resultados intermedios para no reprocesar archivos sin cambios. 5) Perfilar el código (cProfile) para identificar cuellos de botella específicos. 6) Compilar partes críticas con Cython o Numba. 7) Si los CSVs son similares, procesar por lotes. 8) Considerar procesamiento incremental en lugar de batch completo."

**Respuesta 1/5:** "No se puede optimizar Python, es muy lento" o "Solo una: usar threading" (sin considerar GIL de Python).

---

## 💼 COMPETENCIAS PARA PROFESIONALES CON EXPERIENCIA

### 1️⃣ PENSAMIENTO ANALÍTICO AVANZADO

**Definición**: Capacidad para diagnosticar y resolver problemas complejos en producción, analizar sistemas a nivel arquitectónico y tomar decisiones técnicas informadas.

**Comportamientos Observables:**
- ✅ Diagnostica issues de producción bajo presión
- ✅ Analiza logs, métricas y traces sistemáticamente
- ✅ Identifica patrones en errores recurrentes
- ✅ Propone soluciones escalables, no parches
- ✅ Documenta postmortems con causa raíz

**Preguntas STAR:**

**P1 - Situación:**
"Describe un problema crítico de producción que tuviste que resolver sin documentación clara o con información limitada. ¿Qué sistema estaba afectado y cuál era el impacto?"

**Qué evaluar:**
- Criticidad del problema (usuarios afectados, revenue impact)
- Complejidad técnica del sistema
- Presión de tiempo
- Disponibilidad de información

**Respuesta 5/5:** "El API de pagos empezó a devolver 500 errors aleatorios, afectando ~20% de transacciones. No había alertas específicas, solo quejas de usuarios. Esto bloqueaba revenue de ~$10K/hora."

**Respuesta 1/5:** "Hubo un problema con un sistema."

---

**P2 - Tarea/Acción:**
"¿Qué metodología usaste para diagnosticar? ¿Qué herramientas empleaste? ¿Cómo documentaste el proceso?"

**Qué evaluar:**
- Metodología sistemática (no aleatoria)
- Uso de observabilidad (logs, metrics, traces)
- Colaboración con otros equipos
- Comunicación de avances
- Documentación del proceso

**Respuesta 5/5:** "Primero revisé Datadog para correlacionar errores con deploys recientes. Identifiqué spike después del deploy de las 3PM. Analicé logs de Kubernetes y encontré pods crasheando por OOMKilled. Revisé el código del PR: nueva feature cargaba datos sin límite. Comuniqué hallazgos en Slack #incidents cada 15 min. Rollback inmediato, luego fix con paginación. Escribí postmortem con timeline, causa raíz (falta de memory limits), acción correctiva y preventiva."

**Respuesta 1/5:** "Revisé algunas cosas hasta que encontré el problema."

---

**P3 - Resultado:**
"¿Cuál fue la solución final? ¿Implementaste mejoras para prevenir el problema? ¿Cuál fue el impacto de tu análisis?"

**Qué evaluar:**
- Resolución efectiva
- Causa raíz técnica identificada
- Medidas preventivas implementadas
- Tiempo de resolución (MTTR)
- Documentación y compartir conocimiento

**Respuesta 5/5:** "Rollback redujo errors en 5 min (MTTR: 45 min total). Causa raíz: falta de memory limits en deployment + query sin paginación. Implementé: 1) Memory limits en k8s, 2) Rate limiting en API, 3) Alertas de memory usage, 4) Requirement de load testing antes de deploys. Compartí postmortem con todo engineering. No se repitió el issue."

**Respuesta 1/5:** "Lo arreglamos eventualmente."

---

### 2️⃣ MANEJO DE CONFLICTOS TÉCNICOS

**Definición**: Capacidad para manejar desacuerdos técnicos con stakeholders, negociar tradeoffs y llegar a consensos basados en datos.

**Comportamientos Observables:**
- ✅ Separa lo técnico de lo personal
- ✅ Presenta argumentos con datos y evidencia
- ✅ Escucha activamente perspectivas contrarias
- ✅ Busca win-win o compromiso razonable
- ✅ Escala conflictos apropiadamente cuando necesario

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre un conflicto importante que tuviste con un compañero, tech lead o PM sobre una decisión técnica crítica. ¿Cuál era el desacuerdo?"

**Qué evaluar:**
- Naturaleza del conflicto (tech debt, arquitectura, priorización)
- Stakes involucrados (tiempo, recursos, calidad)
- Personas involucradas (seniorities, roles)

**Respuesta 5/5:** "Mi tech lead quería reescribir nuestro monolito en microservicios, pero yo argumentaba que primero debíamos pagar tech debt existente. Esto involucró 3 meses de roadmap y 4 ingenieros."

**Respuesta 1/5:** "Tuve un desacuerdo pero no fue importante."

---

**P2 - Tarea/Acción:**
"¿Cómo manejaste la situación? ¿Qué estrategias usaste para argumentar tu posición? ¿Cómo llegaron a una resolución?"

**Qué evaluar:**
- Aproximación basada en datos (métricas, benchmarks)
- Manejo emocional profesional
- Escalamiento apropiado
- Búsqueda de tercera opinión
- Documentación de tradeoffs

**Respuesta 5/5:** "Preparé un documento comparando: 1) Costo/beneficio de microservicios vs refactor del monolito, 2) Riesgos de cada opción con datos de experiencias en la industria, 3) Propuesta híbrida: extraer solo 2 servicios críticos primero. Presenté en tech review con engineering manager presente. Mi lead presentó su caso. Acordamos POC de 2 semanas con métricas claras de éxito."

**Respuesta 1/5:** "Argumentamos mucho hasta que cedí."

---

**P3 - Resultado:**
"¿Cómo se resolvió? ¿Qué impacto tuvo en la relación profesional y el proyecto? ¿Fue la decisión correcta retrospectivamente?"

**Qué evaluar:**
- Resolución definitiva
- Impacto en relación profesional
- Resultado técnico (fue correcta la decisión?)
- Aprendizaje sobre negociación

**Respuesta 5/5:** "POC mostró que microservicios añadían complejidad operacional sin beneficio inmediato. Decidimos refactorizar el monolito primero, luego extraer servicios gradualmente (strangler pattern). Mi relación con el lead mejoró porque ambos respetamos el proceso basado en datos. Aprendí a manejar desacuerdos técnicos profesionalmente y la importancia de POCs para validar decisiones grandes."

**Respuesta 1/5:** "Hicimos algo intermedio. Todo bien."

---

### 3️⃣ MANEJO DIGITAL AVANZADO Y ARQUITECTURA

**Definición**: Dominio de tecnologías complejas, capacidad de evaluar e implementar arquitecturas escalables y mantenerse actualizado en tendencias tech.

**Comportamientos Observables:**
- ✅ Evalúa tecnologías con criterio técnico (no hype)
- ✅ Diseña arquitecturas considerando escalabilidad
- ✅ Implementa prácticas DevOps/SRE
- ✅ Contribuye a decisiones de tech stack
- ✅ Comparte conocimiento técnico (tech talks, blogs)

**Preguntas STAR:**

**P1 - Situación:**
"Describe una ocasión donde propusiste e implementaste una tecnología o arquitectura innovadora que mejoró significativamente un sistema o proceso. ¿Cómo identificaste la necesidad?"

**Qué evaluar:**
- Identificación proactiva de problema
- Relevancia de la tecnología propuesta
- Innovación real (no seguir hype ciego)
- Contexto del sistema existente

**Respuesta 5/5:** "Nuestro sistema de búsqueda con PostgreSQL full-text tenía latencia >3s con millones de registros. Identifiqué que necesitábamos un search engine dedicado. Propuse Elasticsearch después de evaluar vs Algolia y Typesense."

**Respuesta 1/5:** "Usé una tecnología nueva en un proyecto."

---

**P2 - Tarea/Acción:**
"¿Cómo evaluaste que era la solución correcta? ¿Cómo convenciste al equipo? ¿Qué desafíos enfrentaste en la implementación?"

**Qué evaluar:**
- Proceso de evaluación técnica (POC, benchmarks)
- Consideración de tradeoffs (costo, complejidad, learning curve)
- Estrategia de convencimiento (datos, demos)
- Plan de migración/rollout
- Manejo de riesgos

**Respuesta 5/5:** "Hice POC con 3 opciones durante 1 sprint: Elasticsearch, Algolia, Typesense. Benchmarks mostraron: Elasticsearch ~100ms latency p95, self-hosted (reduce costo vs Algolia). Presenté comparativa en architecture review con métricas, costos, pros/cons. Plan de rollout: dual-write a ES mientras mantenemos Postgres, gradual cutover por porcentaje de tráfico, rollback fácil. Riesgos: complejidad operacional (mitigado con AWS Elasticsearch managed)."

**Respuesta 1/5:** "Leí que Elasticsearch era bueno y lo implementé."

---

**P3 - Resultado:**
"¿Qué resultados medibles obtuviste? ¿La tecnología sigue en uso? ¿Has compartido este conocimiento con otros?"

**Qué evaluar:**
- Impacto medible (latencia, throughput, costo)
- Adopción sostenida
- Compartir conocimiento
- Mejora continua

**Respuesta 5/5:** "Latencia bajó de 3s a 80ms (p95), search conversion aumentó 15%. Sistema lleva 2 años en prod, escala a 50M docs. Di tech talk interno sobre Elasticsearch best practices. Documenté runbook para ops. Stack Overflow y AWS docs fueron cruciales para troubleshooting inicial."

**Respuesta 1/5:** "Funcionó mejor. Creo que lo seguimos usando."

---

### 4️⃣ LIDERAZGO TÉCNICO Y MENTORÍA

**Definición**: Capacidad de guiar técnicamente a un equipo, tomar decisiones de arquitectura, mentorizar juniors y mantener calidad de código.

**Comportamientos Observables:**
- ✅ Define arquitectura y estándares de código
- ✅ Hace code reviews constructivos
- ✅ Desbloquea a otros técnicamente
- ✅ Distribuye tareas considerando niveles
- ✅ Mentoriza y enseña a juniors/mid-levels

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre una vez donde lideraste técnicamente un proyecto crítico con un equipo de diferentes niveles de experiencia. ¿Cuál era el proyecto y quiénes conformaban el equipo?"

**Qué evaluar:**
- Complejidad del proyecto
- Diversidad de niveles del equipo
- Responsabilidad del liderazgo
- Contexto de presión (deadlines, visibilidad)

**Respuesta 5/5:** "Lideré migración de monolito a event-driven architecture con 2 seniors, 3 mid-levels y 2 juniors. 3 meses de timeline, alta visibilidad con C-level. Sistema crítico con 100K usuarios activos."

**Respuesta 1/5:** "Lideré un proyecto pequeño."

---

**P2 - Tarea/Acción:**
"¿Cómo definiste la arquitectura y distribuiste tareas? ¿Cómo manejaste diferentes niveles de experiencia? ¿Qué desafíos de liderazgo enfrentaste?"

**Qué evaluar:**
- Diseño técnico (diagramas, ADRs)
- Distribución inteligente de trabajo
- Mentoría activa
- Comunicación efectiva
- Manejo de blockers

**Respuesta 5/5:** "Diseñé arquitectura con event bus (Kafka), definí bounded contexts. Documenté en ADRs. Tareas: seniors en componentes core críticos, mid-levels en consumers/producers con pairing, juniors en tests y docs con mentoría diaria. Daily standups de 15 min + arquitecture syncs semanales. Principal desafío: juniors bloqueados con async patterns, implementé pairing sessions y docs internas."

**Respuesta 1/5:** "Asigné tareas y supervisé el trabajo."

---

**P3 - Resultado:**
"¿El proyecto fue exitoso? ¿Cómo mediste el éxito? ¿Qué feedback recibiste del equipo? ¿Cómo crecieron los miembros junior?"

**Qué evaluar:**
- Cumplimiento de objetivos técnicos
- Métricas de éxito
- Crecimiento del equipo
- Feedback de reportes
- Lecciones de liderazgo

**Respuesta 5/5:** "Lanzamos en tiempo con 99.9% uptime. Throughput aumentó 10x, latencia bajó 50%. Feedback: juniors valoraron pairing sessions, un mid-level mencionó que aprendió arquitectura real. Dos juniors fueron promovidos a mid después del proyecto. Aprendí la importancia de sobre-comunicar arquitectura y adaptar mentoría a cada nivel."

**Respuesta 1/5:** "Sí, el proyecto salió bien."

---

### 5️⃣ PLANIFICACIÓN Y ORGANIZACIÓN TÉCNICA

**Definición**: Capacidad de gestionar proyectos técnicos complejos, estimar esfuerzo, manejar dependencias y entregar bajo presión.

**Comportamientos Observables:**
- ✅ Descompone proyectos en tareas manejables
- ✅ Estima esfuerzo realísticamente
- ✅ Identifica y mitiga riesgos técnicos
- ✅ Maneja múltiples prioridades simultáneas
- ✅ Comunica avances y blockers proactivamente

**Preguntas STAR:**

**P1 - Situación:**
"Describe un proyecto donde tuviste que gestionar múltiples prioridades conflictivas y deadlines ajustados. ¿Qué estaba en juego?"

**Qué evaluar:**
- Complejidad de priorización
- Presión de tiempo/recursos
- Stakeholders involucrados
- Consecuencias de fallar

**Respuesta 5/5:** "Tenía que: 1) Lanzar feature de Black Friday (deadline fijo), 2) Resolver critical security vulnerability, 3) Mentorizar 2 juniors en sus proyectos. Todo simultáneo, 2 semanas. Fallar Black Friday significaba $500K en revenue perdido."

**Respuesta 1/5:** "Tuve varios proyectos al mismo tiempo."

---

**P2 - Tarea/Acción:**
"¿Cómo organizaste el trabajo? ¿Qué herramientas usaste? ¿Cómo priorizaste? ¿Cómo comunicaste el progreso?"

**Qué evaluar:**
- Metodología de priorización (Eisenhower, RICE, etc)
- Uso de herramientas (Jira, Linear, Notion)
- Delegación efectiva
- Comunicación proactiva
- Manejo de scope creep

**Respuesta 5/5:** "Prioricé con matriz de impacto/urgencia: security vuln (crítico, hice inmediatamente en 2 días), Black Friday (critical path, 70% del tiempo), mentoría (asigné 30 min/día bloqueados en calendar). Usé Linear para tracking, breakdown del feature en 8 tareas con dependencias. Daily updates en Slack #engineering. Negocié scope: removí nice-to-have del Black Friday feature para cumplir deadline."

**Respuesta 1/5:** "Trabajé en todo lo que podía cada día."

---

**P3 - Resultado:**
"¿Cumpliste los deadlines? ¿Qué salió bien y qué mejorarías? ¿Cómo fue el resultado de cada proyecto?"

**Qué evaluar:**
- Cumplimiento de compromisos
- Calidad de entregas
- Retrospectiva honesta
- Aprendizajes aplicables

**Respuesta 5/5:** "Sí, cumplí los 3: security patch deployed en 2 días, Black Friday lanzó on-time con feature core (sin nice-to-haves), juniors completaron proyectos con mi guía. Black Friday generó $800K, 60% más que proyectado. Mejoraría: debí haber pedido ayuda del equipo antes para la mentoría. Aprendí a ser más agresivo diciendo 'no' a scope creep y que comunicar tradeoffs temprano es clave."

**Respuesta 1/5:** "Más o menos, algunas cosas se retrasaron."

---

### 6️⃣ RELACIONES INTERPERSONALES Y STAKEHOLDER MANAGEMENT

**Definición**: Construcción de relaciones efectivas con stakeholders no-técnicos, traducción de requisitos de negocio a soluciones técnicas y gestión de expectativas.

**Comportamientos Observables:**
- ✅ Comunica conceptos técnicos a no-técnicos claramente
- ✅ Entiende necesidades de negocio detrás de requests
- ✅ Negocia tradeoffs técnicos vs business needs
- ✅ Construye confianza con PMs, design, sales, etc
- ✅ Maneja expectativas realistas proactivamente

**Preguntas STAR:**

**P1 - Situación:**
"Cuéntame sobre una ocasión donde tuviste que trabajar estrechamente con stakeholders no-técnicos (PM, design, sales, etc) para lograr un objetivo técnico. ¿Cuál era el contexto?"

**Qué evaluar:**
- Complejidad de la relación cross-funcional
- Diferencias de perspectivas (tech vs business)
- Stakes del proyecto
- Desafíos de comunicación

**Respuesta 5/5:** "El equipo de Sales necesitaba un dashboard en tiempo real de métricas de clientes para cerrar enterprise deals. No entendían limitaciones técnicas y esperaban 'todo' en 1 semana. Yo era el tech lead asignado."

**Respuesta 1/5:** "Trabajé con algunos PMs a veces."

---

**P2 - Tarea/Acción:**
"¿Cómo iniciaste la relación? ¿Cómo identificaste sus necesidades reales? ¿Qué estrategias usaste para comunicación efectiva?"

**Qué evaluar:**
- Discovery de necesidades (preguntas abiertas, empatía)
- Traducción de business requirements a specs técnicas
- Educación técnica apropiada al nivel
- Negociación de tradeoffs
- Transparencia sobre limitaciones

**Respuesta 5/5:** "Agendé kickoff de 1 hora con Sales lead. Hice preguntas: '¿Qué decisiones tomarán con este dashboard? ¿Qué métricas son absolutamente críticas?' Identifiqué que solo necesitaban 5 KPIs, no 20. Expliqué con analogías no-técnicas por qué 'tiempo real' (1 seg) era complejo vs 'near real-time' (5 min). Propuse MVP con 5 métricas core en 1 semana, roadmap para el resto. Usé Figma mockups para alinear expectativas visualmente. Setup check-ins diarios de 15 min."

**Respuesta 1/5:** "Les dije que lo intentaría hacer."

---

**P3 - Resultado:**
"¿Se logró el objetivo? ¿Cómo evolucionó la relación profesional? ¿Has colaborado nuevamente con ellos?"

**Qué evaluar:**
- Cumplimiento del objetivo de negocio
- Calidad de la relación sostenida
- Colaboraciones futuras
- Aprendizaje sobre relaciones interpersonales

**Respuesta 5/5:** "Lanzamos MVP en 1 semana, Sales cerró 2 enterprise deals usando el dashboard (valor: $400K ARR). Sales lead me reconoció en all-hands como 'partner que entiende el negocio'. Ahora somos el punto de contacto preferido de Sales para custom tooling. Colaboramos en 3 proyectos más. Aprendí que invertir tiempo en entender el 'por qué' del negocio antes de codear ahorra iteraciones y construye confianza."

**Respuesta 1/5:** "Funcionó decentemente."

---

### 7️⃣ PENSAMIENTO LATERAL Y CREATIVIDAD AVANZADA

**Definición**: Capacidad para abordar problemas complejos de producción con soluciones innovadoras, cuestionar arquitecturas establecidas y proponer mejoras disruptivas.

**Comportamientos Observables:**
- ✅ Desafía soluciones convencionales con datos
- ✅ Encuentra patrones no obvios en sistemas complejos
- ✅ Propone arquitecturas innovadoras pero pragmáticas
- ✅ Cuestiona requisitos cuando parecen ilógicos
- ✅ Aplica conocimiento de otros dominios a problemas técnicos

**Preguntas de Pensamiento Lateral:**

**P1 - La Crisis de Escalabilidad:**
"Tu aplicación empieza a tener timeouts cuando llegan >1000 usuarios concurrentes, pero el CEO acaba de cerrar un deal que traerá 50,000 usuarios en 2 semanas. Tu CTO dice 'necesitamos reescribir todo en microservicios'. Tienes 2 semanas y 2 desarrolladores. ¿Qué harías?"

**Qué evaluar:**
- Priorización bajo presión extrema
- Cuestionamiento de soluciones obvias pero impracticables
- Identificación de quick wins
- Comunicación de tradeoffs

**Respuesta 5/5:** "Primero, cuestionaría si realmente vienen 50K usuarios concurrentes o son 50K usuarios totales (muy diferente). Haría load testing inmediato para identificar cuellos de botella específicos. Típicamente hay 2-3 queries lentas o endpoints sin cache que causan el 80% del problema. Quick wins probables: 1) Agregar caching agresivo (Redis) en endpoints críticos, 2) Optimizar queries N+1, 3) Agregar CDN para assets estáticos, 4) Rate limiting, 5) Horizontal scaling con load balancer (más instancias del monolito), 6) Database read replicas. Esto puede lograrse en 1-2 semanas. Comunicaría al CTO: 'Microservicios es el futuro, pero hoy necesitamos sobrevivir. Propongo estas optimizaciones ahora, y plan de microservicios en 6 meses.' Documentaría architecture decision records."

**Respuesta 1/5:** "Trabajaríamos 24/7 para reescribir todo" o "Es imposible, cancelaría el deal."

---

**P2 - El Bug Fantasma:**
"Tienes un bug que solo ocurre en producción, ~1% de las veces, aleatoriamente. No se puede reproducir en staging ni localmente. Los logs no muestran nada útil. El bug causa pérdida de datos de clientes enterprise. Han pasado 3 semanas sin encontrar la causa. ¿Qué harías diferente?"

**Qué evaluar:**
- Pensamiento sistemático en debugging complejo
- Creatividad en instrumentación
- Conocimiento de race conditions, concurrency
- No rendirse ante problemas difíciles

**Respuesta 5/5:** "Este es un caso clásico de race condition o concurrency issue. Acciones: 1) Agregar instrumentación exhaustiva con distributed tracing (OpenTelemetry, Datadog APM) para trackear cada request end-to-end. 2) Incrementar logging temporalmente en sección sospechosa con request IDs únicos. 3) Analizar si el 1% correlaciona con algo: hora del día, región, tipo de cliente, volumen de tráfico. 4) Revisar código buscando shared state, database transactions sin isolation level correcto, locks incorrectos. 5) Hacer load testing específico para race conditions (múltiples requests simultáneos al mismo recurso). 6) Si usa caching, verificar cache invalidation. 7) Considerar hacer shadowing de producción a staging con tráfico real. 8) Como último recurso, agregar circuit breaker que capture el estado completo cuando ocurra el bug."

**Respuesta 1/5:** "Seguir buscando sin cambiar el enfoque" o "Es imposible de encontrar, viviría con el bug."

---

**P3 - La Decisión de Arquitectura:**
"Tu startup está creciendo rápido. Tienes un monolito en Ruby on Rails que funciona bien pero el equipo nuevo quiere reescribir en microservicios con Node.js y Kubernetes 'porque es más moderno'. El CTO te pregunta tu opinión como Senior Engineer. ¿Qué le dirías?"

**Qué evaluar:**
- Madurez técnica (no seguir hype ciegamente)
- Capacidad de argumentar con datos
- Entender tradeoffs de arquitectura
- Comunicación efectiva con liderazgo

**Respuesta 5/5:** "Preguntaría primero: ¿Cuál es el problema que estamos resolviendo? Si el monolito funciona bien y escala, reescribir es un riesgo enorme. Microservicios añaden complejidad operacional: distributed tracing, service mesh, inter-service communication, eventual consistency, debugging complejo. Argumentaría: 1) Mantener el monolito pero modularizarlo internamente (bounded contexts), 2) Si hay partes que escalan diferente, extraer SOLO esas como servicios (strangler pattern), 3) No cambiar lenguaje y arquitectura simultáneamente (demasiado riesgo), 4) Node.js no es inherentemente mejor que Rails. Propondría: POC de 2 semanas extrayendo UN servicio no crítico para aprender. Si el equipo insiste, pediría que cuantifiquen: ¿Cuánto tiempo de desarrollo perdemos? ¿Qué features de negocio sacrificamos? ¿Tenemos la expertise en producción para K8s? Datos > opiniones."

**Respuesta 1/5:** "Sí, reescribamos todo, lo nuevo siempre es mejor" o "No, jamás cambiar, el monolito es perfecto."

---

## 📊 CRITERIOS DE PUNTUACIÓN (Escala 1-5)

### Rúbrica General para Todas las Competencias

#### **5️⃣ EXCELENTE (Supera expectativas)**

**Situación:**
- ✅ Describe situación compleja y relevante con detalles técnicos específicos
- ✅ Incluye contexto completo (tecnologías, equipo, timeline, stakes)
- ✅ Problema desafiante que demuestra la competencia

**Tarea/Acción:**
- ✅ Metodología sistemática y estructurada
- ✅ Uso de herramientas y recursos apropiados
- ✅ Acciones concretas y específicas (no genéricas)
- ✅ Considera múltiples enfoques antes de decidir
- ✅ Documenta y comunica su proceso

**Resultado:**
- ✅ Impacto medible y significativo
- ✅ Identifica causa raíz o aprendizaje profundo
- ✅ Aplica el aprendizaje en situaciones futuras
- ✅ Demuestra mejora continua

**Indicadores clave:**
- Especificidad técnica alta
- Pensamiento estructurado visible
- Proactividad y ownership
- Aprendizaje documentado y compartido

---

#### **4️⃣ MUY BUENO (Cumple expectativas completamente)**

**Situación:**
- ✅ Describe situación relevante con buenos detalles
- ✅ Incluye contexto suficiente para entender el problema
- ✅ Problema moderadamente desafiante

**Tarea/Acción:**
- ✅ Enfoque lógico y razonable
- ✅ Uso de herramientas estándar
- ✅ Acciones concretas aunque menos detalladas
- ✅ Considera algunas alternativas

**Resultado:**
- ✅ Resultado positivo con algún impacto medible
- ✅ Identifica aprendizaje básico
- ✅ Demuestra competencia en la habilidad

**Indicadores clave:**
- Buen nivel de detalle
- Enfoque razonable y efectivo
- Resultado positivo demostrado

---

#### **3️⃣ BUENO (Cumple expectativas básicas)**

**Situación:**
- ⚠️ Describe situación relevante pero con detalles limitados
- ⚠️ Contexto incompleto o superficial
- ⚠️ Problema de complejidad media-baja

**Tarea/Acción:**
- ⚠️ Enfoque correcto pero poco detallado
- ⚠️ Uso básico de herramientas
- ⚠️ Acciones genéricas o no muy específicas
- ⚠️ No menciona alternativas consideradas

**Resultado:**
- ⚠️ Resultado positivo pero sin métricas claras
- ⚠️ Aprendizaje vago o genérico
- ⚠️ Demuestra competencia mínima

**Indicadores clave:**
- Falta de profundidad técnica
- Respuestas más superficiales
- Resultado sin cuantificar

---

#### **2️⃣ REGULAR (Bajo expectativas)**

**Situación:**
- ❌ Descripción vaga o confusa
- ❌ Falta contexto importante
- ❌ Problema demasiado simple o irrelevante

**Tarea/Acción:**
- ❌ No describe metodología clara
- ❌ Acciones vagas o no técnicas
- ❌ "Intenté varias cosas" sin especificar
- ❌ No usa herramientas o recursos apropiados

**Resultado:**
- ❌ Resultado ambiguo o negativo
- ❌ No identifica aprendizaje real
- ❌ No demuestra competencia adecuada

**Indicadores clave:**
- Respuestas genéricas sin sustancia
- Falta de ejemplos concretos
- No puede articular su proceso

---

#### **1️⃣ DEFICIENTE (No cumple expectativas)**

**Situación:**
- 🚫 No puede proporcionar un ejemplo
- 🚫 Ejemplo no relacionado con la competencia
- 🚫 Respuesta extremadamente vaga

**Tarea/Acción:**
- 🚫 No describe acciones específicas
- 🚫 Respuestas evasivas o contradictorias
- 🚫 "No recuerdo" o "Alguien más lo hizo"

**Resultado:**
- 🚫 No hay resultado o es negativo sin aprendizaje
- 🚫 No demuestra reflexión o crecimiento
- 🚫 Red flag: falta de experiencia o honestidad

**Indicadores clave:**
- No puede responder la pregunta
- Respuestas inventadas o falsas
- Falta total de ejemplos concretos

---

## 🎓 GUÍA DE USO DEL SISTEMA

### Para el Evaluador

**ANTES de la entrevista:**

1. **Revisa el perfil del candidato**
   - ¿Es practicante o tiene experiencia?
   - ¿Qué tecnologías menciona en CV?
   - ¿Qué proyectos ha realizado?

2. **Estudia las competencias y preguntas**
   - Lee los comportamientos observables
   - Familiarízate con los ejemplos de respuestas
   - Prepara follow-up questions si el candidato es vago

3. **Prepara el ambiente**
   - Lugar sin interrupciones
   - Laptop/tablet para tomar notas
   - Timer visible

**DURANTE la entrevista:**

1. **Rompe el hielo (5 min)**
   - Presenta el proceso: "Te voy a hacer preguntas sobre situaciones reales que hayas vivido"
   - Explica STAR brevemente
   - Anima al candidato: "No hay respuestas correctas o incorrectas, queremos conocer tu experiencia real"

2. **Por cada pregunta:**
   - Lee la pregunta completa
   - Si el candidato responde vagamente: "¿Puedes darme un ejemplo más específico?"
   - Si no menciona tecnologías: "¿Qué herramientas o lenguajes usaste?"
   - Toma notas literales de respuestas clave

3. **Observa comportamientos no verbales:**
   - ¿Piensa antes de responder?
   - ¿Se expresa con claridad técnica?
   - ¿Muestra pasión por la tecnología?
   - ¿Asume responsabilidad o culpa a otros?

4. **Administra el tiempo:**
   - ~3-4 minutos por pregunta
   - ~20 minutos por competencia
   - Total: 45-60 minutos de entrevista técnica

**DESPUÉS de la entrevista:**

1. **Revisa tus notas inmediatamente**
   - Puntúa cada pregunta (1-5) en el sistema
   - Agrega observaciones importantes
   - Registra red flags o highlights

2. **Compara con otros candidatos**
   - Usa el historial para benchmarking
   - Considera el contexto (practicante vs senior)
   - Revisa consistencia en las respuestas

3. **Genera el reporte**
   - Descarga PDF automáticamente
   - Comparte con el equipo de hiring
   - Archiva en ATS o sistema de RRHH

---

### Interpretación de Puntuaciones Finales

**85-100 puntos: ALTAMENTE RECOMENDADO ✅**
- Candidato excepcional
- Demuestra todas las competencias requeridas consistentemente
- Ejemplos técnicos sólidos con impacto medible
- Potencial de alto crecimiento
- **Acción:** Hacer oferta rápidamente

**70-84 puntos: RECOMENDADO ✔️**
- Candidato sólido
- Cumple con la mayoría de competencias
- Algunos puntos fuertes destacados
- Áreas de desarrollo identificables pero manejables
- **Acción:** Proceder a siguiente fase (prueba técnica, referencias)

**55-69 puntos: RECOMENDADO CON RESERVAS ⚠️**
- Candidato marginal
- Cumple con expectativas mínimas en algunas áreas
- Varias competencias débiles
- Requeriría mentoría intensiva
- **Acción:** Considerar si hay capacidad de training. Evaluar costo/beneficio.

**0-54 puntos: NO RECOMENDADO ❌**
- Candidato no cumple estándares mínimos
- Múltiples competencias deficientes
- Falta de ejemplos concretos o técnicos
- Riesgo alto de desempeño deficiente
- **Acción:** Rechazar cortésmente. Considerar feedback constructivo.

---

## ⚠️ RED FLAGS a Observar

**Durante respuestas:**
- 🚩 No puede dar ejemplos concretos de nada
- 🚩 Todas las historias son de "éxito perfecto" (nadie aprende de errores)
- 🚩 Culpa constantemente a otros por problemas
- 🚩 Menciona tecnologías en CV pero no puede hablar de ellas
- 🚩 Respuestas contradictorias entre preguntas
- 🚩 Plagio de proyectos (conocidos online) sin admitirlo
- 🚩 No puede explicar decisiones técnicas ("porque sí")
- 🚩 Actitud defensiva o arrogante

**Técnico-específicos:**
- 🚩 No conoce herramientas básicas (Git, terminal, IDE)
- 🚩 Nunca ha leído documentación oficial
- 🚩 No sabe qué es debugging
- 🚩 Nunca ha trabajado en equipo (ni académico)
- 🚩 No tiene proyectos propios ni contribuciones

---

## ✅ GREEN FLAGS (Señales Positivas)

**Durante respuestas:**
- 💚 Especificidad técnica natural (menciona versiones, configs, métricas)
- 💚 Asume responsabilidad de errores y aprende de ellos
- 💚 Menciona recursos de aprendizaje de calidad (docs oficiales, papers)
- 💚 Hace preguntas inteligentes sobre el rol/empresa
- 💚 Demuestra pasión por la tecnología (side projects, open source)
- 💚 Articula tradeoffs técnicos ("elegí X sobre Y porque...")
- 💚 Menciona mentores o personas de quienes aprendió
- 💚 Habla con entusiasmo de desafíos técnicos

**Técnico-específicos:**
- 💚 Contribuye a open source (aunque sea docs o issues)
- 💚 Tiene portafolio técnico público (GitHub, blog)
- 💚 Participa en comunidades tech (Stack Overflow, Reddit, Discord)
- 💚 Aprende tecnologías por curiosidad, no solo por obligación
- 💚 Documenta sus proyectos con READMEs claros

---

## 📚 BIBLIOGRAFÍA Y RECURSOS

**Metodología STAR:**
- Alles, M. (2003). "Elija al mejor. Cómo entrevistar por competencias"
- Yeung, R. (2008). "Successful Interviewing and Recruitment"

**Competencias Técnicas:**
- Modelo de competencias SDH
- "Cracking the Coding Interview" - Gayle Laakmann McDowell
- "The Manager's Path" - Camille Fournier

**Evaluación de Talento Tech:**
- Stack Overflow Developer Surveys
- Triplebyte Technical Interviewing Guides
- GitLab's Engineering Career Framework

---

## 📞 SOPORTE

**Para consultas sobre el sistema:**
- Revisa esta guía completamente antes de la primera entrevista
- Practica con entrevistas mock usando colegas
- Calibra puntuaciones con otros evaluadores para consistencia
- Documenta casos edge y comparte con el equipo

**Mejora continua:**
- Solicita feedback de candidatos sobre el proceso
- Analiza correlación entre puntuaciones y desempeño real (post-hire)
- Actualiza preguntas según evolución de tecnologías
- Revisa y ajusta criterios anualmente

---

**Versión:** 1.0  
**Última actualización:** Noviembre 2025  
**Sistema creado por:** TechHire - Evaluación de Candidatos TIC