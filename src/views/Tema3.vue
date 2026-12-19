<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 3
        h1 Ejemplo 1. Control de accesos: incidencias de acceso no autorizado (KRI/KPI)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right")
            p En el ámbito de la seguridad privada, el control de accesos constituye una de las primeras y más importantes barreras de protección. Su finalidad es garantizar que únicamente las personas y los vehículos debidamente autorizados ingresen a una instalación, con el propósito de reducir la probabilidad de hurtos, sabotajes, agresiones, afectaciones a activos críticos o fugas de información sensible.
            p.mb-0 En este contexto, el indicador #[b incidencias de acceso no autorizado] permite determinar de manera objetiva el nivel de exposición de una instalación frente a este tipo de riesgos. Además, facilita la evaluación de la eficacia de las barreras físicas, tecnológicas y humanas implementadas.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img1.png', alt='').m-auto
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Descripción del indicador
      .bg___color_1
        .px-5
          p Este indicador mide el número total de eventos en los que se detecta un intento o un ingreso efectivo sin autorización durante un periodo determinado, generalmente mensual. La medición no se limita a los accesos consumados; también incluye los intentos fallidos identificados por el personal de seguridad, los sistemas electrónicos o las cámaras del circuito cerrado de televisión (CCTV).
          p.mb-0 Desde el punto de vista operativo, cada intento representa una señal de alerta que debe analizarse, ya que puede revelar debilidades en los procedimientos, fallas en los equipos o deficiencias en la actuación del personal.
          Separador
          #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 3.2 Clasificación del indicador
          p.mb-5 Este indicador cumple una doble función dentro de la gestión de la seguridad. La clasificación del indicador es la siguiente:
          .row.justify-content-center.mb-5
            .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KRI — #[i Key Risk Indicator]
                .box___card_p
                  p.mb-0 Mide el nivel de exposición al riesgo. Un aumento en el número de accesos no autorizados indica una mayor probabilidad de que alguno de los intentos tenga éxito.
            .col-xl-4.col-md-9(data-aos="fade-left")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KPI — #[i Key Performance Indicator]
                .box___card_p
                  p.mb-0 Evalúa el desempeño del servicio de seguridad y la efectividad de las barreras físicas, tecnológicas y humanas implementadas.
          p.mb-5 Esta doble clasificación permite analizar tanto el comportamiento del riesgo como la capacidad del servicio para prevenir y controlar accesos indebidos. Los elementos técnicos del indicador se presentan a continuación.
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 2.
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
                      td.texto-left Incidencias de acceso no autorizado.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                      td.texto-left Control de accesos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                      td.texto-left KRI/KPI.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                      td.texto-left Reducir los intentos y los ingresos no autorizados a las instalaciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                      td.texto-left Incidencias de acceso no autorizado = número total de intentos e ingresos no autorizados registrados durante el periodo.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                      td.texto-left Número de eventos.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                      td.texto-left Mensual.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                      td.texto-left Registros de acceso, bitácoras, reportes del personal, sistemas electrónicos y registros del CCTV.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                      td.texto-left 12 eventos mensuales.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                      td.texto-left Cinco eventos mensuales o menos en un plazo de 12 meses.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Supervisor, coordinador de seguridad u operador designado.
          p.mb-0 La fórmula corresponde a un conteo directo, por lo que no requiere divisiones ni porcentajes. Esta característica facilita su aplicación por parte de supervisores, operadores de centrales de monitoreo y coordinadores de seguridad.
          Separador
          #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 3.3 Línea base y meta
      .bg___color_1
        .px-5
          .row.justify-content-center.align-items-center.mb-0
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1.fit___box_1(data-aos="fade-right")
                p La línea base se establece, para este ejemplo, en #[b 12 eventos mensuales]. Este valor corresponde al promedio histórico registrado antes de implementar acciones de mejora y sirve como referencia para determinar si las medidas correctivas producen los resultados esperados. Una línea base de este nivel puede indicar vulnerabilidades importantes relacionadas con fallas tecnológicas, debilidades en los procedimientos, deficiencias en la actuación del personal o una combinación de estos factores.
                p.mb-0 A partir de esta referencia, se fija como meta reducir el indicador a #[b cinco eventos mensuales o menos durante los siguientes 12 meses]. La meta debe ser realista, progresiva y coherente con el tipo de instalación, el contexto del servicio, los recursos disponibles y el nivel de riesgo identificado.
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t3/img2.png', alt='').m-auto
          Separador
          #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 3.4 Umbrales de desempeño
          p.mb-5 Para facilitar la interpretación del resultado, se utiliza un sistema de niveles tipo semáforo. Cada nivel debe asociarse con acciones previamente definidas:
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 3.
                span Umbrales de interpretación del indicador de incidencias de acceso no autorizado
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
                      td.ajuste-border-tabla.texto-left ≤ 5 eventos
                      td.texto-left El control de accesos presenta un desempeño favorable y las barreras funcionan de acuerdo con lo esperado.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                      td.ajuste-border-tabla.texto-left Entre 6 y 10 eventos
                      td.texto-left Existen fallas potenciales que requieren análisis y acciones preventivas.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                      td.ajuste-border-tabla.texto-left > 10 eventos
                      td.texto-left Se presenta un nivel de riesgo crítico que exige intervención inmediata.
          p.mb-0 El nivel amarillo puede estar relacionado con puertas mal cerradas, lectores defectuosos, exceso de excepciones al protocolo, fallas en la validación de autorizaciones o periodos de distracción del personal. El nivel rojo puede asociarse con intentos deliberados de intrusión, sabotaje, fallas graves de los sistemas o pérdida de control operativo.
          Separador
          #t_3_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 3.5 Acciones según el resultado
      p.mb-5 La interpretación del indicador debe conducir a decisiones concretas. Las acciones recomendadas dependen del nivel alcanzado:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t3/img3.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Verde
              p.mb-0 Mantener los controles implementados, continuar el seguimiento periódico y documentar las prácticas que han generado resultados favorables.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t3/img4.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Amarillo
              p.mb-0 Revisar la configuración de los sistemas de acceso, fortalecer los controles en puntos críticos, aumentar las rondas, analizar los turnos y las zonas con mayor recurrencia y capacitar al personal en los procedimientos asociados.
        .col-xl-4.col-md-9(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t3/img5.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Rojo
              p.mb-0 Activar un plan de mitigación inmediato, revisar técnicamente los equipos, reforzar el personal en accesos vulnerables, incrementar el patrullaje, instalar medios adicionales de monitoreo, informar al cliente y coordinar con las autoridades competentes cuando existan indicios de una conducta delictiva.
      p.mb-0 La respuesta operativa debe quedar registrada, de manera que posteriormente pueda determinarse si las acciones aplicadas redujeron la frecuencia de los eventos.
      Separador
      #t_3_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.6 Segmentación de la información
      p.mb-5 Para realizar un análisis más preciso, es necesario desagregar los eventos según variables que permitan identificar patrones y causas. Entre las principales variables de segmentación se encuentran las siguientes:
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 4. Variables para el análisis de las incidencias de acceso no autorizado
            span 
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Variable
                  th.texto-left Propósito del análisis
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Punto de acceso
                  td.texto-left Identificar puertas, porterías o zonas con mayor número de eventos.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Franja horaria
                  td.texto-left Determinar los horarios con mayor exposición.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Turno
                  td.texto-left Establecer diferencias entre equipos o periodos operativos.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo de evento
                  td.texto-left Diferenciar entre intento fallido, ingreso consumado, suplantación o uso indebido de credenciales.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Medio de detección
                  td.texto-left Determinar si el evento fue identificado por el personal, el CCTV, una alarma o un sistema de control de acceso.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Perfil de la persona involucrada
                  td.texto-left Analizar si se trata de visitantes, contratistas, empleados, proveedores o personas externas.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Responsable del puesto
                  td.texto-left Identificar necesidades de acompañamiento, capacitación o ajuste en la asignación del personal.
      p.mb-5 Esta segmentación permite establecer si la vulnerabilidad se origina en un error humano, una falla tecnológica recurrente, un diseño inadecuado del acceso o un patrón delictivo dirigido a evaluar las condiciones de seguridad.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Ejemplo de interpretación
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Una instalación industrial registra diez intentos de acceso no autorizado durante un mes. Todos los eventos se concentran en el turno nocturno y en una puerta secundaria que no cuenta con supervisión directa permanente.
          .box___style_1.color___1.fit___box_2(data-aos="fade-right").mb-3
            p.mb-0 El resultado ubica el indicador en #[b nivel amarillo], pero la concentración de los eventos en un mismo punto aumenta su importancia operativa. El análisis permite orientar decisiones específicas, como redistribuir el personal, reforzar la iluminación, instalar cámaras adicionales, ajustar las rondas o modificar el procedimiento de control aplicado en esa puerta.
          p.mb-0 En este caso, el indicador no solo cuantifica los intentos, sino que permite localizar la vulnerabilidad y seleccionar medidas acordes con la causa identificada.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img6.png', alt='').m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
        .col
          h3 Interpretación integral
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          p Este indicador no debe entenderse como un simple conteo de eventos. Se trata de una herramienta para gestionar el riesgo y evaluar el desempeño del servicio de seguridad. Su correcta interpretación permite anticipar amenazas, fortalecer los controles existentes y consolidar una cultura de prevención.
          .box___style_1.color___1.fit___box_2(data-aos="fade-right")
            p.mb-0 Comprender su estructura también facilita la formulación de indicadores semejantes para otros procesos críticos, como el patrullaje, la atención de alarmas, el funcionamiento del CCTV, la recepción de visitantes o la protección de áreas restringidas. De esta manera, el indicador puede adaptarse a las condiciones de cada instalación y contribuir al fortalecimiento técnico de la operación.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img7.png', alt='').m-auto

</template>

<script>
export default {
  name: 'Tema3',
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
