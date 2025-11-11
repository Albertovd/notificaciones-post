# 📸 PWA Cámara con Carrusel

Progressive Web Application para capturar fotos y visualizarlas en un carrusel interactivo.

## ✨ Características

- 📷 **Captura de Fotos**: Acceso a la cámara del dispositivo (frontal/trasera)
- 🖼️ **Carrusel Interactivo**: Visualiza todas tus fotos capturadas
- 💾 **Almacenamiento Local**: Las fotos se guardan en localStorage
- ⬇️ **Descarga de Fotos**: Descarga cada foto individualmente
- 🗑️ **Eliminar Fotos**: Gestiona tu galería eliminando fotos
- 📱 **Diseño Mobile First**: Optimizado para dispositivos móviles
- 🔌 **Funciona Offline**: Gracias al Service Worker
- 🎨 **Interfaz Moderna**: Diseño con gradientes y animaciones suaves

## 🚀 Cómo usar

### Opción 1: Servidor Local Simple

```bash
# Con Python 3
python3 -m http.server 8000

# Con Python 2
python -m SimpleHTTPServer 8000

# Con Node.js (si tienes http-server instalado)
npx http-server -p 8000
```

Luego abre: `http://localhost:8000`

### Opción 2: Live Server de VS Code

1. Instala la extensión "Live Server"
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

## 📋 Requisitos

- Navegador moderno con soporte para:
  - Service Workers
  - getUserMedia API
  - Canvas API
  - LocalStorage

## 🎯 Funcionalidades Implementadas

### 1. Gestión de Cámara
- ✅ Acceso a la cámara del dispositivo
- ✅ Preferencia por cámara trasera en móviles
- ✅ Cierre y liberación de recursos
- ✅ Manejo de errores y permisos

### 2. Captura y Almacenamiento
- ✅ Captura de fotos en alta calidad
- ✅ Conversión a formato JPEG
- ✅ Almacenamiento persistente en localStorage
- ✅ Timestamps de cada foto

### 3. Carrusel de Imágenes
- ✅ Navegación por flechas
- ✅ Navegación por dots
- ✅ Animaciones suaves
- ✅ Contador de fotos
- ✅ Estado vacío personalizado

### 4. Gestión de Fotos
- ✅ Descarga individual de fotos
- ✅ Eliminación con confirmación
- ✅ Feedback visual de acciones

### 5. PWA Features
- ✅ Service Worker para caché
- ✅ Manifest.json configurado
- ✅ Iconos de aplicación
- ✅ Funcionalidad offline
- ✅ Instalable en dispositivos

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Gradientes, animaciones, flexbox
- **JavaScript ES6+**: Async/await, arrow functions, destructuring
- **Web APIs**:
  - MediaDevices API (getUserMedia)
  - Canvas API
  - Service Worker API
  - Cache API
  - LocalStorage API

## 📱 Instalación como PWA

### En Android (Chrome):
1. Abre la aplicación en Chrome
2. Toca el menú (⋮) → "Agregar a pantalla de inicio"
3. La app se instalará como una aplicación nativa

### En iOS (Safari):
1. Abre la aplicación en Safari
2. Toca el botón "Compartir" (⬆️)
3. Selecciona "Agregar a pantalla de inicio"

### En Desktop (Chrome/Edge):
1. Busca el ícono de instalación en la barra de direcciones (+)
2. Click en "Instalar"

## 🔧 Estructura del Proyecto

```
/pwa-camara
├── index.html          # Estructura HTML y estilos
├── app.js              # Lógica de la aplicación
├── sw.js               # Service Worker
├── manifest.json       # Configuración PWA
├── icon-192.png        # Icono 192x192
├── icon-512.png        # Icono 512x512
└── README.md           # Documentación
```

## 💡 Conceptos Aprendidos

1. **Progressive Web Apps (PWA)**
   - Service Workers
   - Cache API
   - Web App Manifest

2. **Media Capture**
   - getUserMedia API
   - MediaStream handling
   - Constraints y configuración

3. **Canvas API**
   - Captura de frames de video
   - Conversión a imágenes
   - Data URLs

4. **Responsive Design**
   - Mobile First approach
   - CSS Flexbox
   - Media queries

5. **User Experience**
   - Feedback visual
   - Animaciones suaves
   - Estados de carga

## 🐛 Resolución de Problemas

### La cámara no se abre
- Verifica permisos del navegador
- Asegúrate de usar HTTPS o localhost
- Prueba en un navegador compatible

### Las fotos no se guardan
- Verifica espacio en localStorage
- Abre la consola para ver errores
- Prueba limpiar el localStorage

### El Service Worker no se registra
- Verifica que uses HTTPS o localhost
- Revisa la consola del navegador
- Prueba actualizar (Ctrl+Shift+R)

## 📚 Recursos Adicionales

- [MDN - Progressive Web Apps](https://developer.mozilla.org/es/docs/Web/Progressive_web_apps)
- [MDN - MediaDevices API](https://developer.mozilla.org/es/docs/Web/API/MediaDevices)
- [MDN - Service Worker API](https://developer.mozilla.org/es/docs/Web/API/Service_Worker_API)

## 👨‍💻 Autor

Práctica de Desarrollo de Software - PWA con Cámara

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.
