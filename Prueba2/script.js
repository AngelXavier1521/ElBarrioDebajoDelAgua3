// ==========================================
// 1. DECLARACIÓN DE DATOS (UNA SOLA VEZ)
// ==========================================

const noticiasData = [
    { id: 1, t: "Niveles del Canal de la Compañía al 70%", img: "https://images.unsplash.com/photo-1545048702-79362596cdc9?w=400" },
    { id: 2, t: "Chimalhuacán inicia limpieza de cárcamos", img: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=400" },
    { id: 3, t: "Línea A: Retrasos por encharcamientos", img: "https://images.unsplash.com/photo-1510511459019-5dee997dd1db?w=400" },
    { id: 4, t: "Alerta en colonias bajas de Nezahualcóyotl", img: "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=400" },
    { id: 5, t: "Nuevas escenas AR disponibles", img: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=400" }
];

const quickTipsData = [
    "¡Emergencia! Llama al 911 o al número local de Protección Civil.",
    "Nunca intentes cruzar calles inundadas. El agua puede esconder peligros.",
    "Desconecta la luz y el gas de tu hogar si la inundación es inminente.",
    "Ten lista tu mochila de emergencia: agua, linterna, radio y documentos.",
    "Aléjate de cables eléctricos caídos. Pueden estar activos y ser letales.",
    "No toques el agua de la inundación; puede estar contaminada.",
    "Si debes evacuar, lleva solo lo esencial. Viaja ligero y rápido.",
    "Vigila el nivel del agua; sube más rápido de lo que crees.",
    "Ayuda a tus vecinos, especialmente a ancianos o con movilidad reducida.",
    "No consumas agua de grifo hasta que las autoridades confirmen que es segura."
];

const manualDetalle = {
    antes: [
        "Identificar y memorizar las rutas de evacuación más cercanas.",
        "Guardar documentos importantes y dinero en bolsas de plástico impermeables.",
        "Revisar el estado de los cimientos y techos antes de las lluvias.",
        "Mantener limpia la banqueta y las coladeras frente a casa.",
        "Tener una linterna, radio de pilas y pilas de repuesto a mano."
    ],
    durante: [
        "No intentar cruzar ríos o arroyos crecidos a pie o en vehículo.",
        "Desconectar la energía eléctrica y el gas inmediatamente.",
        "Si está en casa, subir a los pisos superiores.",
        "Evitar tocar postes o cables de electricidad caídos.",
        "Mantenerse informado a través de fuentes oficiales."
    ],
    despues: [
        "No regresar a casa hasta que las autoridades lo indiquen formalmente.",
        "Revisar la estructura de la vivienda en busca de daños graves.",
        "Beber solo agua embotellada y cocinar con agua segura.",
        "Usar botas de goma y guantes al limpiar lodo.",
        "Ventilar la casa para eliminar gases y humedad."
    ]
};

// ==========================================
// 2. VARIABLES DE CONTROL Y SWIPERS
// ==========================================
let newsSwiper, arSwiper;

// ==========================================
// 3. LÓGICA DE NAVEGACIÓN Y TABS
// ==========================================
function changeTab(tabId, element) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    element.classList.add('active');

    // Forzar actualización de Swipers al cambiar de pestaña
    if(tabId === 'ar-section' && arSwiper) arSwiper.update();
    if(tabId === 'inicio' && newsSwiper) newsSwiper.update();
}

// ==========================================
// 4. CLIMA (OPENWEATHER API)
// ==========================================
async function loadWeather() {
    // IMPORTANTE: Sustituye con tu API KEY real de OpenWeatherMap
    const API_KEY = "6543b591b6f007f32924159513063548"; 
    
    navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}&lang=es`);
            const data = await res.json();
            
            document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
            document.getElementById('location').innerText = data.name + ", MEX";
            document.getElementById('weather-desc').innerText = data.weather[0].description;
            document.getElementById('humidity').innerText = `${data.main.humidity}%`;
            document.getElementById('wind').innerText = `${data.wind.speed} km/h`;
            
            // Lógica de semáforo según el clima
            const s = document.getElementById('semaforo');
            const mainWeather = data.weather[0].main.toLowerCase();
            if(mainWeather.includes('rain')) {
                s.style.backgroundColor = '#ff4b2b'; // Rojo
                document.getElementById('semaforo-text').innerText = "SEMÁFORO: RIESGO ALTO";
            } else if(mainWeather.includes('cloud')) {
                s.style.backgroundColor = '#ffa500'; // Naranja
                document.getElementById('semaforo-text').innerText = "SEMÁFORO: RIESGO MEDIO";
            } else {
                s.style.backgroundColor = '#419D78'; // Verde
                document.getElementById('semaforo-text').innerText = "SEMÁFORO: RIESGO BAJO";
            }
        } catch(e) { 
            console.error("Error cargando clima:", e);
        }
    }, (error) => {
        console.warn("Geolocalización denegada.");
    });
}

// ==========================================
// 5. INICIALIZACIÓN DE COMPONENTES
// ==========================================
window.onload = () => {
    // Inyectar Noticias
    const newsWrapper = document.getElementById('news-wrapper');
    noticiasData.forEach(n => {
        newsWrapper.innerHTML += `
            <div class="swiper-slide">
                <div class="news-img-card" style="background-image:url('${n.img}')"></div>
                <p style="padding:10px 0; font-weight:bold; color:white;">${n.t}</p>
            </div>`;
    });
    newsSwiper = new Swiper(".newsSwiper", { 
        slidesPerView: 1.2, 
        spaceBetween: 15,
        autoplay: { delay: 10000 } 
    });

    // Inyectar Escenas AR (Efecto Tinder/Cards)
    const arWrapper = document.getElementById('ar-cards-wrapper');
    for(let i=1; i<=5; i++) {
        arWrapper.innerHTML += `
            <div class="swiper-slide">
                <div class="ar-card-native">
                    <div class="ar-icon">🕶️</div>
                    <h3>Escenario de Riesgo ${i}</h3>
                    <p>Visualización 3D del impacto hídrico en zonas urbanas.</p>
                    <button class="action-btn" style="margin-top:auto" onclick="window.location.href='ar_view.html'">VER EN RA</button>
                </div>
            </div>`;
    }
    arSwiper = new Swiper(".tinderSwiper", { 
        effect: "cards", 
        grabCursor: true,
        perSlideRotate: 2,
        perSlideOffset: 8
    });

    // Inyectar Manual
    manualDetalle.antes.forEach(t => document.getElementById('list-before').innerHTML += `<li>${t}</li>`);
    manualDetalle.durante.forEach(t => document.getElementById('list-during').innerHTML += `<li>${t}</li>`);
    manualDetalle.despues.forEach(t => document.getElementById('list-after').innerHTML += `<li>${t}</li>`);

    // Rotación de Quick Tips
    let tipIdx = 0;
    setInterval(() => {
        const tipEl = document.getElementById('current-quick-tip');
        tipEl.style.opacity = 0;
        setTimeout(() => {
            tipEl.innerText = quickTipsData[tipIdx];
            tipEl.style.opacity = 1;
            tipIdx = (tipIdx + 1) % quickTipsData.length;
        }, 500);
    }, 10000);

    loadWeather();
};