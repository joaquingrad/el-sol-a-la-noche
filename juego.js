const $ = (id) => document.getElementById(id);
const video = $("pesadilla");
const ambientes = [new Audio(), new Audio()];   // los sonidos propios de cada pasaje
const escrito = {};             // lo que escribe el jugador: emocion, cosas, deseo
// Para mirar la barra con calma: abrir index.html?lento
const lento = location.search.includes("lento");
video.volume = 0.5;             // la música, a la mitad (igual que en Twine)

// ---------- 1. CARGA ----------
// Juntamos todos los archivos del juego y avanzamos la barra
// a medida que llegan. El juego no empieza hasta tenerlos todos.

const listos = {};              // archivo original -> copia ya cargada
// El video del comienzo pesa mucho más que el resto (en MB, aproximado).
const PESO = { [COMIENZO.archivo]: 14 };
const pesoDe = (archivo) => PESO[archivo] || 0.5;

function listaDeArchivos() {
  const lista = new Set([COMIENZO.archivo]);
  for (const p of Object.values(PASAJES)) {
    if (p.imagen) lista.add(p.imagen);
    for (const sonido of sonidosDe(p)) lista.add(sonido);
  }
  return [...lista];
}

// Un pasaje puede tener ninguno, uno o dos sonidos.
function sonidosDe(p) {
  return p.sonido ? [p.sonido].flat() : [];
}

// En una dirección web: bajamos el archivo entero y medimos cuánto falta.
async function bajar(archivo, avisar) {
  const r = await fetch(archivo);
  if (!r.ok) throw new Error("No se pudo cargar " + archivo);
  const total = Number(r.headers.get("content-length")) || 0;
  const lector = r.body.getReader();
  const partes = [];
  let van = 0;
  while (true) {
    const { done, value } = await lector.read();
    if (done) break;
    partes.push(value);
    van += value.length;
    if (total) avisar(Math.min(van / total, 1));
  }
  const tipo = r.headers.get("content-type") || "";
  listos[archivo] = URL.createObjectURL(new Blob(partes, { type: tipo }));
}

// Con doble clic en index.html (file://) Chrome no deja usar fetch:
// ahí le pedimos a cada imagen, audio o video que avise cuando está.
function precargar(archivo) {
  return new Promise((bien, mal) => {
    let cosa;
    if (/\.(png|jpe?g|gif)$/.test(archivo)) {
      cosa = new Image();
      cosa.onload = bien;
      // Si la imagen no está en la carpeta, la busca en imgur, donde estaba antes.
      // Si tampoco está ahí, el juego sigue sin ella y avisa en la consola (F12).
      cosa.onerror = () => {
        const enImgur = archivo.replace("media/imgur/", "https://i.imgur.com/");
        if (enImgur !== archivo && cosa.src !== enImgur) {
          listos[archivo] = enImgur;
          cosa.src = enImgur;
          return;
        }
        console.warn("No se pudo cargar la imagen " + archivo);
        bien();
      };
    } else {
      cosa = archivo === COMIENZO.archivo ? video : new Audio();
      cosa.preload = "auto";
      cosa.addEventListener("canplaythrough", bien, { once: true });
      cosa.onerror = () => mal(new Error("No se pudo cargar " + archivo));
    }
    cosa.src = archivo;
    listos["_" + archivo] = cosa;   // lo guardamos para que no se descarte
  });
}

async function cargarTodo() {
  const archivos = listaDeArchivos();
  const avance = {};
  const pesoTotal = archivos.reduce((s, a) => s + pesoDe(a), 0);
  const pintar = () => {
    if (lento) return;          // en modo ?lento la barra va por su cuenta
    const hecho = archivos.reduce((s, a) => s + (avance[a] || 0) * pesoDe(a), 0);
    $("progreso").style.width = (hecho / pesoTotal) * 100 + "%";
  };
  const local = location.protocol === "file:";
  await Promise.all([
    document.fonts.load('24px "Ticketing"'),
    ...archivos.map(async (a) => {
      if (local || a.startsWith("media/imgur/")) await precargar(a);
      else await bajar(a, (n) => { avance[a] = n; pintar(); });
      avance[a] = 1;
      pintar();
    })
  ]);
  if (!local) {
    video.src = listos[COMIENZO.archivo];
    await new Promise((ok) => video.addEventListener("canplaythrough", ok, { once: true }));
  }
}

// ---------- 2. ARRANQUE ----------
// Imagen y música son un solo video: salen juntas o no sale ninguna.

// Chrome no deja sonar nada hasta que la persona hace algo. Por eso
// el juego arranca con la flecha: con un clic o con la tecla Enter.

function mostrarFlecha() {
  const flecha = $("enter");
  flecha.hidden = false;
  const tecla = (e) => { if (e.key === "Enter") arrancar(e); };
  const arrancar = async (e) => {
    e.preventDefault();
    flecha.onclick = null;                   // que no arranque dos veces
    removeEventListener("keydown", tecla);
    video.currentTime = 0;
    await video.play();
    $("carga").hidden = true;
    $("juego").hidden = false;
    ir("Pesadilla");
  };
  flecha.onclick = arrancar;
  addEventListener("keydown", tecla);
}

