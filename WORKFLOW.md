# 🚀 Flujo de Trabajo EDUTECN - Documentación

## Estado Actual del Repositorio

✅ **Repositorio Local:** `C:\Users\mao\Downloads\EDUTECN\EDUTECN`
✅ **Rama Activa:** `diseno-johan`
✅ **Remote:** `https://github.com/Sebastian1499/EDUTECN.git`
ℹ️ **Usuario Git:** se configura localmente con los datos confirmados por el autor.

⚠️ `diseno-johan` no comparte historial con `main`. Antes de abrir un Pull Request,
hay que preparar una rama basada en `main` sin reescribir la rama existente.

---

## 📋 Extensiones Instaladas en VS Code

✅ **Git Graph** (mhutchie.git-graph) - Visualización gráfica de commits y ramas
✅ **GitHub Pull Requests and Issues** (github.vscode-pull-request-github) - Gestión de PRs desde VS Code
✅ **ES7+ React Snippets** (dsznajder.es7-react-js-snippets) - Autocompletado para React
✅ **Code Spell Checker** (streetsidesoftware.code-spell-checker) - Verificación de ortografía
✅ **Code Spell Checker - Spanish** (streetsidesoftware.code-spell-checker-spanish) - Diccionario español
✅ **Live Server** (ritwickdey.liveserver) - Extensión disponible; este proyecto usa Vite (`npm run dev`)
✅ **Prettier** (esbenp.prettier-vscode) - Formateador de código

---

## 🔄 Flujo de Trabajo Estándar

### 1️⃣ Antes de empezar (cada sesión)

```bash
# Asegurar que estamos en la rama correcta
git checkout diseno-johan

# Sincronizar con cambios remotos
git pull origin diseno-johan
```

### 2️⃣ Realizar cambios

```
1. Editar archivos en VS Code
2. AGREGAR COMENTARIOS CLAROS explicando qué cambia y por qué
3. Guardar archivos (Ctrl+S)
4. Ver cambios en la terminal: git diff
```

### 3️⃣ Hacer commit

```bash
# Ver cambios pendientes
git status

# Agregar cambios específicos (NO usar git add .)
git add src/components/NombreComponente.jsx src/index.css

# Commit con mensaje descriptivo
git commit -m "feat(ComponentName): descripción corta del cambio

- Punto 1 de lo que se cambió
- Punto 2 de lo que se cambió
- Punto 3 de lo que se cambió"
```

### 4️⃣ Hacer push a GitHub

```bash
# Primera vez en esta rama
git push -u origin diseno-johan

# Siguientes veces
git push
```

### 5️⃣ Crear Pull Request (en GitHub)

Antes de crear el PR, prepara una rama basada en `main` con los cambios revisados.

1. Ve a: https://github.com/Sebastian1499/EDUTECN
2. Click en "Pull requests" → "New pull request"
3. Compara: `main` ← la nueva rama basada en `main`
4. Agrega descripción de cambios
5. Click en "Create pull request"

### 6️⃣ Revisar y mergear (después de aprobación)

```bash
# En GitHub, después de revisar:
# 1. Click en "Merge pull request"
# 2. Confirma la fusión

# Localmente, actualizar main
git checkout main
git pull origin main
```

---

## 📝 Formato de Commits Recomendado

```
<tipo>(<alcance>): <descripción corta>

<descripción detallada>

Closes #<número_del_issue>
```

### Tipos válidos:
- `feat` - Nueva característica
- `fix` - Corrección de bug
- `docs` - Cambios en documentación
- `style` - Formato de código (sin lógica)
- `refactor` - Reorganización de código
- `perf` - Mejoras de rendimiento
- `test` - Agregar tests

### Ejemplos:
```
feat(Navbar): agregar menú responsive

- Implementar hamburguesa en móviles
- Ajustar breakpoints para tablet
- Mejorar accesibilidad WCAG AA

Closes #15
```

---

## 🔧 Comandos Útiles

```bash
# Ver estado actual
git status

# Ver cambios antes de hacer commit
git diff

# Ver últimos commits
git log --oneline -n 10

# Cambiar a otra rama
git checkout nombre-rama

# Crear y cambiar a nueva rama
git checkout -b feature/nombre

# Ver todas las ramas
git branch -a

# Deshacer último commit (sin perder cambios)
git reset --soft HEAD~1

# Ver diferencias entre ramas
git diff main diseno-johan

# Eliminar rama local
git branch -d nombre-rama

# Ver remote configurado
git remote -v

# Actualizar rama con cambios de main (rebase)
git rebase main
```

---

## 📂 Estructura del Proyecto

```
EDUTECN/
├── src/
│   ├── components/     # Componentes React
│   ├── pages/         # Páginas principales
│   ├── layouts/       # Layouts compartidos
│   ├── data/          # Datos estáticos
│   ├── assets/        # Imágenes y recursos
│   └── index.css      # Estilos globales
├── public/            # Archivos públicos
├── .github/           # Configuración de GitHub (workflows)
├── package.json       # Dependencias del proyecto
├── vite.config.js     # Configuración de Vite
└── README.md          # Documentación
```

---

## 🚀 Próximos Pasos

1. ✅ Repositorio configurado y rama `diseno-johan` creada
2. ✅ Extensiones de VS Code instaladas
3. ⏳ Listo para recibir cambios específicos
4. ⏳ Hacer PR y revisar cambios
5. ⏳ Mergear a `main` cuando esté aprobado

---

## 📌 Recordatorios Importantes

- **Nunca commits directamente a `main`** - siempre en rama de trabajo
- **Agregar comentarios claros** en el código explicando cambios
- **Hacer commits pequeños** - un cambio lógico por commit
- **Escribir mensajes descriptivos** - facilita el historial
- **Revisar cambios antes de hacer push** - usa `git diff`
- **Sincronizar regularmente** - `git pull` antes de trabajar

---

**Creado:** 2026-12-01
**Versión:** 1.0
**Estado:** ✅ Listo para trabajar
