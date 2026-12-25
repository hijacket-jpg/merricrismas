// =====================================================================
// MENSAJES DE LOS 5 REGALOS
// Edita libremente el título y el texto de cada regalo.
// Usa comillas invertidas (`) para poder dar Enter y conservar tus
// saltos de línea y emojis tal como los escribas.
//
// Orden de los regalos bajo el árbol:
//   0 -> Regalo rojo (arriba izquierda)
//   1 -> Regalo verde (abajo izquierda)
//   2 -> Regalo grande en forma de corazón (centro - principal)
//   3 -> Regalo azul (abajo derecha)
//   4 -> Regalo dorado (arriba derecha)
// =====================================================================
const MENSAJES_REGALOS = [
  {
    titulo: "Por todas nuestras risas",
    sello: "#c42838",
    icono: "✦",
    texto: `Gracias por llenar mis días con tu alegría y tu forma tan bonita de ser.

Cada conversación contigo por pequeña que sea, hace que todo valga la pena. Me encanta reírme contigo sin mirar la hora y sentir que contigo siempre estoy en casa.

TE KERO`
  },
  {
    titulo: "Mi lugar favorito",
    sello: "#1d7f57",
    icono: "❄",
    texto: `No hace falta estar en el lugar más lejano ni tener el plan más grande ya mi lugar favorito siempre es donde estás tú.

Gracias por tu calma, por escucharme y por acompañarme incluso en los días más largos. Que esta navidad te regale muchos momentos tranquilos.`
  },
  {
    titulo: "Te kero mucho",
    sello: "#d81b60",
    icono: "♥",
    texto: `Quería que este regalo tuviera la forma del cariño que siento por ti.

Eres una persona increíblemente especial para mí. Te admiro mucho, tu fuerza y forma de ser tan tuya que convierte cualquier instante normal en un recuerdo que quiero guardar.

Que esta navidad te abrace tan bonito como te abrazare algun dia, y que el próximo año sea uno mejor, estare contigo celebrando u apoyandote en todas las cosas que hagas y aprendas.

Feliz navidad, Mia. Gracias por existir y por ser tú.`
  },
  {
    titulo: "Te deseo lo mejor",
    sello: "#275ca6",
    icono: "★",
    texto: `En esta noche tan bonita quiero desearte salud, paz y muchísimas razones para sonreír todos los días del año que llega.

Que nunca te falten ganas de soñar en grande, y que recuerdes siempre que aquí tienes a alguien que te apoya y cree en ti con todo su ser.`
  },
  {
    titulo: "Por lo que esta por venir",
    sello: "#94203b",
    icono: "♪",
    texto: `Por las fotos que todavía no nos tomamos, las canciones que aun no te he dedicado y los lugares que no hemos visitado.

Gracias por compartir tiempo conmigo, cada navidad que venga hare algo especial para que ti con tal de saber que estas feliz y que te hice sonreir.

Con mucho cariño, hoy y siempre.`
  }
];

// =====================================================================
// REFERENCIAS AL DOM
// =====================================================================
const body = document.body;
const metaThemeColor = document.getElementById("metaThemeColor");
const audioMusica = document.getElementById("musica");
const btnInterruptor = document.getElementById("interruptor");
const btnMusica = document.getElementById("btnMusica");
const focosContenedor = document.getElementById("focosContenedor");
const nieveContenedor = document.getElementById("nieve");

const regalos = document.querySelectorAll(".regalo");
const notitas = document.querySelectorAll(".notita");

const modalCarta = document.getElementById("modalCarta");
const modalFondo = document.getElementById("modalFondo");
const cartaSello = document.getElementById("cartaSello");
const cartaTitulo = document.getElementById("cartaTitulo");
const cartaTexto = document.getElementById("cartaTexto");
const cartaCuerpo = document.getElementById("cartaCuerpo");
const btnCerrar = document.getElementById("btnCerrar");
const btnCerrarX = document.getElementById("btnCerrarX");

// =====================================================================
// ESTADO DE LA APLICACIÓN
// =====================================================================
let escenaIniciada = false;
let luzEncendida = false;
let musicaReproduciendo = false;
let animandoRegalo = false;
let ultimoFocoAntesModal = null;
const regalosAbiertos = new Set();

