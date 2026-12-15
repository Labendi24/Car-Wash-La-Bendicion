// =========================================
// SERVICIOS INDEPENDIENTES POR TIPO DE VEHÍCULO
// =========================================
const SERVICES_BY_VEHICLE = {
  yaris: [
    {
      id: 'yaris-exterior',
      title: 'Detallado por Fuera',
      duration: '20 min',
      price: 25,
      description: 'Limpieza exterior con jabón con ultra cera.',
      featured: false,
      ctaText: 'Agendar Detallado por Fuera',
      features: [
        'Lavado con agua a presión',
        'Jabón con ultra cera en carrocería y llantas',
        'Secado con paños de microfibra',
        'Productos aplicados en vidrios y llantas',
        'Aroma a preferencia'
      ]
    },
    {
      id: 'yaris-interior',
      title: 'Full Detallado por Adentro',
      duration: '20 min',
      price: 25,
      description: 'Detallado completo en cada superficie interior.',
      featured: false,
      ctaText: 'Agendar Detallado por Adentro',
      features: [
        'Aspirado de asientos y alfombras',
        'Lavado en alfombras de cuero',
        'Aplicación de productos en vidrios y plásticos',
        'Aroma de preferencia',
        'Alfombras tipo piecitos'
      ]
    },
    {
      id: 'yaris-completo',
      title: 'Servicio Completo',
      duration: '30 min',
      price: 35,
      description: 'Lavado completo con detalle en interior y exterior.',
      featured: true,
      ctaText: 'Agendar Servicio Completo',
      features: [
        'Todo lo incluido en Detallado por Dentro y Fuera',
        'Detallado de partes negras',
        'Toalla especial para pintura',
        'Alfombras tipo piecitos',
        'Aroma a preferencia'
      ]
    }
  ],

  rav4: [
    {
      id: 'rav4-exterior',
      title: 'Detallado por Fuera',
      duration: '25 min',
      price: 25,
      description: 'Limpieza exterior con jabón con ultra cera.',
      featured: false,
      ctaText: 'Agendar Detallado por Fuera',
      features: [
        'Lavado con agua a presión',
        'Jabón con ultra cera en carrocería y llantas',
        'Secado con paños de microfibra',
        'Productos aplicados en vidrios y llantas',
        'Aroma a preferencia'
      ]
    },
    {
      id: 'rav4-interior',
      title: 'Full Detallado por Adentro',
      duration: '25 min',
      price: 25,
      description: 'Detallado completo en cada superficie interior.',
      featured: false,
      ctaText: 'Agendar Detallado por Adentro',
      features: [
        'Aspirado de asientos y alfombras',
        'Lavado en alfombras de cuero',
        'Aplicación de productos en vidrios y plásticos',
        'Aroma de preferencia',
        'Alfombras tipo piecitos'
      ]
    },
    {
      id: 'rav4-completo',
      title: 'Servicio Completo',
      duration: '35 min',
      price: 40,
      description: 'Lavado completo con detalle en interior y exterior.',
      featured: true,
      ctaText: 'Agendar Servicio Completo',
      features: [
        'Todo lo incluido en Detallado por Dentro y Fuera',
        'Detallado de partes negras',
        'Toalla especial para pintura',
        'Alfombras tipo piecitos',
        'Aroma a preferencia'
      ]
    }
  ],

  hilux: [
    {
      id: 'hilux-exterior',
      title: 'Detallado por Fuera',
      duration: '25 min',
      price: 25,
      description: 'Limpieza exterior con jabón con ultra cera.',
      featured: false,
      ctaText: 'Agendar Detallado por Fuera',
      features: [
        'Lavado con agua a presión',
        'Limpieza de cabina y palangana',
        'Jabón con ultra cera en carrocería y llantas',
        'Secado con paños de microfibra',
        'Productos aplicados en vidrios y llantas',
        'Aroma a preferencia'
      ]
    },
    {
      id: 'hilux-interior',
      title: 'Full Detallado por Adentro',
      duration: '25 min',
      price: 25,
      description: 'Detallado completo en cada superficie interior.',
      featured: false,
      ctaText: 'Agendar Detallado por Adentro',
      features: [
        'Aspirado de asientos y alfombras',
        'Lavado en alfombras de cuero',
        'Aplicación de productos en vidrios y plásticos',
        'Aroma de preferencia',
        'Alfombras tipo piecitos'
      ]
    },
    {
      id: 'hilux-completo',
      title: 'Servicio Completo',
      duration: '45 min',
      price: 45,
      description: 'Lavado completo con detalle en interior y exterior.',
      featured: true,
      ctaText: 'Agendar Servicio Completo',
      features: [
        'Todo lo incluido en Detallado por Dentro y Fuera',
        'Detallado de partes negras',
        'Toalla especial para pintura',
        'Alfombras tipo piecitos',
        'Aroma a preferencia'
      ]
    }
  ],

   motos: [
    {
      id: 'motos-detallado',
      title: 'Full Detallado de Motocicletas',
      duration: '20 min',
      price: 20,
      description: 'Detallado completo de la moto, incluyendo limpieza de llantas y partes metálicas.',
      featured: true,
      ctaText: 'Agendar Full Detallado',
      features: [
        'Lavado con agua a presión',
        'Limpieza guardabarros y partes metálicas',
        'Jabón con ultra cera',
        'Secado con paños de microfibra',
        'Productos Premiun aplicados en vidrios,llantas y partes metálicas',
        'Detallado de partes plásticas y cromadas'
      ]
    },

    {
      id: 'cuatri-detallado',
      title: 'Full Detallado de Cuatrimotos',
      duration: '20 min',
      price: 20,
      description: 'Detallado completo de la Cuatrimoto, incluyendo limpieza de llantas y partes metálicas.',
      featured: false,
      ctaText: 'Agendar Full Detallado de Cuatrimotos',
      features: [
        'Lavado con agua a presión',
        'Limpieza guardabarros y partes metálicas',
        'Jabón con ultra cera',
        'Secado con paños de microfibra',
        'Productos Premiun aplicados en vidrios,llantas y partes metálicas',
        'Detallado de partes plásticas y cromadas'
      ]
    },

    {
      id: 'atv-detallado',
      title: 'Full Detallado de ATV',
      duration: '20 min',
      price: 25,
      description: 'Detallado completo de ATV, incluyendo limpieza de llantas y partes metálicas.',
      featured: false,
      ctaText: 'Agendar Full Detallado de ATV',
      features: [
        'Lavado con agua a presión',
        'Limpieza guardabarros y partes metálicas',
        'Jabón con ultra cera',
        'Secado con paños de microfibra',
        'Productos Premiun aplicados en vidrios,llantas y partes metálicas',
        'Detallado de partes plásticas y cromadas'
      ]
    },
  ],

   otros: [
    {
      id: 'Cisternas-lavado',
      title: 'Full lavado de cisternas',
      duration: '20 min',
      price: 15,
      description: 'Lavado completo (Parte exterior e interior) de cisternas.',
      featured: false,
      ctaText: 'Agendar Lavadado de Cisternas',
      features: [
        'Lavado con agua a presión',
        'Lavado con articulos de limpieza y desinfección',
        'Jabón y cloro'
      ]
    },

    {
      id: 'botas-lavado',
      title: 'Full Lavado de Botas',
      duration: '10 min',
      price: 20,
      description: 'Lavado completo de botas de Motocross, incluyendo secado por dentro y fuera',
      featured: false,
      ctaText: 'Agendar Full lavado de Botas',
      features: [
        'Lavado con agua a presión',
        'Desinfección y secado por dentro y fuera',
        'limpieza de suela y partes de la bota con desengrasante',
        'aplicacion de productos de limpieza y desinfección',
        'Aroma anti malos olores'
      ]
    },

    {
      id: 'lavado-etc',
      title: 'Servicio a tus necesidades',
      duration: 'Consultar tiempo estimado',
      price: 0,
      description: 'Lavado completo de cualquier cosa que se te ocurra pregunta sin compromiso',
      featured: true,
      ctaText: 'Agendar Full Lavado',
      features: [
        'Lavado con agua a presión',
        'Jabon y productos de limpieza',
        'Aspirado y Secado'
      ]
    },
  ]
};



