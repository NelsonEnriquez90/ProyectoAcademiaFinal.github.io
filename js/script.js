/* =========================================================
   ARCHIVO PRINCIPAL DE LÓGICA DEL PROYECTO
   Proyecto: Plataforma de Servicios Digitales - Academia  
   ========================================================= */

const isComponent = window.location.pathname.toLowerCase().includes('/components/');
const pathPages = isComponent ? '' : 'components/';
const pathImages = isComponent ? '../' : '';

/* =========================================================
   BASE DE DATOS LOCAL DEL PROYECTO
   Se usa como fuente inicial de información.
   Si el usuario crea nuevos servicios, se guardan en localStorage.
   ========================================================= */
const serviciosBase = [
  {
    id: 1,
    nombre: 'Programación',
    categoria: 'Tecnología',
    descripcionCorta: 'Domina los lenguajes más potentes y construye el software que define la nueva era digital.',
    descripcionCompleta: 'Curso completo de HTML, CSS y JavaScript orientado al desarrollo web moderno. Ideal para principiantes y para personas que desean fortalecer sus habilidades en construcción de interfaces, interacción con el usuario y lógica del lado del cliente.',
    imagen: 'assets/img/programacion.svg',
    destacado: true,
    lecciones: '120+',
    duracion: '45h',
    calificacion: '4.9'
  },
  {
    id: 2,
    nombre: 'Turismo',
    categoria: 'Negocios',
    descripcionCorta: 'Gestiona destinos de clase mundial y lidera la industria de la hospitalidad y el viaje.',
    descripcionCompleta: 'Programa enfocado en servicios turísticos, experiencias de viaje y gestión comercial del sector. Permite comprender cómo diseñar ofertas atractivas, mejorar la experiencia del cliente y fortalecer la promoción de destinos.',
    imagen: 'assets/img/turismo.png',
    destacado: true,
    lecciones: '84+',
    duracion: '30h',
    calificacion: '4.7'
  },
  {
    id: 3,
    nombre: 'Comercial',
    categoria: 'Comercial',
    descripcionCorta: 'Estrategias de negociación de alto impacto para conquistar mercados competitivos.',
    descripcionCompleta: 'Servicio académico orientado a fortalecer habilidades de negociación, ventas consultivas, comunicación estratégica y posicionamiento comercial para profesionales y emprendedores.',
    imagen: 'assets/img/comercial.png',
    destacado: true,
    lecciones: '60+',
    duracion: '24h',
    calificacion: '4.8'
  },
  {
    id: 4,
    nombre: 'Inglés',
    categoria: 'Educación',
    descripcionCorta: 'Comunicación global sin barreras. Programas de inmersión para perfiles profesionales.',
    descripcionCompleta: 'Curso pensado para fortalecer comprensión, escritura y conversación en inglés con enfoque práctico. Incluye vocabulario técnico y actividades de aplicación en contextos académicos y laborales.',
    imagen: 'assets/img/ingles.png',
    destacado: false,
    lecciones: '92+',
    duracion: '36h',
    calificacion: '4.6'
  },
  {
    id: 5,
    nombre: 'Marketing',
    categoria: 'Negocios',
    descripcionCorta: 'Conecta marcas con personas a través de estrategias digitales creativas y data-driven.',
    descripcionCompleta: 'Servicio enfocado en marketing digital, campañas, analítica, contenidos y posicionamiento de marca. Permite comprender tácticas para captar audiencias y convertir interacciones en resultados.',
    imagen: 'assets/img/marketing.png',
    destacado: false,
    lecciones: '75+',
    duracion: '28h',
    calificacion: '4.8'
  },
  {
    id: 6,
    nombre: 'Medicina',
    categoria: 'Salud',
    descripcionCorta: 'Formación científica de vanguardia con enfoque en tecnología médica y cuidado humano.',
    descripcionCompleta: 'Programa introductorio que integra fundamentos del ámbito médico, innovación y experiencia del paciente. Presenta tendencias en servicios de salud y herramientas digitales aplicadas al sector.',
    imagen: 'assets/img/medicina.png',
    destacado: false,
    lecciones: '68+',
    duracion: '22h',
    calificacion: '4.7'
  }
];

/* =========================================================
   FUNCIONES DE APOYO PARA LOCALSTORAGE
   ========================================================= */
function obtenerServicios() {
  const serviciosGuardados = localStorage.getItem('serviciosAcademia');
  if (serviciosGuardados) {
    return JSON.parse(serviciosGuardados);
  }

  localStorage.setItem('serviciosAcademia', JSON.stringify(serviciosBase));
  return [...serviciosBase];
}

function guardarServicios(servicios) {
  localStorage.setItem('serviciosAcademia', JSON.stringify(servicios));
}

