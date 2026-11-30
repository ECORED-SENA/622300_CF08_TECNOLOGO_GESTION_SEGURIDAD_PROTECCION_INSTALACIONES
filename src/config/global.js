export default {
  global: {
    Name: 'Indicadores del plan de seguridad',
    Description:
      'Los indicadores del plan de seguridad permiten medir el desempeño, evaluar la eficacia de los controles y apoyar la toma de decisiones mediante información objetiva. Su correcta formulación, interpretación y seguimiento facilitan identificar riesgos, verificar el cumplimiento de objetivos, optimizar los recursos y promover la mejora continua de los procesos de seguridad privada y la protección institucional.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Indicador',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Características de los indicadores',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Clases de indicadores',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Concepto de indicadores de desempeño',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Indicadores del plan de seguridad',
            hash: 't_1_4',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Técnicas de interpretación de los indicadores',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Revisión crítica de la calidad del indicador',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Conocimientos que requiere el personal para supervisar',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Características de los indicadores del plan de seguridad',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo:
              'Paso a paso para elaborar los indicadores del plan de seguridad',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Ejemplo 1. Control de accesos: incidencias de acceso no autorizado (KRI/KPI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Descripción del indicador',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Clasificación del indicador',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Línea base y meta',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Umbrales de desempeño',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Acciones según el resultado',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Segmentación de la información',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo:
          'Ejemplo 2. Eficacia del patrullaje: porcentaje de rondas programadas completadas (KPI/KCI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Descripción del indicador',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Clasificación del indicador',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Línea base y meta',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Acciones según el resultado',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Variables complementarias',
            hash: 't_4_5',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo:
          'Ejemplo 3. Tiempo de respuesta a incidentes: tiempo medio de respuesta (TMR) (KPI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Línea base y meta',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Acciones correctivas',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo:
          'Ejemplo 4. Calidad de la respuesta a alarmas: porcentaje de falsas alarmas (KPI/KRI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Clasificación del indicador',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Línea base y meta',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Ejemplo de interpretación',
            hash: 't_6_3',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo:
          'Ejemplo 5. Formación y capacitación: porcentaje de guardias con certificación vigente (KPI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Clasificación del indicador',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Línea base y meta',
            hash: 't_7_2',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo:
          'Ejemplo 6. Disponibilidad tecnológica: porcentaje de disponibilidad operativa de cámaras y sistemas de control (KCI)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo: 'Clasificación del indicador',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo: 'Posibles causas de baja disponibilidad',
            hash: 't_8_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/622300_CF08_CFA.zip',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Indicador',
      significado:
        'medida cuantitativa o cualitativa utilizada para evaluar el desempeño de un proceso, actividad o resultado.',
    },
    {
      termino: 'KPI (<i>Key Performance Indicator</i>)',
      significado:
        'indicador que mide el grado de cumplimiento de los objetivos y el desempeño de un proceso.',
    },
    {
      termino: 'KRI (<i>Key Risk Indicator</i>)',
      significado:
        'indicador que permite identificar el nivel de exposición a riesgos y anticipar posibles incidentes.',
    },
    {
      termino: 'KCI (<i>Key Control Indicator</i>)',
      significado:
        'indicador que evalúa la eficacia de los controles implementados para reducir los riesgos.',
    },
    {
      termino: 'Línea base',
      significado:
        'valor inicial de referencia utilizado para comparar la evolución de un indicador a lo largo del tiempo.',
    },
    {
      termino: 'Meta',
      significado:
        'resultado esperado que se pretende alcanzar mediante la gestión y el seguimiento de un indicador.',
    },
    {
      termino: 'Umbral',
      significado:
        'rango de valores que permite interpretar el desempeño de un indicador y definir niveles de alerta.',
    },
    {
      termino: 'Ficha técnica',
      significado:
        'documento que describe las características, fórmula, fuentes de datos y criterios de medición de un indicador.',
    },
    {
      termino: 'Tendencia',
      significado:
        'comportamiento que presenta un indicador durante un periodo determinado y que permite identificar mejoras o desviaciones.',
    },
    {
      termino: 'Mejora continua',
      significado:
        'proceso permanente de evaluación y optimización de las actividades con base en los resultados.',
    },
  ],
  referencias: [
    {
      referencia:
        'DANE. (s. f.). Guía para diseño, construcción e interpretación de indicadores. ',
      link: 'https://www.dane.gov.co/files/planificacion/fortalecimiento/cuadernillo/Guia_construccion_interpretacion_indicadores.pdf ',
    },
    {
      referencia:
        'Dirección de Seguimiento y Evaluación de Políticas Públicas DNP. (2014). Guía metodológica para el seguimiento y la evaluación a políticas públicas. ',
      link: 'https://colaboracion.dnp.gov.co/CDT/Sinergia/Documentos/Cartilla%20Guia%20para%20Seguimiento%20y%20Evaluaci%C3%B3n%20Ago%2013.pdf ',
    },
    {
      referencia:
        'Función Pública. (2012). Procedimiento: Diseño, seguimiento y análisis de indicadores. ',
      link: 'https://www1.funcionpublica.gov.co/documents/418537/539412/Dise%C3%B1o,%20Seguimiento+y+An%C3%A1lisis+de+los+Indicadores+V.4.pdf ',
    },
    {
      referencia:
        'MinTrabajo. (2018). Manual guía para la construcción de los indicadores del SG-SST en las empresas. ',
      link: 'https://posipedia.com.co/wp-content/uploads/2018/09/guia-indicadores-sgsst.pdf ',
    },
    {
      referencia:
        'Philippou, A., Frey, S., & Rashid, A. (2019). Contextualizing and aligning security metrics with business objectives: A Goal-Question-Metric (GQM) approach.',
      link: 'https://arxiv.org/abs/1910.05263 ',
    },
    {
      referencia:
        'Satyanarayana, A. (2019). Integrating KRIs and KPIs for effective technology risk management. ISACA Journal. ',
      link: 'https://www.isaca.org/es-es/resources/isaca-journal/issues/2018/volume-4/integrating-kris-and-kpis-for-effective-technology-risk-management ',
    },
    {
      referencia:
        'UNDP. (2009). Handbook on planning, monitoring and evaluating for development results. ',
      link: 'https://capacity4dev.europa.eu/library/handbook-planning-monitoring-and-evaluating-development-results-undp-2009_en ',
    },
    {
      referencia:
        'Boshell. (2022). Cómo construir un indicador para los programas de seguridad. ',
      link: 'https://asosec.co/como-construir-un-indicador-para-los-programas-de-seguridad/ ',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable del ecosistema virtual de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Olga Constanza Bermúdez Jaimes',
          cargo: 'Responsable de línea de producción Huila',
          centro: 'Dirección General',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'María Angelica Gómez Morales',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Ana Roció Rosero Cortes',
          cargo: 'Experta temática',
          centro:
            'Centro de Gestión Administrativa – Regional Distrito Capital',
        },
        {
          nombre: 'Leonardo Camacho Acevedo',
          cargo: 'Experto temática',
          centro:
            'Centro de Gestión Administrativa – Regional Distrito Capital',
        },
        {
          nombre: 'Alba Mireya Orjuela Toro',
          cargo: 'Experta temática',
          centro:
            'Centro de Gestión Administrativa – Regional Distrito Capital',
        },
        {
          nombre: 'Juan Pablo Cristancho Cubillos',
          cargo: 'Experto temática',
          centro:
            'Centro de Gestión Administrativa – Regional Distrito Capital',
        },
        {
          nombre: 'Paola Alexandra Moya Peralta',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carlos Julian Ramirez Benitez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Robinson Javier Ordoñez Barreiro',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
