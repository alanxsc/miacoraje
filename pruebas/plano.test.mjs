import assert from "node:assert/strict";
import test from "node:test";

import { estadoPlano } from "../sitio/js/plano.js";
import { puntosPorPlaga } from "../sitio/js/opciones.js";

test("sin plaga elegida muestra el ejemplo de chulupi alemán", () => {
  assert.deepEqual(estadoPlano(""), {
    puntos: puntosPorPlaga["chulupi-aleman"],
    activo: true,
    titulo: "Ejemplo: chulupi alemán",
    anuncio: "Ejemplo: chulupi alemán. Detrás de la cocina, Motor del refrigerador, Grietas del mesón."
  });
});

test("no-se muestra los puntos base sin foco", () => {
  assert.deepEqual(estadoPlano("no-se"), {
    puntos: puntosPorPlaga["no-se"],
    activo: false,
    titulo: "Puntos que revisamos primero",
    anuncio: "Puntos que revisamos primero. Cocina, Depósito, Baño."
  });
});

test("moscas muestra sus puntos críticos con etiqueta", () => {
  assert.deepEqual(estadoPlano("moscas"), {
    puntos: puntosPorPlaga.moscas,
    activo: true,
    titulo: "Puntos críticos: moscas",
    anuncio: "Puntos críticos: moscas. Basurero, Puerta de servicio, Trampa de grasa."
  });
});

test("una plaga inventada cae en el ejemplo", () => {
  assert.deepEqual(estadoPlano("inventada"), {
    puntos: puntosPorPlaga["chulupi-aleman"],
    activo: true,
    titulo: "Ejemplo: chulupi alemán",
    anuncio: "Ejemplo: chulupi alemán. Detrás de la cocina, Motor del refrigerador, Grietas del mesón."
  });
});
