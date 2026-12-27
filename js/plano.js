import { plagas, puntosPorPlaga } from "./opciones.js?v=9346300d";

const PLAGA_EJEMPLO = "chulupi-aleman";

function etiquetaDe(plaga) {
  const opcion = plagas.find((item) => item.value === plaga);
  return opcion ? opcion.label : null;
}

function armarEstado(plaga, activo, titulo) {
  const puntos = puntosPorPlaga[plaga];
  const textos = puntos.map((punto) => punto.texto).join(", ");
  return {
    puntos,
    activo,
    titulo,
    anuncio: `${titulo}. ${textos}.`
  };
}

export function estadoPlano(plaga = "") {
  const etiqueta = etiquetaDe(plaga);

  if (!etiqueta) {
    return armarEstado(PLAGA_EJEMPLO, true, `Ejemplo: ${etiquetaDe(PLAGA_EJEMPLO)}`);
  }

  if (plaga === "no-se") {
    return armarEstado("no-se", false, "Puntos que revisamos primero");
  }

  return armarEstado(plaga, true, `Puntos críticos: ${etiqueta}`);
}

function buscar(raiz, selector) {
  if (!raiz) return null;
  const encontrado = raiz.querySelector(selector);
  if (encontrado) return encontrado;
  if (typeof raiz.matches === "function" && raiz.matches(selector)) return raiz;
  return null;
}

export function pintarPlano(raiz, estado, { anunciar = false } = {}) {
  if (!raiz || !estado) return;

  estado.puntos.forEach((punto, indice) => {
    const mira = buscar(raiz, `[data-punto="${indice + 1}"]`);
    if (mira) {
      mira.style.transform = `translate(${punto.x}px, ${punto.y}px)`;
    }
  });

  const plano = buscar(raiz, "#plano");
  if (plano) {
    plano.classList.toggle("plano--sin-foco", !estado.activo);
  }

  const titulo = buscar(raiz, "#titulo-plano");
  if (titulo) {
    titulo.textContent = estado.titulo;
  }

  const items = raiz.querySelectorAll ? raiz.querySelectorAll("#lista-puntos li") : [];
  estado.puntos.forEach((punto, indice) => {
    if (items[indice]) {
      items[indice].textContent = punto.texto;
    }
  });

  if (anunciar) {
    const anuncio = buscar(raiz, "#anuncio-plano");
    if (anuncio) {
      anuncio.textContent = estado.anuncio;
    }
  }
}