// =====================================================================
// INICIALIZACIÓN
// =====================================================================
crearLucesColgantes();
crearCoposDeNieve();

// Evento principal: interruptor de luz
btnInterruptor.addEventListener("click", alternarLuz);

// Control de música
btnMusica.addEventListener("click", alternarMusica);

// Eventos de cada regalo
regalos.forEach((boton) => {
  boton.addEventListener("click", () => {
    const index = Number(boton.dataset.index);
    alTocarRegalo(index, boton);
  });
});

// Eventos de cada notita (reabren la carta correspondiente)
notitas.forEach((boton) => {
  boton.addEventListener("click", () => {
    const index = Number(boton.dataset.index);
    abrirCarta(index, boton);
  });
});

// Cierre del modal de carta
btnCerrar.addEventListener("click", cerrarCarta);
btnCerrarX.addEventListener("click", cerrarCarta);
modalFondo.addEventListener("click", cerrarCarta);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modalCarta.classList.contains("visible")) {
    cerrarCarta();
  }
});

// =====================================================================
// LUCES: ENCENDER / APAGAR Y MÚSICA
// =====================================================================
function alternarLuz() {
  if (!escenaIniciada) {
    escenaIniciada = true;
    luzEncendida = true;
    body.classList.remove("luz-apagada");
    body.classList.add("luz-iniciada", "luz-encendida");
    btnInterruptor.setAttribute("aria-checked", "true");
    btnInterruptor.setAttribute("aria-label", "Apagar las luces de Navidad");
    if (metaThemeColor) metaThemeColor.setAttribute("content", "#0b1322");

    // Se llama dentro del gesto táctil para cumplir con las políticas de celulares
    iniciarMusica();
    return;
  }

  // Si vuelve a tocar el interruptor en la esquina, atenúa o enciende la escena
  luzEncendida = !luzEncendida;
  body.classList.toggle("luz-encendida", luzEncendida);
  body.classList.toggle("luz-apagada", !luzEncendida);
  btnInterruptor.setAttribute("aria-checked", String(luzEncendida));
  btnInterruptor.setAttribute(
    "aria-label",
    luzEncendida ? "Apagar las luces de Navidad" : "Encender las luces de Navidad"
  );
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", luzEncendida ? "#0b1322" : "#04050a");
  }
}

function iniciarMusica() {
  if (!audioMusica) return;

  const ruta = (audioMusica.getAttribute("src") || "").trim();
  if (!ruta) {
    // Si aún no has colocado la ruta del archivo de audio, el botón aparece en silencio sin dar error
    musicaReproduciendo = false;
    actualizarBotonMusica();
    return;
  }

  audioMusica.volume = 0.65;
  const promesa = audioMusica.play();

  if (promesa !== undefined) {
    promesa
      .then(() => {
        musicaReproduciendo = true;
        actualizarBotonMusica();
      })
      .catch(() => {
        musicaReproduciendo = false;
        actualizarBotonMusica();
      });
  }
}

function alternarMusica() {
  if (!audioMusica) return;

  const ruta = (audioMusica.getAttribute("src") || "").trim();
  if (!ruta) return;

  if (audioMusica.paused) {
    audioMusica.play()
      .then(() => {
        musicaReproduciendo = true;
        actualizarBotonMusica();
      })
      .catch(() => {
        musicaReproduciendo = false;
        actualizarBotonMusica();
      });
  } else {
    audioMusica.pause();
    musicaReproduciendo = false;
    actualizarBotonMusica();
  }
}

function actualizarBotonMusica() {
  btnMusica.classList.toggle("en-silencio", !musicaReproduciendo);
  btnMusica.setAttribute("aria-pressed", String(!musicaReproduciendo));
  btnMusica.setAttribute(
    "aria-label",
    musicaReproduciendo ? "Pausar música" : "Reproducir música"
  );
}

