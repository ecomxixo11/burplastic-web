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
  modalClose.addEventListener('click', closeModal);
  productModal.addEventListener('click', (e) => {
    // Cerrar si se hace clic en el fondo (overlay)
    if (e.target === productModal) {
      closeModal();
    }
  });
  // Accesibilidad: cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModal.classList.contains('open')) {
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
  // LÓGICA DEL FORMULARIO DE CONTACTO (Envío AJAX a Netlify)
  // (Reemplaza tu bloque 'sendMailBtn.addEventListener('click', ...)' por este)
  // ==============================================

  const form = document.getElementById('leadForm');
  const status = document.getElementById('formStatus');
  // El botón ahora es 'type="submit"', así que lo usamos para deshabilitarlo durante el envío
  const sendBtn = document.getElementById('sendMailBtn');

  if (form && status && sendBtn) {

    form.addEventListener('submit', (event) => {
      // 1. Prevenimos el envío HTML estándar
      event.preventDefault();

      // 2. Validación (la que ya tenías)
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
      // El 'body' debe ser una cadena 'URL-encoded'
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

  // Chatbot (simulado)
  const chatToggle = document.getElementById('chatToggle');
  const chatbot = document.getElementById('chatbot');
  const chatBody = document.getElementById('chatBody');
  const sendChat = document.getElementById('sendChat');
  const userInput = document.getElementById('userInput');

  if (chatToggle && chatbot && chatBody && sendChat && userInput) {
    chatToggle.addEventListener('click', () => {
      const open = chatbot.classList.toggle('open');
      chatbot.setAttribute('aria-hidden', String(!open));
      if (open) userInput.focus();
    });

    function appendMessage(kind, text) {
      const p = document.createElement('p');
      p.className = kind;
      p.innerHTML = text;
      chatBody.appendChild(p);
      chatBody.scrollTop = chatBody.scrollHeight;
    }

    async function sendUserMessage() {
      const txt = userInput.value.trim();
      if (!txt) return;

      appendMessage('user', txt);
      userInput.value = '';
      userInput.disabled = true; // Bloquear input mientras responde

      // Mostrar "escribiendo..."
      setTimeout(() => {
        appendMessage('bot', 'BurBot está escribiendo...');
      }, 300);

      try {
        // 1. Llamar a tu propia función serverless (la que creaste)
        const response = await fetch('/.netlify/functions/ask-gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: txt }), // Enviar el mensaje del usuario
        });

        if (!response.ok) {
          throw new Error('El servidor de IA no responde.');
        }

        const data = await response.json();
        const reply = data.reply;

        // 2. Quitar el "escribiendo..."
        const last = chatBody.querySelectorAll('p.bot');
        if (last.length) last[last.length - 1].remove();

        // 3. Mostrar la respuesta real de la IA
        appendMessage('bot', reply);

      } catch (error) {
        console.error('Error en el chatbot:', error);
        // Quitar el "escribiendo..."
        const last = chatBody.querySelectorAll('p.bot');
        if (last.length) last[last.length - 1].remove();
        // Mostrar un mensaje de error
        appendMessage('bot', 'Lo siento, estoy teniendo problemas de conexión. Por favor, intenta más tarde o escribe a info@burplastic.com.');
      } finally {
        userInput.disabled = false; // Desbloquear input
        userInput.focus();
      }
    }

    sendChat.addEventListener('click', sendUserMessage);
    userInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendUserMessage();
    });

    // Accesibilidad: cerrar chatbot con ESC (ya lo tenías, lo muevo aquí)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatbot.classList.contains('open')) {
        chatbot.classList.remove('open');
        chatbot.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* ==============================================
     PLÁSTICO DE BURBUJAS — MINIJUEGO
     Grid-based bubble wrap: click a cell to 'explotar' la burbuja.
  ============================================== */
  const canvas = document.getElementById('bubbleCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const bubbleScoreEl = document.getElementById('bubbleScore');
  const comboScoreEl = document.getElementById('comboScore');
  const resetBtn = document.getElementById('resetGame');

  if (canvas && ctx && bubbleScoreEl && comboScoreEl && resetBtn) {
    let rows = 12;
    let cols = 8;
    let cellR = 20;
    let grid = [];
    let score = 0;
    let combo = 0;
    let comboTimer = null;
    let particles = [];

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#DF739C';
    const brand = styles.getPropertyValue('--brand').trim() || '#5D5287';

    // Pop sound: prefer a real audio file at /audio/pop.ogg, fallback to WebAudio generator
    let audioEl = null;
    let audioAvailable = false;
    const externalAudioUrl = '/audio/pop.ogg';

    function initAudio() {
      try {
        audioEl = new Audio();
        audioEl.src = externalAudioUrl;
        audioEl.preload = 'auto';
        audioEl.addEventListener('canplaythrough', () => { audioAvailable = true; });
        audioEl.addEventListener('error', () => {
          audioAvailable = false;
          // create a generated WAV data URL as a "real" audio fallback
          try {
            const dataUrl = createPopWavDataUrl();
            audioEl.src = dataUrl;
            audioAvailable = true;
          } catch (e) {
            audioAvailable = false;
          }
        });
        // try load
        audioEl.load();
      } catch (e) {
        audioEl = null;
        audioAvailable = false;
      }
    }

    // Create a short pop WAV as a data URL (mono PCM16)
    function createPopWavDataUrl() {
      const sampleRate = 22050;
      const duration = 0.12; // seconds
      const len = Math.floor(sampleRate * duration);
      const freq = 700 + Math.random() * 800;
      const samples = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / sampleRate;
        const env = Math.pow(1 - i / len, 2);
        samples[i] = Math.sin(2 * Math.PI * freq * t) * env * (0.6 + Math.random() * 0.4);
      }

      // convert to 16-bit PCM and build WAV
      function floatTo16BitPCM(output, offset, input) {
        for (let i = 0; i < input.length; i++, offset += 2) {
          let s = Math.max(-1, Math.min(1, input[i]));
          s = s < 0 ? s * 0x8000 : s * 0x7FFF;
          output.setUint16(offset, s & 0xFFFF, true);
        }
      }

      const buffer = new ArrayBuffer(44 + samples.length * 2);
      const view = new DataView(buffer);

        /* RIFF identifier */ writeString(view, 0, 'RIFF');
        /* file length */ view.setUint32(4, 36 + samples.length * 2, true);
        /* RIFF type */ writeString(view, 8, 'WAVE');
        /* format chunk identifier */ writeString(view, 12, 'fmt ');
        /* format chunk length */ view.setUint32(16, 16, true);
        /* sample format (raw) */ view.setUint16(20, 1, true);
        /* channel count */ view.setUint16(22, 1, true);
        /* sample rate */ view.setUint32(24, sampleRate, true);
        /* byte rate (sample rate * block align) */ view.setUint32(28, sampleRate * 2, true);
        /* block align (channel count * bytes per sample) */ view.setUint16(32, 2, true);
        /* bits per sample */ view.setUint16(34, 16, true);
        /* data chunk identifier */ writeString(view, 36, 'data');
        /* data chunk length */ view.setUint32(40, samples.length * 2, true);

      floatTo16BitPCM(view, 44, samples);

      function writeString(view, offset, string) {
        for (let i = 0; i < string.length; i++) {
          view.setUint8(offset + i, string.charCodeAt(i));
        }
      }

      // base64 encode
      const bytes = new Uint8Array(buffer);
      let binary = '';
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const base64 = btoa(binary);
      return 'data:audio/wav;base64,' + base64;
    }

    // WebAudio fallback
    let audioCtx = null;
    function playWebAudioPop() {
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.value = 800 + Math.random() * 300;
        g.gain.value = 0.0001;
        o.connect(g);
        g.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        o.start(now);
        o.stop(now + 0.14);
      } catch (e) {
        // Silence on failure
      }
    }

    function playPopSound() {
      if (audioEl && audioAvailable) {
        try {
          audioEl.currentTime = 0;
          audioEl.play().catch(() => playWebAudioPop());
        } catch (e) {
          playWebAudioPop();
        }
      } else {
        playWebAudioPop();
      }
    }

    initAudio();

    function resizeCanvas() {
      // set canvas size to match displayed size for crisp rendering
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(600, Math.floor(rect.width * devicePixelRatio));
      canvas.height = Math.max(320, Math.floor(rect.height * devicePixelRatio));
      // Recompute grid parameters
      cols = Math.max(8, Math.floor(canvas.width / (cellR * 4)));
      rows = Math.max(4, Math.floor(canvas.height / (cellR * 4)));
      cellR = Math.min(Math.floor(Math.min(canvas.width / (cols * 2.2), canvas.height / (rows * 2.2))), 50);
      buildGrid();
    }

    function buildGrid() {
      grid = [];
      const totalW = cols * (cellR * 2 + 6);
      const startX = (canvas.width - totalW) / 2 + cellR + 3;
      const totalH = rows * (cellR * 2 + 6);
      const startY = (canvas.height - totalH) / 2 + cellR + 3;
      for (let r = 0; r < rows; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
          const x = startX + c * (cellR * 2 + 6);
          const y = startY + r * (cellR * 2 + 6);
          row.push({ x, y, popped: false, anim: 0 });
        }
        grid.push(row);
      }
      score = 0;
      combo = 0;
      updateScore();
    }

    function spawnParticles(x, y, color) {
      for (let i = 0; i < 12; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.8) * 4,
          life: 40 + Math.random() * 20,
          color
        });
      }
    }

    // Leaderboard removed by request — related UI and storage disabled

    function drawBubble(cell) {
      const { x, y, popped, anim } = cell;
      ctx.save();
      // base circle
      ctx.beginPath();
      ctx.arc(x, y, cellR, 0, Math.PI * 2);
      // background fill
      ctx.fillStyle = popped ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.95)';
      ctx.fill();
      // border
      ctx.lineWidth = 2;
      ctx.strokeStyle = popped ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.12)';
      ctx.stroke();

      if (!popped) {
        // highlight
        const g = ctx.createRadialGradient(x - cellR * 0.4, y - cellR * 0.4, 2, x, y, cellR);
        g.addColorStop(0, 'rgba(255,255,255,0.9)');
        g.addColorStop(0.6, `${accent}`);
        g.addColorStop(1, 'rgba(0,0,0,0.06)');
        ctx.beginPath();
        ctx.arc(x, y, cellR * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.9;
        ctx.fill();
        ctx.globalAlpha = 1;
      } else {
        // pop ripple
        if (anim < 18) {
          ctx.beginPath();
          ctx.arc(x, y, cellR + anim * 1.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(223,115,156,${1 - anim / 20})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // draw bubbles
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
          const cell = grid[r][c];
          drawBubble(cell);
          if (cell.popped && cell.anim < 40) cell.anim++;
        }
      }

      // particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = p.color || accent;
        ctx.globalAlpha = Math.max(0, p.life / 60);
        ctx.fillRect(p.x, p.y, 3, 3);
        ctx.globalAlpha = 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 1;
        if (p.life <= 0) particles.splice(i, 1);
      }

      requestAnimationFrame(draw);
    }

    function updateScore() {
      bubbleScoreEl.textContent = score;
      comboScoreEl.textContent = combo + 'x';
    }

    function resetCombo() {
      combo = 0;
      updateScore();
    }

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      let poppedAny = false;
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
          const cell = grid[r][c];
          const dx = mouseX - cell.x;
          const dy = mouseY - cell.y;
          if (!cell.popped && dx * dx + dy * dy < cellR * cellR) {
            cell.popped = true;
            cell.anim = 0;
            score += 1 + combo; // reward combos
            combo += 1;
            poppedAny = true;
            spawnParticles(cell.x, cell.y, accent);
            playPopSound();
            if (comboTimer) clearTimeout(comboTimer);
            comboTimer = setTimeout(resetCombo, 1800);
          }
        }
      }
      if (!poppedAny) {
        combo = Math.max(0, combo - 1);
      }
      updateScore();
    });

    // Touch support: allow multi-touch popping and vibration
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      let poppedAny = false;

      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        const tx = (t.clientX - rect.left) * scaleX;
        const ty = (t.clientY - rect.top) * scaleY;

        for (let r = 0; r < grid.length; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            const cell = grid[r][c];
            const dx = tx - cell.x;
            const dy = ty - cell.y;
            if (!cell.popped && dx * dx + dy * dy < cellR * cellR) {
              cell.popped = true;
              cell.anim = 0;
              score += 1 + combo;
              combo += 1;
              poppedAny = true;
              spawnParticles(cell.x, cell.y, accent);
              playPopSound();
              if (comboTimer) clearTimeout(comboTimer);
              comboTimer = setTimeout(resetCombo, 1800);
            }
          }
        }
      }

      if (poppedAny && navigator.vibrate) navigator.vibrate(30);
      if (!poppedAny) combo = Math.max(0, combo - 1);
      updateScore();
    }, { passive: false });

    resetBtn.addEventListener('click', () => buildGrid());

    // Use ResizeObserver instead of window resize event to avoid forced reflows
    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(() => {
        requestAnimationFrame(() => resizeCanvas());
      });
      resizeObserver.observe(canvas);
    } else {
      // Fallback for older browsers
      window.addEventListener('resize', () => resizeCanvas());
    }

    // init
    resizeCanvas();
    draw();
  }

});