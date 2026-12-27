import { estadoPlano, pintarPlano } from "./plano.js?v=9346300d";
import { crearMensaje, crearMensajeServicio, crearUrl } from "./mensaje.js?v=9346300d";

const documento = document;
documento.documentElement.classList.add("con-js");

const selector = documento.querySelector("#selector");
const selectPlaga = documento.querySelector("#plaga");
const selectPlagaPlano = documento.querySelector("#plaga-plano");
const selectLugar = documento.querySelector("#lugar");
const selectZona = documento.querySelector("#zona");
const enlaceInspeccion = documento.querySelector("#pedir-inspeccion");
const botonMenu = documento.querySelector("#boton-menu");
const menu = documento.querySelector("#menu-principal");
const whatsappFijo = documento.querySelector("#whatsapp-fijo");
const portada = documento.querySelector("#portada");
const cierre = documento.querySelector("#cierre");

function plagaActual() {
  if (selectPlaga) return selectPlaga.value;
  if (selectPlagaPlano) return selectPlagaPlano.value;
  return "";
}

function valoresActuales() {
  return {
    plaga: plagaActual(),
    lugar: selectLugar ? selectLugar.value : "",
    zona: selectZona ? selectZona.value : ""
  };
}

function actualizarEnlace() {
  if (enlaceInspeccion) {
    enlaceInspeccion.href = crearUrl(crearMensaje(valoresActuales()));
  }
}

function actualizarPlano(anunciar) {
  pintarPlano(documento, estadoPlano(plagaActual()), { anunciar });
}

function sincronizarPlagaDesdePortada() {
  if (selectPlaga && selectPlagaPlano) {
    selectPlagaPlano.value = selectPlaga.value;
  }
}

function actualizarEnlacesFijos() {
  documento.querySelectorAll("[data-whatsapp]").forEach((enlace) => {
    enlace.href = crearUrl(crearMensaje());
  });
  documento.querySelectorAll("[data-servicio]").forEach((enlace) => {
    enlace.href = crearUrl(crearMensajeServicio(enlace.dataset.servicio));
  });
}

[selectPlaga, selectLugar, selectZona].forEach((select) => {
  if (!select) return;
  select.addEventListener("change", () => {
    if (select === selectPlaga) {
      sincronizarPlagaDesdePortada();
      actualizarEnlace();
      actualizarPlano(false);
      return;
    }
    actualizarEnlace();
  });
});

if (selectPlagaPlano) {
  selectPlagaPlano.addEventListener("change", () => {
    if (selectPlaga) {
      selectPlaga.value = selectPlagaPlano.value;
    }
    actualizarEnlace();
    actualizarPlano(true);
  });
}

function enlazarAccesos(atributo, clave, aplicar, enfocar) {
  documento.querySelectorAll(`[${atributo}]`).forEach((enlace) => {
    enlace.addEventListener("click", (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.button !== 0) {
        return;
      }
      evento.preventDefault();
      aplicar(enlace.dataset[clave] || "");
      actualizarEnlace();
      history.replaceState(null, "", "#selector");
      if (selector) {
        selector.scrollIntoView();
      }
      if (enfocar) {
        enfocar.focus({ preventScroll: true });
      }
    });
  });
}

enlazarAccesos(
  "data-lugar",
  "lugar",
  (valor) => {
    if (selectLugar) selectLugar.value = valor;
  },
  selectPlaga
);

enlazarAccesos(
  "data-plaga",
  "plaga",
  (valor) => {
    if (selectPlaga) selectPlaga.value = valor;
    if (selectPlagaPlano) selectPlagaPlano.value = valor;
    actualizarPlano(false);
  },
  selectLugar
);

if (selector) {
  selector.addEventListener("submit", (evento) => {
    evento.preventDefault();
  });
}

if (botonMenu) {
  botonMenu.addEventListener("click", () => {
    const abierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", abierto ? "false" : "true");
  });
}

if (menu) {
  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      if (botonMenu) botonMenu.setAttribute("aria-expanded", "false");
    });
  });
}

documento.addEventListener("keydown", (evento) => {
  if (evento.key !== "Escape" || !botonMenu) return;
  if (botonMenu.getAttribute("aria-expanded") !== "true") return;
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.focus();
});

if (whatsappFijo && portada && cierre && "IntersectionObserver" in window) {
  const visibles = new Map([
    [portada, false],
    [cierre, false]
  ]);

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (visibles.has(entrada.target)) {
          visibles.set(entrada.target, entrada.isIntersecting);
        }
      });
      const algunaVisible = visibles.get(portada) || visibles.get(cierre);
      whatsappFijo.hidden = algunaVisible;
    },
    { threshold: 0 }
  );

  observador.observe(portada);
  observador.observe(cierre);
}

actualizarEnlacesFijos();
sincronizarPlagaDesdePortada();
actualizarEnlace();
actualizarPlano(false);

window.addEventListener("pageshow", () => {
  sincronizarPlagaDesdePortada();
  actualizarEnlace();
  actualizarPlano(false);
});