// =====================================================================
// GUIRNALDA DE LUCES COLGANTES (POSICIONADAS EXACTAMENTE EN LA CURVA)
// =====================================================================
function crearLucesColgantes() {
  const colores = [
    { hex: "#ff4d5a", halo: "rgba(255, 77, 90, 0.5)" },
    { hex: "#ffd452", halo: "rgba(255, 212, 82, 0.52)" },
    { hex: "#38d984", halo: "rgba(56, 217, 132, 0.48)" },
    { hex: "#5ab3ff", halo: "rgba(90, 179, 255, 0.5)" },
    { hex: "#fff0b8", halo: "rgba(255, 240, 184, 0.52)" }
  ];

  // Mismos puntos de control que el <path> SVG: M 0,18 Q 180,52 360,18
  const p0 = { x: 0, y: 18 };
  const p1 = { x: 180, y: 52 };
  const p2 = { x: 360, y: 18 };

  const posicionesT = [0.18, 0.26, 0.34, 0.42, 0.5, 0.58, 0.66, 0.74, 0.82];
  const fragmento = document.createDocumentFragment();

  posicionesT.forEach((t, idx) => {
    const inv = 1 - t;
    const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
    const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
    const color = colores[idx % colores.length];

    const foco = document.createElement("span");
    foco.className = "foco";
    foco.style.left = `${(x / 360) * 100}%`;
    foco.style.top = `${y - 1}px`;

    const casquillo = document.createElement("span");
    casquillo.className = "foco__casquillo";

    const bombilla = document.createElement("span");
    bombilla.className = "foco__bombilla";
    bombilla.style.setProperty("--foco-color", color.hex);
    bombilla.style.setProperty("--foco-halo", color.halo);
    bombilla.style.setProperty("--foco-dur", `${(1.3 + (idx % 3) * 0.42).toFixed(2)}s`);
    bombilla.style.setProperty("--foco-delay", `${(-idx * 0.37).toFixed(2)}s`);

    foco.appendChild(casquillo);
    foco.appendChild(bombilla);
    fragmento.appendChild(foco);
  });

  focosContenedor.appendChild(fragmento);
}

