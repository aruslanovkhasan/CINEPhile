<template>
  <router-link :to="`${type}/` + item.id" @click="scrollby" class="content__list-item">
    <img class="content__list-item-img" :src="fullImg + item.poster_path" alt="">
    <h3 class="content__list-item-title">{{ item.title || item.name }}</h3>
  </router-link>
</template> 

<script setup>
const props = defineProps(['item', 'type'])
import { fullImg } from "@/url";

const scrollby = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

</script>

<style lang="scss" scoped>

</style>