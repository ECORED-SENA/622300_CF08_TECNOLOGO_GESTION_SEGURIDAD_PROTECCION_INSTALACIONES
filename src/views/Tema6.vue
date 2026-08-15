<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 6
        h1 Ejemplo 4. Calidad de la respuesta a alarmas: porcentaje de falsas alarmas (KPI/KRI)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1.fit___box_2(data-aos="fade-right")
            p La calidad en la #[b gestión de alarmas] es un factor determinante para la efectividad de los sistemas de seguridad privada. Las falsas alarmas son activaciones que no corresponden a un evento real y representan un problema operativo, económico y estratégico.
            p.mb-0 Cuando un sistema genera señales injustificadas de manera reiterada, aumenta el desgaste del personal, se saturan los recursos de respuesta, se incrementan los costos y se reduce la capacidad de reacción ante eventos reales. Además, la repetición de falsas alarmas puede disminuir la confianza en el sistema y generar respuestas tardías frente a situaciones críticas.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img1.png', alt='').m-auto
      p.mb-0 En este contexto, el indicador #[b porcentaje de falsas alarmas respecto al total de alarmas] permite evaluar la confiabilidad del sistema y la calidad de la interacción entre la tecnología, el personal de seguridad y los usuarios del servicio.
      Separador
      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.1 Clasificación del indicador
      .bg___color_4
        .px-5
          p.mb-5 Este indicador puede cumplir dos funciones dentro de la gestión de la seguridad. La clasificación correspondiente es la siguiente:
          .row.justify-content-center.mb-5
            .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KPI — #[i Key Performance Indicator]
                .box___card_p
                  p.mb-0 Mide la calidad y la eficiencia operativa en la gestión de las alarmas.
            .col-xl-4.col-md-9(data-aos="fade-left")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KRI — #[i Key Risk Indicator]
                .box___card_p
                  p.mb-0 Permite identificar el aumento del riesgo asociado con la pérdida de credibilidad del sistema y la reducción de la capacidad de respuesta ante alarmas reales.
          p.mb-5 La doble clasificación permite evaluar tanto el desempeño operativo como el nivel de exposición generado por una cantidad excesiva de falsas alarmas. Los elementos técnicos del indicador se presentan a continuación:
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 9.
                span Ficha técnica del indicador
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Elemento
                      th.texto-left Descripción
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Nombre
                      td.texto-left Porcentaje de falsas alarmas respecto al total de alarmas.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                      td.texto-left Gestión y atención de alarmas.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                      td.texto-left KPI/KRI.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                      td.texto-left Evaluar la confiabilidad del sistema de alarmas y reducir las activaciones que no corresponden a eventos reales.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                      td.texto-left Porcentaje de falsas alarmas = (número de falsas alarmas ÷ número total de alarmas) × 100.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                      td.texto-left Porcentaje (%).
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                      td.texto-left Mensual.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                      td.texto-left Registros de alarmas, bitácoras operativas, reportes de atención, plataformas de monitoreo e informes técnicos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                      td.texto-left 60 %.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                      td.texto-left Reducir el indicador a 30 % o menos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Coordinador de seguridad, supervisor operativo, central de monitoreo o responsable técnico del sistema.
          p.mb-5 La fórmula permite determinar qué proporción de las alarmas atendidas durante el periodo correspondió a activaciones injustificadas.
          .row.justify-content-center.mb-0
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                h5.mb-0 Ejemplo de cálculo
                p Durante un mes se atendieron 100 alarmas, de las cuales 60 fueron clasificadas como falsas. El cálculo se realiza de la siguiente manera:
                .box___style_9.mb-3(data-aos="fade-right")   
                  h4.mb-0.text-center Porcentaje de falsas alarmas = (60 ÷ 100) × 100 = 60 %
                p.mb-0 El resultado indica que seis de cada diez alarmas atendidas no correspondieron a un evento real. Esta situación refleja una condición deficiente del sistema o un uso inadecuado de los dispositivos.
          Separador
          #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 6.2 Línea base y meta
      p.mb-5 La línea base se establece, para este ejemplo, en #[b 60 %], valor que representa una condición inicial desfavorable. Este resultado puede estar relacionado con fallas técnicas, equipos mal configurados, condiciones ambientales, errores de uso o deficiencias en los procedimientos.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img2.jpg')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 La meta consiste en reducir el indicador a #[b 30 % o menos]. Para alcanzarla, pueden implementarse acciones de mantenimiento preventivo, ajustes técnicos, sustitución de equipos y capacitación de usuarios y personal operativo. La línea base y la meta deben ajustarse de acuerdo con el tipo de instalación, la tecnología utilizada, la cantidad de dispositivos y el nivel de riesgo del servicio. Para facilitar la interpretación, se utiliza un sistema de niveles tipo semáforo.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 10.
            span Umbrales de desempeño
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Nivel
                  th.ajuste-border-tabla.texto-left Rango
                  th.texto-left Interpretación
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Verde
                  td.ajuste-border-tabla.texto-left ≤ 30 %
                  td.texto-left El sistema presenta un funcionamiento aceptable y la mayoría de las alarmas corresponde a eventos reales o justificables.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                  td.ajuste-border-tabla.texto-left Entre 31 % y 50 %
                  td.texto-left Se evidencian fallas técnicas o errores de uso que requieren intervención preventiva.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                  td.ajuste-border-tabla.texto-left > 50 %
                  td.texto-left El sistema presenta una condición crítica que afecta la confiabilidad y la capacidad de respuesta ante eventos reales.
      p.mb-5 Un resultado alto no solo indica un problema técnico, sino también un riesgo operativo que puede afectar la atención de situaciones reales.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Consecuencias de un porcentaje elevado
      p.mb-5 Un nivel alto de falsas alarmas puede generar diferentes efectos sobre la operación: 
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img3.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Despachos innecesarios
              p.mb-0.text-center Incrementan los costos de movilización y utilización de recursos.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img4.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Fatiga operativa
              p.mb-0.text-center Reduce la atención y la capacidad de reacción del personal.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img5.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Pérdida de credibilidad
              p.mb-0.text-center Puede generar que las alarmas futuras sean atendidas con menor prioridad.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img6.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Saturación de recursos
              p.mb-0.text-center Limita la disponibilidad del personal para responder a otros eventos.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img7.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Deterioro de la relación con autoridades
              p.mb-0.text-center Los llamados reiterados sin fundamento pueden afectar la coordinación con entidades externas.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t6/img8.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Mayor exposición al riesgo
              p.mb-0.text-center Una alarma real puede confundirse con una activación injustificada y recibir una respuesta tardía.
          p.mb-0 Estas consecuencias justifican la necesidad de realizar seguimiento permanente al indicador y actuar antes de que el problema se generalice.
          Separador
          #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 6.3 Ejemplo de interpretación
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1.fit___box_2(data-aos="fade-right")
            p En un conjunto residencial, el análisis mensual establece un porcentaje de falsas alarmas del #[b 55 %], lo que ubica el indicador en nivel rojo. Al segmentar la información por torres y zonas, se identifica que la mayoría de las activaciones proviene de una misma torre. La revisión técnica determina que un sensor instalado cerca de una ventana mal asegurada se activa durante la noche debido al movimiento generado por el viento.
            p.mb-0 Como acción correctiva, se reubica el sensor, se ajusta su sensibilidad y se asegura la ventana. En los periodos siguientes, el número de falsas alarmas disminuye y el indicador pasa primero al nivel amarillo y después al verde.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img9.png', alt='').m-auto
      p.mb-5 Este caso evidencia que el indicador no solo permite identificar la existencia de un problema, sino también localizar su origen y orientar una solución específica.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Posibles causas
      p.mb-5 Cuando el indicador presenta resultados desfavorables, es necesario analizar las causas antes de adoptar medidas correctivas:
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Sensibilidad inadecuada de los sensores
                  p.mb-0 Los dispositivos reaccionan ante movimientos, vibraciones o cambios ambientales que no representan una amenaza.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img10.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Fallas en el cableado o las comunicaciones
                  p.mb-0 Las interrupciones o señales defectuosas generan activaciones incorrectas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img11.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Baterías deterioradas
                  p.mb-0 La pérdida de carga puede producir fallas intermitentes o reportes erróneos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img12.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Equipos obsoletos
                  p.mb-0 Los dispositivos no responden adecuadamente a las condiciones actuales del servicio.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img13.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Errores de los usuarios
                  p.mb-0 El sistema se activa por desconocimiento, descuido o uso inadecuado.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img14.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Instalación incorrecta
                  p.mb-0 La ubicación de los sensores favorece activaciones por factores ambientales o movimientos habituales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img15.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Mantenimiento insuficiente
                  p.mb-0 La ausencia de revisiones preventivas permite que las fallas se acumulen.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t6/img16.png', alt='' style="max-width: 500px").m-auto
      .bg___color_3
        .px-5
          p.mb-5 La segmentación por dispositivo, zona, horario, causa y tipo de usuario facilita la identificación del origen del problema.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Acciones correctivas
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_6(data-aos="zoom-in").mb-3
                .row.align-items-center
                  .col-xl-auto
                    figure
                      img(src='@/assets/curso/temas/t6/img17.jpg', alt='').m-auto
                  .col-xl.fit___box_container
                    p Las acciones deben dirigirse a la causa específica identificada durante el análisis: 
                    ul.fa-ul.estilo___ul.mb-0
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Ajustar la sensibilidad de los sensores:] reducir activaciones generadas por condiciones que no representan riesgo. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Revisar el cableado, las baterías y las comunicaciones:] corregir fallas técnicas que afectan la estabilidad del sistema. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Sustituir equipos obsoletos:] mejorar la confiabilidad mediante dispositivos compatibles con las condiciones operativas. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Capacitar a usuarios y personal:] disminuir activaciones asociadas con errores de operación. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Realizar mantenimiento preventivo:] identificar y corregir fallas antes de que afecten el funcionamiento general. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Auditar la configuración del sistema:] verificar que cada dispositivo esté correctamente instalado y programado. 
                      li.mb-0
                        span.fa-li
                          i.fas.fa-check-circle
                        | #[b Analizar patrones por zona y horario:] detectar concentraciones de falsas alarmas y priorizar las intervenciones.
              .box___style_5(data-aos="zoom-in")
                p.mb-0 Las acciones implementadas deben documentarse y evaluarse en los periodos siguientes para determinar su efecto sobre el indicador.
          p El porcentaje de falsas alarmas no debe entenderse únicamente como una medida técnica. También permite evaluar la calidad de los procedimientos, el uso adecuado de los dispositivos y la capacidad del sistema para conservar su credibilidad operativa.
          p.mb-0 Su análisis contribuye a disminuir costos, evitar la saturación de recursos y fortalecer la respuesta ante eventos reales. Además, permite identificar si el problema se origina en la tecnología, en los usuarios, en el entorno o en la gestión del servicio.

</template>

<script>
export default {
  name: 'Tema6',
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
