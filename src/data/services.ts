export interface ViraService {
  id: number;
  slug: string;
  category: 'medicina-preventiva' | 'longevidad' | 'salud-hormonal' | 'bienestar-mental' | 'estetica-medica' | 'diagnostico' | 'salud-sexual' | 'medicina-del-sueno' | 'salud-cardiovascular' | 'chequeos';
  objective: 'prevenir' | 'optimizar' | 'tratar' | 'rejuvenecer';
  symbol: 'shield' | 'wave' | 'triangle' | 'sine' | 'spiral' | 'hexagon' | 'arcs' | 'moon' | 'diamond' | 'grid' | 'square';
  title: string;
  subtitle: string;
  description: string;
  sessions: number;
  format: 'Presencial' | 'Híbrido' | 'Online';
  tags: string[];
  featured: boolean;
  heroImage: string;
  protocolBlocks: { title: string; description: string }[];
  technologyDetails: string;
  benefits: string[];
}

export const services: ViraService[] = [
  {
    id: 1,
    slug: 'medicina-preventiva',
    category: 'medicina-preventiva',
    objective: 'prevenir',
    symbol: 'shield',
    title: 'Medicina Preventiva',
    subtitle: 'Intervención antes del síntoma',
    description: 'Checkup avanzado, perfiles genómicos y evaluación de riesgo para una salud inquebrantable.',
    sessions: 2,
    format: 'Presencial',
    tags: ['Genómica', 'Riesgo Cardiovascular', 'Checkup Premium'],
    featured: true,
    heroImage: '/images/specialties/preventive_full_1778707921532.png',
    protocolBlocks: [
      { title: 'Biometría Profunda', description: 'Mapeo de más de 100 biomarcadores clave.' },
      { title: 'Genómica Clínica', description: 'Análisis de predisposición y variantes de riesgo.' },
      { title: 'Consulta de Longevidad', description: 'Interpretación experta y plan de acción.' }
    ],
    technologyDetails: 'Utilizamos algoritmos de IA para correlacionar datos genómicos con biomarcadores en tiempo real, prediciendo riesgos antes de que sean síntomas.',
    benefits: ['Prevención proactiva', 'Claridad biológica', 'Optimización de vida']
  },
  {
    id: 2,
    slug: 'manejo-de-peso',
    category: 'medicina-preventiva',
    objective: 'optimizar',
    symbol: 'wave',
    title: 'Manejo de Peso',
    subtitle: 'Ingeniería metabólica',
    description: 'Protocolos metabólicos personalizados, análisis del microbioma y medicina de precisión.',
    sessions: 6,
    format: 'Híbrido',
    tags: ['Metabolismo', 'Microbioma', 'Composición Corporal'],
    featured: true,
    heroImage: '/images/specialties/weight_full_1778707934699.png',
    protocolBlocks: [
      { title: 'Análisis Metabólico', description: 'Evaluación de RMR y flexibilidad metabólica.' },
      { title: 'Mapeo de Microbioma', description: 'Estudio de flora intestinal y absorción.' },
      { title: 'Intervención de Precisión', description: 'Plan nutricional basado en respuesta biológica.' }
    ],
    technologyDetails: 'Monitoreo continuo de glucosa y análisis de datos metabólicos para ajustar el protocolo de manera dinámica y personalizada.',
    benefits: ['Composición óptima', 'Energía estable', 'Salud digestiva']
  },
  {
    id: 3,
    slug: 'salud-hormonal',
    category: 'salud-hormonal',
    objective: 'optimizar',
    symbol: 'triangle',
    title: 'Salud Hormonal',
    subtitle: 'Equilibrio endocrino de precisión',
    description: 'Optimización de testosterona, estrógenos, tiroides y cortisol para restaurar la vitalidad.',
    sessions: 4,
    format: 'Híbrido',
    tags: ['Testosterona', 'Tiroides', 'Rendimiento'],
    featured: true,
    heroImage: '/images/specialties/hormonal_full_1778707968024.png',
    protocolBlocks: [
      { title: 'Panel Hormonal', description: 'Estudio completo de ejes endocrinos.' },
      { title: 'Soporte BHRT', description: 'Terapia de reemplazo hormonal bioidéntica.' },
      { title: 'Seguimiento Mensual', description: 'Ajuste de dosis basado en labs frecuentes.' }
    ],
    technologyDetails: 'Sistemas de monitoreo de respuesta hormonal para garantizar niveles óptimos con mínima intervención.',
    benefits: ['Vitalidad restaurada', 'Claridad mental', 'Mejora de desempeño']
  },
  {
    id: 4,
    slug: 'bienestar-mental',
    category: 'bienestar-mental',
    objective: 'tratar',
    symbol: 'sine',
    title: 'Bienestar Mental',
    subtitle: 'Claridad cognitiva y resiliencia',
    description: 'Neuropsiquiatría funcional enfocada en la optimización del rendimiento cognitivo y modulación avanzada de la carga alostática.',
    sessions: 6,
    format: 'Online',
    tags: ['Neuropsiquiatría', 'Eje HPA', 'Cognición'],
    featured: false,
    heroImage: '/images/specialties/mental_full_1778707988110.png',
    protocolBlocks: [
      { title: 'Eje HPA y Neurotransmisores', description: 'Mapeo salival del ciclo de cortisol libre, DHEA y metabolitos urinarios de catecolaminas.' },
      { title: 'Barrera Hematoencefálica', description: 'Evaluación de marcadores de neuroinflamación y permeabilidad celular profunda.' },
      { title: 'Protocolo de Nootrópicos', description: 'Diseño científico de adaptógenos, precursores moleculares y soporte cognitivo avanzado.' }
    ],
    technologyDetails: 'Integración continua de la variabilidad de la frecuencia cardíaca (HRV) y biomarcadores inmunológicos para regular dinámicamente el sistema autónomo.',
    benefits: ['Resiliencia biológica al estrés severo', 'Claridad y foco cognitivo ininterrumpido', 'Restauración del balance restaurativo circadiano']
  },
  {
    id: 5,
    slug: 'longevidad',
    category: 'longevidad',
    objective: 'rejuvenecer',
    symbol: 'spiral',
    title: 'Longevidad',
    subtitle: 'El mapa biológico de tu futuro',
    description: 'Análisis molecular integral de senescencia celular y relojes epigenéticos para extender tu juventud funcional.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Epigenética', 'Metilación', 'Senescencia Celular'],
    featured: true,
    heroImage: '/images/specialties/longevity_full_1778708006181.png',
    protocolBlocks: [
      { title: 'Senescencia Celular (SASP)', description: 'Cuantificación de longitud de telómeros, daño al ADN y citoquinas inflamatorias secretadas.' },
      { title: 'Edad Epigenética', description: 'Test profundo de metilación del ADN (Reloj de Horvath) para medir el ritmo de envejecimiento.' },
      { title: 'Activación de Sirtuinas & NAD+', description: 'Diseño de protocolos de medicina molecular para la restauración energética celular.' }
    ],
    technologyDetails: 'Modelos predictivos que mapean y monitorean la tasa de metilación epigenética y el daño oxidativo intracelular a largo plazo.',
    benefits: ['Reducción mensurable de la edad biológica', 'Preservación avanzada de la masa muscular y densidad ósea', 'Optimización profunda de la energía celular mitocondrial']
  },
  {
    id: 6,
    slug: 'salud-piel',
    category: 'estetica-medica',
    objective: 'rejuvenecer',
    symbol: 'hexagon',
    title: 'Salud de la Piel',
    subtitle: 'El reflejo de tu vitalidad interna',
    description: 'Dermatología molecular y protocolos regenerativos anti-aging que restauran la matriz extracelular a nivel dérmico.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Glicación AGEs', 'Colágeno Molecular', 'Microbioma Cutáneo'],
    featured: false,
    heroImage: '/images/specialties/skin_full_1778708068470.png',
    protocolBlocks: [
      { title: 'Glicación y Metaloproteinasas', description: 'Análisis de acumulación de productos de glicación avanzada (AGEs) y tasa de degradación del colágeno.' },
      { title: 'Microbioma Cutáneo', description: 'Mapeo microbiológico de la superficie dérmica para regular la inflamación y la función de barrera.' },
      { title: 'Nutricosmética Celular', description: 'Formulaciones dirigidas a promover la síntesis endógena de ácido hialurónico y elastina.' }
    ],
    technologyDetails: 'Análisis de expresión génica de colagenasas y elastasas mediante biosensores ópticos espectroscópicos avanzados.',
    benefits: ['Restauración de elasticidad y turgencia profunda', 'Modulación inmunológica del microbioma cutáneo', 'Protección biológica frente al fotoenvejecimiento ambiental']
  },
  {
    id: 7,
    slug: 'salud-sexual',
    category: 'salud-sexual',
    objective: 'tratar',
    symbol: 'arcs',
    title: 'Salud Sexual',
    subtitle: 'Optimización de la vitalidad íntima',
    description: 'Abordaje biológico integral del eje endocrino-gonadal y perfusión vascular para maximizar el desempeño íntimo.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Eje Gonadal', 'Perfusión Vascular', 'Medicina Regenerativa'],
    featured: false,
    heroImage: '/images/specialties/sexual_hero_1778706622272.png',
    protocolBlocks: [
      { title: 'Óxido Nítrico y Perfusión', description: 'Evaluación de flujo vascular Doppler periférico y modulación de síntesis endotelial.' },
      { title: 'Eje Endocrino Masculino/Femenino', description: 'Determinación ultra-precisa de SHBG, testosterona libre biodisponible y precursores metabólicos.' },
      { title: 'Terapias Celulares Regenerativas', description: 'Protocolos no invasivos para la restauración de la densidad vascular y neurosensibilidad íntima.' }
    ],
    technologyDetails: 'Mapeo hemodinámico molecular correlacionado con perfiles continuos de hormonas esteroideas activas.',
    benefits: ['Restauración óptima de la función endotelial', 'Equilibrio de la libido y la energía neuroendocrina', 'Mayor sensibilidad y bienestar físico íntimo']
  },
  {
    id: 8,
    slug: 'salud-sueno',
    category: 'medicina-del-sueno',
    objective: 'optimizar',
    symbol: 'moon',
    title: 'Salud del Sueño',
    subtitle: 'Restauración neurológica circadiana',
    description: 'Estudios somnológicos del ciclo circadiano y modulación hormonal para un descanso celular reparador profundo.',
    sessions: 2,
    format: 'Híbrido',
    tags: ['Arquitectura del Sueño', 'Polisomnografía', 'Aclaramiento Glínfatico'],
    featured: false,
    heroImage: '/images/specialties/sleep_hero_1778706637178.png',
    protocolBlocks: [
      { title: 'Somnología y Actigrafía', description: 'Análisis de la microestructura del sueño (ondas lentas, REM) y perfil de actigrafía clínica continuada.' },
      { title: 'Eje Melatonina-Cortisol', description: 'Estudio salival de la secreción circadiana de melatonina bajo espectro lumínico controlado.' },
      { title: 'Optimización Biofotónica', description: 'Diseño arquitectónico ambiental y modulación lumínica celular para regular los ritmos biológicos.' }
    ],
    technologyDetails: 'Correlación de datos de biosensores portátiles de alta precisión con la eficiencia del aclaramiento linfático cerebral nocturno.',
    benefits: ['Duplicación de la duración de fases de sueño profundo', 'Regulación neuroendocrina del apetito y el metabolismo basal', 'Minimización del tiempo de latencia y eliminación de microdespertares']
  },
  {
    id: 9,
    slug: 'salud-cardiovascular',
    category: 'salud-cardiovascular',
    objective: 'prevenir',
    symbol: 'diamond',
    title: 'Salud Cardiovascular',
    subtitle: 'Prevención endotelial avanzada',
    description: 'Mapeo aterogénico avanzado, rigidez arterial de precisión y evaluación inflamatoria de última generación.',
    sessions: 2,
    format: 'Presencial',
    tags: ['Lipoproteínas ApoB', 'Rigidez Arterial PWV', 'Inflamación Vascular'],
    featured: true,
    heroImage: '/images/specialties/cardio_hero_1778706679807.png',
    protocolBlocks: [
      { title: 'ApoB y Fracciones de Partículas', description: 'Mapeo profundo de partículas lipoproteicas aterogénicas (ApoB, Lp(a) y subclases de LDL).' },
      { title: 'Rigidez Arterial (PWV)', description: 'Evaluación mediante velocidad de onda de pulso (PWV) y ecografía íntima-media de carótidas.' },
      { title: 'Marcadores de Inflamación Activa', description: 'Cuantificación de hs-CRP, Homocisteína y enzimas metaloproteinasas vasculares.' }
    ],
    technologyDetails: 'Algoritmos predictivos de IA entrenados en perfiles hemodinámicos longitudinales para prevenir eventos agudos con décadas de anticipación.',
    benefits: ['Eliminación de la progresión de placa aterosclerótica', 'Optimización del tono endotelial y autorregulación de la presión', 'Reducción del estrés inflamatorio y oxidativo vascular']
  },
  {
    id: 10,
    slug: 'diagnostico-avanzado',
    category: 'diagnostico',
    objective: 'prevenir',
    symbol: 'grid',
    title: 'Diagnóstico Avanzado',
    subtitle: 'La ciencia biomolecular aplicada',
    description: 'Perfil metabolómico, toxicología celular e inmunología funcional profunda para revelar tu biología exacta.',
    sessions: 1,
    format: 'Presencial',
    tags: ['Metabolómica', 'Inmunoproteómica', 'Carga de Xenobióticos'],
    featured: false,
    heroImage: '/images/specialties/diagnostics_hero_1778706696777.png',
    protocolBlocks: [
      { title: 'Metabolómica Orgánica', description: 'Análisis espectrométrico de metabolitos intermedios del ciclo de Krebs y oxidación de grasas.' },
      { title: 'Inmunoprofilaxis y Proteómica', description: 'Mapeo exhaustivo de subpoblaciones de linfocitos T y niveles de citoquinas sistémicas.' },
      { title: 'Metales Pesados y Xenobióticos', description: 'Pruebas de provocación controlada para medir la carga de metales acumulada en tejidos corporales.' }
    ],
    technologyDetails: 'Análisis mediante espectrometría de masas automatizada de última generación acoplada a paneles proteómicos automatizados.',
    benefits: ['Detección de desequilibrios metabólicos a nivel celular subclínico', 'Mapeo exacto de deficiencias nutricionales y vitaminas intracelulares', 'Identificación de metales pesados y bloqueadores mitocondriales']
  },
  {
    id: 11,
    slug: 'chequeos-premium',
    category: 'chequeos',
    objective: 'prevenir',
    symbol: 'square',
    title: 'Chequeos Premium',
    subtitle: 'Mapeo ejecutivo de alto desempeño',
    description: 'Circuitos médicos de precisión condensados en un solo día, diseñados para optimizar el tiempo de perfiles de alta exigencia.',
    sessions: 1,
    format: 'Presencial',
    tags: ['Circuito Ejecutivo', 'Mapeo 360', 'Plan Vitalicio'],
    featured: true,
    heroImage: '/images/specialties/checkups_hero_1778706712252.png',
    protocolBlocks: [
      { title: 'Circuito Clínico Condensado', description: 'Evaluación cardíaca, ecografías multiorgánicas, laboratorios funcionales y test metabólico en 4 horas.' },
      { title: 'Especialista Concierge Dedicado', description: 'Acompañamiento clínico uno a uno durante todo el circuito para asegurar confort absoluto.' },
      { title: 'Masterplan Biológico Integral', description: 'Reporte exhaustivo de 50 páginas con hallazgos moleculares y una hoja de ruta vitalicia estructurada.' }
    ],
    technologyDetails: 'Integración de dispositivos portátiles clínicos inalámbricos continuos durante el esfuerzo cardiovascular y reposo metabólico.',
    benefits: ['Máxima eficiencia del tiempo para ejecutivos de alta dirección', 'Visión tridimensional y unificada de toda tu salud en 4 horas', 'Estrategia personalizada y plan de acción inmediato y accionable para siempre']
  }
];
