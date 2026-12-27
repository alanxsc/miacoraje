import { plagas, lugares, zonas } from "./opciones.js?v=f6cb4053";

const porValue = (lista) => new Map(lista.map((opcion) => [opcion.value, opcion.label]));
const plagasPorValue = porValue(plagas);
const lugaresPorValue = porValue(lugares);
const zonasPorValue = porValue(zonas);

const WHATSAPP = "https://wa.me/59177360083?text=";
const INSPECCION = "Hola, quisiera pedir la inspección gratuita.";

export function crearMensaje({ plaga = "", lugar = "", zona = "" } = {}) {
  const plagaLabel = plagasPorValue.get(plaga);
  const lugarLabel = lugaresPorValue.get(lugar);
  const zonaLabel = zonasPorValue.get(zona);
  const otraZona = zona === "otra";

  let mensaje;
  if (plagaLabel) {
    mensaje = plaga === "no-se"
      ? "Hola, tengo una plaga que no identifico"
      : `Hola, necesito controlar ${plagaLabel}`;
    if (lugarLabel) mensaje += ` en ${lugarLabel}`;
    if (otraZona) return `${mensaje}. Quisiera pedir la inspección gratuita. Mi zona es: `;
    if (zonaLabel) mensaje += `, zona ${zonaLabel}`;
    return `${mensaje}. Quisiera pedir la inspección gratuita.`;
  }

  mensaje = "Hola, quisiera pedir la inspección gratuita";
  if (lugarLabel) mensaje += ` en ${lugarLabel}`;
  if (otraZona) return `${mensaje}. Mi zona es: `;
  if (zonaLabel) mensaje += `, zona ${zonaLabel}`;
  return `${mensaje}.`;
}

export function crearMensajeServicio(servicio) {
  if (servicio === "desinfeccion") return "Hola, quisiera cotizar una desinfección.";
  if (servicio === "limpieza") return "Hola, quisiera cotizar una limpieza integral.";
  if (servicio === "jardineria") return "Hola, quisiera cotizar un trabajo de jardinería.";
  return INSPECCION;
}

export function crearUrl(mensaje) {
  return WHATSAPP + encodeURIComponent(mensaje);
}
