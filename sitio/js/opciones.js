export const plagas = [
  { value: "cucarachas", label: "cucarachas" },
  { value: "chulupi-aleman", label: "chulupi alemán" },
  { value: "roedores", label: "roedores" },
  { value: "hormigas", label: "hormigas" },
  { value: "mosquitos", label: "mosquitos" },
  { value: "moscas", label: "moscas" },
  { value: "aranas", label: "arañas" },
  { value: "no-se", label: "no sé qué plaga es" }
];

export const lugares = [
  { value: "restaurante", label: "un restaurante" },
  { value: "oficina", label: "una oficina" },
  { value: "condominio", label: "un condominio" },
  { value: "industria-almacen", label: "una industria o almacén" },
  { value: "local-comercial", label: "un local comercial" },
  { value: "casa", label: "una casa" },
  { value: "departamento", label: "un departamento" }
];

export const zonas = [
  { value: "centro", label: "Centro" },
  { value: "norte", label: "Norte" },
  { value: "sur", label: "Sur" },
  { value: "este", label: "Este" },
  { value: "oeste", label: "Oeste" },
  { value: "equipetrol", label: "Equipetrol" },
  { value: "plan-3000", label: "Plan 3000" },
  { value: "villa-1ro-de-mayo", label: "Villa 1ro de Mayo" },
  { value: "pampa-de-la-isla", label: "Pampa de la Isla" },
  { value: "otra", label: "Otra zona" }
];

export const puntosPorPlaga = {
  cucarachas: [
    { texto: "Desagüe de la cocina", x: 270, y: 134 },
    { texto: "Rejilla del baño", x: 543, y: 285 },
    { texto: "Rincón húmedo del depósito", x: 424, y: 192 }
  ],
  "chulupi-aleman": [
    { texto: "Detrás de la cocina", x: 151, y: 34 },
    { texto: "Motor del refrigerador", x: 64, y: 174 },
    { texto: "Grietas del mesón", x: 216, y: 244 }
  ],
  roedores: [
    { texto: "Depósito", x: 486, y: 116 },
    { texto: "Puerta de servicio", x: 614, y: 336 },
    { texto: "Basura del patio", x: 492, y: 438 }
  ],
  hormigas: [
    { texto: "Zócalo de la cocina", x: 180, y: 204 },
    { texto: "Marco de la ventana", x: 24, y: 104 },
    { texto: "Estante de alimentos", x: 486, y: 38 }
  ],
  mosquitos: [
    { texto: "Macetas del patio", x: 500, y: 348 },
    { texto: "Agua acumulada", x: 536, y: 402 },
    { texto: "Canaleta", x: 596, y: 452 }
  ],
  moscas: [
    { texto: "Basurero", x: 492, y: 438 },
    { texto: "Puerta de servicio", x: 614, y: 336 },
    { texto: "Trampa de grasa", x: 362, y: 46 }
  ],
  aranas: [
    { texto: "Esquina del depósito", x: 420, y: 36 },
    { texto: "Detrás de los estantes", x: 604, y: 120 },
    { texto: "Muro del patio", x: 480, y: 392 }
  ],
  "no-se": [
    { texto: "Cocina", x: 208, y: 116 },
    { texto: "Depósito", x: 512, y: 116 },
    { texto: "Baño", x: 543, y: 285 }
  ]
};
