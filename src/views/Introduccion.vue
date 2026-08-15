<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p.mb-5 La medición del desempeño constituye un elemento esencial para la gestión de la seguridad privada, ya que permite conocer de manera objetiva el nivel de cumplimiento de los procesos, evaluar la eficacia de las medidas implementadas y respaldar la toma de decisiones. En este contexto, los indicadores proporcionan información verificable que facilita el seguimiento de las actividades, la identificación de oportunidades de mejora y la optimización continua de los recursos humanos, tecnológicos y operativos. 
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/intro/img1.jpg')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Los indicadores del plan de seguridad no solo permiten medir resultados, sino también analizar tendencias, valorar el comportamiento de los riesgos, verificar la efectividad de los controles y determinar el grado de cumplimiento de los objetivos establecidos. Su adecuada construcción e interpretación contribuye a fortalecer la prevención, mejorar la capacidad de respuesta ante incidentes y apoyar el desarrollo de estrategias orientadas a proteger a las personas, los bienes y la información. 
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right")
            p.mb-0 En este componente formativo se abordan los fundamentos de los indicadores, sus principales características, clasificación y aplicación en la seguridad privada, así como las técnicas para su interpretación y elaboración. Además, se presentan ejemplos prácticos de indicadores utilizados en procesos como el control de accesos, el patrullaje, la atención de incidentes, la gestión de alarmas, la capacitación del personal y la disponibilidad tecnológica, con el propósito de fortalecer las competencias necesarias para diseñar, analizar y utilizar indicadores como herramientas de seguimiento y mejora continua.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img2.svg', alt='').m-auto

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
