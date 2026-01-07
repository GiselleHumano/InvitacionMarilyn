/***********************************************************
 * 1. CUENTA REGRESIVA
 ***********************************************************/
const weddingDate = new Date("Feb 14, 2026 18:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    const timerElement = document.getElementById("countdown");

    if (distance < 0) {
        if (timerElement) timerElement.innerHTML = "¡YA NOS CASAMOS!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const formatNumber = (num) => (num < 10 ? "0" + num : num);

    if(document.getElementById("days")) {
        document.getElementById("days").innerHTML = formatNumber(days);
        document.getElementById("hours").innerHTML = formatNumber(hours);
        document.getElementById("minutes").innerHTML = formatNumber(minutes);
        document.getElementById("seconds").innerHTML = formatNumber(seconds);
    }
}
setInterval(updateCountdown, 1000);

/***********************************************************
 * 2. CARRUSEL DE FONDO (HERO)
 ***********************************************************/
const slides = document.querySelectorAll('.bg-slide');
let currentSlide = 0;

function changeBackgroundSlide() {
    if (slides.length > 1) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
}
if (slides.length > 1) setInterval(changeBackgroundSlide, 5000);

/***********************************************************
 * 3. INICIALIZACIÓN (MÚSICA Y SWIPER)
 ***********************************************************/
window.onload = function () {
    if (document.querySelector('.mySwiper')) {
        new Swiper('.mySwiper', {
            loop: true,
            autoplay: { delay: 2000 },
            speed: 1000,
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            breakpoints: { 768: { slidesPerView: 3 } }
        });
    }

    const modal = document.getElementById('welcome-modal');
    const music = document.getElementById('bg-music');
    const btnMusic = document.getElementById('btn-with-music');
    const btnNoMusic = document.getElementById('btn-without-music');
    const musicToggle = document.getElementById('music-toggle');
    const musicIcon = document.getElementById('music-icon');

    if (modal && music) {
        // Opción con música
        btnMusic.onclick = () => { 
            music.play(); 
            modal.style.display = 'none'; 
        };

        // Opción SIN música (CORREGIDO)
        btnNoMusic.onclick = () => { 
            music.pause(); 
            music.currentTime = 0; 
            if(musicIcon) musicIcon.textContent = '🔇';
            modal.style.display = 'none'; 
        };
        
        if(musicToggle) {
            musicToggle.onclick = () => {
                if (music.paused) {
                    music.play();
                    musicIcon.textContent = '🔊';
                } else {
                    music.pause();
                    musicIcon.textContent = '🔇';
                }
            };
        }
    }
};
/***********************************************************
 * 4. FUNCIONES DE MAPA
 ***********************************************************/
function openMapModal(tipo) {
    const modal = document.getElementById('map-modal');
    const iframe = document.getElementById('map-iframe');
    const title = document.getElementById('modal-map-title');
    const linkApp = document.getElementById('btn-google-maps');

    const ubicaciones = {
        'iglesia': {
            titulo: 'Parroquia María Auxiliadora',
            iframeUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4572.113312890215!2d-57.44360342374348!3d-23.406128255909366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94669d78e48c4679%3A0x328ef6d06a9740bf!2sParroquia%20Mar%C3%ADa%20Auxiliadora%20y%20San%20Jos%C3%A9!5e1!3m2!1ses-419!2sar!4v1767768433625!5m2!1ses-419!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"', 
            googleMapsApp: 'https://maps.app.goo.gl/jboEhFeFDk1S8BpE7'
        },
        'salon': {
            titulo: 'Salón La Gracia',
            iframeUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4571.818339077346!2d-57.436945123743165!3d-23.414666356221044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94669d00547ff3b3%3A0xfec3430d5647cb56!2sSalon%20de%20Eventos%20%22La%20Gracia%22!5e1!3m2!1ses-419!2sar!4v1767768400277!5m2!1ses-419!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"', 
            googleMapsApp: 'https://maps.app.goo.gl/RWFnKnBp8Bn4s6gdA'
        }
    };

    const data = ubicaciones[tipo];

    if (data && modal) {
        title.innerText = data.titulo;
        iframe.src = data.iframeUrl;
        linkApp.href = data.googleMapsApp;
        modal.style.display = 'flex';
    }
}

function closeMapModal() {
    const modal = document.getElementById('map-modal');
    const iframe = document.getElementById('map-iframe');
    if (modal) modal.style.display = 'none';
    if (iframe) iframe.src = "";
}

/***********************************************************
 * 5. FUNCIONES DE REGALOS (DAR REGALO)
 ***********************************************************/
function openGiftModal() {
    const giftModal = document.getElementById('gift-modal');
    if (giftModal) {
        giftModal.style.display = 'flex';
    }
}

function closeGiftModal() {
    const giftModal = document.getElementById('gift-modal');
    if (giftModal) {
        giftModal.style.display = 'none';
    }
}

// Función para copiar datos dentro del modal de regalos
function copyData(elementId, btnId) {
    const textElement = document.getElementById(elementId);
    const btnSpan = document.getElementById(btnId);

    if (textElement && btnSpan) {
        const textToCopy = textElement.innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            const originalText = btnSpan.innerText;
            btnSpan.innerText = "¡COPIADO! ✅";
            setTimeout(() => { btnSpan.innerText = originalText; }, 2000);
        });
    }
}

/***********************************************************
 * 6. CIERRE GLOBAL DE MODALES
 ***********************************************************/
// Esta es la ÚNICA función window.onclick que debe existir
window.onclick = function(event) {
    const mapModal = document.getElementById('map-modal');
    const giftModal = document.getElementById('gift-modal');
    
    // Si toca el fondo oscuro de cualquier modal, se cierra
    if (event.target == mapModal) {
        closeMapModal();
    }
    if (event.target == giftModal) {
        closeGiftModal();
    }
}