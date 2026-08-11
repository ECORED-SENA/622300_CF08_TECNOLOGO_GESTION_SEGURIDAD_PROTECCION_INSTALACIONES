<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Indicadores del plan de seguridad',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> identificar los conceptos clave relacionados con los indicadores del plan de seguridad, sus características, clasificación, elaboración e interpretación.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué es un indicador dentro de un sistema organizacional?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una medida cuantitativa o cualitativa para evaluar procesos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Un documento para registrar actividades administrativas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un procedimiento para controlar recursos financieros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un método exclusivo para elaborar informes operativos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto:
            'Lo sentimos, su respuesta no es la correcta. <em>Board</em> del <em>software</em> EAGLE.',
        },
        {
          id: 2,
          texto: '¿Cuál es el principal propósito de los indicadores?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Organizar el archivo documental de la empresa.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Apoyar la toma de decisiones mediante información objetiva.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Incrementar el número de procedimientos internos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sustituir las funciones del personal operativo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cuál de las siguientes es una característica de un buen indicador?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ser complejo para evitar interpretaciones simples.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Depender de información difícil de obtener.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ser relevante para el objetivo que mide.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Medirse únicamente una vez al año.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué característica garantiza que un indicador mida exactamente lo que pretende evaluar?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Comparabilidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Economicidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Disponibilidad de datos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Validez.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué característica permite comparar resultados entre diferentes periodos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Claridad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Sensibilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Comparabilidad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Confiabilidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            'Según su naturaleza, los indicadores pueden clasificarse como:',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nominales y ordinales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Históricos y predictivos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cuantitativos y cualitativos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Operativos y estratégicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Qué miden los indicadores de insumo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los resultados finales alcanzados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Las actividades ejecutadas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Las mejoras implementadas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto: '¿Qué evalúan los indicadores de proceso?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los efectos finales obtenidos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La satisfacción del cliente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Las actividades ejecutadas durante el proceso.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Los recursos financieros disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué tipo de indicador evalúa la reducción de hurtos o intrusiones?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Indicador de insumo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Indicador de proceso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Indicador de resultado o impacto.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Indicador de producto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué representan los indicadores cualitativos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Valores numéricos exactos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Tiempos de respuesta medibles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cantidad de incidentes registrados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Percepciones o atributos estructurados.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué indicadores permiten anticipar el comportamiento futuro?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Históricos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Actuales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Predictivos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Nominales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Cuál es una finalidad de los indicadores?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Incrementar los costos operativos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reducir el número de trabajadores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eliminar los procesos administrativos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Orientar la mejora continua.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Qué significa KPI?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '<i>Knowledge Process Indicator.</i>',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '<i>Key Prevention Index.</i>',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '<i>Key Performance Indicator.</i>',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '<i>Key Protection Information.</i>',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿Cuál es un ejemplo de indicador de desempeño en seguridad privada?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Número de oficinas administrativas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cantidad de vehículos institucionales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Valor del presupuesto anual.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Tiempo medio de respuesta a alarmas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué actividad forma parte de la gestión de indicadores de desempeño?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar los registros históricos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Suspender la medición de resultados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Definir metas y umbrales de desempeño.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Reemplazar todos los procedimientos internos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿De dónde se derivan los indicadores del plan de seguridad?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'De las decisiones financieras.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'De las normas internacionales únicamente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'De los informes de auditoría.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'De los objetivos del plan de seguridad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es el primer paso para elaborar indicadores de seguridad?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Seleccionar las métricas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Definir la frecuencia de medición.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Identificar los objetivos de seguridad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Analizar las tendencias históricas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué debe incluir la documentación de un indicador?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el nombre del indicador.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente la frecuencia de medición.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Exclusivamente la fórmula matemática.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La ficha técnica con fórmula, responsable y fuente de información.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué técnica de interpretación consiste en comparar el indicador con un valor de referencia?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Análisis de tendencias.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Segmentación de la información.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Comparación con la línea base o referencia.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Identificación de causas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué debe hacerse cuando un indicador deja de aportar información útil?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mantenerlo sin modificaciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aumentar únicamente la frecuencia de medición.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Conservarlo aunque no sea relevante.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Ajustarlo, actualizarlo o sustituirlo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