// =====================================================================
// GENERACIÓN DE COPOS DE NIEVE (SIN EMOJIS PARA MANTENER ESTÉTICA PURA)
// =====================================================================
function crearCoposDeNieve() {
  const totalCopos = 36;
  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < totalCopos; i++) {
    const esEstrella = i % 5 === 0;
    const tamano = esEstrella
      ? 9 + Math.random() * 6
      : 3 + Math.random() * 4.5;
    const duracion = 7.5 + Math.random() * 6.5;
    const retraso = -Math.random() * duracion; // Distribuidos desde el primer instante
    const duracionVaiven = 3.2 + Math.random() * 2.8;
    const deriva = 10 + Math.random() * 18;
    const opacidad = 0.45 + Math.random() * 0.48;

    const copo = document.createElement("span");
    copo.className = "copo";
    copo.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    copo.style.setProperty("--duracion", `${duracion.toFixed(2)}s`);
    copo.style.setProperty("--retraso", `${retraso.toFixed(2)}s`);

    const forma = document.createElement("span");
    forma.className = esEstrella ? "copo__forma copo__forma--estrella" : "copo__forma copo__forma--punto";
    forma.style.setProperty("--tamano", `${tamano.toFixed(1)}px`);
    forma.style.setProperty("--duracion-vaiven", `${duracionVaiven.toFixed(2)}s`);
    forma.style.setProperty("--retraso-vaiven", `${(-Math.random() * duracionVaiven).toFixed(2)}s`);
    forma.style.setProperty("--deriva", `${deriva.toFixed(1)}px`);
    forma.style.setProperty("--opacidad", opacidad.toFixed(2));

    if (esEstrella) {
      // Copo de 6 puntas dibujado en SVG ligero
      forma.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
        <g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <line x1="12" y1="2" x2="12" y2="22"/>
          <line x1="3.3" y1="7" x2="20.7" y2="17"/>
          <line x1="20.7" y1="7" x2="3.3" y2="17"/>
        </g>
        <circle cx="12" cy="12" r="2" fill="currentColor"/>
      </svg>`;
    }

    copo.appendChild(forma);
    fragmento.appendChild(copo);
  }

  nieveContenedor.appendChild(fragmento);
}

// =====================================================================
// INTERACCIÓN Y ANIMACIÓN DE LOS REGALOS
// =====================================================================
function alTocarRegalo(index, boton) {
  if (!luzEncendida || animandoRegalo) return;

  // Si ya estaba abierto, hace un pequeño rebote y abre de nuevo su nota
  if (regalosAbiertos.has(index)) {
    boton.classList.remove("rebote-suave");
    void boton.offsetWidth; // Reinicia la animación CSS
    boton.classList.add("rebote-suave");
    abrirCarta(index, boton);
    return;
  }

  // Bloqueamos temporalmente toques simultáneos mientras se desenvuelve
  animandoRegalo = true;

  if (navigator.vibrate) {
    navigator.vibrate(20);
  }

  const slot = boton.closest(".regalo-slot");
  const notita = slot ? slot.querySelector(".notita") : null;
  const contenedorChispas = boton.querySelector(".regalo__chispas");

  // Paso 1: el regalo se sacude
  boton.classList.add("sacudiendo");

  // Paso 2: se suelta el lazo, se abre la tapa y el papel, y estallan chispas
  setTimeout(() => {
    boton.classList.remove("sacudiendo");
    boton.classList.add("desenvolviendo");
    lanzarChispas(contenedorChispas, index === 2 ? 14 : 10);
  }, 400);

  // Paso 3: sale la carta del interior del regalo
  setTimeout(() => {
    boton.classList.add("mostrando-carta");
  }, 720);

  // Paso 4: el regalo queda permanentemente abierto con su notita al lado y se lee la carta
  setTimeout(() => {
    boton.classList.remove("desenvolviendo", "mostrando-carta");
    boton.classList.add("abierto");
    regalosAbiertos.add(index);

    if (slot) {
      slot.classList.add("esta-abierto");
    }
    if (notita) {
      notita.setAttribute("tabindex", "0");
    }

    animandoRegalo = false;
    abrirCarta(index, notita || boton);
  }, 1260);
}

function lanzarChispas(contenedor, cantidad) {
  if (!contenedor) return;

  const colores = ["#ffe699", "#ffffff", "#ff8fa3", "#ffd152", "#9ee6c0"];
  for (let i = 0; i < cantidad; i++) {
    const chispa = document.createElement("span");
    chispa.className = "chispa";

    const angulo = (Math.PI * 2 * i) / cantidad + (Math.random() - 0.5) * 0.35;
    const distancia = 30 + Math.random() * 28;
    const dx = Math.cos(angulo) * distancia;
    const dy = Math.sin(angulo) * distancia - 14; // Ligero impulso hacia arriba

    chispa.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    chispa.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    chispa.style.setProperty("--chispa-color", colores[i % colores.length]);

    contenedor.appendChild(chispa);
    chispa.addEventListener("animationend", () => chispa.remove(), { once: true });
  }
}

// =====================================================================
// APERTURA Y CIERRE DE LA CARTA NAVIDEÑA
// =====================================================================
function abrirCarta(index, elementoOrigen) {
  const mensaje = MENSAJES_REGALOS[index];
  if (!mensaje) return;

  ultimoFocoAntesModal = elementoOrigen || null;

  // Usamos textContent para respetar saltos de línea y emojis de forma segura
  cartaTitulo.textContent = mensaje.titulo;
  cartaTexto.textContent = mensaje.texto;
  cartaSello.textContent = mensaje.icono || "✦";
  cartaSello.style.setProperty("--sello-carta", mensaje.sello || "#c42838");

  // Volvemos al inicio del scroll si la carta anterior era muy larga
  cartaCuerpo.scrollTop = 0;

  modalCarta.classList.add("visible");
  modalCarta.setAttribute("aria-hidden", "false");

  // Enfocamos el botón de cierre para accesibilidad
  setTimeout(() => btnCerrar.focus({ preventScroll: true }), 120);
}

function cerrarCarta() {
  modalCarta.classList.remove("visible");
  modalCarta.setAttribute("aria-hidden", "true");

  if (ultimoFocoAntesModal && typeof ultimoFocoAntesModal.focus === "function") {
    ultimoFocoAntesModal.focus({ preventScroll: true });
  }
}