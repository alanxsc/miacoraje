import test from "node:test";
import assert from "node:assert/strict";
import { crearMensaje, crearMensajeServicio, crearUrl } from "../sitio/js/mensaje.js";

const INSPECCION = "Hola, quisiera pedir la inspección gratuita.";

test("chulupi alemán, restaurante, Equipetrol", () => {
  assert.equal(
    crearMensaje({ plaga: "chulupi-aleman", lugar: "restaurante", zona: "equipetrol" }),
    "Hola, necesito controlar chulupi alemán en un restaurante, zona Equipetrol. Quisiera pedir la inspección gratuita."
  );
});

test("no sé qué plaga es, oficina, Norte", () => {
  assert.equal(
    crearMensaje({ plaga: "no-se", lugar: "oficina", zona: "norte" }),
    "Hola, tengo una plaga que no identifico en una oficina, zona Norte. Quisiera pedir la inspección gratuita."
  );
});

test("roedores, casa, otra zona", () => {
  assert.equal(
    crearMensaje({ plaga: "roedores", lugar: "casa", zona: "otra" }),
    "Hola, necesito controlar roedores en una casa. Quisiera pedir la inspección gratuita. Mi zona es: "
  );
});

test("sin plaga, restaurante, Norte", () => {
  assert.equal(
    crearMensaje({ lugar: "restaurante", zona: "norte" }),
    "Hola, quisiera pedir la inspección gratuita en un restaurante, zona Norte."
  );
});

test("sin plaga, sin lugar, Norte", () => {
  assert.equal(
    crearMensaje({ zona: "norte" }),
    "Hola, quisiera pedir la inspección gratuita, zona Norte."
  );
});

test("sin plaga, casa, otra zona", () => {
  assert.equal(
    crearMensaje({ lugar: "casa", zona: "otra" }),
    "Hola, quisiera pedir la inspección gratuita en una casa. Mi zona es: "
  );
});

test("solo hormigas", () => {
  assert.equal(
    crearMensaje({ plaga: "hormigas" }),
    "Hola, necesito controlar hormigas. Quisiera pedir la inspección gratuita."
  );
});

test("nada elegido y sin argumentos", () => {
  assert.equal(crearMensaje({}), INSPECCION);
  assert.equal(crearMensaje(), INSPECCION);
});

test("valores desconocidos se tratan como vacíos", () => {
  assert.equal(
    crearMensaje({ plaga: "desconocida", lugar: "desconocido", zona: "desconocida" }),
    INSPECCION
  );
  assert.equal(
    crearMensaje({ plaga: "hormigas", lugar: "desconocido", zona: "desconocida" }),
    "Hola, necesito controlar hormigas. Quisiera pedir la inspección gratuita."
  );
});

test("servicio desinfeccion", () => {
  assert.equal(crearMensajeServicio("desinfeccion"), "Hola, quisiera cotizar una desinfección.");
});

test("servicio limpieza", () => {
  assert.equal(crearMensajeServicio("limpieza"), "Hola, quisiera cotizar una limpieza integral.");
});

test("servicio jardinería", () => {
  assert.equal(crearMensajeServicio("jardineria"), "Hola, quisiera cotizar un trabajo de jardinería.");
});

test("servicio desconocido da el mensaje general", () => {
  assert.equal(crearMensajeServicio("otro"), INSPECCION);
  assert.equal(crearMensajeServicio(), INSPECCION);
});

test("crearUrl usa el prefijo exacto y codifica el mensaje", () => {
  const mensaje = "Hola, necesito controlar chulupi alemán en una casa. Quisiera pedir la inspección gratuita. Mi zona es: ";
  const url = crearUrl(mensaje);
  const prefijo = "https://wa.me/59177360083?text=";
  assert.equal(url.startsWith(prefijo), true);
  assert.equal(decodeURIComponent(url.slice(prefijo.length)), mensaje);
});