// ---------- 3. PASAR DE PASAJE ----------
let relojDemora;
let actual = null;              // el pasaje que se está viendo
const camino = [];              // los pasajes por los que ya pasó

function ir(nombre) {
  if (actual) camino.push(actual);
  mostrarPasaje(nombre);
}

function volver() {
  mostrarPasaje(camino.pop());
}
$("atras").onclick = volver;

function mostrarPasaje(nombre) {
  const p = PASAJES[nombre];
  actual = nombre;
  $("atras").hidden = camino.length === 0;
  // Si vuelve hasta la pesadilla, el comienzo arranca de nuevo, con sus golpes.
  if (p.video) video.currentTime = 0;
  const caja = $("pasaje");
  clearTimeout(relojDemora);
  caja.replaceChildren();
  caja.className = p.centrado ? "centrado" : p.fin ? "fin" : "";
  video.hidden = !p.video;      // se esconde, pero sigue sonando
  scrollTo(0, 0);

  // Primero el texto (izquierda), después la imagen (derecha).
  const links = escribirTexto(p.texto, caja);
  if (p.imagen) {
    const img = new Image();
    img.src = listos[p.imagen] || p.imagen;
    img.alt = "";
    caja.append(img);
  }
  if (p.fin) ponerReinicio(caja);

  // Los sonidos del pasaje anterior se cortan y entran los de este.
  ambientes.forEach((ambiente, i) => {
    const sonido = sonidosDe(p)[i];
    ambiente.pause();
    if (!sonido) return;
    ambiente.src = listos[sonido] || sonido;
    ambiente.play().catch(() => {});
  });

  // Links con demora: están en su lugar pero no se ven hasta que toca.
  if (!p.demora) return;
  links.forEach((b) => { b.className = "oculto"; });
  const mostrar = () => {
    video.hidden = true;        // en la pesadilla, además, se va el video
    links.forEach((b) => { b.className = "aparece"; });
  };
  if (!p.video) {
    relojDemora = setTimeout(mostrar, p.demora * 1000);
    return;
  }
  // La demora de la pesadilla se mide con el reloj del video,
  // para que el link entre justo con la melodía.
  const mirar = () => (video.currentTime < p.demora ? requestAnimationFrame(mirar) : mostrar());
  mirar();
}

// ---------- FINAL ----------
// La misma flecha de Enter del comienzo, con la opción de reiniciar.
// Funciona con un clic o con la tecla Enter.
function ponerReinicio(caja) {
  // Lo que el jugador no escribió no deja renglones vacíos;
  // y si no escribió nada, tampoco quedan las comillas solas.
  const texto = caja.querySelector(".texto");
  const lineas = texto.textContent.replace(/"/g, "").split("\n").filter((l) => l.trim());
  if (lineas.length) texto.textContent = '"' + lineas.join("\n") + '"';
  else texto.remove();
  const b = document.createElement("button");
  b.id = "reiniciar";
  b.append("Reiniciar", $("enter").querySelector("svg").cloneNode(true));
  b.onclick = reiniciar;
  caja.append(b);
}

function reiniciar() {
  for (const nombre in escrito) delete escrito[nombre];
  camino.length = 0;
  mostrarPasaje("Pesadilla");
}

addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || !actual || !PASAJES[actual].fin) return;
  e.preventDefault();
  reiniciar();
});

// Lee el texto de un pasaje y arma los links [[...]] y las cajas {...}.
// Devuelve la lista de links.
function escribirTexto(texto, caja) {
  const links = [];
  const parrafo = document.createElement("div");
  parrafo.className = "texto";
  for (const parte of texto.split(/(\[\[.+?\]\]|\{.+?\})/)) {
    if (parte.startsWith("[[")) {
      const [dice, va = dice] = parte.slice(2, -2).split("->");
      const b = document.createElement("button");
      b.textContent = dice;
      b.onclick = () => ir(va);
      parrafo.append(b);
      links.push(b);
    } else if (parte.startsWith("{escribir:")) {
      const nombre = parte.slice(10, -1).trim();
      const c = document.createElement("textarea");
      c.rows = 3;
      c.value = escrito[nombre] || "";
      c.oninput = () => { escrito[nombre] = c.value; };
      parrafo.append(c);
    } else if (parte.startsWith("{")) {
      parrafo.append(escrito[parte.slice(1, -1)] || "");
    } else {
      parrafo.append(parte);
    }
  }
  caja.append(parrafo);
  return links;
}

// ---------- 4. ACCIÓN ----------
(async () => {
  try {
    if (lento) {
      $("progreso").style.transition = "width 3s linear";
      requestAnimationFrame(() => ($("progreso").style.width = "100%"));
      await new Promise((ok) => setTimeout(ok, 3000));
    }
    await cargarTodo();
    await new Promise((ok) => setTimeout(ok, 350));      // que la barra llegue al final
  } catch (error) {
    $("aviso").textContent = error.message;
    $("aviso").hidden = false;
    return;
  }
  mostrarFlecha();
})();