function obtenerFavoritos() {
  return JSON.parse(localStorage.getItem('favoritosAcademia')) || [];
}

function guardarFavoritos(favoritos) {
  localStorage.setItem('favoritosAcademia', JSON.stringify(favoritos));
}

/* =========================================================
   RENDERIZADO DE TARJETAS DE SERVICIOS
   Puede usarse en Home, Servicios y Favoritos.
   ========================================================= */
// Genera el HTML para una tarjeta individual de servicio
function crearTarjetaServicio(servicio) {
  const favoritos = obtenerFavoritos();
  const esFavorito = favoritos.includes(Number(servicio.id));

  return `
    <article class="card-servicio">
      <img src="${pathImages}${servicio.imagen}" alt="${servicio.nombre}">
      <div class="card-body">
        <span class="categoria-card">${servicio.categoria}</span>
        <h3>${servicio.nombre}</h3>
        <p>${servicio.descripcionCorta}</p>
        <div class="card-acciones">
          <a class="btn-link-card" href="${pathPages}detalle.html?id=${servicio.id}">Ver más →</a>
          <button class="btn-favorito-mini" onclick="toggleFavorito(${servicio.id})" title="Agregar a favoritos">
            ${esFavorito ? '♥' : '+'}
          </button>
        </div>
      </div>
    </article>
  `;
}

// Renderiza los servicios marcados como destacados en la página de inicio
function renderizarDestacados() {
  const contenedor = document.getElementById('contenedor-destacados');
  if (!contenedor) return;

  const servicios = obtenerServicios().filter(servicio => servicio.destacado).slice(0, 3);
  contenedor.innerHTML = servicios.map(crearTarjetaServicio).join('');
}

// Renderiza la lista completa de servicios en la página de catálogo
function renderizarServicios() {
  const contenedor = document.getElementById('contenedor-servicios');
  if (!contenedor) return;

  const servicios = obtenerServicios();
  contenedor.innerHTML = servicios.map(crearTarjetaServicio).join('');
}

