# 🚀 Guía de Configuración para GitHub

## Paso 1: Crear Repositorio en GitHub

1. Ve a [GitHub](https://github.com)
2. Haz click en el botón "+" → "New repository"
3. Nombre del repositorio: `techhire-sistema-entrevistas`
4. Descripción: "Sistema profesional de evaluación de candidatos TIC basado en metodología STAR"
5. Selecciona **Public** o **Private** según prefieras
6. **NO** marques "Initialize this repository with a README" (ya lo tenemos)
7. Haz click en "Create repository"

## Paso 2: Configurar Git Local

Abre tu terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar repositorio Git
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Sistema TechHire completo con 7 competencias"

# Renombrar la rama principal a 'main' (si es necesario)
git branch -M main

# Conectar con tu repositorio de GitHub (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/techhire-sistema-entrevistas.git

# Subir al repositorio
git push -u origin main
```

## Paso 3: Estructura de Archivos

Asegúrate de tener esta estructura:

```
techhire-sistema-entrevistas/
├── src/
│   └── sistema-entrevistas-tic-completo.jsx
├── docs/
│   └── GUIA_EVALUACION_COMPETENCIAS_TIC.md
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── package.json
├── README.md
└── SETUP_GITHUB.md (este archivo)
```

## Paso 4: Organizar Archivos (Opcional)

Si quieres una estructura más organizada:

```bash
# Crear carpetas
mkdir -p src docs

# Mover archivos
mv sistema-entrevistas-tic-completo.jsx src/
mv GUIA_EVALUACION_COMPETENCIAS_TIC.md docs/

# Commit de reorganización
git add .
git commit -m "Refactor: Reorganizar estructura de archivos"
git push
```

## Paso 5: Configurar GitHub Pages (Opcional)

Si quieres un demo en vivo:

1. En tu repositorio de GitHub, ve a **Settings**
2. En el menú lateral, click en **Pages**
3. En "Source", selecciona la rama `main` y carpeta `/root` o `/docs`
4. Click en "Save"
5. Tu sitio estará disponible en: `https://TU_USUARIO.github.io/techhire-sistema-entrevistas`

## Paso 6: Configurar Protección de Rama (Recomendado)

1. Ve a **Settings** → **Branches**
2. Click en "Add rule"
3. Branch name pattern: `main`
4. Marca:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
5. Guarda cambios

## Comandos Git Útiles

### Actualizar desde GitHub
```bash
git pull origin main
```

### Crear nueva funcionalidad
```bash
git checkout -b feature/nueva-funcionalidad
# ... hacer cambios ...
git add .
git commit -m "Add: descripción de cambios"
git push origin feature/nueva-funcionalidad
```

### Ver estado
```bash
git status
git log --oneline
```

### Deshacer cambios
```bash
# Deshacer cambios no commiteados
git checkout -- archivo.js

# Deshacer último commit (mantener cambios)
git reset --soft HEAD~1

# Deshacer último commit (descartar cambios)
git reset --hard HEAD~1
```

## Paso 7: Agregar Topics en GitHub

En la página principal de tu repositorio:

1. Click en el ícono de engranaje junto a "About"
2. Agrega topics:
   - `react`
   - `entrevistas`
   - `recursos-humanos`
   - `reclutamiento`
   - `evaluacion`
   - `tic`
   - `metodologia-star`
   - `tailwindcss`

## Paso 8: Crear Releases

Para crear versiones estables:

```bash
# Tag la versión actual
git tag -a v1.0.0 -m "Release v1.0.0: Sistema TechHire completo"
git push origin v1.0.0
```

En GitHub:
1. Ve a la pestaña "Releases"
2. Click en "Draft a new release"
3. Selecciona el tag `v1.0.0`
4. Título: "v1.0.0 - Primera Versión Estable"
5. Descripción de cambios
6. Publish release

## Paso 9: Agregar Badge al README

Agrega estos badges al inicio del README.md:

```markdown
![GitHub stars](https://img.shields.io/github/stars/TU_USUARIO/techhire-sistema-entrevistas?style=social)
![GitHub forks](https://img.shields.io/github/forks/TU_USUARIO/techhire-sistema-entrevistas?style=social)
![GitHub issues](https://img.shields.io/github/issues/TU_USUARIO/techhire-sistema-entrevistas)
![GitHub license](https://img.shields.io/github/license/TU_USUARIO/techhire-sistema-entrevistas)
```

## 🎉 ¡Listo!

Tu proyecto ahora está en GitHub. Comparte el enlace:

```
https://github.com/TU_USUARIO/techhire-sistema-entrevistas
```

## 📞 Soporte

Si tienes problemas:
- Revisa la [documentación oficial de Git](https://git-scm.com/doc)
- Consulta [GitHub Docs](https://docs.github.com)
- Abre un issue en el repositorio

---

**Recuerda**: Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub en todos los comandos y enlaces.
