/* ==============================================
   BASE DE DATOS DE PRODUCTOS PARA EL MODAL
   (Prioridad 1)
   
   Rellena aquí la información de cada producto.
   - id: Debe coincidir con el 'data-product' del HTML.
   - title: Nombre del producto.
   - desc: Descripción detallada para el modal.
   - images: Lista de imágenes. La primera es la principal.
   - apps: Lista de usos y aplicaciones.
   - pdf: Nombre del archivo PDF en la carpeta /fichas-tecnicas/
============================================== */
const productData = {
  // --- Burbujas ---
  'burbuja-estandar': {
    title: 'Plástico de Burbuja Estándar',
    desc: 'Film alveolar de doble capa (LDPE) con microburbujas de aire, diseñado para una protección de embalaje básica y eficaz. Es un material 100% reciclable y cumple con la normativa DIN 52900. Gracias a su flexibilidad y ligereza, se adapta perfectamente a cualquier forma.',
    images: ['img/BurbujaEstandar(Portada).webp', 'img/BurbujaEstandar(Cerca).webp', 'img/BurbujaEstandar(Uso).webp', 'img/BurbujaEstandar(Uso2).webp'],
    apps: ['Embalaje de productos frágiles', 'Relleno de huecos en cajas', 'Protección de muebles', 'Mudanzas'],
    pdf: 'ficha-burbuja-estandar.pdf'
  },
  'burbuja-reciclada': {
    title: 'Burbuja Reciclada',
    desc: 'Fabricada con material LDPE reciclado, esta burbuja ofrece una protección robusta y responsable. Es la opción ideal para empresas comprometidas con el medio ambiente que buscan una amortiguación de calidad sin generar nuevos residuos plásticos.',
    images: ['img/BurbujaReciclada(Portada).webp', 'img/BurbujaReciclada(Cerca).png', 'img/BurbujaReciclada(Uso).webp'],
    apps: ['Logística y e-commerce', 'Protección de artículos voluminosos', 'Solución de embalaje ecológico'],
    pdf: 'ficha-burbuja-reciclada.pdf'
  },
  'burbuja-tricapa': {
    title: 'Burbuja Tricapa',
    desc: 'Acomplejado compuesto por tres láminas de LDPE que garantiza una protección superior, mayor rigidez y durabilidad. Altamente recomendado para artículos de gran tamaño, pesados o con aristas vivas que requieren una alta resistencia a la perforación y al desgarro.',
    images: ['img/BurbujaTricapa(Portada).webp', 'img/BurbujaTricapa(Cerca).webp', 'img/BurbujaTricapa(Uso).webp'],
    apps: ['Industria del mueble', 'Componentes de automoción', 'Artículos pesados o con esquinas punzantes'],
    pdf: 'ficha-burbuja-tricapa.pdf'
  },
  'burbuja-foam': {
    title: 'Burbuja Tricapa + FOAM',
    desc: 'Exclusiva solución que combina la resistencia de la burbuja tricapa con la suavidad del FOAM (espuma de polietileno). Esencial para el embalaje de productos con superficies de alto valor, lacados o sensibles a la abrasión y rayaduras.',
    images: ['img/BurbujaFoam(Portada).webp', 'img/BurbujaFoam(Cerca).webp', 'img/BurbujaFoam(Uso).webp'],
    apps: ['Muebles lacados o pulidos', 'Cristalería y cerámica fina', 'Electrónica con pantallas sensibles'],
    pdf: 'ficha-burbuja-foam.pdf'
  },
  'burbuja-antiestatica': {
    title: 'Plástico de Burbuja Antiestática',
    desc: 'Burbuja bicapa de LDPE que incorpora un aditivo antiestático específico (color rosa). Diseñada para eliminar el riesgo de descargas electrostáticas por fricción, protegiendo los componentes electrónicos más sensibles.',
    images: ['img/BurbujaAntiestatica(Portada).webp', 'img/BurbujaAntiestatica(Cerca).webp', 'img/BurbujaAntiestatica(Uso).webp'],
    apps: ['Placas base y circuitos', 'Componentes informáticos', 'Laboratorios y salas limpias'],
    pdf: 'ficha-burbuja-antiestatica.pdf'
  },
  'burbuja-piscinas': {
    title: 'Burbuja para Piscinas (Manta Térmica)',
    desc: 'Mantas térmicas de LDPE de alta eficiencia con tratamiento anti-UV. Su uso conserva la temperatura del agua (evitando pérdidas caloríficas nocturnas), previene la evaporación y permite un ahorro energético de hasta un 60% en sistemas de climatización.',
    images: ['img/BurbujaPiscinas(Portada).webp', 'img/BurbujaPiscinas(Cerca).webp'],
    apps: ['Cubierta para piscinas residenciales', 'Piscinas climatizadas', 'Ahorro de agua y productos químicos'],
    pdf: 'ficha-burbuja-piscinas.pdf'
  },
  'burbuja-kraft': {
    title: 'Burbuja Tricapa + Kraft',
    desc: 'Acomplejado de burbuja de LDPE reforzado con una lámina exterior de papel Kraft. Fusiona la capacidad de amortiguación de la burbuja con la resistencia estructural, opacidad y capacidad de absorción de humedad del papel.',
    images: ['img/BurbujaKraft(Portada).webp', 'img/BurbujaKraft(Cerca).webp', 'img/BurbujaKraft(Uso).webp'],
    apps: ['Embalajes discretos (opaco)', 'Protección de madera', 'Envíos marítimos o almacenajes que requieren control de humedad'],
    pdf: 'ficha-burbuja-kraft.pdf'
  },
  'burbuja-polipropileno': {
    title: 'Burbuja Tricapa + Polipropileno',
    desc: 'Estructura técnica tricapa (LDPE/PP) que ofrece una resistencia mecánica superior y excelentes propiedades de barrera y aislamiento acústico. Producto 100% reciclable, resistente a la corrosión, al agua y al vapor.',
    images: ['img/BurbujaPolipropileno(Portada).webp', 'img/BurbujaPolipropileno(Cerca).webp', 'img/BurbujaPolipropileno(Uso).webp'],
    apps: ['Aislamiento acústico en construcción', 'Embalaje de piezas metálicas', 'Sector de automoción'],
    pdf: 'ficha-burbuja-polipropileno.pdf'
  },

  // --- Foams ---
  'foam-estandar': {
    title: 'FOAM Estándar (Alveolite)',
    desc: 'Espuma de polietileno no reticulado (Alveolite FOAM). Constituye una base excelente para el aislamiento térmico y acústico de alto rendimiento. Ideal para su instalación bajo parquet o tarima flotante, reduciendo el ruido de impacto.',
    images: ['img/Foam(Portada).webp', 'img/Foam(Cerca).webp', 'img/Foam(Uso).webp'],
    apps: ['Base para parquet y tarima', 'Aislamiento acústico contra impactos', 'Embalaje de superficies delicadas'],
    pdf: 'ficha-foam-estandar.pdf'
  },
  'foam-hdpe': {
    title: 'FOAM + Lámina de PE Alta Densidad (HDPE)',
    desc: 'Lámina de FOAM laminada con una capa de Polietileno de Alta Densidad (HDPE). Esta capa adicional incrementa la resistencia al desgarro y actúa como una potente barrera contra el vapor de agua. Facilita la instalación en suelos que requieren mayor protección.',
    images: ['img/FoamHDPE(Portada).webp', 'img/FoamHDPE(Cerca).webp', 'img/FoamHDPE(Uso).webp'],
    apps: ['Suelos con calefacción radiante', 'Instalaciones en plantas bajas', 'Barrera anti-vapor'],
    pdf: 'ficha-foam-hdpe.pdf'
  },
  'foam-ldpe': {
    title: 'FOAM + Lámina de PE Baja Densidad (LDPE)',
    desc: 'Laminado con una capa de Polietileno de Baja Densidad (LDPE) que mejora el aislamiento frente a la humedad. Disponible con solapa opcional para una instalación más ágil y solapada. Perfecto para pisos flotantes.',
    images: ['img/FoamLDPE(Portada).webp', 'img/FoamLDPE(Cerca).webp', 'img/FoamLDPE(Uso).webp'],
    apps: ['Pisos flotantes', 'Instalación rápida (con solapa)', 'Protección contra humedad capilar'],
    pdf: 'ficha-foam-ldpe.pdf'
  },
  'foam-kraft': {
    title: 'FOAM + Kraft',
    desc: 'Bobina de FOAM reforzada mediante laminación con papel Kraft. Ofrece una excelente amortiguación junto a una alta resistencia a la perforación y total opacidad. Es un material flexible y ligero, referente en la protección del mobiliario.',
    images: ['img/FoamKraft(Portada).webp', 'img/FoamKraft(Cerca).webp', 'img/FoamKraft(Uso).webp'],
    apps: ['Protección de muebles y madera', 'Embalaje opaco', 'Separador de piezas'],
    pdf: 'ficha-foam-kraft.pdf'
  },
  'foam-metalizado': {
    title: 'FOAM + Lámina de PP Metalizado',
    desc: 'Bobina de FOAM laminada con polipropileno metalizado. Actúa como un eficaz aislante térmico reflectivo y acústico (reducción notable de ruidos de impacto). Además, ayuda a suprimir la electricidad estática en instalaciones de parquets sintéticos.',
    images: ['img/FoamMetalizado(Portada).webp', 'img/FoamMetalizado(Cerca).webp', 'img/FoamMetalizado(Uso).webp'],
    apps: ['Aislante térmico (reflectivo)', 'Base para parquet sintético', 'Reducción de ruido por impacto'],
    pdf: 'ficha-foam-metalizado.pdf'
  },

  // --- Formatos ---
  'bolsas': {
    title: 'Bolsas de Burbuja y/o Foam',
    desc: 'Fabricación de bolsas a medida, disponibles con o sin solapa adhesiva, en material de Burbuja o FOAM. Diseñadas para optimizar los tiempos de embalaje industrial, ofreciendo protección 360º inmediata contra golpes, polvo y arañazos.',
    images: ['img/Bolsas(Portada).webp', 'img/Bolsas(Cerca).webp', 'img/Bolsas(Uso).webp', 'img/Bolsas(Uso2).webp'],
    apps: ['Embalaje de componentes pequeños', 'Protección de libros y multimedia', 'Envíos de e-commerce', 'Fundas para piezas mecanizadas'],
    pdf: 'ficha-formatos-bolsas.pdf'
  },
  'formatos': {
    title: 'Formatos de Burbuja y/o Foam',
    desc: 'Piezas suministradas pre-cortadas a la medida exacta requerida por el cliente. Esta solución elimina la necesidad de corte manual en la línea de envasado, ahorrando tiempo de operario y desperdicio de material. Aseguran la protección mediante amortiguación y separación.',
    images: ['img/Formatos(Portada).webp', 'img/Formatos(Cerca).webp', 'img/Formatos(Uso).webp', 'img/Formatos(Uso2).webp'],
    apps: ['Separadores de piezas en cajas', 'Intercalado en palets', 'Protección de esquinas', 'Relleno rápido'],
    pdf: 'ficha-formatos-precortados.pdf'
  }
};


