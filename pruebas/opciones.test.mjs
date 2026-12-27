import test from "node:test";
import assert from "node:assert/strict";
import { plagas, lugares, zonas, puntosPorPlaga } from "../sitio/js/opciones.js";

function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

test("8 plagas con values únicos", () => {
  assert.equal(plagas.length, 8);
  assert.equal(new Set(plagas.map((p) => p.value)).size, 8);
});

test("7 lugares con values únicos", () => {
  assert.equal(lugares.length, 7);
  assert.equal(new Set(lugares.map((l) => l.value)).size, 7);
});

test("10 zonas con values únicos", () => {
  assert.equal(zonas.length, 10);
  assert.equal(new Set(zonas.map((z) => z.value)).size, 10);
});

test("cada plaga tiene 3 puntos dentro del plano a 60 o más de distancia", () => {
  assert.deepEqual(Object.keys(puntosPorPlaga).sort(), plagas.map((p) => p.value).sort());
  for (const plaga of plagas) {
    const puntos = puntosPorPlaga[plaga.value];
    assert.equal(puntos.length, 3, plaga.value);
    for (const punto of puntos) {
      assert.equal(typeof punto.texto, "string");
      assert.equal(punto.texto.length > 0, true, plaga.value);
      assert.equal(punto.x >= 14 && punto.x <= 626, true, `${plaga.value} x=${punto.x}`);
      assert.equal(punto.y >= 14 && punto.y <= 466, true, `${plaga.value} y=${punto.y}`);
    }
    for (let i = 0; i < puntos.length; i++) {
      for (let j = i + 1; j < puntos.length; j++) {
        assert.equal(
          distancia(puntos[i], puntos[j]) >= 60,
          true,
          `${plaga.value} ${i + 1}-${j + 1}`
        );
      }
    }
  }
});
