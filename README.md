# D&D 5e Dynamic Sheet Generator

Una aplicación web interactiva para crear y gestionar fichas de personajes de D&D 5e en español.

## � Características

- **Generador de Fichas Dinámicas**: Crea personajes D&D 5e completamente funcionales
- **Sistema de Pestañas**: Navegación entre General, Estadísticas, Combate, Hechizos, Inventario y Biografía
- **Cálculos Automáticos**: Modificadores, bonificaciones de competencia y estadísticas derivadas
- **Gestión de Hechizos**: Base de datos con ~30 hechizos SRD
- **Inventario Dinámico**: Control de peso y carga
- **Exportación a PDF**: Genera PDFs descargables
- **Guardado/Carga**: Persiste tus personajes en archivos JSON
- **Gráfico Radar**: Visualiza el balance de atributos

## � Instalación

### Opción 1: Abrir directamente (Recomendado)
```bash
# Simplemente abre index.html en tu navegador
# No necesita instalación, servidor ni dependencias
```

### Opción 2: Con servidor local (Python)
```bash
cd c:\Users\Usuario\Desktop\DnDDinamicSheet
python -m http.server 8000
# Luego abre: http://localhost:8000
```

### Opción 3: Con Node.js
```bash
cd c:\Users\Usuario\Desktop\DnDDinamicSheet
npx http-server
```

## � Cómo Usar

### Crear un Personaje
1. **General**: Completa nombre, clase, raza, nivel
2. **Estadísticas**: Ajusta los 6 atributos (FUE, DES, CON, INT, SAB, CAR)
3. **Combate**: Configura CA, HP, iniciativa y ataques
4. **Hechizos**: Añade hechizos desde la librería
5. **Inventario**: Agrega equipo y gestiona peso
6. **Biografía**: Escribe trasfondo e historia

### Guardar y Cargar
- **Guardar** (botón verde): Descarga tu personaje en JSON
- **Cargar** (botón azul): Carga un JSON guardado
- **PDF** (botón naranja): Genera un PDF para imprimir
- **Nuevo** (botón rojo): Reinicia la ficha

## 📁 Estructura

```
DnDDinamicSheet/
├── index.html              # Página principal
├── README.md               # Este archivo
├── LICENSE                 # Licencia MIT
├── package.json            # Metadatos
├── .gitignore             # Config Git
│
├── src/
│   ├── css/
│   │   └── styles.css     # Estilos
│   └── js/
│       ├── data.js        # Base de datos
│       ├── state.js       # Estado
│       ├── utils.js       # Utilidades
│       ├── ui.js          # Interfaz
│       ├── combat.js      # Combate
│       ├── spells.js      # Hechizos
│       ├── inventory.js   # Inventario
│       ├── chart.js       # Gráficos
│       └── export.js      # Guardar/Cargar
│
└── assets/                # Recursos
```

## 🛠️ Tecnologías

- **HTML5** - Estructura
- **CSS3 + Tailwind** - Estilos
- **JavaScript Vanilla** - Lógica
- **Chart.js** - Gráficos
- **html2pdf.js** - PDF
- **Font Awesome 6** - Iconos

## 📚 Contenido

### Razas: 18 opciones
Humano, Elfo (variantes), Enano (variantes), Mediano (variantes), Dracónido, Gnomo (variantes), Semielfo, Semiorco, Tiefling

### Clases: 12 opciones
Bárbaro, Bardo, Clérigo, Druida, Guerrero, Monje, Paladín, Explorador, Pícaro, Hechicero, Brujo, Mago

### Sistema
- Cálculo automático de modificadores
- 18 habilidades
- Bonificación de competencia
- Gestión de HP
- Tiros de salvación
- ~30 hechizos

## 🎨 Personalización

### Cambiar Colores
En `src/css/styles.css`:
```css
:root {
    --paper-bg: #f5e6d3;        /* Fondo */
    --paper-dark: #d4a574;      /* Oscuro */
    --ink-red: #8b0000;         /* Rojo */
    --ink-black: #1a1a1a;       /* Negro */
}
```

### Agregar Hechizos
En `src/js/data.js`:
```javascript
SPELL_DB.push({ name: "Tu Hechizo", level: 1, desc: "Descripción" });
```

### Agregar Razas/Clases
En `src/js/data.js`:
```javascript
RACES.push("Tu Raza");
CLASSES.push("Tu Clase");
```

## � Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Internet (para CDN de librerías)
- Opcionalmente: Python 3 o Node.js para servidor local

## 🐛 Solución de Problemas

### "La aplicación no carga"
- Asegúrate de usar un navegador moderno
- Abre la consola (F12) para ver errores

### "Los datos no se guardan"
- Usa el botón "Guardar" para descargar JSON
- Los datos JSON se guardan en tu computadora

### "Las imágenes/fuentes no se muestran"
- Abre desde un servidor local, no desde archivo://
- Usa: `python -m http.server 8000`

## 📄 Licencia

MIT - Consulta archivo LICENSE

## � Información Importante

- D&D 5e es propiedad de Wizards of the Coast LLC
- Este proyecto usa datos del SRD (Systems Reference Document)
- No es oficial de D&D
- Contenido oficial: https://www.dndbeyond.com/

## ✅ Navegadores Soportados

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

---

**¡Que comience la aventura!** 🐉✨
