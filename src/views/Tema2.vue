<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 2
        h1 Técnicas de interpretación de los indicadores
      p.mb-5 Una vez implementados los indicadores del plan de seguridad, es necesario interpretar los resultados obtenidos para transformarlos en información útil que facilite la toma de decisiones y el mejoramiento continuo. La interpretación adecuada permite identificar fortalezas, detectar desviaciones y establecer acciones correctivas oportunas. Las principales técnicas de interpretación se presentan a continuación:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Comparación con la línea base o referencia
                  p.mb-0 Consiste en comparar el valor obtenido con la línea base o con un valor de referencia previamente establecido. Este análisis permite identificar mejoras, deterioros o situaciones que requieren intervención.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img1.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Análisis de tendencias
                  p.mb-0 Evalúa el comportamiento del indicador a lo largo del tiempo para identificar patrones de mejora, estabilidad o deterioro. Por ejemplo, verificar si el tiempo medio de respuesta disminuye progresivamente conforme a la meta establecida.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Segmentación de la información
                  p.mb-0 Analiza los resultados por variables como zonas, turnos, tipos de incidente, personal o instalaciones, con el fin de identificar diferencias y focalizar acciones de mejora.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Identificación de causas
                  p.mb-0 Busca determinar los factores que explican los resultados obtenidos mediante el análisis de procesos, controles, incidentes y demás elementos que puedan influir en el comportamiento del indicador.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Accionabilidad
                  p.mb-0 Convierte los resultados del indicador en decisiones concretas, como fortalecer controles, actualizar procedimientos, incrementar la capacitación, redistribuir recursos o incorporar nuevas tecnologías.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Contextualización y reporte
                  p.mb-0 Adapta la presentación de los resultados según el nivel de gestión al que se dirija el informe. La información debe responder a las necesidades de los niveles operativo, táctico y estratégico, facilitando su comprensión y utilización.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img6.png', alt='' style="max-width: 500px").m-auto
      p.mb-0 La aplicación de estas técnicas permite que los indicadores trasciendan la simple medición y se conviertan en herramientas para orientar decisiones, fortalecer la gestión del riesgo y promover la mejora continua dentro del plan de seguridad.
      .bg___color_1
        .px-5
          Separador
          #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 2.1 Revisión crítica de la calidad del indicador
          p.mb-5 La interpretación de los indicadores debe concluir con una revisión crítica que permita evaluar su calidad y utilidad para la gestión. Este proceso consiste en verificar si el indicador continúa proporcionando información pertinente, confiable y suficiente para apoyar la toma de decisiones. Durante esta revisión es conveniente responder preguntas como las siguientes:
          .row.justify-content-center.mb-5
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t2/img7.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center ¿Los datos utilizados son confiables y verificables? 
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t2/img8.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center ¿La línea base continúa siendo válida? 
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t2/img9.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center ¿La métrica sigue respondiendo a los objetivos del plan de seguridad? 
            .col-xl-3.col-md-9(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t2/img10.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center ¿El indicador aporta información útil para la toma de decisiones? 
          p.mb-5 Cuando la respuesta a alguna de estas preguntas sea negativa, es recomendable ajustar, actualizar o sustituir el indicador para evitar mantener mediciones que consuman recursos sin generar valor para la organización. Como complemento a esta revisión, la elaboración de los indicadores del plan de seguridad puede desarrollarse mediante las siguientes acciones:
          .row.align-items-center.mb-5
            .col-xl-auto(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src="@/assets/curso/temas/t2/img11.png", alt="" ).m-auto
            .col-xl
              AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
                .row(titulo="Vincular los indicadores con los objetivos").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 Cada indicador debe medir el cumplimiento de un objetivo específico del plan de seguridad. Por ejemplo, si el objetivo es reducir los robos, el indicador puede ser el número de incidentes de hurto registrados por periodo.
                .row(titulo="Definir fórmulas y unidades de medida").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 Establecer la forma de cálculo y la unidad de medida para garantizar resultados comparables y consistentes.
                .row(titulo="Determinar las fuentes de información").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 Identificar los registros que suministrarán los datos, como libros de novedades, sistemas CCTV o plataformas de gestión.
                .row(titulo="Establecer metas y niveles de alerta").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 Definir los valores esperados y los umbrales que permitan identificar desviaciones y activar acciones correctivas.
                .row(titulo="Diseñar reportes de seguimiento").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 Elaborar informes que faciliten el análisis de tendencias, la comparación entre sitios o turnos y el seguimiento del desempeño de los indicadores.
          p.mb-0 La aplicación conjunta de estas acciones facilita la comparación de resultados con las metas establecidas, el análisis de tendencias, la identificación de desviaciones y la implementación de acciones orientadas al mejoramiento continuo.
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Conocimientos que requiere el personal para supervisar
      p.mb-5 El personal encargado de la supervisión debe contar con conocimientos técnicos y operativos que le permitan aplicar correctamente los manuales, procedimientos y controles establecidos en el plan de seguridad. Estas competencias contribuyen a garantizar un seguimiento efectivo de las operaciones y una adecuada interpretación de los indicadores. Los principales conocimientos requeridos para la supervisión son los siguientes:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img12.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img13.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Lectura e interpretación de manuales y flujogramas
                  p.mb-0.text-center Facilita la correcta aplicación de procedimientos y protocolos operativos.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img14.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Redacción y registro de novedades
                  p.mb-0.text-center Permite documentar los hechos de forma objetiva, clara y oportuna.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img15.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Manejo de herramientas tecnológicas
                  p.mb-0.text-center Comprende el uso de sistemas CCTV, lectores de rondas y plataformas para la gestión de incidentes.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img16.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Técnicas básicas de auditoría y verificación
                  p.mb-0.text-center Facilita la ejecución de inspecciones mediante listas de verificación y otros instrumentos de control.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img17.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Manejo de indicadores
                  p.mb-0.text-center Permite interpretar métricas y comprender su impacto en las decisiones operativas.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img18.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Procedimientos disciplinarios y debido proceso
                  p.mb-0.text-center Garantiza la correcta aplicación de las actuaciones administrativas relacionadas con el personal.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t2/img19.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Comunicación y liderazgo
                  p.mb-0.text-center Favorece la coordinación de equipos, la orientación del personal y la toma de decisiones durante la supervisión.
          p.mb-0 El dominio de estos conocimientos facilita que los procedimientos establecidos se traduzcan en acciones concretas, fortalece la supervisión de las operaciones y contribuye al mejoramiento continuo del servicio.
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Características de los indicadores del plan de seguridad
      p.mb-5 Los indicadores del plan de seguridad permiten medir y evaluar la efectividad de las políticas, procedimientos y controles implementados en una organización. Además de proporcionar información cuantitativa y cualitativa sobre el estado de la seguridad, facilitan el seguimiento del cumplimiento de los objetivos establecidos y respaldan la toma de decisiones orientadas a la mejora continua.
      .row.justify-content-center.mb-5
        .col-xl-10
          .box___style_5(data-aos="zoom-in").mb-3
            p.mb-0 En el siguiente apartado se describen las principales características que debe reunir un indicador para convertirse en una herramienta efectiva de seguimiento y gestión dentro del plan de seguridad.
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/V6ZyNpNFk9M" title="Tipos y características de los indicadores" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. Tipos y características de los indicadores
      p.mb-5 Para que un indicador del plan de seguridad contribuya efectivamente al seguimiento, la evaluación y la toma de decisiones, debe cumplir una serie de características que garanticen su calidad, utilidad y aplicación práctica. Estas características permiten obtener información confiable y orientar acciones de mejora dentro de la gestión de la seguridad. A continuación, se describen las principales características de los indicadores del plan de seguridad:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img20.png", alt="" ).m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Relevancia").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El indicador debe medir un aspecto directamente relacionado con los objetivos del plan de seguridad. Cuando no existe esta alineación, pierde utilidad tanto para la gestión operativa como para la toma de decisiones estratégicas.
            .row(titulo="Medibilidad y concreción").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Debe contar con una fórmula o método de cálculo claramente definido, así como una unidad de medida específica, por ejemplo, número de incidentes por mes, porcentaje o tiempo en minutos. Esto garantiza mediciones objetivas y comparables.
            .row(titulo="Fiabilidad y validez").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La información utilizada debe provenir de fuentes confiables y verificables, como registros de eventos, bitácoras o sistemas de control de acceso. La calidad de los datos determina la confiabilidad de los resultados obtenidos.
            .row(titulo="Temporalidad y frecuencia apropiada").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La periodicidad de la medición debe ajustarse a las necesidades del proceso. Los indicadores operativos suelen medirse diariamente o semanalmente, mientras que los indicadores estratégicos pueden evaluarse de forma mensual o trimestral.
            .row(titulo="Comparabilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Debe permitir la comparación de resultados a lo largo del tiempo o frente a una línea base o referencia previamente establecida. Esto facilita la identificación de avances, retrocesos o tendencias.
      .row.align-items-center.mb-5
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Accionabilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los resultados del indicador deben facilitar la toma de decisiones y la implementación de acciones de mejora cuando se identifiquen desviaciones respecto a las metas establecidas.
            .row(titulo="Sensibilidad y especificidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Debe detectar cambios relevantes en el desempeño y permitir identificar con precisión las causas que originan las variaciones observadas.
            .row(titulo="Economicidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El esfuerzo y los recursos requeridos para recopilar, procesar y analizar la información deben justificarse por el valor que el indicador aporta a la gestión. Deben evitarse indicadores cuya obtención resulte costosa y de escasa utilidad.
            .row(titulo="Estabilidad y sostenibilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El indicador debe conservar su utilidad a lo largo del tiempo, aunque también debe revisarse periódicamente para garantizar que continúe respondiendo a las necesidades del plan de seguridad.
            .row(titulo="Responsabilidad definida").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Cada indicador debe tener un responsable encargado de la recolección de los datos, el análisis de los resultados y el seguimiento de las acciones de mejora derivadas de su evaluación.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img21.png", alt="" ).m-auto
      p.mb-0 El cumplimiento de estas características garantiza que los indicadores del plan de seguridad proporcionen información confiable, faciliten el seguimiento del desempeño y contribuyan al fortalecimiento de la gestión y la mejora continua de los procesos de seguridad.
      Separador
      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.4 Paso a paso para elaborar los indicadores del plan de seguridad
      p.mb-5 La elaboración de indicadores requiere un proceso técnico, secuencial y documentado que garantice su relación con los objetivos del plan de seguridad, la calidad de los datos y la utilidad de los resultados. La siguiente ruta puede aplicarse en academias, empresas de vigilancia, unidades operativas y procesos de supervisión de seguridad:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Fase 1. Preparación institucional
                    p.mb-0 Conformar el equipo de trabajo, integrado por el responsable de seguridad, el analista de datos (cuando se disponga de este perfil), el supervisor operativo y un representante del cliente o contratante. También se debe definir el alcance, especificando las instalaciones, los servicios y los procesos incluidos, como control de accesos, patrullaje, recepción de visitas, logística de rondas, gestión de alarmas y capacitación.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img22.svg', alt='' style="width: 120px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img23.svg', alt='' style="width: 120px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Fase 2. Clarificación de objetivos
                    p.mb-0 Formular los objetivos en los niveles estratégico, táctico y operativo. Estos deben cumplir el criterio SMART: ser específicos, medibles, alcanzables, relevantes y definidos en un periodo determinado. Por ejemplo: «Reducir en un 40 % los accesos no autorizados en el edificio X durante los próximos 12 meses».
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Fase 3. Formulación de preguntas y métricas mediante GQM
                    p.mb-0 Formular preguntas asociadas con cada objetivo. Por ejemplo: «¿Cómo se determinará la reducción de accesos no autorizados?» y «¿Qué datos permitirán comprobar el resultado?». A partir de estas preguntas, se seleccionan métricas como número de eventos, porcentaje de cumplimiento, tiempo medio o razón entre variables.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img24.svg', alt='' style="width: 120px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img25.svg', alt='' style="width: 120px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Fase 4. Selección del tipo de indicador
                    p.mb-0 Clasificar los indicadores según su finalidad: KPI, para medir desempeño o resultados; KCI, para evaluar la eficacia de controles específicos; y KRI, para medir la exposición al riesgo. La integración de estas tres categorías fortalece el seguimiento y la gobernanza del plan de seguridad.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Fase 5. Definición técnica del indicador
                    p.mb-0 Elaborar una ficha técnica para cada indicador. Esta debe contener el nombre, objetivo asociado, fórmula de cálculo, unidad de medida, frecuencia, fuentes de datos, responsable, línea base, meta, umbrales, acciones correctivas e historial de revisiones.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img26.svg', alt='' style="width: 120px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img27.svg', alt='' style="width: 120px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Fase 6. Recolección y aseguramiento de la calidad de los datos
                    p.mb-0 Definir el método de recolección mediante formularios, sistemas digitales, aplicaciones móviles o formatos físicos. También se deben establecer controles de calidad, como validación cruzada de fuentes, revisiones periódicas y auditorías internas.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Fase 7. Prueba piloto y validación
                    p.mb-0 Aplicar el indicador durante un periodo limitado, por ejemplo, entre uno y tres meses. Esta prueba permite comprobar la disponibilidad y consistencia de los datos, identificar fallas en la medición y ajustar las definiciones antes de su implementación general.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img28.svg', alt='' style="width: 120px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img29.svg', alt='' style="width: 120px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Fase 8. Implementación y reporte
                    p.mb-0 Incorporar los indicadores a la operación y establecer un calendario de informes. Las plantillas de reporte deben adaptarse a cada público: los informes operativos pueden incluir resultados por turno, mientras que los informes directivos deben concentrarse en tendencias, riesgos y cumplimiento de metas.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Fase 9. Interpretación y toma de decisiones
                    p.mb-0 Analizar tendencias, segmentar los datos por turno, ubicación o tipo de incidente e identificar las causas de las desviaciones. Los resultados deben convertirse en planes de acción, como reentrenamiento del personal, reasignación de recursos, actualización de procedimientos o mantenimiento tecnológico.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img30.svg', alt='' style="width: 120px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img31.svg', alt='' style="width: 120px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Fase 10. Revisión y mejora continua
                    p.mb-0 Evaluar periódicamente la pertinencia, el costo y la utilidad de los indicadores. Esta revisión puede realizarse semestralmente o con la frecuencia definida por la organización. Los indicadores que hayan perdido vigencia o no aporten información útil deben ajustarse, reemplazarse o eliminarse.
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_5.color___1(data-aos="zoom-in")
                p.mb-0 El desarrollo ordenado de estas fases permite construir indicadores consistentes, aplicables y orientados a la toma de decisiones. Además, facilita que la medición se integre con la gestión del riesgo y con los procesos de mejora continua.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Tipos de indicadores utilizados en la fase de selección
      p.mb-5 Durante la selección es necesario distinguir la función de cada indicador. Las tres categorías principales son las siguientes:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_8.h-100
            h4.mb-0.text-center KPI — #[i Key Performance Indicator]
            .fit___p_card
              p.mb-0.text-center Mide el desempeño o el resultado alcanzado. 
              p.mb-0.text-center #[b Ejemplo:] porcentaje de rondas realizadas.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_8.h-100
            h4.mb-0.text-center KCI — #[b #[i Key Control Indicator]]
            .fit___p_card
              p.mb-0.text-center Evalúa la eficacia de un control específico. 
              p.mb-0.text-center #[b Ejemplo:] porcentaje de cámaras operativas.
        .col-xl-4.col-md-9(data-aos="zoom-in")
          .box___style_8.h-100
            h4.mb-0.text-center KRI — #[b #[i Key Risk Indicator]]
            .fit___p_card
              p.mb-0.text-center Mide el nivel de exposición o la evolución de un riesgo. 
              p.mb-0.text-center #[b Ejemplo:] número de incidentes críticos registrados durante el mes.
      .bg___color_3
        .px-5
          p.mb-5 La combinación de KPI, KCI y KRI permite relacionar el desempeño operativo, la eficacia de los controles y el comportamiento de los riesgos.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Contenido mínimo de la ficha técnica
          p.mb-5 La ficha técnica estandariza la medición y define las responsabilidades asociadas con cada indicador. Como mínimo, debe incluir los siguientes elementos:
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 1.
                span Elementos técnicos que conforman un indicador de gestión
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Elemento
                      th.texto-left Contenido requerido
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Nombre del indicador
                      td.texto-left Denominación clara, precisa y relacionada con la variable medida.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo asociado
                      td.texto-left Objetivo estratégico, táctico u operativo al que responde.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula de cálculo
                      td.texto-left Expresión matemática o procedimiento utilizado para obtener el resultado.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                      td.texto-left Porcentaje, número de incidentes, minutos, tasa o razón, entre otras posibilidades.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia de medición
                      td.texto-left Periodicidad diaria, semanal, mensual, trimestral o anual.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                      td.texto-left Bitácoras, sistemas de control de acceso, reportes del personal, plataformas de incidentes u otros registros autorizados.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Persona o área encargada de recopilar, analizar y reportar la información.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                      td.texto-left Valor inicial utilizado como referencia para medir la evolución.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                      td.texto-left Resultado esperado dentro de un periodo determinado.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Umbrales
                      td.texto-left Rangos de desempeño que pueden clasificarse mediante niveles verde, amarillo y rojo.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Acciones correctivas
                      td.texto-left Medidas que deben aplicarse cuando el resultado se encuentre fuera del rango esperado.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Historial de revisiones
                      td.texto-left Registro de fechas, ajustes realizados y responsables de cada modificación.
          p.mb-5 La ficha técnica garantiza que el indicador se aplique de manera uniforme y que sus resultados puedan compararse entre periodos, áreas o servicios.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Ejemplos aplicados a la seguridad privada
          p.mb-5 Los ejemplos de indicadores deben desarrollarse con una estructura homogénea que facilite su análisis y aplicación en diferentes contextos operativos. 
          .row.justify-content-center.mb-5
            .col-xl-9
              .box___style_6(data-aos="zoom-in")
                .row.align-items-center
                  .col-xl-auto
                    figure
                      img(src='@/assets/curso/temas/t2/img32.jpg', alt='').m-auto
                  .col-xl.fit___box_container
                    p Cada ejemplo debe incluir los siguientes componentes:
                    ul.fa-ul.estilo___ul.mb-0
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Nombre del indicador. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Tipo de indicador. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Fórmula de cálculo. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Unidad de medida. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Frecuencia de medición. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Línea base. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Meta. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Umbrales de desempeño. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Interpretación del resultado. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Acción sugerida. 
          p.mb-0 Las líneas base, metas y umbrales utilizados en los ejemplos tienen una finalidad demostrativa. Estos valores deben ajustarse de acuerdo con el tamaño de la instalación, el nivel de riesgo, las condiciones operativas, los compromisos contractuales y los resultados obtenidos durante la prueba piloto.

</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
