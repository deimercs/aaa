# 🎯 TechHire - Sistema de Evaluación de Candidatos TIC

Sistema profesional de entrevistas basado en **metodología STAR** (Situación, Tarea, Acción, Resultado) para evaluar competencias técnicas en candidatos del área de Tecnologías de la Información y Comunicación.

![TechHire Banner](https://img.shields.io/badge/TechHire-Sistema%20de%20Entrevistas-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## 📋 Características Principales

### ✨ Funcionalidades Core
- ✅ **7 Competencias Evaluadas** (incluyendo Pensamiento Lateral)
- ✅ **21 Preguntas STAR** específicas para roles TIC
- ✅ **Diferenciación por Experiencia** (Practicantes vs Profesionales)
- ✅ **Panel de Ayuda Contextual** con ejemplos en tiempo real
- ✅ **Sistema de Puntuación 1-5** con criterios explícitos
- ✅ **Timer Integrado** para control de tiempo
- ✅ **Historial Persistente** con localStorage
- ✅ **Generación de Reportes** en formato texto
- ✅ **100% Responsive** - Mobile, Tablet y Desktop

### 🎨 Diseño
- Interfaz moderna con **Tailwind CSS**
- Gradientes y animaciones suaves
- Iconos de **Lucide React**
- Diseño adaptativo para todos los dispositivos

## 🧩 Competencias Evaluadas

### 👨‍🎓 Para Practicantes (Sin Experiencia)
1. **Pensamiento Analítico Técnico** - Debugging y resolución de problemas
2. **Aprendizaje Continuo** - Capacidad de autoaprendizaje
3. **Manejo Digital** - Adopción de herramientas profesionales
4. **Trabajo en Equipo** - Colaboración en proyectos técnicos
5. **Adaptabilidad** - Flexibilidad ante cambios y fracasos
6. **Proactividad** - Iniciativa para mejoras técnicas
7. **Pensamiento Lateral** - Creatividad y soluciones no convencionales

### 💼 Para Profesionales (Con Experiencia)
1. **Pensamiento Analítico Avanzado** - Crisis en producción y arquitectura
2. **Manejo de Conflictos** - Desacuerdos técnicos y negociación
3. **Manejo Digital Avanzado** - Evaluación de tecnologías y arquitecturas
4. **Liderazgo Técnico** - Guía de equipos y mentoría
5. **Planificación y Organización** - Gestión de proyectos complejos
6. **Relaciones Interpersonales** - Stakeholder management
7. **Pensamiento Lateral Avanzado** - Soluciones innovadoras a problemas críticos

## 🚀 Instalación

### Requisitos Previos
- Node.js 16+
- npm o yarn

### Pasos de Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/techhire-sistema-entrevistas.git

# Entrar al directorio
cd techhire-sistema-entrevistas

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start
```

## 📦 Dependencias

```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "tailwindcss": "^3.3.0"
  }
}
```

## 🎯 Uso

### 1. Iniciar Entrevista
- Ingresa nombre del evaluador
- Ingresa datos del candidato (nombre, cargo)
- Selecciona si tiene experiencia previa o no
- Click en "Iniciar Entrevista"

### 2. Durante la Entrevista
- Lee cada pregunta al candidato
- Activa el **Panel de Ayuda** para ver:
  - Qué evaluar en la pregunta
  - Ejemplo de respuesta excelente (5/5)
  - Ejemplo de respuesta deficiente (1/5)
  - Comportamientos observables
- Escribe la respuesta del candidato
- Asigna puntuación de 1 a 5
- Continúa con siguiente pregunta

### 3. Finalizar
- Al terminar todas las preguntas, agrega observaciones adicionales
- El sistema calcula automáticamente:
  - Puntuación final (0-100)
  - Recomendación (Altamente Recomendado / Recomendado / Con Reservas / No Recomendado)
- Descarga el reporte en formato TXT

### 4. Historial
- Accede a todas las entrevistas realizadas
- Compara candidatos
- Revisa evaluaciones pasadas

## 📊 Sistema de Puntuación

### Escala 1-5

| Puntos | Categoría | Descripción |
|--------|-----------|-------------|
| **5** | Excelente | Supera expectativas - Situación compleja, metodología sistemática, impacto significativo |
| **4** | Muy Bueno | Cumple expectativas - Situación relevante, enfoque lógico, resultado positivo |
| **3** | Bueno | Cumple básico - Detalles limitados, enfoque correcto, sin métricas claras |
| **2** | Regular | Bajo expectativas - Descripción vaga, sin metodología, resultado ambiguo |
| **1** | Deficiente | No cumple - Sin ejemplo, evasivo, sin resultado ni aprendizaje |

### Recomendación Final

- **85-100**: ALTAMENTE RECOMENDADO ✅
- **70-84**: RECOMENDADO ✔️
- **55-69**: RECOMENDADO CON RESERVAS ⚠️
- **0-54**: NO RECOMENDADO ❌

## 📖 Metodología STAR

Cada pregunta está diseñada para evaluar un componente específico:

- **S** (Situación): Contexto del problema técnico
- **T** (Tarea): Rol y responsabilidad del candidato
- **A** (Acción): Pasos concretos con herramientas específicas
- **R** (Resultado): Impacto medible y aprendizajes

## 🎨 Capturas de Pantalla

### Vista de Inicio
![Inicio](docs/screenshots/inicio.png)

### Vista de Entrevista
![Entrevista](docs/screenshots/entrevista.png)

### Panel de Ayuda
![Ayuda](docs/screenshots/ayuda.png)

### Resultados
![Resultados](docs/screenshots/resultados.png)

## 🧪 Ejemplos de Preguntas

### Pensamiento Lateral (Practicantes)
**Escenario Crisis 3 AM:**
> "Son las 3 AM un sábado. Eres el único dev disponible. El servidor de producción está caído, no responde, NO tienes acceso físico, infraestructura no contesta, clientes reportan errores. ¿Qué harías?"

### Pensamiento Lateral Avanzado (Experimentados)
**Crisis de Escalabilidad:**
> "Tu app tiene timeouts con >1000 usuarios. CEO cerró deal: 50,000 usuarios en 2 semanas. CTO dice 'reescribir en microservicios'. Tienes 2 semanas y 2 devs. ¿Qué harías?"

## 📁 Estructura del Proyecto

```
techhire-sistema-entrevistas/
├── src/
│   ├── sistema-entrevistas-tic-completo.jsx  # Componente principal
│   └── ...
├── docs/
│   ├── GUIA_EVALUACION_COMPETENCIAS_TIC.md   # Guía completa de evaluación
│   └── screenshots/                           # Capturas de pantalla
├── package.json
├── tailwind.config.js
├── README.md
└── LICENSE
```

## 🛠️ Tecnologías Utilizadas

- **React 18+** - Framework UI
- **Tailwind CSS** - Estilos y diseño responsive
- **Lucide React** - Sistema de iconos
- **LocalStorage API** - Persistencia de datos

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: amazing feature'`)
4. Push al Branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🐛 Reportar Issues

Si encuentras algún bug o tienes sugerencias, por favor abre un [issue](https://github.com/TU_USUARIO/techhire-sistema-entrevistas/issues).

## 📞 Contacto

Desarrollado con ❤️ para mejorar los procesos de selección de talento TIC.

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub
