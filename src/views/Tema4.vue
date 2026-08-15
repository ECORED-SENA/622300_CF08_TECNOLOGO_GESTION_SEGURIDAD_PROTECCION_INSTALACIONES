<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 4
        h1 Ejemplo 2. Eficacia del patrullaje: porcentaje de rondas programadas completadas (KPI/KCI)
      .bg___color_4
        .px-5
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1.fit___box_1(data-aos="fade-right")
                p.mb-0 La ejecución de rondas de vigilancia constituye uno de los pilares operativos del servicio de seguridad privada. Mediante el patrullaje sistemático, el personal puede detectar de manera temprana riesgos físicos, anomalías en la infraestructura, intentos de intrusión, condiciones inseguras, comportamientos sospechosos y otros eventos que podrían convertirse en incidentes de mayor impacto. En este contexto, el indicador #[b porcentaje de rondas programadas completadas] permite evaluar el nivel real de cumplimiento de esta actividad preventiva y, por tanto, la disciplina operativa del servicio.
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t4/img1.png', alt='').m-auto
          #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 4.1 Descripción del indicador
          .row.justify-content-center.align-items-center.mb-0
            .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
              figure
                img(src='@/assets/curso/temas/t4/img2.svg', alt='').m-auto
            .col-xl
              p.mb-0  Este indicador compara el número de rondas realizadas con el total de rondas programadas durante un periodo determinado. Su resultado permite identificar el grado de cumplimiento del patrullaje y determinar si las actividades previstas se ejecutaron conforme a la planeación. Una ronda no realizada representa una oportunidad perdida para detectar riesgos y verificar las condiciones de seguridad de la instalación. Por esta razón, el análisis debe considerar tanto el porcentaje alcanzado como las causas asociadas con los incumplimientos.
          Separador
          #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 4.2 Clasificación del indicador
          p.mb-5 El indicador puede cumplir dos funciones dentro del sistema de seguridad. Este indicador se clasifica de la siguiente manera:
          .row.justify-content-center.mb-5
            .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KPI — #[i Key Performance Indicator]
                .box___card_p
                  p.mb-0 Mide el desempeño operativo del personal frente al cumplimiento de las rondas programadas.
            .col-xl-4.col-md-9(data-aos="fade-left")
              .box___style_h4_p.h-100
                h4.mb-0.text-center.fit___h4_card KCI — #[i Key Control Indicator]
                .box___card_p
                  p.mb-0 Evalúa la efectividad del patrullaje como control preventivo, especialmente cuando las rondas están asociadas con riesgos críticos.
          p.mb-5 El indicador adquiere mayor valor como KCI cuando se demuestra que el cumplimiento del patrullaje contribuye a reducir incidentes, detectar fallas o controlar zonas vulnerables. Los elementos técnicos del indicador se organizan de la siguiente manera.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 5.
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
                  td.texto-left Porcentaje de rondas programadas completadas.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Proceso asociado
                  td.texto-left Patrullaje y vigilancia física.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                  td.texto-left KPI/KCI.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Objetivo
                  td.texto-left Medir el cumplimiento de las rondas programadas y evaluar la eficacia del patrullaje preventivo.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                  td.texto-left Porcentaje de rondas completadas = (rondas completadas ÷ rondas programadas) × 100.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Unidad de medida
                  td.texto-left Porcentaje (%).
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Frecuencia
                  td.texto-left Seguimiento diario o semanal, con consolidación mensual.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes de datos
                  td.texto-left Bitácoras de rondas, sistemas GPS, aplicaciones de control de patrullaje y reportes de supervisión.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Línea base
                  td.texto-left 80 %.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                  td.texto-left Alcanzar o superar el 98 % mensual.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                  td.texto-left Supervisor operativo, coordinador de seguridad o responsable designado.
      p.mb-5 La fórmula permite establecer la proporción de rondas ejecutadas respecto de las previstas. Para obtener un resultado confiable, las rondas deben registrarse mediante fuentes verificables y criterios homogéneos.
      .row.justify-content-center.mb-0
        .col-xl-8
          .box___style_5(data-aos="zoom-in")
            h5.mb-0 Ejemplo de cálculo
            p Durante un mes, un vigilante tenía programadas 50 rondas y completó 40. El cálculo se realiza de la siguiente manera:
            .box___style_9.mb-3(data-aos="zoom-in")  
              h4.mb-0.text-center Porcentaje de rondas completadas = (40 ÷ 50) × 100 = 80 %
            p.mb-0 El resultado indica que el 20 % de las rondas previstas no se ejecutó. Esto representa una pérdida de oportunidades para inspeccionar las áreas asignadas y detectar riesgos de manera temprana.
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Línea base y meta
      .bg___color_1
        .px-5
          .row.justify-content-center.align-items-center.mb-5
            .col-xl.mb-4.mb-lg-0
              .box___style_1.color___1.fit___box_1(data-aos="fade-right")
                p La línea base se establece, para este ejemplo, en #[b 80 %], correspondiente al promedio histórico del servicio antes de implementar acciones de mejora. Este valor permite reconocer el punto de partida y determinar si las medidas correctivas generan avances reales.
                p.mb-0 La meta se fija en #[b 98 % o más de cumplimiento mensual], lo que representa un estándar alto de disciplina operativa, planeación adecuada y control efectivo del servicio. La meta debe ajustarse según el tamaño de la instalación, la extensión de las rutas, la disponibilidad de personal, las condiciones del entorno y los compromisos contractuales.
            .col-xl-auto.col-md-9(data-aos="fade-left")
              figure
                img(src='@/assets/curso/temas/t4/img3.png', alt='').m-auto
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Umbrales de desempeño
          p.mb-5 Para facilitar la interpretación, se utiliza un sistema de niveles tipo semáforo:
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 6.
                span Clasificación del cumplimiento del patrullaje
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
                      td.texto-left El patrullaje presenta un cumplimiento alto y se ejecuta conforme a la planeación.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Amarillo
                      td.ajuste-border-tabla.texto-left Entre 90 % y 97 %
                      td.texto-left Existen incumplimientos parciales que pueden generar brechas de seguridad si no se corrigen oportunamente.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Rojo
                      td.ajuste-border-tabla.texto-left < 90 %
                      td.texto-left Se presenta una situación crítica asociada con fallas de planeación, sobrecarga de trabajo, problemas tecnológicos o incumplimiento operativo.
          p.mb-5 Los umbrales deben analizarse junto con el contexto. Un resultado alto no garantiza por sí solo que las rondas hayan sido efectivas, ya que también es necesario verificar su duración, recorrido y calidad.
          .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
            .col-lg-auto
              figure
                img(src="@/assets/curso/temas/t1/img4.svg" style="max-width: 60px").m-auto
            .col
              h3 Causas posibles de incumplimiento
          p.mb-5 Cuando el indicador se encuentra en nivel amarillo o rojo, es necesario identificar las causas antes de definir acciones correctivas. Entre las más frecuentes se encuentran las siguientes:
          .bg___carrusel
            .px-5
              SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img4.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Rutas poco realistas
                  p.mb-0.text-center El recorrido programado supera el tiempo disponible o no considera las condiciones reales de la instalación.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img5.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Insuficiencia de personal
                  p.mb-0.text-center La cantidad de vigilantes por turno no permite cumplir todas las rondas previstas.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img6.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Fallas tecnológicas
                  p.mb-0.text-center Los dispositivos GPS, lectores o aplicaciones presentan errores de registro.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img7.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Sobrecarga operativa
                  p.mb-0.text-center El personal debe atender simultáneamente otras funciones que interfieren con el patrullaje.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img8.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Deficiente supervisión
                  p.mb-0.text-center No existe seguimiento oportuno sobre el cumplimiento de las rutas.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t4/img9.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Falta de disciplina operativa
                  p.mb-0.text-center Se presentan incumplimientos relacionados con omisiones o negligencia del personal.
              p.mb-0 La identificación de la causa evita adoptar medidas generales que no respondan al problema real.
              Separador
              #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 4.4 Acciones según el resultado
              p.mb-5 La interpretación del indicador debe conducir a medidas concretas y proporcionales al nivel de cumplimiento.
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t3/img3.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Verde
              p.mb-0 Mantener la programación, verificar la calidad de las rondas y documentar las prácticas que favorecen el cumplimiento.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t3/img4.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Amarillo
              p.mb-0 Revisar rutas y horarios, identificar los turnos con mayor incumplimiento, verificar los dispositivos de registro y reforzar la supervisión.
        .col-xl-4.col-md-9(data-aos="zoom-in")
          .box___style_2.h-100
            .row.justify-content-center.mb-3
              .col-7
                figure.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t3/img5.svg', alt="" style="max-width: 90px").m-auto
              h4.text-center Rojo
              p.mb-0 Replanificar las rutas, redistribuir turnos, capacitar al personal, reemplazar equipos defectuosos y fortalecer el seguimiento en tiempo real.
      p.mb-0 Las acciones implementadas deben registrarse para evaluar posteriormente su efecto sobre el indicador.
      Separador
      #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.5 Variables complementarias
      p.mb-5 El porcentaje de rondas completadas adquiere mayor utilidad cuando se analiza junto con otras variables relacionadas con la calidad y la efectividad del patrullaje: 
      .bg___carrusel
        .px-5
          SlyderF(columnas="col-lg-6 col-xl-4")(data-aos="zoom-in").mb-5
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img10.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Tiempo promedio por ronda
              p.mb-0.text-center Permite identificar recorridos demasiado rápidos o demoras injustificadas.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img11.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Desviación respecto de la ruta
              p.mb-0.text-center Determina si el personal cumplió el recorrido establecido.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img12.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Rondas incompletas por turno
              p.mb-0.text-center Facilita la identificación de diferencias operativas entre equipos.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img13.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Zonas no patrulladas
              p.mb-0.text-center Permite localizar áreas que permanecen sin control periódico.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img14.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Incidentes detectados durante las rondas
              p.mb-0.text-center Ayuda a valorar la capacidad preventiva del patrullaje.
            .tarjeta.color-acento-botones.p-4
              .row.justify-content-center.mb-3
                .col-8
                  img(src='@/assets/curso/temas/t4/img15.svg' style="max-width: 90px").m-auto
              h4.mb-3.estilo-text Coincidencia entre zonas no patrulladas e incidentes
              p.mb-0.text-center Permite relacionar el incumplimiento de las rondas con la ocurrencia de eventos de seguridad.
          .row.justify-content-center.mb-5
            .col-xl-10
              .box___style_5(data-aos="zoom-in")
                p.mb-0 Cuando un alto porcentaje de cumplimiento se relaciona con una reducción de incidentes o una mayor detección temprana de riesgos, el indicador confirma la efectividad del patrullaje como control preventivo.
          p Este indicador no debe limitarse al conteo de rondas ejecutadas. Su propósito es evaluar si el patrullaje se cumple con la frecuencia, el recorrido y la calidad requeridos para reducir la exposición al riesgo. El análisis conjunto del porcentaje de cumplimiento, las causas de las rondas omitidas y las variables complementarias permite diferenciar entre un problema de planeación, una limitación de recursos, una falla tecnológica o un incumplimiento del personal.
          p.mb-0 Comprender esta lógica facilita la formulación de indicadores similares para otros procesos operativos y permite adaptar las líneas base, metas y umbrales a las condiciones reales de cada instalación.

</template>

<script>
export default {
  name: 'Tema4',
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
