<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 8
        h1 Ejemplo 6. Disponibilidad tecnológica: porcentaje de disponibilidad operativa de cámaras y sistemas de control (KCI)


      
      Separador
      #t_8_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.1 Clasificación del indicador



        
      Separador
      #t_8_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 8.2 Posibles causas de baja disponibilidad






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