const VEHICLE_LABELS = {
  yaris: 'Toyota Yaris',
  rav4: 'Toyota Rav 4',
  hilux: 'Toyota Hilux',
  motos: 'Motos',
  otros: 'Otros'
};

const BRANCHES_DATA = [
  {
    name: 'CAR WASH LA BENDI - Sede Zona Central',
    address: '6TA AV Y 9NA CALLE S.V.P',
    hoursText: 'Lunes a Domingo: 09:00 AM - 06:00 PM',
    openHour: 9,
    closeHour: 18,
    amenities: 'Zona de descanso y áreas sombreadas',
    coords: '6TA AV Y 9NA CALLE · S.V.P',
    image: 'sucursal-central.jpg',
    mapsUrl: 'https://maps.google.com/?q=14.5995,-90.5142',
    wazeUrl: 'https://waze.com/ul?ll=14.5995,-90.5142&navigate=yes'
  }
];

// Número de WhatsApp del negocio (cámbialo por tu número real con código de país)
const WHATSAPP_NUMBER = '50200000000';

let currentVehicle = 'yaris';

// =========================================
// INICIALIZACIÓN
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initVehicleSelector();
  renderServices(currentVehicle);
  initGalleryRail();
  initBranches();
  initBookingModal();
});

// =========================================
// CAMBIO DE TEMA (OSCURO / CLARO)
// =========================================
function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('carwash_theme') || 'dark';

  html.setAttribute('data-theme', savedTheme);

  toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('carwash_theme', next);
  });
}

