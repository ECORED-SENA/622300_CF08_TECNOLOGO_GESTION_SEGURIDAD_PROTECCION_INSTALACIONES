<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 7
        h1 Ejemplo 5. Formación y capacitación: porcentaje de guardias con certificación vigente (KPI)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1.fit___box_3(data-aos="fade-right")
            p.mb-0 La formación y la capacitación del personal constituyen elementos esenciales para garantizar la calidad del servicio de seguridad privada. Contar con certificaciones vigentes permite acreditar la idoneidad técnica de los guardias, fortalecer la capacidad de respuesta ante incidentes y cumplir las obligaciones normativas y contractuales aplicables.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img1.png', alt='').m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img2.jpg')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Cuando una parte del personal no cuenta con la certificación requerida, aumenta el riesgo operativo, se debilitan los controles y la organización puede quedar expuesta a sanciones administrativas, incumplimientos contractuales y pérdida de confianza por parte del cliente. En este contexto, el indicador #[b porcentaje de guardias con certificación vigente] permite evaluar el nivel de cumplimiento de la organización en materia de formación y gestión del talento humano.
      Separador
      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.1 Clasificación del indicador
      .bg___color_4
        .px-5
          p.mb-5 Este indicador se clasifica como un KPI relacionado con recursos humanos y cumplimiento. La clasificación correspondiente es la siguiente:
          .row.justify-content-center.mb-5
            .col-xl-5.col-md-9(data-aos="zoom-in")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KPI — #[i Key Performance Indicator]
                .box___card_p
                  p.mb-0 Mide el nivel de cumplimiento de la organización frente a los requisitos de formación, certificación y actualización del personal de seguridad.
          p.mb-5 El indicador permite establecer si la organización mantiene una gestión adecuada de los vencimientos, la programación de cursos y la disponibilidad de personal competente para la operación. Los elementos técnicos del indicador se organizan de la siguiente manera.
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 11.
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
                      td.texto-left Porcentaje de guardias con certificación vigente.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                      td.texto-left Formación, capacitación y gestión del talento humano.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                      td.texto-left KPI de recursos humanos y cumplimiento.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                      td.texto-left Medir el porcentaje de guardias que cuentan con la formación y las certificaciones exigidas para prestar el servicio.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                      td.texto-left Porcentaje de guardias certificados = (número de guardias con certificación vigente ÷ número total de guardias asignados) × 100.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                      td.texto-left Porcentaje (%).
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                      td.texto-left Trimestral, con seguimiento preventivo a los próximos vencimientos.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                      td.texto-left Registros de talento humano, bases de datos de capacitación, certificados oficiales y matriz de vencimientos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                      td.texto-left 75 %.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                      td.texto-left Alcanzar el 100 % o, como mínimo, el porcentaje exigido por la normativa y los compromisos contractuales.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Área de talento humano, responsable de capacitación, supervisor o coordinador designado.
          p.mb-5 La fórmula permite establecer qué proporción del personal asignado al servicio cuenta con documentación vigente y formación acreditada.
          .row.justify-content-center.mb-0
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                h5.mb-0 Ejemplo de cálculo
                p Una empresa tiene 40 guardias asignados a un servicio. De ellos, 30 cuentan con certificación vigente. El cálculo se realiza de la siguiente manera:
                .box___style_9.mb-3(data-aos="fade-right")   
                  h4.mb-0.text-center Porcentaje de guardias certificados = (30 ÷ 40) × 100 = 75 %
                p.mb-0 El resultado indica que uno de cada cuatro guardias no tiene la certificación vigente, lo que representa una brecha importante de cumplimiento.
      Separador
      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.2 Línea base y meta
      p La línea base se establece, para este ejemplo, en #[b 75 %]. Este valor evidencia que solo tres de cada cuatro guardias cumplen el requisito de certificación y que existe un riesgo operativo, legal y contractual. La meta consiste en alcanzar el #[b 100 % del personal certificado] o, como mínimo, el porcentaje establecido por la normativa aplicable y por las obligaciones contractuales del servicio.
      p.mb-5 La organización debe planificar las renovaciones con anticipación, de manera que los vencimientos no afecten la continuidad ni la calidad de la operación. Para facilitar el análisis y la toma de decisiones, se utiliza un sistema de niveles tipo semáforo:
      .row.justify-content-center.mb-3
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 12.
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
                  td.ajuste-border-tabla.texto-left ≥ 95 %
                  td.texto-left Existe un nivel alto de cumplimiento y una gestión adecuada de la formación del personal.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                  td.ajuste-border-tabla.texto-left Entre 80 % y 94 %
                  td.texto-left Se presenta un riesgo de incumplimiento que requiere acciones preventivas inmediatas.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                  td.ajuste-border-tabla.texto-left < 80 %
                  td.texto-left La organización enfrenta una situación crítica de cumplimiento y una alta exposición a fallas operativas o sanciones.
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                p.mb-0 Aunque el nivel verde inicia en 95 %, la meta institucional debe orientarse al 100 % cuando así lo exijan la normativa, el contrato o las características del servicio.
          .row.justify-content-center.align-items-center.mb-3
            .col-xl.mb-4.mb-lg-0
              .box___style_10.fit___box_4(data-aos="fade-right")
                p.mb-0 Un resultado bajo indica que parte del personal está prestando el servicio sin contar con la formación o certificación exigida. Esta situación puede generar errores en la aplicación de procedimientos, atención inadecuada de emergencias, uso incorrecto de equipos y desconocimiento de los protocolos establecidos.
            .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              figure
                img(src='@/assets/curso/temas/t7/img3.png', alt='').m-auto
            .col-xl.fit___bottom
              figure.mb-2.d-none.d-xl-block(data-aos="fade-left")
                img(src='@/assets/curso/temas/t7/img4.svg', alt='' style="width: 70px")
              p.mb-0 Mantener el indicador en nivel verde requiere una gestión organizada de la capacitación, el seguimiento permanente de las fechas de vencimiento y la comprobación documental de cada certificación.
          p.mb-5 La interpretación también debe considerar el tipo de puesto ocupado. La falta de certificación en cargos críticos, como supervisores, operadores de centrales o responsables de instalaciones de alto riesgo, puede tener un impacto mayor que la misma brecha en funciones de menor exposición.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Posibles causas de incumplimiento
          p.mb-5 Cuando el indicador presenta resultados desfavorables, es necesario identificar las causas que originan la brecha:
          .bg___carrusel
            .px-5
              SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img5.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Falta de planificación
                  p.mb-0.text-center Los cursos y renovaciones no se programan con la anticipación necesaria.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img6.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Matriz de vencimientos desactualizada
                  p.mb-0.text-center La organización no cuenta con información precisa sobre las fechas de expiración.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img7.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Insuficiencia de cupos
                  p.mb-0.text-center La oferta de formación disponible no cubre oportunamente las necesidades del personal.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img8.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Rotación del personal
                  p.mb-0.text-center El ingreso frecuente de nuevos guardias dificulta mantener el porcentaje esperado.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img9.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Fallas documentales
                  p.mb-0.text-center Las certificaciones existen, pero no están registradas o validadas correctamente.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img10.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Negligencia individual
                  p.mb-0.text-center El trabajador no atiende oportunamente las convocatorias o los requisitos establecidos.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img11.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Debilidad en la supervisión
                  p.mb-0.text-center No existe seguimiento efectivo sobre el cumplimiento de las obligaciones de formación.
              p.mb-5 La identificación de la causa permite aplicar medidas específicas y evitar que el problema se repita.
              .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
                .col-lg-auto
                  figure
                    img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
                .col
                  h3 Acciones correctivas
      p.mb-5 Cuando el indicador se ubica en nivel amarillo o rojo, deben implementarse medidas proporcionales al grado de incumplimiento.
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img12.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Reprogramar capacitaciones vencidas o próximas a vencer
              p.mb-0.text-center Restablecer el cumplimiento en el menor tiempo posible.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img13.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Actualizar la matriz de vencimientos
              p.mb-0.text-center Mantener información confiable sobre fechas, cursos y responsables.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img14.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Redistribuir temporalmente al personal certificado
              p.mb-0.text-center Garantizar que los puestos críticos cuenten con personal idóneo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img15.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Fortalecer el seguimiento preventivo
              p.mb-0.text-center Generar alertas antes de la fecha de expiración de cada certificación.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img16.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Aplicar medidas administrativas internas
              p.mb-0.text-center Corregir incumplimientos asociados con negligencia o falta de gestión.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img17.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Comprobar la formación de supervisores y coordinadores
              p.mb-0.text-center Asegurar que los cargos de mayor responsabilidad cuenten con certificaciones acordes con sus funciones.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t7/img18.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Revisar los procesos de contratación
              p.mb-0.text-center  Verificar la vigencia documental antes de asignar al personal a un servicio.
          .row.justify-content-center.mb-5
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                p.mb-0 Las acciones adoptadas deben quedar registradas y su efecto debe evaluarse en la siguiente medición. Este indicador no se limita a comprobar documentos. También permite valorar la capacidad de la organización para planificar, controlar y actualizar las competencias de su personal.
          p Un porcentaje elevado de guardias certificados fortalece la calidad del servicio, reduce la exposición a errores y facilita el cumplimiento de las exigencias normativas y contractuales. Por el contrario, un resultado bajo evidencia debilidades en la gestión del talento humano y exige una intervención inmediata.
          p.mb-0 La formación no debe asumirse como una actividad aislada, sino como un componente permanente de la gestión de la seguridad. Su seguimiento mediante indicadores contribuye a garantizar que el personal cuente con las competencias necesarias para responder de manera adecuada a las condiciones reales del servicio.
    
</template>

<script>
export default {
  name: 'Tema7',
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
