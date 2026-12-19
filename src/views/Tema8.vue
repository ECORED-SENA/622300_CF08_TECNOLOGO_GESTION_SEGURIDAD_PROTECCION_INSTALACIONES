<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 8
        h1 Ejemplo 6. Disponibilidad tecnológica: porcentaje de disponibilidad operativa de cámaras y sistemas de control (KCI)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1.fit___box_5(data-aos="fade-right")
            p.mb-0 La tecnología constituye uno de los pilares fundamentales de los sistemas de seguridad privada. Equipos como cámaras de videovigilancia, controles de acceso, sensores y paneles de alarma permiten detectar eventos, verificar situaciones de riesgo y apoyar la respuesta del personal operativo. Sin embargo, estos beneficios solo se mantienen cuando los sistemas permanecen disponibles y funcionan correctamente.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t8/img1.png', alt='').m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t8/img2.jpg')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 En este contexto, el indicador #[b porcentaje de disponibilidad operativa de cámaras y sistemas de control] permite medir el tiempo durante el cual la infraestructura tecnológica se encuentra en condiciones de funcionamiento. Su seguimiento facilita identificar fallas, programar actividades de mantenimiento y garantizar la continuidad del servicio.
      Separador
      #t_8_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.1 Clasificación del indicador
      p.mb-5 Este indicador se clasifica como un #[b KCI (#[i Key Control Indicator])], ya que evalúa la efectividad de un control esencial dentro del sistema de seguridad.
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9(data-aos="zoom-in")
          .box___style_h4_p.h-100
            h4.mb-0.text-center.fit___h4_card KCI — #[i Key Control Indicator]
            .box___card_p
              p.mb-0 Mide la disponibilidad de los sistemas tecnológicos que soportan los procesos de vigilancia, control de accesos y monitoreo.
      p.mb-5 Una baja disponibilidad tecnológica no representa, por sí sola, un incidente de seguridad; sin embargo, incrementa significativamente la vulnerabilidad de la instalación al reducir la capacidad de detección y control. Los elementos técnicos del indicador se presentan en la siguiente tabla.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 13.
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
                  td.texto-left Disponibilidad operativa de cámaras y sistemas de control.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                  td.texto-left Seguridad electrónica y monitoreo tecnológico.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                  td.texto-left KCI.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                  td.texto-left Medir el porcentaje de tiempo durante el cual los sistemas tecnológicos permanecen operativos y disponibles.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                  td.texto-left Disponibilidad (#[i uptime]) = (horas operativas ÷ horas totales del periodo) × 100.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                  td.texto-left Porcentaje (%).
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                  td.texto-left Seguimiento diario o semanal, con consolidación mensual.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                  td.texto-left Sistemas de monitoreo, registros del NVR, plataformas de gestión, bitácoras de mantenimiento e informes técnicos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                  td.texto-left 92 %.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                  td.texto-left Igual o superior al 98 %.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                  td.texto-left Coordinador técnico, supervisor de seguridad electrónica o responsable de mantenimiento.
      p.mb-5 La fórmula permite establecer el porcentaje de tiempo durante el cual los equipos permanecieron disponibles para cumplir su función.
      .row.justify-content-center.mb-5
        .col-xl-8
          .box___style_5(data-aos="zoom-in")
            h5.mb-0 Ejemplo de cálculo
            p Durante un periodo de #[b 30 días], un sistema de videovigilancia estuvo fuera de servicio durante #[b 58 horas]. El tiempo total del periodo corresponde a:
            .box___style_9.mb-3(data-aos="fade-right")   
              h4.mb-0.text-center 30 días × 24 horas = 720 horas
            p Las horas operativas fueron:
            .box___style_9.mb-3(data-aos="fade-right")   
              h4.mb-0.text-center 720 − 58 = 662 horas
            p El cálculo del indicador es el siguiente:
            .box___style_9.mb-3(data-aos="fade-right")   
              h4.mb-0.text-center Disponibilidad = (662 ÷ 720) × 100 = 91,9 %, aproximadamente 92 %.
            p.mb-0 El resultado indica que el sistema permaneció indisponible durante el #[b 8 %] del tiempo evaluado.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Línea base y meta
      p La línea base se establece, para este ejemplo, en #[b 92 %], valor que refleja una disponibilidad insuficiente para un sistema de seguridad. Aunque el porcentaje pueda parecer elevado, un #[b 8 % de indisponibilidad] puede coincidir con periodos de mayor riesgo, como jornadas nocturnas, fines de semana o eventos especiales.
      p.mb-5 La meta consiste en mantener una disponibilidad #[b igual o superior al 98 %], nivel que garantiza un funcionamiento continuo y disminuye la probabilidad de zonas sin supervisión tecnológica. La meta debe ajustarse de acuerdo con la criticidad de la instalación y con los niveles de servicio establecidos por la organización. Para facilitar la interpretación de los resultados, se emplea un sistema de niveles tipo semáforo.
      .row.justify-content-center.mb-3
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 14.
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
                  td.ajuste-border-tabla.texto-left ≥ 98 %
                  td.texto-left Los sistemas tecnológicos mantienen una disponibilidad adecuada para soportar la operación.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                  td.ajuste-border-tabla.texto-left Entre 95 % y 97 %
                  td.texto-left Comienzan a presentarse interrupciones que requieren mantenimiento preventivo o correctivo.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                  td.ajuste-border-tabla.texto-left < 95 %
                  td.texto-left La disponibilidad es insuficiente y genera una vulnerabilidad importante para la instalación.
      .row.justify-content-center.mb-5
        .col-xl-8
          .box___style_5(data-aos="zoom-in")
            p.mb-0 La interpretación debe considerar no solo el porcentaje obtenido, sino también el momento en que ocurrieron las interrupciones y los sistemas afectados.
      p.mb-5 Cuando el indicador se mantiene en #[b nivel verde], el sistema tecnológico ofrece un funcionamiento estable y permite desarrollar las actividades de vigilancia y monitoreo con un nivel adecuado de confiabilidad.
      .row.justify-content-center.mb-0
        .col-xl-10
          .box___style_6(data-aos="zoom-in").mb-3
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/t8/img3.jpg', alt='').m-auto
              .col-xl.fit___box_container
                ul.fa-ul.estilo___ul.mb-0
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | El #[b nivel amarillo] indica la aparición de fallas recurrentes que, aunque todavía no afectan gravemente la operación, requieren intervención para evitar un deterioro progresivo.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | El #[b nivel rojo] refleja una condición crítica. La indisponibilidad tecnológica genera zonas sin supervisión, limita la detección de incidentes y reduce la capacidad de respuesta del sistema de seguridad.
      Separador
      #t_8_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.2 Posibles causas de baja disponibilidad
      p.mb-5 Cuando el indicador presenta resultados inferiores a la meta, es necesario identificar el origen de las interrupciones:
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img4.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Fallas en la alimentación eléctrica
              p.mb-0.text-center Problemas en la red eléctrica o capacidad insuficiente de los sistemas UPS.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img5.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Daños en el NVR o servidores
              p.mb-0.text-center Interrupciones en el almacenamiento o procesamiento de las grabaciones.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img6.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Problemas de red
              p.mb-0.text-center Fallas de conectividad entre cámaras, servidores y estaciones de monitoreo.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img7.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Deterioro del cableado
              p.mb-0.text-center Daños físicos que afectan la transmisión de datos o energía.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img8.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Equipos obsoletos
              p.mb-0.text-center Dispositivos cuya vida útil ha finalizado o presentan fallas frecuentes.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img9.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Mantenimiento insuficiente
              p.mb-0.text-center Ausencia de revisiones preventivas o correctivas oportunas.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t8/img10.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Errores de configuración
              p.mb-0.text-center Parámetros inadecuados que afectan la estabilidad del sistema.
          .row.justify-content-center.mb-5
            .col-xl-8
              .box___style_5(data-aos="zoom-in")
                p.mb-0 La identificación de la causa permite priorizar las intervenciones y reducir el tiempo de indisponibilidad.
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
                  img(src='@/assets/curso/temas/t8/img11.jpg', alt='').m-auto
              .col-xl.fit___box_container
                p Cuando el indicador se ubica en niveles amarillo o rojo, es recomendable implementar las siguientes acciones.
                ul.fa-ul.estilo___ul.mb-0
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Realizar mantenimiento preventivo:] reducir la probabilidad de fallas futuras.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Reparar o reemplazar equipos:] restablecer el funcionamiento de los dispositivos afectados.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Revisar la infraestructura eléctrica:] garantizar un suministro estable mediante redes y sistemas UPS adecuados.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Verificar redes y comunicaciones:] corregir interrupciones que afectan la transmisión de información.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Actualizar equipos obsoletos:] incrementar la confiabilidad y el desempeño del sistema.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Reforzar temporalmente la vigilancia física:] compensar la pérdida de cobertura tecnológica mientras se restablece el servicio.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | #[b Documentar y analizar las fallas:] identificar tendencias y prevenir la repetición de incidentes similares.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___2(data-aos="fade-right")
            p.mb-0 Estas acciones deben ejecutarse de acuerdo con la criticidad de los equipos y con los riesgos asociados a cada instalación. La disponibilidad tecnológica no depende del número de cámaras, sensores o controles instalados, sino del tiempo durante el cual estos equipos permanecen realmente operativos. Un sistema con amplia cobertura, pero con frecuentes interrupciones, resulta menos efectivo que otro con menor cantidad de dispositivos y alta disponibilidad. Por ello, este indicador constituye una herramienta esencial para evaluar la confiabilidad de la infraestructura tecnológica, orientar los planes de mantenimiento y fortalecer la capacidad de respuesta del sistema de seguridad.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t8/img12.png', alt='').m-auto
      .call___to_action.mb-0(data-aos="flip-up")
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t8/img13.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Ejemplo 7
            p.mb-0 Se invita a leer el documento Ejemplo 7, donde se aborda el índice de satisfacción del cliente (#[i Net Promoter Score] - NPS) como un KPI estratégico aplicado a los servicios de seguridad privada.
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_ejemplo_7.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download

</template>

<script>
export default {
  name: 'Tema8',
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