// =========================================
// MENÚ MÓVIL
// =========================================
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// =========================================
// RENDERIZADO DINÁMICO DE SERVICIOS POR VEHÍCULO
// =========================================
function initVehicleSelector() {
  const buttons = document.querySelectorAll('.vehicle-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      currentVehicle = btn.dataset.vehicle;
      renderServices(currentVehicle);
    });
  });
}

function renderServices(vehicleType) {
  const grid = document.getElementById('servicesGrid');
  const services = SERVICES_BY_VEHICLE[vehicleType] || [];

  grid.innerHTML = services
    .map((service) => {
      const featuresHtml = service.features.map((item) => `<li>${item}</li>`).join('');
      const ribbonHtml = service.featured ? `<div class="popular-ribbon">MÁS SOLICITADO</div>` : '';
      const btnClass = service.featured ? 'btn-primary' : 'btn-outline';

      return `
        <article class="service-card ${service.featured ? 'featured' : ''}">
          ${ribbonHtml}
          <div class="service-top">
            <span class="service-duration">${service.duration}</span>
            <h3>${service.title}</h3>
            <p class="service-desc">${service.description}</p>
          </div>
          <div class="service-price">
            <span class="currency">Q</span>
            <span class="price-amount">${service.price}</span>
            <span class="price-note">Quetzales</span>
          </div>
          <ul class="service-features">
            ${featuresHtml}
          </ul>
          <button
            class="btn ${btnClass} btn-full open-booking"
            data-service-id="${service.id}"
          >
            ${service.ctaText}
          </button>
        </article>
      `;
    })
    .join('');
}

// =========================================
// SUCURSALES INTERACTIVAS Y HORARIO EN VIVO
// =========================================
function initBranches() {
  const tabs = document.querySelectorAll('.branch-tab');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderBranch(Number(tab.dataset.branch));
    });
  });

  renderBranch(0);
}

function renderBranch(index) {
  const branch = BRANCHES_DATA[index];
  if (!branch) return;

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= branch.openHour && currentHour < branch.closeHour;

  const statusBadge = document.getElementById('branchStatus');
  if (statusBadge) {
    statusBadge.textContent = isOpen ? '● Abierto Ahora' : '● Cerrado en este momento';
    statusBadge.className = `status-badge ${isOpen ? 'open' : 'closed'}`;
  }

  const zoneEl = document.getElementById('branchZone');
  if (zoneEl && branch.zone) zoneEl.textContent = branch.zone;

  const phoneEl = document.getElementById('branchPhone');
  if (phoneEl && branch.phone) phoneEl.textContent = branch.phone;

  document.getElementById('branchName').textContent = branch.name;
  document.getElementById('branchAddress').textContent = branch.address;
  document.getElementById('branchHours').textContent = branch.hoursText;
  document.getElementById('branchAmenities').textContent = branch.amenities;
  document.getElementById('branchCoords').textContent = branch.coords;
  document.getElementById('mapsLink').href = branch.mapsUrl;
  document.getElementById('wazeLink').href = branch.wazeUrl;

  const branchImg = document.getElementById('branchImage');
  branchImg.src = branch.image;
  branchImg.alt = `Fachada ${branch.name}`;
}

