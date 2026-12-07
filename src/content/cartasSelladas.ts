/**
 * 💌  CARTAS SELLADAS
 * ─────────────────────────────────────────────────────────────
 * Cartas que ella ve cerradas con candado y una cuenta regresiva, y que se
 * abren solas en su fecha (a medianoche, con la hora de su celular).
 * Agrega todas las que quieras. Escríbelas antes de su fecha: hasta ese día
 * ella solo ve el sobre cerrado.
 */
export type CartaSellada = {
  /** Cuándo se abre: "AÑO-MES-DÍATHORA:MIN:SEG". */
  abre: string;
  /** Lo que se ve en el sobre (también antes de abrirse). */
  titulo: string;
  saludo: string;
  parrafos: string[];
  firma: string;
};

export const cartasSelladas: CartaSellada[] = [
  {
    abre: "2026-11-07T00:00:00",
    titulo: "Un año desde que nos conocimos",
    saludo: "Mi vida linda esta carta es para ti,",
    parrafos: [
      "Hoy cumplimos 9 meses mi cielooooo, el tiempo pasa tan pero tan rápido juntos mi amorcito linda, que no puedo creer que hace un año exactamente nos conocimos mi cielo, hace un año llegó la persona más importante de mi vida, tú llegaste a mi vida mi cielo, desde ese día ha sido todo felicidad mi amorcito, no tengo palabras suficientes para expresarte todo lo que siento mi cielo.",
      "Para mí es un año entero de felicidad y alegría contigo mi vida, podrá no significar mucho en número mi amorcito pero si significa mucho para mí, porque exactamente hace un año mi vida cambió para bien, ahora soy el hombre más feliz del mundo y todos los días lo agradezco porque la lotería que me saqué contigo no cualquiera se la gana.",
      "Tener una mujer tan inteligente maravillosa hermosa como tú mi cielo, eres literalmente un sueño hecho realidad mi vida linda no puedo ni describir cuán feliz estoy contigo a mi lado, lo único que hago todo el día es pensarte mi cielo, siempre estás metida en mi mente tú ya sabes que es tu segunda casa mi vida, y créeme que en todo este año entero que hemos pasado juntos, mes cada día cada hora cada minuto y segundo lo único que ha pasado es crecer mi amor por ti.",
      "No puedo vivir sin ti sin mi niña preciosa mi mujer de mis sueños, mi futura esposita, la mamá de nuestros hijos, tú eres mi todo mi cielo y perdón si a veces la cago y depronto sin querer te lastimo pero enserio que nunca más quisiera que pase eso, yo quiero ser tu felicidad y tu lugar seguro así como tú lo eres en cada momento para mí.",
      "Este solo es un año más de los muchos que vamos a estar junticos, porque nos espera toda una vida juntos y se que con mucho amor y esfuerzo lo conseguiremos porque los dos queremos un futuro precioso juntos, felices 9 meses mi cielito hermosa, lo eres todo para mí y quiero que esta cartica se quede inmortalizada para ti.",
      "Espero que si te acuerdes de abrir esta cartica porque la hice con mucho amor mi cielo, pero yo sé que si mi cielo, que la esperas con muchas ansias así como yo espero con muchas ansias nuestro día especial del mes y lo seguiré haciendo hasta el fin del tiempo del universo.",
      "Te amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo",
    ],
    firma: "Tu Esposo",
  },
  {
    abre: "2026-12-07T00:00:00",
    titulo: "Un año desde que empezamos a extrañarnos",
    saludo: "Mi cielito hermosa esta cartica es para ti,",
    parrafos: [
      "Hoy cumplimos 10 meses mi amorcitooooo, 10 meses de ser el hombre más feliz del mundo a tu lado mi cielo, y no sé cómo lo haces pero cada mes que pasa te amo más que el anterior mi vida linda. Esta cartica te la quiero escribir recordando unos días muy especiales para mí, porque justo por estas fechas hace un año fue cuando empezamos a conocernos de verdad mi cielo, cuando todo apenas estaba empezando pero ya se sentía tan pero tan bonito.",
      "Me acuerdo mucho de esos días mi amor, de cómo cada vez hablábamos más, de cómo cada día quería saber más y más de ti, de tus cositas, de lo que te gustaba, de cómo eras, y entre más te conocía más me encantabas mi cielo. Y me acuerdo que ya me estabas esperando mi vida, que estabas pendientica de mí y te preocupabas un poquito por mí, y aunque tú no lo sepas eso para mí significaba muchísimo mi amorcito, porque ahí sentí que una mujer tan linda como tú ya me estaba guardando un pedacito de su corazoncito, y yo me hacía el tranquilo pero por dentro no cabía de la felicidad.",
      "Y después me tocó irme un mes a mi pueblo mi cielo, y ese mes fue eterno, te lo juro que fue el mes más largo de toda mi vida. Yo pensaba que iba a ser un mes normal pero no mi amor, todos los días te pensaba, todos los días quería devolverme, contaba los días para verte otra vez y cada mensajito tuyo era lo más lindo de mi día. Estaba allá lejos pero mi mente y mi corazón estaban todo el tiempo contigo mi vida.",
      "Y fue justo en esa espera mi cielo que nos dimos cuenta de lo enamorados que estábamos, de cuánto nos extrañábamos y de que esto que sentíamos no era cualquier cosa, era algo muy grande y muy bonito. Yo creo que la distancia nos mostró lo que ya sentíamos, que ya no queríamos estar el uno sin el otro mi amor, y desde ahí supe que tú eras la mujer de mi vida. Por eso cuando por fin nos volvimos a ver fue la felicidad más grande del mundo mi cielo, sentí que todo volvía a estar en su lugar.",
      "Y mírenos ahora mi amor, 10 meses después y yo te sigo extrañando igualito que ese mes cada ratico que no estoy contigo, porque tú eres mi casa, mi lugar seguro y mi persona favorita de todo el universo. Gracias por esperarme en ese entonces mi vida, gracias por preocuparte por mí desde el principio y por seguir haciéndolo todos los días, yo te prometo que siempre voy a estar para ti así como tú estuviste para mí, y que si algún día nos toca estar lejos otra vez ya sabemos que nada ni nadie nos separa, porque lo nuestro es para siempre.",
      "Felices 10 meses mi cielito hermosa, mi niña preciosa, mi futura esposita, la mamá de nuestros hijos, te amo con todo mi corazón y quiero que esta cartica también se quede inmortalizada para ti, como cada recuerdo bonito que hemos hecho junticos y todos los que nos faltan por hacer, que son muchísimos.",
      "Te amoooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo",
    ],
    firma: "Tu Esposo",
  },
  {
    abre: "2027-01-07T00:00:00",
    titulo: "11 meses",
    saludo: "Mi vida:",
    parrafos: ["Escribe aquí la carta de los 11 meses."],
    firma: "Tu Esposo",
  },
  {
    abre: "2027-02-07T00:00:00",
    titulo: "¡Un año juntos!",
    saludo: "Mi amor:",
    parrafos: ["Escribe aquí la carta de nuestro primer año."],
    firma: "Tu Esposo",
  },
];

/** Lo que dices cuando hay una carta nueva para abrir. */
export const avisoCartaNueva = "Psst… hoy se abrió una carta sellada para ti. Está en la mochila 💌";
