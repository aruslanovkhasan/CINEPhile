<template>
  <div class="info" :class="{active: open}">
    <img src="@/assets/images/close.svg" alt="" class="info__close" @click="$emit('close')">
    <div class="info__block" v-if="current">
      <img v-lazy="fullImg +  current.backdrop_path" alt="" class="info__block-img" >
      <div class="info__content">
        <h2 class="info__content-title">{{ current.title || current.name  }}</h2>
        <p class="info__content-text">{{ current.overview || 'К данному фильму нет описания' }}</p>
        <p class="info__content-descr">
          <span class="info__content-descr-top">{{ getYear }}</span>
          <span class="info__content-descr-top">{{ getGenres }}</span>
        </p>
        <p class="info__content-descr-bot">{{ getRuntime }}</p>
        <Actors
        :type="type"
        :id="current.id"
        />  
        <BtnMore
        @click="scrollTo"
        :type="type"
        :id="current.id"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { fullImg } from "@/url";
const props = defineProps(['open', 'current', 'type'])

const getYear = computed(() => 
  new Date(props.current.release_date).getFullYear() ||  new Date(props.current.first_air_date).getFullYear() 
)

const getRuntime = computed(() =>
  props.type == 'movie' 
  ? Math.floor(props.current.runtime/60) + `${Math.floor(props.current.runtime/60) == 1 ? ' hour' : ' hours'}` + ' ' + (props.current.runtime % 60) + `${(props.current.runtime % 60) == 1 ? ' minute' : ' minutes'}` 
  : props.current.number_of_seasons + `${props.current.number_of_seasons == 1 ? ' season' : ' seasons'}` + ' ' + props.current.number_of_episodes + `${props.current.number_of_episodes == 1 ? ' episode' : ' episodes'}`
) 

const getGenres = computed(() => props.current.genres.reduce((acc, item) => acc + `, ${item.name}`, ''))

const scrollTo = () => {
   window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

</script>

<style lang="scss" scoped>

</style>