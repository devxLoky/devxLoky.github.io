// EDITA AQUÍ TUS JUEGOS
// estado: 'desarrollo' o 'publicado'. Al publicar, pon el enlace en "descarga".
const juegos = [
  {
    titulo: 'Pixel Adventure Online',
    descripcion: 'Mi primer proyecto: una aventura online con estética pixel art.',
    imagen: 'img/pixel-adventure.jpg',
    estado: 'publicado',
    descarga: 'https://download1582.mediafire.com/dwx4qvmnzpqgTLEEclyqDLwpHdZX8L2_pSwViHmPrpDojnfIpjUlswNL11mrQjx15hmIY5O2YVvoJAyKoH4PTpTBioiGmL2owCzYEZ204-epc1vLz-oYs2g6qQsTZEIo55Mllrm7QuuS8WeMzEC_xGk5sX267FXv1_VQPVC6ObyC6Rzz/scy1j0nsy9iea9k/Pixel+Adventure.apk'
  }
];

const animar = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tarjetas de proyectos
document.querySelector('.projects').innerHTML = juegos.map((juego) => {
  const publicado = juego.estado === 'publicado' && juego.descarga;
  return `
    <article class="project reveal">
      <div class="project__media">
        <img class="project__image" src="${juego.imagen}" alt="Portada de ${juego.titulo}">
      </div>
      <div class="project__body">
        <h3 class="project__title">${juego.titulo}</h3>
        <p class="project__status ${publicado ? 'project__status--published' : ''}">
          <span class="project__dot"></span>${publicado ? 'Publicado' : 'En desarrollo'}
        </p>
        <p class="project__description">${juego.descripcion}</p>
        ${publicado
          ? `<a class="button" href="${juego.descarga}" target="_blank" rel="noopener">Descargar juego</a>`
          : '<span class="button button--disabled">Descarga próximamente</span>'}
      </div>
    </article>`;
}).join('');

// Letras animadas del título
const titulo = document.querySelector('.hero__title');
titulo.innerHTML = [...titulo.textContent].map((letra, i) =>
  `<span class="hero__letter" aria-hidden="true" style="animation-delay:${i * 0.09}s">${letra}</span>`).join('');

// Aparición al hacer scroll
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('reveal--visible');
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));

// Inclinación 3D de la portada
if (animar) {
  document.querySelectorAll('.project__image').forEach((img) => {
    img.addEventListener('pointermove', (e) => {
      const r = img.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      img.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    img.addEventListener('pointerleave', () => { img.style.transform = ''; });
  });
}

// Fondo de píxeles flotantes
const canvas = document.querySelector('.hero__canvas');
const ctx = canvas.getContext('2d');
const colores = ['#3d8bff', '#f4f6fa', '#4a5366'];
let pixeles = [];

function crearPixeles() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  pixeles = Array.from({ length: Math.floor(canvas.width / 14) }, (_, i) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    lado: 2 + Math.floor(Math.random() * 3) * 2,
    velocidad: 0.2 + Math.random() * 0.6,
    color: colores[i % colores.length]
  }));
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pixeles.forEach((p) => {
    if (animar) p.y = p.y < -10 ? canvas.height : p.y - p.velocidad;
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.lado, p.lado);
  });
  if (animar) requestAnimationFrame(dibujar);
}

crearPixeles();
dibujar();
window.addEventListener('resize', () => { crearPixeles(); if (!animar) dibujar(); });

document.querySelector('.footer__year').textContent = new Date().getFullYear();
