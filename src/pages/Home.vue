<template>
  <main class="main">
    <Upcoming/>
    <Movie/>
    <Tvs/>
    <Top/>
  </main>
</template>

<script setup>
  import Upcoming from "@/components/Upcoming/Upcoming.vue";
  import Movie from "@/components/MAT/Movies.vue";
  import Tvs from "@/components/MAT/Tvs.vue";
  import Top from "@/components/Top/Top.vue";
</script>

<style lang="scss" scoped>

</style>