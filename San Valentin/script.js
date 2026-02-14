const musica = document.querySelector("#musicaFondo");
let musicaYaReproducida = false;

// Función para abrir carta
function abrirCarta(cartaId) {
  const contenedor = document.querySelector(`#carta-${cartaId}`);
  const superior = contenedor.querySelector(".superior");
  const mensaje = contenedor.querySelector(".mensaje");
  const iconoNombre = contenedor.querySelector(".icono-nombre");
  const btnAbrir = contenedor.parentElement.querySelector(".abrir");
  const btnCerrar = contenedor.parentElement.querySelector(".cerrar");
  const nombreCarta = contenedor.parentElement.querySelector(".nombre-carta");

  superior.classList.add("abrir-superior");
  iconoNombre.classList.add("icono-rotado");
  btnAbrir.style.display = "none";
  btnCerrar.style.display = "inline-block";

  // Desaparecer el nombre
  nombreCarta.style.opacity = "0";

  setTimeout(() => {
    superior.style.zIndex = -1;
    mensaje.classList.add("abrir-mensaje");
  }, 700);

  // Reproducir música solo la primera vez
  if (!musicaYaReproducida) {
    musica.play();
    musicaYaReproducida = true;
  }
}

// Función para cerrar carta
function cerrarCarta(cartaId) {
  const contenedor = document.querySelector(`#carta-${cartaId}`);
  const superior = contenedor.querySelector(".superior");
  const mensaje = contenedor.querySelector(".mensaje");
  const iconoNombre = contenedor.querySelector(".icono-nombre");
  const btnAbrir = contenedor.parentElement.querySelector(".abrir");
  const btnCerrar = contenedor.parentElement.querySelector(".cerrar");
  const nombreCarta = contenedor.parentElement.querySelector(".nombre-carta");

  mensaje.classList.remove("abrir-mensaje");

  setTimeout(() => {
    superior.style.zIndex = 0;
    superior.classList.remove("abrir-superior");
    iconoNombre.classList.remove("icono-rotado");
    btnAbrir.style.display = "inline-block";
    btnCerrar.style.display = "none";

    // Aparecer el nombre
    nombreCarta.style.opacity = "1";
  }, 700);
}

// Eventos para botones
document.querySelectorAll(".abrir").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const cartaId = e.target.getAttribute("data-carta");
    abrirCarta(cartaId);
  });
});

document.querySelectorAll(".cerrar").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const cartaId = e.target.getAttribute("data-carta");
    cerrarCarta(cartaId);
  });
});

// Permitir abrir carta haciendo clic en el contenedor
document.querySelectorAll(".contenedor").forEach(contenedor => {
  contenedor.addEventListener("click", (e) => {
    if (e.target.closest(".botones")) return; // Evitar si se hace clic en botones
    const cartaId = contenedor.id.split("-")[1];
    abrirCarta(cartaId);
  });
});
