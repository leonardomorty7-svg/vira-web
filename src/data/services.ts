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
    subtitle: 'Detecta riesgos antes de que aparezcan síntomas',
    description: 'Evaluación médica completa con perfiles de laboratorio avanzados y análisis de riesgo genético. Un plan clínico personalizado para proteger tu salud a largo plazo.',
    sessions: 2,
    format: 'Presencial',
    tags: ['Evaluación de Riesgo', 'Salud Cardiovascular', 'Chequeo Completo'],
    featured: true,
    heroImage: '/images/specialties/preventive_full_1778707921532.png',
    protocolBlocks: [
      { title: 'Perfil de Laboratorio Completo', description: 'Análisis de más de 100 indicadores clave de salud: metabolismo, inflamación, hormonas y función orgánica.' },
      { title: 'Análisis de Riesgo Genético', description: 'Evaluación de predisposiciones heredadas para anticipar enfermedades antes de que se presenten.' },
      { title: 'Consulta y Plan de Acción', description: 'Tu especialista interpreta los resultados y diseña un plan preventivo personalizado para los próximos años.' }
    ],
    technologyDetails: 'Integramos tus resultados de laboratorio, historial clínico y marcadores de riesgo en un perfil de salud continuo. Tu médico dispone de una visión completa para tomar decisiones preventivas con base en evidencia.',
    benefits: ['Detección temprana de riesgos evitables', 'Claridad sobre el estado real de tu salud', 'Plan de acción preventivo y personalizado']
  },
  {
    id: 2,
    slug: 'manejo-de-peso',
    category: 'medicina-preventiva',
    objective: 'optimizar',
    symbol: 'wave',
    title: 'Manejo de Peso',
    subtitle: 'Equilibrio metabólico supervisado médicamente',
    description: 'Protocolo médico personalizado para la gestión del peso corporal. Combinamos análisis metabólico, evaluación de la microbiota intestinal y seguimiento clínico continuo.',
    sessions: 6,
    format: 'Híbrido',
    tags: ['Metabolismo', 'Microbiota Intestinal', 'Composición Corporal'],
    featured: true,
    heroImage: '/images/specialties/weight_full_1778707934699.png',
    protocolBlocks: [
      { title: 'Evaluación Metabólica', description: 'Estudio de tu metabolismo basal y capacidad de respuesta energética para entender cómo utiliza energía tu cuerpo.' },
      { title: 'Análisis de Microbiota', description: 'Evaluación de la flora intestinal y su influencia en la absorción de nutrientes y el control del peso.' },
      { title: 'Plan Clínico Personalizado', description: 'Intervención nutricional y de estilo de vida basada en tu respuesta biológica específica, con seguimiento médico.' }
    ],
    technologyDetails: 'Seguimiento continuo de indicadores metabólicos y glucémicos que permite a tu médico ajustar el protocolo en función de tu respuesta real, no de promedios poblacionales.',
    benefits: ['Composición corporal saludable y sostenible', 'Energía estable a lo largo del día', 'Salud digestiva mejorada']
  },
  {
    id: 3,
    slug: 'salud-hormonal',
    category: 'salud-hormonal',
    objective: 'optimizar',
    symbol: 'triangle',
    title: 'Salud Hormonal',
    subtitle: 'Equilibrio endocrino con seguimiento clínico',
    description: 'Evaluación completa del sistema hormonal — testosterona, estrógenos, tiroides y cortisol — para restaurar la vitalidad, el estado de ánimo y el rendimiento físico.',
    sessions: 4,
    format: 'Híbrido',
    tags: ['Hormonas', 'Tiroides', 'Vitalidad y Rendimiento'],
    featured: true,
    heroImage: '/images/specialties/hormonal_full_1778707968024.png',
    protocolBlocks: [
      { title: 'Panel Hormonal Completo', description: 'Estudio detallado de los principales ejes hormonales: tiroides, suprarrenal, gonadal y su interacción.' },
      { title: 'Terapia Hormonal Bioidéntica', description: 'Cuando está indicada médicamente, terapia de reemplazo con hormonas idénticas a las que produce tu cuerpo.' },
      { title: 'Seguimiento y Ajuste Continuo', description: 'Revisiones periódicas para ajustar el protocolo según la respuesta clínica y los nuevos resultados de laboratorio.' }
    ],
    technologyDetails: 'El seguimiento estructurado de tu perfil hormonal a lo largo del tiempo permite a tu especialista identificar patrones y realizar ajustes precisos antes de que los desequilibrios afecten tu calidad de vida.',
    benefits: ['Vitalidad y energía recuperadas', 'Mayor claridad mental y estado de ánimo estable', 'Mejor rendimiento físico y calidad del sueño']
  },
  {
    id: 4,
    slug: 'bienestar-mental',
    category: 'bienestar-mental',
    objective: 'tratar',
    symbol: 'sine',
    title: 'Bienestar Mental',
    subtitle: 'Salud mental con enfoque clínico y funcional',
    description: 'Atención especializada en salud mental orientada a mejorar el rendimiento cognitivo, la claridad mental y el manejo del estrés crónico. Con seguimiento médico continuo.',
    sessions: 6,
    format: 'Online',
    tags: ['Salud Mental', 'Estrés Crónico', 'Rendimiento Cognitivo'],
    featured: false,
    heroImage: '/images/specialties/mental_full_1778707988110.png',
    protocolBlocks: [
      { title: 'Evaluación del Estrés y Neurotransmisores', description: 'Análisis de los niveles de cortisol, serotonina y otros marcadores que regulan el estado de ánimo, el sueño y la concentración.' },
      { title: 'Salud Cerebral e Inflamación', description: 'Evaluación de indicadores de inflamación que afectan el funcionamiento neurológico y el rendimiento mental.' },
      { title: 'Plan de Soporte Cognitivo', description: 'Diseño de un protocolo médico personalizado para mejorar el foco, la resiliencia y el equilibrio emocional.' }
    ],
    technologyDetails: 'El seguimiento de datos biométricos relacionados con el sistema nervioso — como la variabilidad de la frecuencia cardíaca — permite al médico monitorear la respuesta al estrés y ajustar el protocolo de forma objetiva.',
    benefits: ['Mayor resiliencia frente al estrés', 'Claridad mental y mejor concentración', 'Sueño más reparador y estado de ánimo estable']
  },
  {
    id: 5,
    slug: 'longevidad',
    category: 'longevidad',
    objective: 'rejuvenecer',
    symbol: 'spiral',
    title: 'Longevidad',
    subtitle: 'Comprende y mejora tu ritmo de envejecimiento',
    description: 'Evaluación médica del envejecimiento biológico — edad celular, estado mitocondrial y marcadores de inflamación — para diseñar un plan que preserve tu vitalidad con el tiempo.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Envejecimiento Biológico', 'Salud Celular', 'Vitalidad a Largo Plazo'],
    featured: true,
    heroImage: '/images/specialties/longevity_full_1778708006181.png',
    protocolBlocks: [
      { title: 'Edad Biológica vs. Edad Cronológica', description: 'Análisis del ritmo real de envejecimiento celular mediante marcadores epigenéticos, más allá de los años cumplidos.' },
      { title: 'Salud Mitocondrial', description: 'Evaluación de la energía celular y los indicadores de daño oxidativo que aceleran el envejecimiento.' },
      { title: 'Protocolo de Longevidad Personalizado', description: 'Plan médico basado en tus resultados para preservar la masa muscular, la densidad ósea y la vitalidad general.' }
    ],
    technologyDetails: 'Los datos de envejecimiento biológico se integran en un perfil de seguimiento continuo. Tu médico puede medir el impacto de las intervenciones y ajustar el protocolo para maximizar tus años de vida plena.',
    benefits: ['Mejor comprensión de tu edad biológica real', 'Preservación de masa muscular y densidad ósea', 'Mayor energía y vitalidad con el paso del tiempo']
  },
  {
    id: 6,
    slug: 'salud-piel',
    category: 'estetica-medica',
    objective: 'rejuvenecer',
    symbol: 'hexagon',
    title: 'Salud de la Piel',
    subtitle: 'La piel como reflejo de tu salud interna',
    description: 'Dermatología médica con enfoque en regeneración celular y anti-envejecimiento. Evaluamos la piel desde dentro — colágeno, microbiota cutánea y salud metabólica.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Dermatología Clínica', 'Regeneración Cutánea', 'Anti-envejecimiento'],
    featured: false,
    heroImage: '/images/specialties/skin_full_1778708068470.png',
    protocolBlocks: [
      { title: 'Salud del Colágeno y la Piel', description: 'Evaluación de los factores que aceleran la degradación del colágeno — azúcares en sangre, inflamación y estrés oxidativo.' },
      { title: 'Microbiota de la Piel', description: 'Análisis del equilibrio bacteriano de la superficie cutánea, clave para controlar la inflamación y el acné adulto.' },
      { title: 'Plan de Nutrición para la Piel', description: 'Protocolo médico orientado a promover desde dentro la producción de colágeno, elasticidad y barrera cutánea.' }
    ],
    technologyDetails: 'La evaluación de marcadores internos — como el estado del colágeno y los niveles de inflamación sistémica — complementa el enfoque tópico para tratar la piel desde su raíz biológica.',
    benefits: ['Piel más elástica y firme con el tiempo', 'Control de la inflamación y el microbioma cutáneo', 'Protección frente al envejecimiento prematuro']
  },
  {
    id: 7,
    slug: 'salud-sexual',
    category: 'salud-sexual',
    objective: 'tratar',
    symbol: 'arcs',
    title: 'Salud Sexual',
    subtitle: 'Vitalidad íntima con base clínica',
    description: 'Evaluación médica integral del eje hormonal, la circulación y la salud metabólica para mejorar el bienestar íntimo y la calidad de vida sexual.',
    sessions: 3,
    format: 'Presencial',
    tags: ['Salud Hormonal', 'Circulación y Vitalidad', 'Medicina Regenerativa'],
    featured: false,
    heroImage: '/images/specialties/sexual_hero_1778706622272.png',
    protocolBlocks: [
      { title: 'Circulación y Salud Vascular', description: 'Evaluación del flujo sanguíneo y la salud endotelial — factores clave para la función sexual en hombres y mujeres.' },
      { title: 'Perfil Hormonal de Precisión', description: 'Análisis detallado de las hormonas que regulan la libido, la energía y el bienestar íntimo.' },
      { title: 'Terapias de Apoyo No Invasivas', description: 'Protocolos médicos para restaurar la vitalidad sexual de forma segura y con seguimiento especializado.' }
    ],
    technologyDetails: 'El seguimiento de indicadores vasculares y hormonales a lo largo del tratamiento permite ajustes precisos que optimizan los resultados de forma gradual y segura.',
    benefits: ['Mejora de la función y el bienestar íntimo', 'Equilibrio hormonal y mayor energía', 'Mayor sensibilidad y confianza en la salud sexual']
  },
  {
    id: 8,
    slug: 'salud-sueno',
    category: 'medicina-del-sueno',
    objective: 'optimizar',
    symbol: 'moon',
    title: 'Salud del Sueño',
    subtitle: 'Descanso clínicamente optimizado',
    description: 'Evaluación médica del sueño para identificar alteraciones, desequilibrios hormonales circadianos y factores que impiden un descanso verdaderamente reparador.',
    sessions: 2,
    format: 'Híbrido',
    tags: ['Calidad del Sueño', 'Ritmo Circadiano', 'Recuperación Nocturna'],
    featured: false,
    heroImage: '/images/specialties/sleep_hero_1778706637178.png',
    protocolBlocks: [
      { title: 'Estudio Clínico del Sueño', description: 'Análisis de la arquitectura del sueño — fases de descanso profundo y REM — para identificar interrupciones y pérdidas de calidad.' },
      { title: 'Ritmo Hormonal Circadiano', description: 'Evaluación de los niveles de melatonina y cortisol a lo largo del ciclo de 24 horas para calibrar el reloj biológico.' },
      { title: 'Optimización del Entorno y el Hábito', description: 'Diseño de un plan médico que regula los ritmos biológicos del sueño mediante ajustes de estilo de vida y, cuando aplica, apoyo farmacológico.' }
    ],
    technologyDetails: 'Los datos de seguimiento del sueño — temperatura, frecuencia cardíaca y saturación de oxígeno — se integran en el perfil clínico del paciente para que el médico evalúe el impacto de cada ajuste del protocolo.',
    benefits: ['Sueño más profundo y continuo', 'Mayor energía y rendimiento durante el día', 'Equilibrio hormonal y metabólico nocturno']
  },
  {
    id: 9,
    slug: 'salud-cardiovascular',
    category: 'salud-cardiovascular',
    objective: 'prevenir',
    symbol: 'diamond',
    title: 'Salud Cardiovascular',
    subtitle: 'Prevención activa del riesgo cardíaco',
    description: 'Evaluación cardiológica avanzada centrada en la prevención. Analizamos el perfil lipídico, la rigidez arterial y los marcadores de inflamación vascular para actuar antes de que haya síntomas.',
    sessions: 2,
    format: 'Presencial',
    tags: ['Riesgo Cardiovascular', 'Perfil Lipídico Avanzado', 'Inflamación Vascular'],
    featured: true,
    heroImage: '/images/specialties/cardio_hero_1778706679807.png',
    protocolBlocks: [
      { title: 'Perfil Lipídico de Precisión', description: 'Más allá del colesterol total: medimos partículas específicas que indican riesgo aterosclerótico con mayor precisión.' },
      { title: 'Rigidez Arterial', description: 'Evaluación de la elasticidad de las arterias — un indicador temprano de envejecimiento vascular que no aparece en análisis estándar.' },
      { title: 'Inflamación Vascular', description: 'Medición de marcadores inflamatorios que actúan en silencio sobre las arterias mucho antes de que se produzca un evento cardíaco.' }
    ],
    technologyDetails: 'El análisis longitudinal de tus marcadores cardiovasculares permite a tu cardiólogo preventivo identificar tendencias y actuar décadas antes de que un evento pueda producirse.',
    benefits: ['Prevención activa del infarto y el ACV', 'Control de la inflamación y el riesgo arterial', 'Plan personalizado de salud cardiovascular a largo plazo']
  },
  {
    id: 10,
    slug: 'diagnostico-avanzado',
    category: 'diagnostico',
    objective: 'prevenir',
    symbol: 'grid',
    title: 'Diagnóstico Avanzado',
    subtitle: 'Una visión completa de tu biología',
    description: 'Análisis clínico profundo que integra metabolismo, sistema inmunológico y carga de sustancias acumuladas para revelar el estado real de tu biología interna.',
    sessions: 1,
    format: 'Presencial',
    tags: ['Análisis Metabólico', 'Sistema Inmunológico', 'Metales y Toxinas'],
    featured: false,
    heroImage: '/images/specialties/diagnostics_hero_1778706696777.png',
    protocolBlocks: [
      { title: 'Metabolismo Celular', description: 'Análisis de los productos intermedios del metabolismo energético para identificar bloqueos o deficiencias que no aparecen en análisis convencionales.' },
      { title: 'Estado del Sistema Inmunológico', description: 'Evaluación del equilibrio inmune — linfocitos, citoquinas y marcadores de inflamación crónica de bajo grado.' },
      { title: 'Metales Pesados y Tóxicos Ambientales', description: 'Detección de la carga acumulada de metales y sustancias del entorno que pueden bloquear el metabolismo y la función celular.' }
    ],
    technologyDetails: 'El análisis de alta especificidad — usando espectrometría de masas y paneles proteómicos — entrega a tu médico una imagen detallada de tu biología que sirve de base para un protocolo de salud de largo plazo.',
    benefits: ['Identificación de desequilibrios metabólicos no detectados previamente', 'Mapa de deficiencias nutricionales intracelulares', 'Detección de metales y bloqueos del metabolismo energético']
  },
  {
    id: 11,
    slug: 'chequeos-premium',
    category: 'chequeos',
    objective: 'prevenir',
    symbol: 'square',
    title: 'Chequeos Premium',
    subtitle: 'Evaluación médica completa en un solo día',
    description: 'Circuito médico integral diseñado para personas con agenda exigente. En 4 horas obtienes una evaluación exhaustiva de tu salud y un plan de acción médico personalizado.',
    sessions: 1,
    format: 'Presencial',
    tags: ['Circuito Médico Completo', 'Evaluación 360°', 'Plan de Salud Personalizado'],
    featured: true,
    heroImage: '/images/specialties/checkups_hero_1778706712252.png',
    protocolBlocks: [
      { title: 'Circuito Clínico en 4 Horas', description: 'Evaluación cardíaca, ecografías, laboratorios funcionales y análisis metabólico en una sola jornada diseñada para tu comodidad.' },
      { title: 'Médico Concierge Dedicado', description: 'Un especialista te acompaña durante todo el proceso, coordina cada evaluación y responde tus preguntas en tiempo real.' },
      { title: 'Reporte y Plan de Salud', description: 'Recibes un informe clínico completo con hallazgos, interpretación médica y una hoja de ruta de salud personalizada.' }
    ],
    technologyDetails: 'La integración digital de todos los resultados del circuito en un perfil unificado permite al médico correlacionar hallazgos de diferentes especialidades y entregarte una visión clínica coherente y accionable.',
    benefits: ['Evaluación médica completa sin fragmentar la atención', 'Claridad total sobre el estado de tu salud en un día', 'Plan de acción médico personalizado e inmediato']
  }
];
