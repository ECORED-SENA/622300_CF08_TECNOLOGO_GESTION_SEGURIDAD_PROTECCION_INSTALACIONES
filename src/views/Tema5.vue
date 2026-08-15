<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 5
        h1 Ejemplo 3. Tiempo de respuesta a incidentes: tiempo medio de respuesta (TMR) (KPI)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right")
            p El #[b tiempo medio de respuesta (TMR)] es uno de los indicadores más importantes para evaluar la eficiencia operativa de un servicio de seguridad privada. Su propósito es medir el tiempo que transcurre desde que un incidente es detectado o reportado hasta que el personal de seguridad llega al lugar para atender la situación.
            p.mb-0 Este indicador refleja la capacidad de reacción del sistema de seguridad y permite determinar si los recursos humanos, tecnológicos y logísticos responden de manera oportuna. Una respuesta rápida contribuye a proteger a las personas, minimizar los daños, reducir las pérdidas materiales y garantizar la continuidad de las operaciones.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t5/img1.png', alt='').m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img2.jpg')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 En instalaciones de alto riesgo, como entidades financieras, complejos industriales, infraestructura crítica o centros logísticos, el tiempo de respuesta constituye un factor determinante para controlar los incidentes antes de que aumente su impacto. 
      p.mb-5 Los elementos técnicos del indicador son los siguientes:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 7.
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
                      td.texto-left Tiempo medio de respuesta a incidentes (TMR).
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                      td.texto-left Atención de incidentes y respuesta operativa.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                      td.texto-left KPI de eficiencia operativa.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                      td.texto-left Medir la capacidad de respuesta del servicio de seguridad ante los incidentes reportados.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                      td.texto-left Tiempo medio de respuesta = suma de los tiempos de respuesta registrados ÷ número total de incidentes atendidos.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                      td.texto-left Minutos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                      td.texto-left Medición por evento y consolidación mensual.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                      td.texto-left Registros de incidentes, bitácoras operativas, comunicaciones por radio, sistemas GPS y plataformas de gestión.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                      td.texto-left 12 minutos.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                      td.texto-left Igual o inferior a 8 minutos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Supervisor operativo, coordinador de seguridad o centro de monitoreo.
          p.mb-5 La fórmula permite calcular un valor promedio representativo del desempeño del servicio durante el periodo evaluado.
          .row.justify-content-center.mb-0
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                h5.mb-0 Ejemplo de cálculo
                p Durante un mes se registran tres incidentes con tiempos de respuesta de #[b 10, 12 y 14 minutos]. El cálculo del indicador es el siguiente:
                .box___style_9.mb-3(data-aos="zoom-in") 
                  h4.mb-0.text-center Tiempo medio de respuesta = (10 + 12 + 14) ÷ 3 = 12 minutos
                p.mb-0 En este caso, el resultado indica que el tiempo promedio de respuesta es de #[b 12 minutos], valor que puede resultar elevado para instalaciones con un nivel de riesgo alto.
          Separador
          #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 5.1 Línea base y meta
          p La línea base corresponde, en este ejemplo, a #[b 12 minutos], valor que representa el promedio histórico del servicio antes de implementar acciones de mejora. La meta consiste en alcanzar un #[b tiempo medio de respuesta igual o inferior a ocho minutos], nivel que favorece una atención oportuna de la mayoría de los incidentes y disminuye la probabilidad de pérdidas o afectaciones.
          p.mb-5 Cada organización debe ajustar la línea base y la meta de acuerdo con las características de la instalación, el nivel de riesgo, la ubicación geográfica y los compromisos contractuales.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Umbrales de desempeño
          p.mb-5 Para facilitar la interpretación de los resultados, se utiliza un sistema de niveles tipo semáforo: 
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 8.
                span Semáforo del tiempo de respuesta a incidentes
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
                      td.ajuste-border-tabla.texto-left ≤ 8 minutos
                      td.texto-left La respuesta es rápida y eficiente, lo que favorece el control oportuno de los incidentes.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                      td.ajuste-border-tabla.texto-left Entre 9 y 12 minutos
                      td.texto-left Existen demoras que requieren ajustes operativos para evitar un deterioro del servicio.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                      td.ajuste-border-tabla.texto-left > 12 minutos
                      td.texto-left La capacidad de respuesta presenta deficiencias importantes y requiere intervención inmediata.
      p.mb-5 La interpretación debe considerar siempre el tipo de incidente, la complejidad de la instalación y las condiciones en las que ocurrió el evento.
      .row.justify-content-center.mb-5
        .col-xl-10
          .box___style_6(data-aos="zoom-in")
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/t5/img3.jpg', alt='').m-auto
              .col-xl.fit___box_container
                p El resultado del indicador permite valorar la eficiencia del sistema de respuesta y orientar decisiones de mejora.
                ul.fa-ul.estilo___ul.mb-3
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Un #[b nivel verde] evidencia una adecuada distribución de los recursos, una comunicación efectiva entre la central y el personal operativo y rutas de desplazamiento eficientes. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Un #[b nivel amarillo] indica que comienzan a presentarse retrasos que pueden afectar la efectividad del servicio si no se corrigen oportunamente. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Un #[b nivel rojo] refleja una deficiencia estructural que incrementa el riesgo y exige la implementación inmediata de medidas correctivas. 
                p.mb-0 La evaluación del indicador debe complementarse con el análisis de las condiciones particulares de cada incidente para evitar interpretaciones aisladas.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Posibles causas de un tiempo de respuesta elevado
      p.mb-5 Cuando el indicador presenta resultados desfavorables, es necesario identificar los factores que originan las demoras.
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img4.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Ubicación inadecuada de patrullas
              p.mb-0.text-center Los recursos no se encuentran distribuidos de acuerdo con las zonas de mayor riesgo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img5.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Demoras en el alistamiento
              p.mb-0.text-center El personal requiere demasiado tiempo para iniciar el desplazamiento.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img6.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Congestión o limitaciones en las rutas
              p.mb-0.text-center Las condiciones de movilidad dificultan el acceso oportuno al lugar del incidente.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img7.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Fallas en la comunicación
              p.mb-0.text-center Se presentan retrasos en la transmisión o recepción de la información entre la central y el personal operativo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img8.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Insuficiencia de personal
              p.mb-0.text-center La cantidad de recursos disponibles resulta insuficiente para atender la demanda del servicio.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img9.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Retrasos en la detección del incidente
              p.mb-0.text-center El evento es identificado tardíamente, lo que incrementa el tiempo total de respuesta.
          p.mb-0 La identificación de estas causas facilita la implementación de acciones correctivas específicas y evita adoptar soluciones generales que no respondan al origen del problema.
          Separador
          #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 5.2 Acciones correctivas
      p.mb-5 Cuando el indicador se ubica en niveles de desempeño desfavorables, es recomendable implementar acciones como las siguientes:
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img10.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Reubicar patrullas
              p.mb-0.text-center Mejorar la cobertura de las zonas con mayor nivel de riesgo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img11.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Reducir tiempos de alistamiento
              p.mb-0.text-center Agilizar la salida del personal una vez recibido el reporte del incidente.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img12.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Optimizar rutas de desplazamiento
              p.mb-0.text-center Disminuir el tiempo requerido para llegar al lugar del evento.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img13.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Fortalecer la comunicación operativa
              p.mb-0.text-center Mejorar la coordinación entre la central de monitoreo y el personal en campo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img14.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Incorporar herramientas de geolocalización
              p.mb-0.text-center Facilitar el seguimiento en tiempo real y optimizar la asignación de recursos.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t5/img15.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Reforzar la capacitación
              p.mb-0.text-center Mejorar la capacidad de reacción del personal frente a diferentes tipos de incidentes.
          p.mb-5 Estas acciones deben evaluarse periódicamente para verificar su efecto sobre la reducción del tiempo medio de respuesta.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Indicadores complementarios
          p.mb-5 El análisis del TMR puede enriquecerse mediante otros indicadores relacionados con la atención de incidentes.
      .row.justify-content-center.mb-3
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .box___style_h4_p.h-100
            h4.mb-0.text-center.fit___h4_card MTTD (#[i Mean Time to Detect])
            .box___card_p
              p.mb-0 Mide el tiempo transcurrido entre la ocurrencia del incidente y su detección.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .box___style_h4_p.h-100
            h4.mb-0.text-center.fit___h4_card MTTR (#[i Mean Time to Repair o Mean Time to Resolve])
            .box___card_p
              p.mb-0 Mide el tiempo requerido para controlar o resolver completamente el incidente.
      .row.justify-content-center.mb-5
        .col-xl-8
          .box___style_5(data-aos="zoom-in")
            p.mb-0 La evaluación conjunta de estos indicadores permite determinar si las demoras se originan en la detección, en la respuesta o en la resolución del evento.
      p.mb-0 El tiempo medio de respuesta no solo permite medir la rapidez del servicio, sino también valorar la coordinación entre las personas, los procedimientos y los recursos tecnológicos involucrados en la atención de incidentes. Su análisis facilita identificar oportunidades de mejora, optimizar la distribución de recursos y fortalecer la capacidad de reacción frente a situaciones de riesgo. Asimismo, constituye una herramienta útil para que los aprendices comprendan cómo los indicadores apoyan la toma de decisiones y contribuyen al mejoramiento continuo de los servicios de seguridad privada.

</template>

<script>
export default {
  name: 'Tema5',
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
