if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
    .then(reg => {
      console.log('Service Worker registrado:', reg);
    })
    .catch(err => {
      console.warn('Error al registrar Service Worker:', err);
    });
  });
} else {
  console.warn('Service Worker no soportado en este navegador.');
}

// Referencias a elementos del DOM
const openCameraBtn = document.getElementById('openCameraBtn');
const cameraContainer = document.getElementById('cameraContainer');
const video = document.getElementById('video');
const takePhotoBtn = document.getElementById('takePhoto');
const closeCameraBtn = document.getElementById('closeCameraBtn');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Referencias del carrusel
const carouselWrapper = document.getElementById('carouselWrapper');
const carouselContainer = document.getElementById('carouselContainer');
const emptyState = document.getElementById('emptyState');
const carouselControls = document.getElementById('carouselControls');
const carouselDots = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const photoCount = document.getElementById('photoCount');

let stream = null;
let photos = [];
let currentPhotoIndex = 0;

// Event listeners
openCameraBtn.addEventListener('click', openCamera);
takePhotoBtn.addEventListener('click', takePhoto);
closeCameraBtn.addEventListener('click', closeCamera);
prevBtn.addEventListener('click', () => navigateCarousel(-1));
nextBtn.addEventListener('click', () => navigateCarousel(1));

// Limpiar stream cuando el usuario cierra la página
window.addEventListener('beforeunload', () => {
    closeCamera();
});

// Cargar fotos guardadas al iniciar
window.addEventListener('load', () => {
    loadPhotosFromStorage();
});

async function openCamera() {
    try {
        const constraints = {
            video: {
                facingMode: { ideal: 'environment' },
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        };

        stream = await navigator.mediaDevices.getUserMedia(constraints);
        video.srcObject = stream;
        
        cameraContainer.classList.add('active');
        openCameraBtn.disabled = true;
        openCameraBtn.textContent = '🎥 Cámara Activa';
        
        console.log('Cámara abierta exitosamente');
    } catch (error) {
        console.error('Error al acceder a la cámara:', error);
        alert('No se pudo acceder a la cámara. Asegúrate de dar permisos.');
    }
}

function takePhoto() {
    if (!stream) {
        alert('Primero debes abrir la cámara');
        return;
    }

    // Ajustar canvas al tamaño del video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Dibujar el frame actual del video en el canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convertir a Data URL
    const imageDataURL = canvas.toDataURL('image/jpeg', 0.9);
    
    // Agregar foto al array
    const photo = {
        id: Date.now(),
        data: imageDataURL,
        timestamp: new Date().toLocaleString('es-ES')
    };
    
    photos.push(photo);
    savePhotosToStorage();
    updateCarousel();
    
    // Navegar a la última foto
    currentPhotoIndex = photos.length - 1;
    updateCarouselPosition();
    
    console.log('Foto capturada:', photo.id);
    
    // Mostrar feedback visual
    showCaptureFlash();
}

function showCaptureFlash() {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        z-index: 9999;
        pointer-events: none;
        animation: flash 0.3s ease-out;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flash {
            0% { opacity: 0.8; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.remove();
        style.remove();
    }, 300);
}

function closeCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;

        video.srcObject = null;
        cameraContainer.classList.remove('active');
        
        openCameraBtn.textContent = '🎥 Abrir Cámara';
        openCameraBtn.disabled = false;
        
        console.log('Cámara cerrada');
    }
}

function updateCarousel() {
    if (photos.length === 0) {
        emptyState.style.display = 'block';
        carouselWrapper.style.display = 'none';
        carouselControls.style.display = 'none';
        carouselDots.innerHTML = '';
        photoCount.textContent = '0';
        return;
    }

    emptyState.style.display = 'none';
    carouselWrapper.style.display = 'flex';
    carouselControls.style.display = 'flex';
    photoCount.textContent = photos.length;

    // Limpiar carrusel
    carouselWrapper.innerHTML = '';
    carouselDots.innerHTML = '';

    // Crear items del carrusel
    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        item.innerHTML = `
            <img src="${photo.data}" alt="Foto ${index + 1}">
            <div style="color: #666; font-size: 0.9rem;">${photo.timestamp}</div>
            <div class="carousel-item-actions">
                <button class="btn-download" onclick="downloadPhoto(${index})">💾 Descargar</button>
                <button class="btn-delete" onclick="deletePhoto(${index})">🗑️ Eliminar</button>
            </div>
        `;
        carouselWrapper.appendChild(item);

        // Crear dot
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (index === currentPhotoIndex) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            currentPhotoIndex = index;
            updateCarouselPosition();
        });
        carouselDots.appendChild(dot);
    });

    updateCarouselPosition();
}

function updateCarouselPosition() {
    const offset = -currentPhotoIndex * 100;
    carouselWrapper.style.transform = `translateX(${offset}%)`;

    // Actualizar dots
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPhotoIndex);
    });

    // Actualizar botones
    prevBtn.disabled = currentPhotoIndex === 0;
    nextBtn.disabled = currentPhotoIndex === photos.length - 1;
}

function navigateCarousel(direction) {
    const newIndex = currentPhotoIndex + direction;
    if (newIndex >= 0 && newIndex < photos.length) {
        currentPhotoIndex = newIndex;
        updateCarouselPosition();
    }
}

function deletePhoto(index) {
    if (confirm('¿Estás seguro de eliminar esta foto?')) {
        photos.splice(index, 1);
        
        // Ajustar índice actual
        if (currentPhotoIndex >= photos.length) {
            currentPhotoIndex = Math.max(0, photos.length - 1);
        }
        
        savePhotosToStorage();
        updateCarousel();
    }
}

function downloadPhoto(index) {
    const photo = photos[index];
    const link = document.createElement('a');
    link.href = photo.data;
    link.download = `foto-${photo.id}.jpg`;
    link.click();
    
    // Mostrar feedback
    const originalText = event.target.textContent;
    event.target.textContent = '✅ Descargado';
    setTimeout(() => {
        event.target.textContent = originalText;
    }, 2000);
}

function savePhotosToStorage() {
    try {
        localStorage.setItem('pwa-photos', JSON.stringify(photos));
        console.log('Fotos guardadas:', photos.length);
    } catch (error) {
        console.error('Error al guardar fotos:', error);
        if (error.name === 'QuotaExceededError') {
            alert('Espacio de almacenamiento lleno. Elimina algunas fotos.');
        }
    }
}

function loadPhotosFromStorage() {
    try {
        const savedPhotos = localStorage.getItem('pwa-photos');
        if (savedPhotos) {
            photos = JSON.parse(savedPhotos);
            console.log('Fotos cargadas:', photos.length);
            updateCarousel();
        }
    } catch (error) {
        console.error('Error al cargar fotos:', error);
    }
}