// Todos los textos de la enseñanza. Para cambiar algo, edita solo este archivo.
// tipo: portada | idea | cita | reflexion | cierre
// capas: partes del paisaje que aparecen en ese momento (y se quedan)
const SECCIONES = [
  {
    nombre: "Introducción", persona: "Luis", cielo: "amanecer",
    explicar: [
      "Muchas veces relacionamos la felicidad familiar con tener estabilidad económica, una casa, hijos exitosos o una vida sin problemas. Sin embargo, la Biblia enseña que la verdadera felicidad comienza cuando nuestra familia decide caminar con Dios.",
      "Una familia trascendentemente feliz no es una familia perfecta, sino una que, aun en medio de las dificultades, reconoce a Dios como el fundamento de su hogar."
    ],
    reflexion: "¿Estamos construyendo nuestro hogar alrededor de nuestras necesidades o estamos permitiendo que Dios sea el centro de nuestra familia?",
    pasos: [
      { tipo: "portada", titulo: "Una familia trascendentemente feliz", sub: "Salmos 128:1-2" },
      { tipo: "idea", titulo: "¿Qué significa tener una familia trascendentemente feliz?", dibujo: "pregunta" },
      { tipo: "idea", titulo: "A veces creemos que la felicidad es…", fichas: [["dinero", "Estabilidad económica"], ["casa", "Una casa"], ["graduado", "Hijos exitosos"], ["sinproblemas", "Una vida sin problemas"]] },
      { tipo: "idea", titulo: "Pero comienza cuando la familia decide caminar con Dios", sub: "No es una familia perfecta: es una familia con fundamento.", capas: ["cimiento"] },
      { tipo: "cita", ref: "Josué 24:15", titulo: "Decidir servir a Dios como familia.", dibujo: "decision", capas: ["familia"] },
      { tipo: "cita", ref: "Proverbios 24:3-4", titulo: "La sabiduría y el entendimiento edifican el hogar.", dibujo: "ladrillos", capas: ["paredes"] },
      { tipo: "cita", ref: "Salmos 127:1", titulo: "Dios debe ser quien edifique nuestra casa.", dibujo: "edifica", capas: ["techo"] },
      { tipo: "reflexion" }
    ]
  },
  {
    nombre: "Caminar juntos", persona: "Víctor Pérez", cielo: "manana",
    explicar: [
      "Una familia feliz necesita dirección espiritual. Temer a Dios no significa tenerle miedo, sino amarlo, respetarlo, obedecer su Palabra y reconocer su autoridad en nuestras vidas.",
      "Cuando Dios ocupa el primer lugar en el hogar, aprendemos a perdonar, tener paciencia, respetarnos y decidir conforme a sus enseñanzas.",
      "No se trata solamente de asistir juntos a la iglesia, sino de demostrar con acciones que estamos caminando con Dios."
    ],
    reflexion: "¿Se refleja en nuestra manera de tratar a nuestra familia que verdaderamente estamos caminando con Dios?",
    pasos: [
      { tipo: "portada", etiqueta: "Primer punto", titulo: "Caminar juntos en los caminos de Dios", sub: "Salmos 128:1", capas: ["camino", "puerta"] },
      { tipo: "idea", titulo: "Temer a Dios no es tenerle miedo", fichas: [["amar", "Amarlo"], ["respetar", "Respetarlo"], ["palabra", "Obedecer su Palabra"], ["corona", "Reconocer su autoridad"]] },
      { tipo: "idea", titulo: "Con Dios en primer lugar aprendemos a…", fichas: [["perdonar", "Perdonar"], ["paciencia", "Tener paciencia"], ["respeto", "Respetarnos"], ["decidir", "Decidir bien"]], sub: "No es solo ir juntos a la iglesia: se nota en lo que hacemos." },
      { tipo: "cita", ref: "Deuteronomio 6:6-7", titulo: "Enseñar la Palabra de Dios dentro del hogar.", dibujo: "libro" },
      { tipo: "cita", ref: "Colosenses 3:13-14", titulo: "Perdonarnos y mantenernos unidos en amor.", dibujo: "corazones" },
      { tipo: "cita", ref: "Proverbios 3:5-6", titulo: "Reconocer a Dios en todos nuestros caminos.", dibujo: "camino" },
      { tipo: "reflexion" }
    ]
  },
  {
    nombre: "Gratitud", persona: "Ana", cielo: "dia",
    explicar: [
      "Dios nos permite disfrutar del fruto de nuestro trabajo y debemos aprender a valorar sus bendiciones.",
      "Muchas veces nos enfocamos tanto en lo que nos falta que olvidamos agradecer por lo que tenemos.",
      "La verdadera felicidad no está solamente en cuánto tenemos, sino en disfrutar con gratitud lo que Dios nos ha permitido recibir.",
      "También debemos cuidar que las responsabilidades laborales no nos hagan descuidar a la familia."
    ],
    reflexion: "¿Estamos disfrutando y agradeciendo las bendiciones que Dios ya puso en nuestras manos o vivimos concentrados en lo que todavía nos falta?",
    pasos: [
      { tipo: "portada", etiqueta: "Segundo punto", titulo: "Disfrutar con gratitud el fruto del esfuerzo", sub: "Salmos 128:2", capas: ["arbol"] },
      { tipo: "idea", titulo: "Agradecer por lo que ya tenemos", fichas: [["pan", "El alimento"], ["trabajo", "El trabajo"], ["familia", "La familia"], ["amanecer", "Las oportunidades de cada día"]] },
      { tipo: "idea", titulo: "Que el trabajo no nos haga descuidar a la familia", sub: "La felicidad no está solo en cuánto tenemos, sino en disfrutarlo con gratitud.", dibujo: "equilibrio" },
      { tipo: "cita", ref: "Eclesiastés 3:12-13", titulo: "Disfrutar del fruto de nuestro trabajo como un regalo de Dios.", dibujo: "mesa" },
      { tipo: "cita", ref: "1 Tesalonicenses 5:18", titulo: "Dar gracias en toda circunstancia.", dibujo: "gracias" },
      { tipo: "cita", ref: "Filipenses 4:11-12", titulo: "Aprender a estar contentos en cualquier situación.", dibujo: "brote" },
      { tipo: "reflexion" }
    ]
  },
  {
    nombre: "Ofrendar", persona: "Mayra", cielo: "tarde",
    explicar: [
      "Todo lo que tenemos proviene de Dios, y nuestra manera de administrar los recursos también refleja nuestra relación con Él.",
      "Ofrendar no es solamente entregar dinero: es una expresión de gratitud, obediencia y reconocimiento de que Dios es nuestro proveedor.",
      "Obediencia: poner a Dios en primer lugar, también en las finanzas y decisiones.",
      "Generosidad: compartir y ayudar a quienes lo necesitan, sin esperar nada a cambio.",
      "Buena administración: cuidar los recursos, evitando el desperdicio y las decisiones impulsivas."
    ],
    reflexion: "¿Estamos enseñando en nuestro hogar a depender de las riquezas o a confiar en Dios y administrar responsablemente lo que Él nos da?",
    pasos: [
      { tipo: "portada", etiqueta: "Tercer punto", titulo: "Ofrendar en familia", sub: "Salmos 128:2", capas: ["ofrenda"] },
      { tipo: "idea", titulo: "Ofrendar es más que entregar dinero", fichas: [["gratitud", "Gratitud"], ["obediencia", "Obediencia"], ["provee", "Reconocer que Dios provee"]] },
      { tipo: "idea", titulo: "Tres principios para la familia", fichas: [["obediencia", "1 · Obediencia"], ["generosidad", "2 · Generosidad"], ["administracion", "3 · Buena administración"]] },
      { tipo: "cita", ref: "Proverbios 3:9-10", titulo: "Honrar a Dios con nuestros bienes.", dibujo: "canasta" },
      { tipo: "cita", ref: "2 Corintios 9:6-7", titulo: "Dar con alegría y generosidad.", dibujo: "siembra" },
      { tipo: "cita", ref: "Lucas 16:10", titulo: "Ser fieles en lo poco y en lo mucho.", dibujo: "monedas" },
      { tipo: "cita", ref: "1 Timoteo 6:17-18", titulo: "Poner nuestra esperanza en Dios y ser generosos.", dibujo: "ancla" },
      { tipo: "reflexion" }
    ]
  },
  {
    nombre: "Conclusión", persona: "Fernanda", cielo: "noche",
    explicar: [
      "Una familia trascendentemente feliz se construye cada día cuando buscamos a Dios, agradecemos sus bendiciones y vivimos conforme a sus principios.",
      "No necesitamos una familia perfecta, pero sí un corazón dispuesto a cambiar, perdonar, aprender y permitir que Dios transforme el hogar.",
      "Nuestras acciones enseñan a las generaciones que vienen. No solo hay que dejar bienes materiales, sino una herencia de fe, amor y obediencia a Dios.",
      "Hoy tenemos la oportunidad de fortalecer nuestros hogares, poner nuevamente a Dios en el centro y vivir conforme a su Palabra."
    ],
    reflexion: "¿Qué clase de familia estamos construyendo? ¿Un hogar que solamente busca bienestar material o un hogar que desea agradar a Dios?",
    pasos: [
      { tipo: "portada", etiqueta: "Conclusión", titulo: "Una familia que deja una huella eterna", sub: "Salmos 128:1-2", capas: ["luz"] },
      { tipo: "idea", titulo: "Se construye cada día cuando…", fichas: [["buscar", "Buscamos a Dios"], ["gratitud", "Agradecemos sus bendiciones"], ["decidir", "Vivimos sus principios"]] },
      { tipo: "idea", titulo: "La mejor herencia no es material", fichas: [["fe", "Fe"], ["amar", "Amor"], ["obediencia", "Obediencia a Dios"]], capas: ["huellas"] },
      { tipo: "cita", ref: "Deuteronomio 6:6-7", titulo: "Transmitir la Palabra de Dios a nuestros hijos.", dibujo: "llama" },
      { tipo: "cita", ref: "Salmos 78:4", titulo: "Contar a las siguientes generaciones las obras del Señor.", dibujo: "relato" },
      { tipo: "cita", ref: "Proverbios 22:6", titulo: "Instruir al niño en su camino.", dibujo: "arbolito" },
      { tipo: "reflexion" },
      { tipo: "cierre", titulo: "No construyamos solamente hogares donde nuestros hijos puedan crecer; construyamos hogares donde aprendan a conocer, amar y seguir a Dios." }
    ]
  }
];
