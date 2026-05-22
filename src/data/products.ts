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
    tagline: 'Optimización del descanso profundo.',
    benefit: 'Optimización del sueño profundo y recuperación del sistema nervioso central.', 
    image: '/images/products/magnesio_premium.png',
    detailedDescription: 'Un compuesto quelatado de alta biodisponibilidad diseñado para penetrar la barrera hematoencefálica, optimizando la arquitectura del sueño y la resiliencia neuronal.',
    whoItIsFor: 'Personas con altos niveles de estrés oxidativo, deportistas de élite o individuos con fragmentación del sueño.',
    howItWorks: 'El Magnesio Bisglicinato actúa como un agonista de los receptores GABA, induciendo un estado de relajación biológica sin efectos sedantes residuales.',
    science: 'Combinación de Bisglicinato y Taurato para maximizar la absorción intracelular y el soporte cardiovascular.',
    benefits: [
      { title: 'Recuperación SNC', description: 'Acelera la desinflamación del sistema nervioso tras periodos de alta carga cognitiva.' },
      { title: 'Arquitectura del Sueño', description: 'Aumenta la duración de las fases REM y N3 (sueño profundo).' },
      { title: 'Balance Electrolítico', description: 'Mantiene la polarización celular óptima para prevenir calambres y fatiga.' }
    ],
    faqs: [
      { question: '¿Cuándo debo tomarlo?', answer: 'Se recomienda 30-60 minutos antes de dormir para maximizar el efecto neuro-relajante.' },
      { question: '¿Causa dependencia?', answer: 'No, es un mineral esencial que el cuerpo utiliza para más de 300 reacciones bioquímicas.' }
    ]
  },
  { 
    id: '2', 
    name: 'Omega-3 Ultra', 
    category: 'Suplementación clínica', 
    price: 'Desde $220.000 COP', 
    protocolCode: 'VR-02',
    tagline: 'Modulación de la inflamación sistémica.',
    benefit: 'Modulación de la inflamación sistémica y soporte neurocognitivo avanzado.', 
    image: '/images/products/omega3_ultra.png',
    detailedDescription: 'Concentrado de triglicéridos marinos con niveles farmacéuticos de EPA y DHA, procesado mediante destilación molecular para garantizar pureza absoluta.',
    whoItIsFor: 'Individuos buscando longevidad cardiovascular, optimización de la memoria y control de micro-inflamación.',
    howItWorks: 'Incorpora ácidos grasos esenciales en las membranas celulares, mejorando la fluidez y la señalización inter-neuronal.',
    science: 'Certificación IFOS 5 estrellas, garantizando la ausencia de metales pesados y contaminantes ambientales.',
    benefits: [
      { title: 'Neuroprotección', description: 'Soporta la integridad estructural del cerebro y la retina.' },
      { title: 'Salud Endotelial', description: 'Mejora la elasticidad arterial y reduce el riesgo de eventos cardiovasculares.' },
      { title: 'Resolución Inflamatoria', description: 'Precursor de resolvinas que apagan activamente la inflamación sistémica.' }
    ],
    faqs: [
      { question: '¿Tiene sabor a pescado?', answer: 'Nuestra tecnología de recubrimiento entérico y frescura extrema eliminan cualquier retro-gusto.' },
      { question: '¿Cuál es la dosis ideal?', answer: 'Depende de tus niveles de inflamación, pero generalmente 2-3 cápsulas diarias con alimentos.' }
    ]
  },
  { 
    id: '3', 
    name: 'Protocolo GLP-1', 
    category: 'Manejo metabólico', 
    price: 'Requiere evaluación', 
    protocolCode: 'VR-03',
    tagline: 'Reprogramación de la eficiencia metabólica.',
    benefit: 'Reprogramación metabólica para composición corporal y control insulínico.', 
    image: '/images/products/protocolo_glp1.png',
    detailedDescription: 'Protocolo farmacológico y nutricional asistido por IA para la modulación de la hormona GLP-1, optimizando la saciedad y el metabolismo de las grasas.',
    whoItIsFor: 'Pacientes con resistencia a la insulina, sobrepeso persistente o desbalances metabólicos severos.',
    howItWorks: 'Mimetiza la acción de las incretinas naturales, ralentizando el vaciado gástrico y optimizando la respuesta insulínica.',
    science: 'Uso de agonistas de GLP-1 de última generación bajo supervisión médica continua y monitoreo biométrico.',
    benefits: [
      { title: 'Pérdida de Grasa Visceral', description: 'Ataca específicamente la grasa más peligrosa metabólicamente.' },
      { title: 'Control Glucémico', description: 'Estabiliza los niveles de azúcar en sangre de manera predecible.' },
      { title: 'Supresión de Cravings', description: 'Elimina el hambre emocional al actuar directamente sobre los centros de recompensa cerebral.' }
    ],
    faqs: [
      { question: '¿Es seguro a largo plazo?', answer: 'Sí, bajo supervisión médica constante y como parte de un cambio de estilo de vida.' },
      { question: '¿Requiere receta?', answer: 'Sí, este protocolo solo se inicia tras una evaluación médica exhaustiva en VIRA.' }
    ]
  },
  { 
    id: '4', 
    name: 'Tretinoína Compounded', 
    category: 'Skincare clínico', 
    price: 'Desde $145.000 COP', 
    protocolCode: 'VR-04',
    tagline: 'Bio-estimulación del recambio celular.',
    benefit: 'Aceleración del recambio celular y estimulación profunda de colágeno.', 
    image: '/images/products/tretinoina_compounded.png',
    detailedDescription: 'Formulación magistral de ácido retinoico puro en una base hidratante de grado médico para minimizar la irritación mientras maximiza la renovación dérmica.',
    whoItIsFor: 'Individuos buscando revertir el foto-daño, tratar acné adulto o prevenir el envejecimiento cutáneo intrínseco.',
    howItWorks: 'Interactúa con los receptores nucleares de las células de la piel para normalizar el recambio celular y aumentar la producción de colágeno tipo I.',
    science: 'Concentraciones personalizadas (0.025% a 0.1%) estabilizadas para garantizar la potencia de la molécula.',
    benefits: [
      { title: 'Re-texturización', description: 'Suaviza la textura de la piel y reduce el tamaño aparente de los poros.' },
      { title: 'Anti-pigmentación', description: 'Ayuda a dispersar la melanina acumulada y prevenir nuevas manchas.' },
      { title: 'Arquitectura Dérmica', description: 'Engrosa la dermis profunda para una piel más firme y resiliente.' }
    ],
    faqs: [
      { question: '¿Puedo usarlo de día?', answer: 'No, la Tretinoína es fotosensible y debe usarse estrictamente de noche con protección solar diurna.' },
      { question: '¿Causa irritación?', answer: 'Es normal un periodo de "retinización". Nuestros médicos te guiarán para minimizarlo.' }
    ]
  },
  { 
    id: '5', 
    name: 'Panel Hormonal en Casa', 
    category: 'Diagnóstico', 
    price: 'Desde $390.000 COP', 
    protocolCode: 'VR-05',
    tagline: 'Mapeo endocrino de precisión.',
    benefit: 'Mapeo endocrino de precisión para personalización de protocolos antienvejecimiento.', 
    image: '/images/products/panel_hormonal.png',
    detailedDescription: 'Kit de recolección biométrica de alta precisión que permite mapear los niveles de hormonas clave (Cortisol, Testosterona, Estrógenos, DHEA) desde la comodidad de tu hogar.',
    whoItIsFor: 'Personas experimentando fatiga inexplicable, pérdida de libido, cambios de humor o que desean optimizar su longevidad.',
    howItWorks: 'Recolección de muestra biológica seca enviada a nuestro laboratorio aliado para análisis mediante espectrometría de masas.',
    science: 'Validación clínica superior a los exámenes de sangre tradicionales para hormonas esteroideas debido a la medición de fracciones libres.',
    benefits: [
      { title: 'Claridad Diagnóstica', description: 'Entiende exactamente qué está pasando con tu sistema endocrino.' },
      { title: 'Protocolos a Medida', description: 'La base de datos necesaria para personalizar tu suplementación y estilo de vida.' },
      { title: 'Monitoreo de Longevidad', description: 'Rastrea cómo envejeces internamente y ajusta el rumbo proactivamente.' }
    ],
    faqs: [
      { question: '¿Es difícil tomar la muestra?', answer: 'No, el kit incluye instrucciones paso a paso muy sencillas.' },
      { question: '¿En cuánto tiempo están los resultados?', answer: 'Generalmente en 10-15 días hábiles tras la recepción de la muestra.' }
    ]
  },
  { 
    id: '6', 
    name: 'NMN Longevity', 
    category: 'Protocolo longevidad', 
    price: 'Desde $310.000 COP', 
    protocolCode: 'VR-06',
    tagline: 'Restauración del NAD+ celular.',
    benefit: 'Restauración de niveles de NAD+ celulares para vitalidad mitocondrial.', 
    image: '/images/products/nmn_longevity.png',
    detailedDescription: 'Mononucleótido de Nicotinamida de alta pureza (>99%), el precursor más directo del NAD+, esencial para la reparación del ADN y la función mitocondrial.',
    whoItIsFor: 'Optimistas de la longevidad, personas mayores de 30 años buscando mantener vitalidad celular y prevenir el declive metabólico.',
    howItWorks: 'Eleva los niveles de NAD+ sistémico, activando las sirtuinas (genes de la longevidad) y mejorando la producción de energía (ATP).',
    science: 'Producido mediante síntesis enzimática verde para garantizar la ausencia de solventes químicos residuales.',
    benefits: [
      { title: 'Energía Mitocondrial', description: 'Aumenta la capacidad de tus células para generar energía biológica.' },
      { title: 'Reparación del ADN', description: 'Facilita la acción de las enzimas PARP encargadas de la integridad genómica.' },
      { title: 'Metabolismo Juvenil', description: 'Ayuda a mantener la sensibilidad a la insulina y la salud vascular.' }
    ],
    faqs: [
      { question: '¿Por qué no tomar NAD+ directamente?', answer: 'El NAD+ es una molécula demasiado grande para entrar eficientemente en la mayoría de las células; el NMN sí puede.' },
      { question: '¿Tiene efectos secundarios?', answer: 'En estudios clínicos se ha mostrado seguro y bien tolerado en dosis de hasta 1000mg diarios.' }
    ]
  }
];