// =========================================
// MODAL DE RESERVA POR WHATSAPP
// =========================================
function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const modalCard = modal.querySelector('.modal-card');
  const closeBtn = document.getElementById('closeModal');
  const vehicleSelect = document.getElementById('vehicleSelect');
  const serviceSelect = document.getElementById('serviceSelect');
  const form = document.getElementById('bookingForm');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-booking');
    if (!trigger) return;

    vehicleSelect.value = currentVehicle;
    populateModalServices(currentVehicle, trigger.dataset.serviceId);
    updateModalTotal();

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');

    // Bloquea el scroll de la página de fondo y asegura que el modal inicie arriba
    document.body.style.overflow = 'hidden';
    if (modalCard) modalCard.scrollTop = 0;
  });

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');

    // Devuelve el scroll normal a la página de fondo
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  vehicleSelect.addEventListener('change', () => {
    populateModalServices(vehicleSelect.value);
    updateModalTotal();
  });

  serviceSelect.addEventListener('change', updateModalTotal);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('clientName').value.trim();
    const vehicle = vehicleSelect.value;
    const selectedService = getSelectedServiceObj(vehicle, serviceSelect.value);
    const branch = document.getElementById('branchSelect').value;
    const dateRaw = document.getElementById('bookingDate').value;

    const formattedDate = dateRaw
      ? new Date(dateRaw).toLocaleString('es-ES', {
          dateStyle: 'medium',
          timeStyle: 'short'
        })
      : 'Por confirmar';

    const message =
      `Hola *CAR WASH LA BENDI*, quiero agendar una cita:\n\n` +
      `• *Cliente:* ${name}\n` +
      `• *Vehículo:* ${VEHICLE_LABELS[vehicle]}\n` +
      `• *Servicio:* ${selectedService.title}\n` +
      `• *Sucursal:* ${branch}\n` +
      `• *Fecha/Hora:* ${formattedDate}\n` +
      `• *Total Estimado:* Q${selectedService.price} Quetzales`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener');
    closeModal();
  });
}

function populateModalServices(vehicleType, preselectedId = null) {
  const serviceSelect = document.getElementById('serviceSelect');
  const services = SERVICES_BY_VEHICLE[vehicleType] || [];

  serviceSelect.innerHTML = services
    .map((s) => `<option value="${s.id}">${s.title} (Q${s.price})</option>`)
    .join('');

  if (preselectedId && services.some((s) => s.id === preselectedId)) {
    serviceSelect.value = preselectedId;
  } else {
    const featured = services.find((s) => s.featured) || services[0];
    if (featured) serviceSelect.value = featured.id;
  }
}

function getSelectedServiceObj(vehicleType, serviceId) {
  const services = SERVICES_BY_VEHICLE[vehicleType] || [];
  return services.find((s) => s.id === serviceId) || services[0];
}

function updateModalTotal() {
  const vehicle = document.getElementById('vehicleSelect').value;
  const serviceId = document.getElementById('serviceSelect').value;
  const service = getSelectedServiceObj(vehicle, serviceId);

  if (service) {
    document.getElementById('modalTotal').textContent = `Q${service.price} Quetzales`;
  }
}


// =========================================
// RIEL INFINITO DE GALERÍA Y VISOR AMPLIADO
// =========================================
const GALLERY_IMAGES = [
  {
    src: 'galeria/ktmmilo.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/ktmkano2.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/ktmkano1.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/ktmbrus.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/huskypegaloco.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carromario.jpeg',
    title: 'Nisan',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carrorojo.jpeg',
    title: 'Mitsubishi',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carrogordo.jpeg',
    title: 'Nisan Np',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carro22r.jpeg',
    title: 'Toyota',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carrohonda.jpeg',
    title: 'Honda',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/carrohilux.jpeg',
    title: 'Hilux',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/cuatris.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motoalex.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motoandre.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motoandre2.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motocarrera.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motodanilo.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motodanilo2.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  },

  {
    src: 'galeria/motogordo.jpeg',
    title: 'Moto',
    service: 'Servicio Completo'
  }
  
];

function initGalleryRail() {
  const rail = document.getElementById('galleryRail');
  if (!rail || GALLERY_IMAGES.length === 0) return;

  const createCardsHtml = () =>
    GALLERY_IMAGES.map(
      (item, index) => `
        <article class="rail-card" data-gallery-index="${index}">
          <img src="${item.src}" alt="${item.title} - ${item.service}" loading="lazy" />
          <div class="rail-badge">
            <strong>${item.title}</strong>
            <span>${item.service}</span>
          </div>
        </article>
      `
    ).join('');

  // Duplicamos el contenido para que el desplazamiento infinito (-50%) no tenga saltos
  rail.innerHTML = createCardsHtml() + createCardsHtml();

  // Ajusta la velocidad automáticamente según cuántas fotos agregues
  const durationSeconds = Math.max(20, GALLERY_IMAGES.length * 4.5);
  rail.style.animationDuration = `${durationSeconds}s`;

  // Lightbox al hacer clic en cualquier foto del riel
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxService = document.getElementById('lightboxService');
  const closeLightboxBtn = document.getElementById('closeLightbox');

  rail.addEventListener('click', (e) => {
    const card = e.target.closest('.rail-card');
    if (!card) return;

    const item = GALLERY_IMAGES[Number(card.dataset.galleryIndex)];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxTitle.textContent = item.title;
    lightboxService.textContent = item.service;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
}