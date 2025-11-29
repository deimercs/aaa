# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir a TechHire! Este documento te guiará en el proceso.

## 📋 Tabla de Contenidos
- [Código de Conducta](#código-de-conducta)
- [Cómo Contribuir](#cómo-contribuir)
- [Reportar Bugs](#reportar-bugs)
- [Sugerir Mejoras](#sugerir-mejoras)
- [Pull Requests](#pull-requests)
- [Estilo de Código](#estilo-de-código)

## 📜 Código de Conducta

Este proyecto sigue un código de conducta. Al participar, te comprometes a mantener un ambiente respetuoso y colaborativo.

## 🚀 Cómo Contribuir

### 1. Fork el Repositorio
```bash
# Fork desde la interfaz de GitHub
# Clona tu fork
git clone https://github.com/TU_USUARIO/techhire-sistema-entrevistas.git
cd techhire-sistema-entrevistas
```

### 2. Crea una Rama
```bash
# Para nuevas funcionalidades
git checkout -b feature/nombre-funcionalidad

# Para correcciones
git checkout -b fix/nombre-bug

# Para documentación
git checkout -b docs/descripcion
```

### 3. Realiza tus Cambios
- Escribe código limpio y bien documentado
- Asegúrate de que el código funciona en móvil y desktop
- Mantén la consistencia con el estilo existente

### 4. Commit tus Cambios
```bash
# Usa commits descriptivos
git commit -m "Add: nueva funcionalidad de exportación PDF"
git commit -m "Fix: error en cálculo de puntuación"
git commit -m "Docs: actualizar guía de instalación"
```

### 5. Push y Crea Pull Request
```bash
git push origin feature/nombre-funcionalidad
```
Luego crea un Pull Request desde GitHub.

## 🐛 Reportar Bugs

Si encuentras un bug, por favor crea un issue con:

- **Título claro** y descriptivo
- **Pasos para reproducir** el problema
- **Comportamiento esperado** vs comportamiento actual
- **Screenshots** si aplica
- **Información del entorno** (navegador, versión, OS)

### Template de Bug Report
```markdown
**Descripción del Bug**
Descripción clara y concisa del problema.

**Pasos para Reproducir**
1. Ve a '...'
2. Haz click en '...'
3. Scroll hasta '...'
4. Ver error

**Comportamiento Esperado**
Descripción de lo que esperabas que pasara.

**Screenshots**
Si aplica, agrega screenshots.

**Entorno:**
- OS: [ej. Windows 10]
- Navegador: [ej. Chrome 120]
- Versión: [ej. 1.0.0]
```

## 💡 Sugerir Mejoras

Para sugerencias de nuevas funcionalidades:

- **Explica el problema** que resuelve
- **Describe la solución** propuesta
- **Describe alternativas** consideradas
- **Contexto adicional** relevante

## 🔄 Pull Requests

### Checklist antes de enviar PR:
- [ ] El código compila sin errores
- [ ] Se probó en móvil y desktop
- [ ] Se actualizó la documentación si es necesario
- [ ] Los commits tienen mensajes descriptivos
- [ ] El código sigue el estilo del proyecto

### Proceso de Revisión:
1. Un mantenedor revisará tu PR
2. Puede solicitar cambios o mejoras
3. Una vez aprobado, se hará merge
4. Tu contribución será reconocida

## 🎨 Estilo de Código

### React/JavaScript
- Usa componentes funcionales con Hooks
- Nombres descriptivos de variables y funciones
- Comentarios para lógica compleja
- Mantén componentes pequeños y reutilizables

### Tailwind CSS
- Usa clases utilitarias de Tailwind
- Mantén responsive design (sm:, md:, lg:)
- Sigue la paleta de colores existente (purple, indigo)

### Estructura de Commits
```
Add: para nuevas funcionalidades
Fix: para correcciones de bugs
Update: para actualizaciones de código existente
Docs: para cambios en documentación
Style: para cambios de formato/estilo
Refactor: para refactorización de código
Test: para pruebas
```

## 🏆 Reconocimientos

Los contribuidores serán listados en el README.md y en el archivo CONTRIBUTORS.md.

## 📞 ¿Preguntas?

Si tienes preguntas, abre un issue con la etiqueta "question".

---

¡Gracias por contribuir a TechHire! 🎉
