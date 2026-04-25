<template>
<Transition name="upcoming">
  <div class="upcoming__item" v-if="slideView == idx">
      <img v-lazy="fullImg + movie.backdrop_path" alt="" class="upcoming__item-img">
      <div class="upcoming__item-content">
        <h1 class="upcoming__item-content-title">{{ movie.title }}</h1>
        <p class="upcoming__item-content-text">{{ movie.overview || 'К данному фильму нет описания'}}</p>
        <BtnMore  
        type="movie"
        :id="movie.id"
        />
      </div>
      <div class="upcoming__item-next" @click="$emit('slideNext')">
        <img v-lazy="fullImg + nextMovie.backdrop_path" alt="">
        <div class="upcoming__item-next-content">
          <span>Следующий</span>
          <h2>{{nextMovie.title}}</h2>
        </div>
      </div>
  </div>
</Transition> 
</template>

<script setup>
import { fullImg, miniImg } from "@/url";
  const props = defineProps(['idx','movie', 'slideView','nextMovie'])
</script>

<style lang="scss" scoped>

</style>