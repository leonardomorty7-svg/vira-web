export interface ProductBenefit {
  title: string;
  description: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ViraProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  benefit?: string;
  protocolCode?: string;
  tagline?: string;
  image?: string;
  detailedDescription?: string;
  whoItIsFor?: string;
  howItWorks?: string;
  science?: string;
  benefits?: ProductBenefit[];
  faqs?: ProductFAQ[];
}

export const products: ViraProduct[] = [
  { 
    id: '1', 
    name: 'Magnesio Premium', 
    category: 'Suplementación clínica', 
    price: 'Desde $180.000 COP', 
    protocolCode: 'VR-01',
    tagline: 'Restauración del sistema nervioso central.',
    benefit: 'Optimización de la arquitectura del sueño y modulación del cortisol nocturno.', 
    image: '/images/products/magnesio_premium.png',
    detailedDescription: 'Magnesio en forma quelada de grado clínico, estabilizado para maximizar la absorción a nivel neuronal. Un protocolo diseñado para inducir un estado de calma fisiológica, restaurar el equilibrio del sistema nervioso autónomo y optimizar las fases de sueño profundo sin alterar la agudeza matutina.',
    whoItIsFor: 'Individuos sometidos a alta exigencia cognitiva o estrés sistémico que requieren optimizar sus ciclos de recuperación nocturna y neutralizar la tensión neuromuscular.',
    howItWorks: 'El complejo de bisglicinato actúa selectivamente sobre los receptores NMDA y GABA, atenuando la hiperactividad del sistema nervioso simpático e induciendo una relajación clínica medible.',
    science: 'Síntesis molecular de alta biodisponibilidad que cruza la barrera intestinal y hematoencefálica con máxima eficiencia, respaldado por farmacocinética de precisión.',
    benefits: [
      { title: 'Arquitectura del Sueño Optimizada', description: 'Prolonga las fases REM y de sueño profundo para una reparación biológica completa.' },
      { title: 'Modulación del Estrés Fisiológico', description: 'Desactiva las vías de tensión neuromuscular de manera sostenida y natural.' },
      { title: 'Homeostasis del Sistema Autónomo', description: 'Restaura el equilibrio nervioso, fundamental en la prevención del envejecimiento celular prematuro.' }
    ],
    faqs: [
      { question: '¿Cuándo es mejor tomarlo?', answer: 'Se recomienda 30 a 60 minutos antes de dormir para obtener el mayor beneficio sobre el sueño.' },
      { question: '¿Genera dependencia?', answer: 'No. El magnesio es un mineral esencial que el cuerpo necesita y utiliza de forma natural en cientos de procesos fisiológicos.' }
    ]
  },
  { 
    id: '2', 
    name: 'Omega-3 Ultra', 
    category: 'Suplementación clínica', 
    price: 'Desde $220.000 COP', 
    protocolCode: 'VR-02',
    tagline: 'Modulación inflamatoria y protección cardiovascular.',
    benefit: 'Reducción de la inflamación sistémica celular y preservación de la integridad cognitiva.', 
    image: '/images/products/omega3_ultra.png',
    detailedDescription: 'Ácidos grasos esenciales hiper-concentrados de grado médico. Este suero biológico en cápsulas está formulado con fracciones purificadas de EPA y DHA para silenciar la inflamación de bajo grado, proteger el endotelio vascular y potenciar la neuroplasticidad.',
    whoItIsFor: 'Pacientes orientados hacia la longevidad preventiva que desean resguardar su salud cardiovascular, optimizar el rendimiento cerebral o mitigar respuestas inflamatorias crónicas.',
    howItWorks: 'Las fracciones lipídicas se integran directamente en las membranas celulares, optimizando la transducción de señales biológicas y promoviendo la síntesis de resolvinas que desactivan la inflamación sistémica.',
    science: 'Extracción en frío de grado farmacéutico con certificación IFOS 5 estrellas, garantizando ausencia absoluta de metales pesados, oxidación y contaminantes ambientales.',
    benefits: [
      { title: 'Preservación Neurológica', description: 'Fortalece la arquitectura de las membranas neuronales, apoyando la memoria y la claridad cognitiva.' },
      { title: 'Integridad Cardiovascular', description: 'Mantiene la elasticidad endotelial y optimiza el perfil lipídico en sangre.' },
      { title: 'Silenciamiento Inflamatorio', description: 'Desactiva los marcadores subclínicos de inflamación, el precursor primario del envejecimiento biológico.' }
    ],
    faqs: [
      { question: '¿Tiene sabor a pescado?', answer: 'No. La tecnología de encapsulado entérico y el alto nivel de frescura del producto eliminan cualquier retrogusto.' },
      { question: '¿Cuánto debo tomar?', answer: 'La dosis óptima depende de tu perfil inflamatorio. Tu médico puede orientarte en función de tus resultados de laboratorio.' }
    ]
  },
  { 
    id: '3', 
    name: 'Protocolo GLP-1', 
    category: 'Programa metabólico', 
    price: 'Requiere evaluación médica previa', 
    protocolCode: 'VR-03',
    tagline: 'Ingeniería metabólica de precisión.',
    benefit: 'Intervención médica de vanguardia para la optimización metabólica y la recomposición corporal celular.', 
    image: '/images/products/protocolo_glp1.png',
    detailedDescription: 'Un protocolo médico avanzado y altamente supervisado que integra farmacología GLP-1 de última generación con biometría continua. Diseñado para restaurar la sensibilidad a la insulina y reescribir las vías de señalización del metabolismo energético.',
    whoItIsFor: 'Pacientes con resistencia metabólica, inflamación del tejido adiposo o desbalances glucémicos que requieren una intervención médica rigurosa más allá de modificaciones convencionales de estilo de vida.',
    howItWorks: 'Los agonistas del receptor actúan a nivel hipotalámico y pancreático, modulando la secreción de insulina dependiente de glucosa, ralentizando el vaciamiento gástrico y silenciando las señales neuronales de la hiperfagia.',
    science: 'Protocolo clínico fundamentado en péptidos reguladores, respaldado por monitoreo biométrico continuo (CGM) y analíticas de sangre periódicas bajo estricta prescripción VIRA.',
    benefits: [
      { title: 'Recomposición Corporal Clínica', description: 'Aborda la grasa visceral sistémica, el tejido de mayor riesgo metabólico.' },
      { title: 'Estabilidad Glucémica de Precisión', description: 'Normaliza la curva de insulina, previniendo el daño vascular y la glicación celular.' },
      { title: 'Reprogramación Neurológica del Apetito', description: 'Restaura la comunicación natural entre el sistema digestivo y el centro de saciedad cerebral.' }
    ],
    faqs: [
      { question: '¿Es seguro a largo plazo?', answer: 'Sí, siempre bajo supervisión médica continua y como parte de un cambio integral de estilo de vida.' },
      { question: '¿Requiere receta médica?', answer: 'Sí. Este protocolo solo comienza tras una evaluación médica completa en VIRA.' }
    ]
  },
  { 
    id: '4', 
    name: 'Tretinoína Compounded', 
    category: 'Dermatología clínica', 
    price: 'Desde $145.000 COP', 
    protocolCode: 'VR-04',
    tagline: 'Regeneración celular dérmica.',
    benefit: 'Aceleración del recambio biológico y síntesis profunda de colágeno mediante formulación magistral.', 
    image: '/images/products/tretinoina_compounded.png',
    detailedDescription: 'Ingeniería dermatológica personalizada. Una formulación magistral de ácido retinoico puro estabilizado en una matriz biocompatible. Desarrollada para reprogramar el comportamiento de los fibroblastos y revertir clínicamente el fotoenvejecimiento.',
    whoItIsFor: 'Pacientes enfocados en preservar la integridad estructural de la piel, corregir fotodaño acumulado o establecer un régimen dermatológico preventivo de grado médico.',
    howItWorks: 'La molécula se enlaza directamente a los receptores retinoicos nucleares de la piel, ordenando a las células un aumento exponencial en el ciclo de renovación y estimulando la matriz de colágeno tipo I y III.',
    science: 'Compuesto bioactivo formulado bajo demanda en laboratorio clínico, garantizando potencias exactas (0.025% - 0.1%) y evitando la degradación molecular que afecta a los productos comerciales.',
    benefits: [
      { title: 'Micro-relieve Restaurado', description: 'Redensifica la matriz extracelular, afinando poros y alisando la textura microscópica.' },
      { title: 'Unificación del Tono Base', description: 'Interrumpe la transferencia de melanosomas, atenuando pigmentaciones clínicas.' },
      { title: 'Firmeza Estructural', description: 'Detiene la degradación de elastina y reconstruye el andamiaje natural del rostro.' }
    ],
    faqs: [
      { question: '¿Puedo usarlo de día?', answer: 'No. La tretinoína es fotosensible y debe aplicarse solo de noche, siempre acompañada de protector solar durante el día.' },
      { question: '¿Causa irritación al inicio?', answer: 'Es normal un período de adaptación. Tu médico te guiará para minimizar la irritación inicial y obtener los mejores resultados.' }
    ]
  },
  { 
    id: '5', 
    name: 'Panel Hormonal en Casa', 
    category: 'Diagnóstico', 
    price: 'Desde $390.000 COP', 
    protocolCode: 'VR-05',
    tagline: 'Arquitectura biométrica del sistema endocrino.',
    benefit: 'Análisis de ultra-precisión de las vías hormonales clave, procesado con rigor clínico sin abandonar la privacidad.', 
    image: '/images/products/panel_hormonal.png',
    detailedDescription: 'La biometría de precisión llevada a tu intimidad. Un sistema de recolección de fluidos especializado diseñado para mapear los ejes de cortisol, andrógenos y estrógenos. Revelamos el paisaje bioquímico exacto que rige tu vitalidad celular.',
    whoItIsFor: 'Individuos que exigen datos concretos sobre su envejecimiento biológico, fatiga celular o aquellos que buscan optimizar su longevidad metabólica basándose en ciencia de datos pura.',
    howItWorks: 'Mediante tecnología de estabilización de fluidos en casa, las muestras capturan fracciones hormonales bio-disponibles reales (no unidas a proteínas), ofreciendo un cuadro clínico más exacto que la serología estándar.',
    science: 'Análisis de espectrometría de masas y cromatografía líquida de alta resolución (LC-MS/MS) para garantizar la lectura de biomarcadores con un margen de error estadísticamente insignificante.',
    benefits: [
      { title: 'Mapeo de Alta Precisión', description: 'Decodifica el estado actual de tu sistema endocrino a nivel molecular.' },
      { title: 'Arquitectura de Tratamiento', description: 'Provee la línea base matemática necesaria para que nuestros especialistas diseñen un protocolo biológico personalizado.' },
      { title: 'Rastreo de Edad Biológica', description: 'Evalúa la caída silenciosa de las hormonas esteroideas asociadas al reloj biológico.' }
    ],
    faqs: [
      { question: '¿Es difícil tomar la muestra?', answer: 'No. El kit incluye instrucciones paso a paso claras y sencillas.' },
      { question: '¿Cuándo llegan los resultados?', answer: 'Habitualmente en 10 a 15 días hábiles desde la recepción de la muestra en el laboratorio.' }
    ]
  },
  { 
    id: '6', 
    name: 'NMN Longevidad', 
    category: 'Protocolo de longevidad', 
    price: 'Desde $310.000 COP', 
    protocolCode: 'VR-06',
    tagline: 'Restauración del capital metabólico celular.',
    benefit: 'Reactivación de la maquinaria mitocondrial y preservación de la juventud biológica a nivel epigenético.', 
    image: '/images/products/nmn_longevity.png',
    detailedDescription: 'Bio-optimización en su máxima expresión. Mononucleótido de nicotinamida estabilizado, la molécula precursora maestra que repone las reservas sistémicas de NAD+. Un pilar innegociable en los protocolos de prevención del envejecimiento celular.',
    whoItIsFor: 'Individuos comprometidos con la extensión de su healthspan que buscan neutralizar el declive mitocondrial asociado a la edad y preservar la integridad de su código genético.',
    howItWorks: 'La molécula atraviesa velozmente las membranas celulares, convirtiéndose inmediatamente en NAD+. Este metabolito reactiva las Sirtuinas (las proteínas de la longevidad) y optimiza la cadena de transporte de electrones en la mitocondria.',
    science: 'Sintetizado bajo ingeniería enzimática de última generación, garantizando una pureza molecular intacta superior al 99.8%, verificada por cromatografía analítica en laboratorios de terceros.',
    benefits: [
      { title: 'Resurgimiento Mitocondrial', description: 'Restaura la capacidad natural de la célula para sintetizar ATP, la moneda energética del cuerpo.' },
      { title: 'Preservación Epigenética', description: 'Acelera los mecanismos de reparación del ADN que evitan las mutaciones ligadas al envejecimiento.' },
      { title: 'Elasticidad Metabólica', description: 'Protege las vías de señalización de la insulina y mantiene el sistema vascular joven y dinámico.' }
    ],
    faqs: [
      { question: '¿Por qué no tomar NAD+ directamente?', answer: 'El NAD+ es una molécula demasiado grande para absorberse eficientemente. El NMN es su precursor directo y atraviesa las células con facilidad.' },
      { question: '¿Tiene efectos secundarios?', answer: 'En estudios clínicos ha demostrado ser seguro y bien tolerado. Consulta con tu médico antes de incorporarlo si sigues otros protocolos.' }
    ]
  }
];