// Renderiza los servicios que el usuario ha guardado como favoritos
function renderizarFavoritos() {
  const contenedor = document.getElementById('contenedor-favoritos');
  const contador = document.getElementById('contador-favoritos');
  if (!contenedor) return;

  const servicios = obtenerServicios();
  const favoritos = obtenerFavoritos();
  const serviciosFavoritos = servicios.filter(servicio => favoritos.includes(Number(servicio.id)));

  if (contador) {
    contador.textContent = `${serviciosFavoritos.length} guardados`;
  }

  if (serviciosFavoritos.length === 0) {
    contenedor.innerHTML = `
      <div class="panel-vacio">
        <h3>No tienes servicios favoritos todavía</h3>
        <p>Explora el catálogo y agrega los servicios que más te interesen.</p>
        <div class="acciones-formulario">
          <a class="btn-principal" href="${pathPages}servicios.html">Ver servicios</a>
        </div>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = `<div class="grid-cards">${serviciosFavoritos.map(crearTarjetaServicio).join('')}</div>`;
}

/* =========================================================
   GESTIÓN DE FAVORITOS
   Agrega o quita servicios de la lista personalizada.
   ========================================================= */
function toggleFavorito(idServicio) {
  const id = Number(idServicio); // Aseguramos que el ID sea numérico
  let favoritos = obtenerFavoritos();

  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(favId => favId !== id);
  } else {
    favoritos.push(id);
  }

  guardarFavoritos(favoritos);

  // Se recargan las secciones visuales disponibles en la página actual.
  renderizarDestacados();
  renderizarServicios();
  renderizarFavoritos();
  renderizarDetalle();
}

/* =========================================================
   PÁGINA DE DETALLE
   Lee el parámetro id de la URL para mostrar un servicio.
   ========================================================= */
// Extrae el ID del servicio de la URL (ej: detalle.html?id=2)
function obtenerParametroId() {
  const parametros = new URLSearchParams(window.location.search);
  return Number(parametros.get('id'));
}

// Muestra toda la información extendida de un servicio específico
function renderizarDetalle() {
  const contenedor = document.getElementById('detalle-servicio');
  if (!contenedor) return;

  const id = obtenerParametroId();
  const servicios = obtenerServicios();
  const servicio = servicios.find(item => item.id === id) || servicios[0];
  const favoritos = obtenerFavoritos();
  const esFavorito = favoritos.includes(Number(servicio.id));

  contenedor.innerHTML = `
    <div class="detalle-grid">
      <div>
        <span class="badge">Certificación profesional</span>
        <h1 class="titulo-grande">Curso de <span class="texto-azul">${servicio.nombre}</span></h1>
        <p class="detalle-subtitulo">${servicio.descripcionCorta}</p>
        <p class="detalle-descripcion">${servicio.descripcionCompleta}</p>

        <div class="acciones-detalle">
          <button class="btn-exito" onclick="toggleFavorito(${servicio.id})">${esFavorito ? '♥ Quitar de favoritos' : '♥ Agregar a Favoritos'}</button>
          <a class="btn-principal" href="${pathPages}contacto.html">✉ Contactar</a>
        </div>

        <div class="metricas">
          <div class="metrica">
            <strong>${servicio.lecciones}</strong>
            <span>Lecciones</span>
          </div>
          <div class="metrica">
            <strong>${servicio.duracion}</strong>
            <span>Contenido HD</span>
          </div>
          <div class="metrica">
            <strong>${servicio.calificacion}</strong>
            <span>Calificación</span>
          </div>
        </div>
      </div>

      <div class="detalle-imagen-principal">
        <img src="${pathImages}${servicio.imagen}" alt="${servicio.nombre}">
      </div>
    </div>
  `;
}

/* =========================================================
   FORMULARIO DE CONTACTO
   Valida campos obligatorios, formato de correo y mensaje.
   ========================================================= */
function inicializarFormularioContacto() {
  const formulario = document.getElementById('form-contacto');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const curso = document.getElementById('curso');
    const mensaje = document.getElementById('mensaje');
    const exito = document.getElementById('mensaje-exito');

    // Reinicia los mensajes de error antes de validar
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    exito.textContent = '';

    let formularioValido = true;

    if (nombre.value.trim().length < 3) {
      document.getElementById('error-nombre').textContent = 'Ingresa un nombre válido de al menos 3 caracteres.';
      formularioValido = false;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(email.value.trim())) {
      document.getElementById('error-email').textContent = 'Ingresa un correo electrónico válido.';
      formularioValido = false;
    }

    if (curso.value === '') {
      document.getElementById('error-curso').textContent = 'Selecciona un curso de interés.';
      formularioValido = false;
    }

    if (mensaje.value.trim().length < 10) {
      document.getElementById('error-mensaje').textContent = 'El mensaje debe tener al menos 10 caracteres.';
      formularioValido = false;
    }

    if (formularioValido) {
      exito.textContent = 'Mensaje enviado con éxito. Nuestro equipo se pondrá en contacto contigo.';
      formulario.reset();
    }
  });
}

/* =========================================================
   MINI CRUD DE SERVICIOS
   Permite crear y eliminar servicios desde la página admin.
   ========================================================= */

// Variable global para rastrear si estamos editando un servicio existente
let idServicioEnEdicion = null;

// Llena el selector de categorías con las categorías únicas de los servicios existentes
function renderizarCategoriasAdmin() {
  const select = document.getElementById('admin-categoria');
  if (!select) return;

  const servicios = obtenerServicios();
  const categorias = [...new Set(servicios.map(s => s.categoria))];

  select.innerHTML = `
    <option value="">Selecciona una categoría</option>
    ${categorias.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
  `;
}

// Carga los datos de un servicio en el formulario para su edición
function prepararEdicion(id) {
  const servicios = obtenerServicios();
  const servicio = servicios.find(s => s.id === id);
  if (!servicio) return;

  idServicioEnEdicion = id;

  // Llenamos los campos del formulario con los datos actuales
  document.getElementById('admin-nombre').value = servicio.nombre;
  document.getElementById('admin-categoria').value = servicio.categoria;
  document.getElementById('admin-descripcion').value = servicio.descripcionCorta;
  document.getElementById('admin-destacado').checked = servicio.destacado;

  // Cambiamos el texto del botón para indicar que estamos en modo edición
  const btnGuardar = document.querySelector('#form-admin .btn-principal');
  btnGuardar.textContent = 'Actualizar servicio';

  // Desplazamiento automático al formulario de edición
  const formulario = document.getElementById('form-admin');
  formulario.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Muestra la lista de servicios en formato de tabla para el administrador
function renderizarTablaAdmin() {
  const cuerpoTabla = document.getElementById('cuerpo-tabla-servicios');
  if (!cuerpoTabla) return;

  const servicios = obtenerServicios();

  if (servicios.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="6">No hay servicios registrados.</td>
      </tr>
    `;
    return;
  }

  cuerpoTabla.innerHTML = servicios.map(servicio => `
    <tr>
      <td>${servicio.id}</td>
      <td><img class="mini-img-tabla" src="${pathImages}${servicio.imagen}" alt="${servicio.nombre}"></td>
      <td>${servicio.nombre}</td>
      <td>${servicio.categoria}</td>
      <td>${servicio.descripcionCorta}</td>
      <td>
        <button class="btn-secundario mb-8 w-100" onclick="prepararEdicion(${servicio.id})">Modificar</button>
        <button class="btn-peligro w-100" onclick="eliminarServicio(${servicio.id})">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

// Configura el formulario de creación de nuevos servicios
function inicializarAdmin() {
  const formulario = document.getElementById('form-admin');
  if (!formulario) return;

  renderizarTablaAdmin();
  renderizarCategoriasAdmin();

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById('admin-nombre').value.trim();
    const categoria = document.getElementById('admin-categoria').value.trim();
    const descripcion = document.getElementById('admin-descripcion').value.trim();
    const archivoImagen = document.getElementById('admin-imagen').files[0];
    const destacado = document.getElementById('admin-destacado').checked;
    const mensaje = document.getElementById('admin-mensaje');

    // Validación: Todos los campos son obligatorios. 
    // Si es un servicio nuevo (idServicioEnEdicion === null), la imagen también es obligatoria.
    if (!nombre || !categoria || !descripcion || (!idServicioEnEdicion && !archivoImagen)) {
      mensaje.textContent = 'Todos los campos son obligatorios, incluyendo la imagen para nuevos servicios.';
      mensaje.style.color = 'var(--color-peligro)';
      return;
    }

    // Función interna para procesar tanto la creación como la actualización
    const procesarServicio = (urlImagen) => {
      let servicios = obtenerServicios();
      const btnGuardar = formulario.querySelector('.btn-principal');

      if (idServicioEnEdicion !== null) {
        // MODO EDICIÓN: Buscamos el servicio por ID y actualizamos sus propiedades
        const indice = servicios.findIndex(s => s.id === idServicioEnEdicion);
        if (indice !== -1) {
          // Si no se subió una nueva imagen, mantenemos la que ya existía
          const imagenFinal = urlImagen ? urlImagen : servicios[indice].imagen;
          
          servicios[indice] = {
            ...servicios[indice],
            nombre,
            categoria,
            descripcionCorta: descripcion,
            imagen: imagenFinal,
            destacado
          };
          mensaje.textContent = 'Servicio actualizado correctamente.';
        }
        // Salimos del modo edición
        idServicioEnEdicion = null;
        btnGuardar.textContent = 'Guardar servicio';
      } else {
        // MODO CREACIÓN: Generamos un nuevo ID y objeto
        const nuevoId = servicios.length ? Math.max(...servicios.map(item => item.id)) + 1 : 1;
        const imagenFinal = urlImagen ? urlImagen : 'assets/img/programacion.svg';

        const nuevoServicio = {
          id: nuevoId,
          nombre,
          categoria,
          descripcionCorta: descripcion,
          descripcionCompleta: `${descripcion} Este servicio fue creado desde el módulo de administración.`,
          imagen: imagenFinal,
          destacado,
          lecciones: '40+',
          duracion: '16h',
          calificacion: '4.5'
        };
        servicios.push(nuevoServicio);
        mensaje.textContent = 'Servicio creado correctamente.';
      }

      guardarServicios(servicios);
      formulario.reset();
      mensaje.style.color = 'var(--color-exito)';

      renderizarTablaAdmin();
      renderizarServicios();
      renderizarDestacados();
      renderizarCategoriasAdmin();
    };

    // Procesamiento de imagen: si hay archivo se lee, si no, se procesa directamente
    if (archivoImagen) {
      const lector = new FileReader();
      lector.onload = function(evento) {
        procesarServicio(evento.target.result);
      };
      lector.readAsDataURL(archivoImagen);
    } else {
      procesarServicio(null);
    }
  });
}

// Elimina un servicio tanto del catálogo como de la lista de favoritos
function eliminarServicio(idServicio) {
  const servicios = obtenerServicios().filter(servicio => servicio.id !== idServicio);
  guardarServicios(servicios);

  // También se limpia de favoritos si estaba agregado.
  let favoritos = obtenerFavoritos();
  favoritos = favoritos.filter(id => id !== idServicio);
  guardarFavoritos(favoritos);

  // Si se elimina el servicio que se estaba editando actualmente, reiniciamos el formulario
  if (idServicioEnEdicion === idServicio) {
    idServicioEnEdicion = null;
    document.querySelector('#form-admin .btn-principal').textContent = 'Guardar servicio';
  }

  renderizarTablaAdmin();
  renderizarServicios();
  renderizarDestacados();
  renderizarFavoritos();
  renderizarCategoriasAdmin();
}

/* =========================================================
   INICIALIZACIÓN GENERAL
   Se ejecutan las funciones según la página cargada.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderizarDestacados();
  renderizarServicios();
  renderizarFavoritos();
  renderizarDetalle();
  inicializarFormularioContacto();
  inicializarAdmin();
});
