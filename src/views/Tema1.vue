<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 Indicador
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right")
            p Los indicadores constituyen herramientas fundamentales para medir y evaluar el desempeño de procesos, actividades y resultados dentro de una organización. Su adecuada formulación permite generar información objetiva que respalda la toma de decisiones, el seguimiento de la gestión y la mejora continua.
            p Un #[b indicador] es una medida cuantitativa o cualitativa que permite describir, monitorear, evaluar o comparar un fenómeno, proceso o resultado dentro de un sistema organizacional. Los indicadores funcionan como variables observables que representan conceptos complejos y los traducen en información verificable para apoyar decisiones administrativas, operativas o estratégicas.
            p.mb-0 Un indicador no constituye únicamente un valor numérico, sino un mecanismo que facilita la interpretación de la realidad y el seguimiento de los cambios que ocurren en un contexto determinado.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img1.png', alt='').m-auto
      p.mb-0 En ámbitos operativos, como la seguridad privada, un indicador puede medir la frecuencia de incidentes, los tiempos de respuesta, el cumplimiento de rondas o el nivel de efectividad de un sistema de vigilancia. De esta manera, facilita el control de las operaciones y fortalece los procesos de mejora continua.
      Separador
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Características de los indicadores
      p.mb-5 Para que un indicador aporte información útil y confiable, debe cumplir una serie de características técnicas ampliamente reconocidas. Las principales características de los indicadores y su propósito son las siguientes:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img2.png", alt="" ).m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Relevancia").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Mide un aspecto fundamental del proceso o fenómeno, evitando recopilar datos que no aporten valor a la toma de decisiones.
            .row(titulo="Claridad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Su definición debe ser comprensible para todos los integrantes de la organización. Un indicador ambiguo puede generar mediciones inconsistentes.
            .row(titulo="Confiabilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Produce resultados estables cuando se mide en condiciones similares, lo que garantiza la posibilidad de replicar la medición.
            .row(titulo="Validez").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Mide exactamente el aspecto que se pretende evaluar. Por ejemplo, un indicador de respuesta debe medir el tiempo de respuesta y no la cantidad de reportes generados.
      .row.align-items-center.mb-0
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Sensibilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite identificar cambios en el fenómeno evaluado, facilitando la detección de mejoras o deterioros.
            .row(titulo="Comparabilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Facilita el análisis entre diferentes periodos, áreas o procesos similares, permitiendo establecer tendencias y realizar comparaciones objetivas.
            .row(titulo="Economicidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El costo de recolectar y procesar la información debe ser inferior al beneficio que aporta. Los indicadores excesivamente complejos o costosos deben evitarse.
            .row(titulo="Disponibilidad de datos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Debe sustentarse en fuentes de información accesibles, confiables y verificables, evitando depender de datos difíciles o imposibles de obtener.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img3.png", alt="" ).m-auto
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Clases de indicadores
      p.mb-5 Los indicadores pueden clasificarse según diferentes criterios, como la naturaleza de los datos, la función que cumplen dentro de un proceso, el momento en que se aplican y la escala de medición utilizada. Esta clasificación facilita la selección del indicador más adecuado de acuerdo con los objetivos de evaluación y seguimiento.
      .bg___color_1
        .px-5
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Según su naturaleza
          p.mb-5 Los indicadores pueden clasificarse de acuerdo con el tipo de información que proporcionan:
          .row.justify-content-center.mb-5
            .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t1/img5.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Cuantitativos
                  p.mb-0.text-center  Representan valores numéricos, como el número de incidentes, tiempos de respuesta o cantidad de rondas realizadas.
            .col-xl-4.col-md-9(data-aos="zoom-in")
              .box___style_2.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t1/img6.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Cualitativos
                  p.mb-0.text-center Representan atributos, percepciones o apreciaciones estructuradas, como el nivel de satisfacción o la percepción del riesgo.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Según su función en el proceso
          p.mb-5 De acuerdo con el papel que desempeñan dentro de la gestión, los indicadores pueden clasificarse de la siguiente manera:
          .bg___carrusel
            .px-5
              .row.align-items-center.mb-5
                .col-xl-4(data-aos="fade-right")
                  figure.d-none.d-xl-block
                    img(src='@/assets/curso/temas/t1/img7.png', alt='' style="max-width: 350px").m-auto
                .col-xl-8(data-aos="fade-left")
                  SlyderF(columnas="col-lg-6 col-xl-6")
                    .tarjeta.color-acento-botones.p-4
                      .row.justify-content-center.mb-3
                        .col-8
                          img(src='@/assets/curso/temas/t1/img8.svg' style="max-width: 90px").m-auto
                      h4.mb-3.estilo-text Indicadores de insumo
                      p.mb-0.text-center Miden los recursos disponibles, como personal, presupuesto o equipos.
                    .tarjeta.color-acento-botones.p-4
                      .row.justify-content-center.mb-3
                        .col-8
                          img(src='@/assets/curso/temas/t1/img9.svg' style="max-width: 90px").m-auto
                      h4.mb-3.estilo-text Indicadores de proceso
                      p.mb-0.text-center Evalúan las actividades ejecutadas, como las rondas realizadas o las verificaciones efectuadas.
                    .tarjeta.color-acento-botones.p-4
                      .row.justify-content-center.mb-3
                        .col-8
                          img(src='@/assets/curso/temas/t1/img10.svg' style="max-width: 90px").m-auto
                      h4.mb-3.estilo-text Indicadores de producto
                      p.mb-0.text-center Miden los resultados inmediatos obtenidos, como los tiempos de respuesta o los incidentes detectados.
                    .tarjeta.color-acento-botones.p-4
                      .row.justify-content-center.mb-3
                        .col-8
                          img(src='@/assets/curso/temas/t1/img11.svg' style="max-width: 90px").m-auto
                      h4.mb-3.estilo-text Indicadores de resultado o impacto
                      p.mb-0.text-center Evalúan los efectos finales alcanzados, como la reducción de hurtos o la disminución de intrusiones.
              .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
                .col-lg-auto
                  figure
                    img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
                .col
                  h3 Según el nivel temporal
              p.mb-5 Esta clasificación permite analizar el comportamiento de un proceso en diferentes momentos:
              .row.justify-content-center.mb-5
                .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
                  .box___style_2.h-100
                    .row.justify-content-center.mb-3
                      .col-7
                        figure.mb-4(data-aos="fade-right")
                          img(src='@/assets/curso/temas/t1/img12.svg', alt="" style="max-width: 90px").m-auto
                      h4.text-center Históricos
                      p.mb-0.text-center Analizan el desempeño ocurrido en periodos anteriores.
                .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
                  .box___style_2.h-100
                    .row.justify-content-center.mb-3
                      .col-7
                        figure.mb-4(data-aos="fade-left")
                          img(src='@/assets/curso/temas/t1/img13.svg', alt="" style="max-width: 90px").m-auto
                      h4.text-center Actuales
                      p.mb-0.text-center Permiten monitorear el comportamiento del proceso en el momento presente.
                .col-xl-4.col-md-9(data-aos="zoom-in")
                  .box___style_2.h-100
                    .row.justify-content-center.mb-3
                      .col-7
                        figure.mb-4(data-aos="fade-left")
                          img(src='@/assets/curso/temas/t1/img14.svg', alt="" style="max-width: 90px").m-auto
                      h4.text-center Predictivos
                      p.mb-0.text-center Anticipan el comportamiento futuro a partir del análisis de tendencias o patrones.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Según la escala de medición
      p.mb-5 Los indicadores también pueden clasificarse según la escala utilizada para medir la información:
      .row.justify-content-center.mb-5
        .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_3.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t1/img15.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Nominal
              p.mb-0.text-center Clasifican información en categorías sin un orden establecido.
        .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_3.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t1/img16.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Ordinal
              p.mb-0.text-center Organizan la información en categorías con un orden definido.
        .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_3.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t1/img17.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Intervalo
              p.mb-0.text-center Utilizan escalas con distancias iguales entre valores, pero sin un cero absoluto.
        .col-xl-3.col-md-9(data-aos="zoom-in")
          .box___style_3.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t1/img18.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Razón
              p.mb-0.text-center Emplean escalas con cero absoluto, como el tiempo, la distancia o los conteos.
      p.mb-5 En conjunto, estas clasificaciones permiten seleccionar indicadores acordes con las necesidades de medición, seguimiento y evaluación de cada proceso.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Finalidad de los indicadores
      p.mb-5 Los indicadores cumplen funciones estratégicas y operativas dentro de un sistema de gestión, ya que proporcionan información objetiva para evaluar el desempeño y respaldar la toma de decisiones. Entre sus principales finalidades se encuentran las siguientes:
      .row.justify-content-center.mb-5
        .col-xl-10
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in")
            .row.align-items-center.justify-content-center(titulo="Evaluar el desempeño").ajuste-cajaAcordion.ajuste-vineta
              .col-xl-9.mb-4.mb-lg-0
                p.mb-0 Permiten determinar si un proceso cumple los estándares y las metas establecidas.
              .col-xl-3.col-md-9
                figure.d-none.d-xl-block
                  img(src='@/assets/curso/temas/t1/img19.svg', alt='' style="width: 100px")
            .row.align-items-center.justify-content-center(titulo="Identificar fallas, tendencias y oportunidades").ajuste-cajaAcordion.ajuste-vineta
              .col-xl-9.mb-4.mb-lg-0
                p.mb-0 Facilitan la detección temprana de problemas y oportunidades de mejora antes de que generen mayores impactos.
              .col-xl-3.col-md-9
                figure.d-none.d-xl-block
                  img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 100px")
            .row.align-items-center.justify-content-center(titulo="Orientar la mejora continua").ajuste-cajaAcordion.ajuste-vineta
              .col-xl-9.mb-4.mb-lg-0
                p.mb-0 Permiten verificar los avances de los procesos y respaldar la implementación de acciones de mejora.
              .col-xl-3.col-md-9
                figure.d-none.d-xl-block
                  img(src='@/assets/curso/temas/t1/img21.svg', alt='' style="width: 100px")
            .row.align-items-center.justify-content-center(titulo="Comparar áreas, turnos o periodos").ajuste-cajaAcordion.ajuste-vineta
              .col-xl-9.mb-4.mb-lg-0
                p.mb-0 Facilitan el análisis comparativo entre diferentes unidades, momentos o procesos para apoyar la toma de decisiones.
              .col-xl-3.col-md-9
                figure.d-none.d-xl-block
                  img(src='@/assets/curso/temas/t1/img22.svg', alt='' style="width: 100px")
            .row.align-items-center.justify-content-center(titulo="Justificar recursos").ajuste-cajaAcordion.ajuste-vineta
              .col-xl-9.mb-4.mb-lg-0
                p.mb-0 Proporcionan evidencia para sustentar la necesidad de personal, tecnología, equipos o recursos adicionales.
              .col-xl-3.col-md-9
                figure.d-none.d-xl-block
                  img(src='@/assets/curso/temas/t1/img23.svg', alt='' style="width: 100px")
      p.mb-5 El cumplimiento de estas finalidades convierte a los indicadores en herramientas esenciales para el seguimiento, el control y el mejoramiento continuo de los procesos organizacionales.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Aplicación y relación de los indicadores en la seguridad privada
      p.mb-5 A continuación, se presenta un pódcast sobre los principales indicadores utilizados en la seguridad privada, destacando su importancia para evaluar el desempeño operativo, fortalecer la gestión y apoyar la toma de decisiones:
      .row.align-items-center.m-0.mb-0
        .col-xl
          .row.align-items-center.justify-content-center.box___podcast(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t1/img24.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="Indicadores de gestión en la seguridad privada"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t1/img25.png" ).m-auto
      .bg___color_1
        .px-5
          Separador
          #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 1.3 Concepto de indicadores de desempeño
          p.mb-5 Los #[b indicadores de desempeño], también conocidos como #[i Key Performance Indicators] (#[b KPI]), son medidas cuantitativas o cualitativas que permiten evaluar el grado de cumplimiento de los objetivos operativos y administrativos de una organización. Su propósito es medir el desempeño de los procesos, facilitar el seguimiento de los resultados y proporcionar información objetiva para la toma de decisiones y la mejora continua.
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1.fit___box_1(data-aos="fade-right")
                p.mb-0 Para que un indicador de desempeño sea efectivo, debe cumplir criterios como #[b relevancia, medición objetiva, viabilidad, alineación con los objetivos organizacionales y un periodo de evaluación claramente definido]. Estas características permiten obtener información confiable y comparable sobre el desempeño de las actividades. En el ámbito de la seguridad privada, los indicadores de desempeño permiten evaluar la eficiencia y la eficacia de las operaciones, así como el cumplimiento de los procedimientos establecidos. Algunos de los indicadores más utilizados son:
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t1/img26.png', alt='').m-auto
          .row.justify-content-center.mb-4
            .col-xl-2.col-md-9.mt-4.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_4.h-100
                .row.justify-content-center
                  .col-7.mb-3
                    figure(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t1/img27.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center Porcentaje de rondas cumplidas. 
            .col-xl-2.col-md-9.mt-4.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_4.h-100
                .row.justify-content-center
                  .col-7.mb-3
                    figure(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t1/img28.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center Tiempo medio de respuesta a alarmas. 
            .col-xl-2.col-md-9.mt-4.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_4.h-100
                .row.justify-content-center
                  .col-7.mb-3
                    figure(data-aos="zoom-in")
                      img(src='@/assets/curso/temas/t1/img29.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center Tasa de incidentes por cada 1.000 horas-hombre. 
            .col-xl-2.col-md-9.mt-4.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_4.h-100
                .row.justify-content-center
                  .col-7.mb-3
                    figure(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t1/img30.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center Índice de cumplimiento de procedimientos. 
            .col-xl-2.col-md-9.mt-4(data-aos="zoom-in")
              .box___style_4.h-100
                .row.justify-content-center
                  .col-7.mb-3
                    figure(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t1/img31.svg', alt="" style="max-width: 90px").m-auto
                  p.mb-0.text-center Tasa de rotación del personal. 
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_5(data-aos="zoom-in")
                p.mb-0 El análisis periódico de estos indicadores permite identificar fortalezas, detectar oportunidades de mejora y establecer acciones orientadas a incrementar la calidad del servicio y el cumplimiento de los objetivos del plan de seguridad.
          p.mb-5 A continuación, se presenta un recurso audiovisual que explica el proceso de construcción de indicadores de desempeño y su aplicación en la evaluación de procesos y resultados: 
          figure(data-aos="zoom-in").mb-5
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/-YOtCoZbLEA" title="Construcción de un indicador de desempeño" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
            figcaption.fit___figcaption-video Video. Construcción de un indicador de desempeño
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Gestión de indicadores de desempeño
      p.mb-5 La gestión de indicadores de desempeño comprende un proceso continuo de recolección de datos, análisis de resultados, definición de metas y ejecución de acciones de mejora. Su propósito es proporcionar información confiable que facilite el seguimiento de los objetivos organizacionales y fortalezca la toma de decisiones.
      .row.justify-content-center.mb-5
        .col-xl-10
          .box___style_5(data-aos="zoom-in").mb-3
            p.mb-0 Una gestión eficaz de los indicadores requiere integrar herramientas y metodologías que permitan equilibrar el seguimiento de aspectos operativos, de calidad, financieros y de desarrollo organizacional. Asimismo, es necesario establecer un proceso sistemático que garantice la disponibilidad de información oportuna y útil para la gestión. 
          .box___style_6(data-aos="zoom-in")
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/t1/img32.jpg', alt='').m-auto
              .col-xl.fit___box_container
                p Para administrar adecuadamente los indicadores de desempeño, se recomienda desarrollar las siguientes actividades:
                ul.fa-ul.estilo___ul.mb-0
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Definir metas y umbrales de desempeño. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Establecer la frecuencia de medición y reporte, ya sea diaria, semanal o mensual. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Utilizar plataformas que integren la información proveniente de diferentes fuentes, como bitácoras digitales o sistemas de gestión de seguridad. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Analizar los resultados obtenidos y convertirlos en acciones de mejora, tales como programas de formación, actualización de consignas o reasignación de recursos. 
      .bg___color_1
        .px-5
          .row.justify-content-center.align-items-center.mb-0
            .col-xl.mb-4.mb-lg-0
              .box___style_7.fit___box_2(data-aos="fade-right")
                p.mb-0 La interpretación de los indicadores siempre debe realizarse considerando el contexto operativo. Por ejemplo, un incremento en el número de reportes no necesariamente refleja un deterioro de la seguridad, sino que también puede indicar una mayor capacidad de detección y reporte de incidentes.
            .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              figure
                img(src='@/assets/curso/temas/t1/img33.png', alt='').m-auto
            .col-xl
              p.mb-0 En la seguridad privada, el control de calidad se apoya en indicadores relacionados con el cumplimiento de rondas, los incidentes reportados, los tiempos de respuesta, la satisfacción del cliente, la rotación del personal y el ausentismo. El análisis de estos indicadores facilita la comparación de resultados, la evaluación de la eficiencia operativa y la definición de estrategias orientadas al mejoramiento continuo.
          Separador
          #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 1.4 Indicadores del plan de seguridad
          p.mb-5 Los indicadores del plan de seguridad se derivan de los objetivos establecidos en la planeación estratégica y operacional. Su finalidad es determinar si las medidas implementadas contribuyen efectivamente a reducir los riesgos y alcanzar los resultados esperados. Para diseñar indicadores adecuados es necesario desarrollar un proceso estructurado que incluya los siguientes aspectos:
          .row.justify-content-center.mb-5
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_3.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t1/img34.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Identificación de objetivos
                  p.mb-0.text-center Definir con claridad los resultados que se pretenden alcanzar, por ejemplo, reducir el número de incidentes en un periodo determinado.
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_3.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t1/img35.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Selección de métricas
                  p.mb-0.text-center Determinar las variables que permitirán medir el cumplimiento de los objetivos, como frecuencia, severidad o tiempos de respuesta.
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .box___style_3.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t1/img36.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Definición de metas
                  p.mb-0.text-center Establecer los valores esperados para cada indicador y los criterios que permitan evaluar su cumplimiento.
            .col-xl-3.col-md-9(data-aos="zoom-in")
              .box___style_3.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t1/img37.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Recolección de datos
                  p.mb-0.text-center Determinar las fuentes de información, como bitácoras, registros operativos o sistemas de gestión de seguridad.
          p.mb-5 Una vez implementados, los indicadores deben analizarse mediante técnicas como el seguimiento de tendencias, la comparación entre sitios o turnos y la evaluación de los niveles de criticidad. Esta interpretación debe considerar siempre el contexto operativo para evitar conclusiones equivocadas.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Definiciones de los indicadores del plan de seguridad
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_7(data-aos="fade-right")
                p.mb-0 Los indicadores del plan de seguridad son parámetros cuantitativos o cualitativos que permiten medir el desempeño, la eficacia, la eficiencia y el grado de cumplimiento de los objetivos establecidos en un plan de seguridad. Su función consiste en proporcionar evidencia objetiva sobre los resultados alcanzados y facilitar el seguimiento de las acciones implementadas.
            .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              figure
                img(src='@/assets/curso/temas/t1/img38.png', alt='').m-auto
            .col-xl
              p.mb-0 Es importante distinguir que el indicador no constituye el objetivo, sino la herramienta que permite medir el nivel de cumplimiento de dicho objetivo. Por ejemplo, un plan de seguridad puede incluir indicadores relacionados con el número de ingresos no autorizados, el tiempo promedio de respuesta ante emergencias o el porcentaje de personal capacitado en procedimientos de seguridad. 
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 1.
            span Indicadores del plan de seguridad
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t1/img39.png', alt='Infografía con dos pirámides comparativas sobre niveles estratégicos e indicadores en una empresa privada y una empresa estatal. Incluye jerarquías de objetivos, procesos, gerencias, visión y alcance institucional o empresarial, flechas que indican el nivel de estrategia de más a menos estratégico, e indicadores clasificados por impacto, resultado, proceso, gestión y nivel de intervención. ').m-auto
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_5(data-aos="zoom-in").mb-3
                p.mb-0 Los indicadores de seguridad permiten comparar el comportamiento de actividades, procesos y controles durante un periodo determinado, facilitando la identificación de variaciones y el seguimiento del desempeño. Asimismo, pueden corresponder tanto a eventos específicos, como incidentes de seguridad, como a cambios en comportamientos, procedimientos, equipos o condiciones del entorno que puedan afectar el nivel de riesgo.
          p.mb-5 En el contexto de la seguridad privada, estos indicadores permiten al supervisor o gestor evaluar si las actividades de control, prevención, protección y respuesta se ejecutan conforme a lo establecido en el plan de seguridad y si las acciones implementadas contribuyen a reducir vulnerabilidades, controlar amenazas y minimizar los posibles daños. Además, favorecen el seguimiento continuo, el mejoramiento del sistema de seguridad y la rendición de cuentas ante el cliente o la entidad contratante.
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1.fit___box_1(data-aos="fade-right")
                p Para que un indicador sea realmente útil, debe mantener una relación directa con los objetivos del plan de seguridad. Cuando esta alineación no existe, el indicador pierde valor para la gestión y puede generar información poco relevante o redundante.
                p.mb-0 En este componente formativo, un #[b indicador del plan de seguridad] se entiende como un instrumento de medición que, mediante datos cuantitativos o cualitativos, refleja el grado de cumplimiento de los procesos, controles, actividades y resultados previstos en el plan de seguridad, permitiendo realizar su seguimiento, evaluación y retroalimentación para fortalecer la mejora continua. 
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t1/img40.png', alt='').m-auto
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_6(data-aos="zoom-in")
                .row.align-items-center
                  .col-xl-auto
                    figure
                      img(src='@/assets/curso/temas/t1/img41.jpg', alt='').m-auto
                  .col-xl.fit___box_container
                    p Para cumplir su propósito, un indicador debe reunir las siguientes características:
                    ul.fa-ul.estilo___ul.mb-0
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Ser relevante para el objetivo que pretende medir. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Ser medible mediante criterios objetivos. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Ser comparable en el tiempo o frente a una línea de referencia. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Ser comprensible para los responsables de la gestión de seguridad. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | Ser accionable, de manera que facilite la implementación de acciones de mejora cuando los resultados no alcancen los niveles esperados. 
      p.mb-5 A continuación, se presenta un recurso audiovisual que explica la importancia de los indicadores y su integración dentro de un sistema de gestión, destacando su utilidad para el seguimiento, la evaluación y la mejora continua de los procesos de seguridad:
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/olkrrqKWp5E" title="Indicadores" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. Indicadores
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Elaboración de los indicadores de seguridad
      p.mb-5 La elaboración de indicadores efectivos para un plan de seguridad requiere un proceso técnico y sistemático que garantice su pertinencia, consistencia y utilidad para la gestión. Este proceso permite diseñar indicadores alineados con los objetivos del plan y facilita su aplicación en academias, empresas de vigilancia y unidades operativas de seguridad. A continuación, se presentan las principales etapas para la elaboración de indicadores de seguridad: 
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Identificación de objetivos de seguridad
                  p.mb-0 Consiste en definir con claridad los objetivos del plan de seguridad, como reducir los accesos no autorizados, incrementar la detección de actos delictivos, disminuir los tiempos de respuesta, fortalecer la capacitación del personal o garantizar el cumplimiento normativo. Se recomienda que estos objetivos sean específicos, medibles, alcanzables, relevantes y definidos en un periodo determinado.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img42.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Selección de métricas o variables de medición
                  p.mb-0 Se determinan las variables que permitirán medir el cumplimiento de cada objetivo. Por ejemplo, para reducir los accesos no autorizados puede utilizarse como indicador, el número de eventos registrados por mes. También es posible diferenciar entre métricas relacionadas con la implementación de controles y métricas orientadas a medir su efectividad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img43.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Vinculación entre metas, preguntas e indicadores
                  p.mb-0 Cada indicador debe responder directamente a un objetivo del plan. Para ello, es conveniente formular preguntas que permitan determinar qué información debe medirse para verificar el cumplimiento de la meta propuesta.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img44.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Definición de parámetros, frecuencia, responsables y umbrales
                  p.mb-0 Se establecen la unidad de medida, el periodo de medición, la frecuencia de reporte, el responsable de la recolección y análisis de la información, la línea base y los niveles de alerta que facilitarán la interpretación de los resultados.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img45.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Validación del indicador y piloto de seguimiento
                  p.mb-0 Antes de implementar un indicador de forma permanente, es recomendable realizar una prueba piloto que permita verificar la disponibilidad y calidad de los datos, así como la utilidad del indicador para los niveles operativo y de supervisión.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img46.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Documentación y manual de indicadores
                  p.mb-0 Cada indicador debe contar con una ficha técnica que incluya su nombre, objetivo, fórmula de cálculo, unidad de medida, frecuencia de medición, responsable, fuente de información, línea base, umbrales e interpretación de los resultados, además de las acciones correctivas asociadas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img47.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Revisión periódica y ajuste
                  p.mb-0 Los indicadores deben revisarse de manera periódica para garantizar que continúan alineados con los objetivos del plan de seguridad y responden a las necesidades actuales de la organización. Cuando sea necesario, deben actualizarse o reemplazarse.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img48.png', alt='' style="max-width: 500px").m-auto
      p.mb-0 La correcta aplicación de estas etapas permite disponer de indicadores confiables, comparables y orientados a la mejora continua de la gestión de la seguridad.

</template>

<script>
import audio1 from '@/assets/curso/temas/t1/audios/Podcast_Indicadores_Gestion_Seguridad_Privada.mp3'
export default {
  name: 'Tema1',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