/* ==============================================
   INICIALIZACIÓN DEL SCRIPT
============================================== */
document.addEventListener('DOMContentLoaded', () => {

  // --- Lógica del Modal de Productos (Prioridad 1) ---
  const productModal = document.getElementById('productModal');
  const modalClose = document.getElementById('modalClose');
  const productCards = document.querySelectorAll('.card[data-product]');

  const modal = {
    title: document.getElementById('modalTitle'),
    desc: document.getElementById('modalDescription'),
    apps: document.getElementById('modalApplications'),
    pdf: document.getElementById('modalPdfLink'),
    mainImg: document.getElementById('modalMainImage'),
    thumbnails: document.getElementById('modalThumbnails')
  };

  // Función para abrir el modal con los datos correctos
  function openModal(productId) {
    const data = productData[productId];
    if (!data) return; // Salir si no hay datos

    // 1. Rellenar textos
    modal.title.textContent = data.title;
    modal.desc.textContent = data.desc;
    modal.pdf.href = `fichas-tecnicas/${data.pdf}`;

    // 2. Rellenar aplicaciones (li)
    modal.apps.innerHTML = ''; // Limpiar lista
    data.apps.forEach(app => {
      const li = document.createElement('li');
      li.textContent = app;
      modal.apps.appendChild(li);
    });

    // 3. Rellenar galería de imágenes
    modal.mainImg.src = data.images[0];
    modal.mainImg.alt = data.title;
    modal.thumbnails.innerHTML = ''; // Limpiar miniaturas

    data.images.forEach((imgSrc, index) => {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = `Vista ${index + 1} de ${data.title}`;
      img.className = 'modal-thumbnail';
      if (index === 0) img.classList.add('active');

      // Añadir evento para cambiar la imagen principal al hacer clic
      img.addEventListener('click', () => {
        modal.mainImg.src = imgSrc;
        // Actualizar la clase 'active'
        modal.thumbnails.querySelector('.active').classList.remove('active');
        img.classList.add('active');
      });

      modal.thumbnails.appendChild(img);
    });

    // 4. Mostrar el modal
    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Evitar scroll del fondo
  }

  // Función para cerrar el modal
  function closeModal() {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restaurar scroll
  }

  // Asignar eventos a todas las tarjetas de producto
  productCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Prevent default if clicking a button
      if (e.target.tagName === 'BUTTON') {
        e.preventDefault();
      }
      openModal(card.dataset.product);
    });

    // Also handle button clicks within cards
    const cardButton = card.querySelector('.btn-card');
    if (cardButton) {
      cardButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal(card.dataset.product);
      });
    }
  });

  // Asignar eventos de cierre
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (productModal) {
    productModal.addEventListener('click', (e) => {
      // Cerrar si se hace clic en el fondo (overlay)
      if (e.target === productModal) {
        closeModal();
      }
    });
  }

  // Accesibilidad: cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (productModal && e.key === 'Escape' && productModal.classList.contains('open')) {
      closeModal();
    }
  });


  // --- CÓDIGO JS EXISTENTE (Migrado) ---

  // Año en footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Cerrar menú al hacer clic en un enlace
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==============================================
  // LÓGICA DEL SIDEBAR
  // ==============================================

  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const sidebarClose = document.getElementById('sidebarClose');

  if (sidebarToggle && sidebar && sidebarOverlay && sidebarClose) {
    // Abrir/cerrar sidebar con el botón toggle
    sidebarToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('open');
      sidebarToggle.classList.toggle('active');
      sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Cerrar sidebar con el botón close
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('open');
      sidebarToggle.classList.remove('active');
      sidebarToggle.setAttribute('aria-expanded', 'false');
    });

    // Cerrar sidebar al hacer clic en el overlay
    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('open');
      sidebarToggle.classList.remove('active');
      sidebarToggle.setAttribute('aria-expanded', 'false');
    });

    // Cerrar sidebar al hacer clic en un enlace del sidebar
    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
        sidebarToggle.classList.remove('active');
        sidebarToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==============================================
  // LÓGICA DEL FORMULARIO DE CONTACTO (Envío AJAX a Netlify)
  // ==============================================

  const form = document.getElementById('leadForm');
  const status = document.getElementById('formStatus');
  const sendBtn = document.getElementById('sendMailBtn');

  if (form && status && sendBtn) {

    form.addEventListener('submit', (event) => {
      // 1. Prevenimos el envío HTML estándar
      event.preventDefault();

      // 2. Validación
      const nombre = document.getElementById('f_nombre').value.trim();
      const empresa = document.getElementById('f_empresa').value.trim();
      const email = document.getElementById('f_email').value.trim();
      const telefono = document.getElementById('f_telefono').value.trim();
      const producto = document.getElementById('f_producto').value;
      const mensaje = document.getElementById('f_mensaje').value.trim();

      if (!nombre || !empresa || !email || !telefono || !producto || !mensaje) {
        status.textContent = 'Por favor, completa todos los campos requeridos (*).';
        status.style.color = '#b00020';
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        status.textContent = 'Por favor, introduce un correo electrónico válido.';
        status.style.color = '#b00020';
        return;
      }

      // 3. Deshabilitar botón y mostrar carga
      status.textContent = 'Enviando solicitud...';
      status.style.color = '#333';
      sendBtn.disabled = true;
      sendBtn.textContent = 'Enviando...';

      // 4. Preparar datos para Netlify (FormData)
      const formData = new FormData(form);
      const body = new URLSearchParams(formData).toString();

      // 5. Enviar por AJAX (Fetch)
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      })
        .then(() => {
          // Éxito
          status.textContent = '¡Solicitud enviada con éxito! Le contactaremos pronto.';
          try {
            status.style.color = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#5D5287';
          } catch (e) {
            status.style.color = '#5D5287';
          }
          form.reset(); // Limpiar el formulario
        })
        .catch((error) => {
          // Error
          status.textContent = 'Error al enviar. Por favor, inténtelo más tarde o use nuestro email directo.';
          status.style.color = '#b00020';
          console.error('Error en envío de Netlify Form:', error);
        })
        .finally(() => {
          // 6. Reactivar el botón en cualquier caso
          sendBtn.disabled = false;
          sendBtn.textContent = 'Enviar Solicitud de Asesoría';
        });
    });
  }

  /* ==============================================
     SCROLL REVEAL ANIMATION
     (IntersectionObserver)
  ============================================== */
  const revealElements = document.querySelectorAll(
    '.card, section h2, .subtitulo, .about-logo-box, .about-history-box, .contact-form, .review-card, .footer-col, .hero-card'
  );

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Añadir clase de animación
        entry.target.classList.add('revealed');
        entry.target.classList.remove('reveal-hidden');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  });

  revealElements.forEach(el => {
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
  });

  /* ==============================================
     PRELOADER
  ============================================== */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Si la página ya ha cargado, ocultar inmediatamente (por si acaso)
    if (document.readyState === 'complete') {
      preloader.classList.add('fade-out');
      setTimeout(() => { preloader.style.display = 'none'; }, 500);
    } else {
      window.addEventListener('load', () => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 500);
      });
    }
  }

});