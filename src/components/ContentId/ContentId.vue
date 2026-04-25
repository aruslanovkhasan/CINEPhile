<template>
  <main class="about" v-if="getItemId">
    <section class="about__top">
      <img class="about__top-img" v-lazy="fullImg + getItemId.backdrop_path" alt="">
      <img class="about__top-poster" v-lazy="fullImg + getItemId.poster_path" alt="">
      <div class="about__top-info">
        <h2 class="about__top-info-title">{{ getItemId.title || getItemId.name }}</h2>
        <p class="about__top-info-text">{{ getItemId.overview || 'К данному фильму нет описания' }}</p>
        <p class="about__top-descr">
          <span class="about__top-descr-year">{{ new Date(getItemId.release_date).getFullYear() || new Date(getItemId.first_air_date).getFullYear() }}</span>
          <span class="about__top-descr-genres">{{ getItemId.genres.reduce((acc, item) => acc + `, ${item.name}`, '') }}</span>
        </p>
        <p class="about__top-descr-runtime">
          {{ props.type == 'movie' ? Math.floor(getItemId.runtime/60) + `${Math.floor(getItemId.runtime/60) == 1 ? ' hour' : ' hours'}` + ' ' + (getItemId.runtime % 60) + `${(getItemId.runtime % 60) == 1 ? ' minute' : ' minutes'}` 
          : getItemId.number_of_seasons + `${getItemId.number_of_seasons == 1 ? ' season' : ' seasons'}` + ' ' + getItemId.number_of_episodes + `${getItemId.number_of_episodes == 1 ? ' episode' : ' episodes'}` }}
        </p>
        <Trailer
        :type="type"
        />
        <p class="about__top-roles">В главных ролях</p>
        <Actors
        :type="props.type"
        :id="route.params.id"
        count=6
        />
      </div>
    </section>
    <section class="about__bot">
      <div class="container">
      <div class="about__bot-info">
        <div class="about__bot-info-type">
          <p>Бюджет</p>
          <span>${{ getItemId.budget || '???' }}</span>
        </div>
        <!-- getItemId.budget -->
        <div class="about__bot-info-type">
          <p>Сборы</p>
          <span>${{ getItemId.revenue || '???' }}</span>
        </div>
        <div class="about__bot-info-type">
          <p>Статус</p>
          <span>{{ getItemId.status || 'Неизвестно' }}</span>
        </div>
        <div class="about__bot-info-type">
          <p>Исходное название</p>
          <span>{{ getItemId.original_title || 'Неизвестно' }}</span>
        </div>
      </div>
      <h2 class="about__bot-title">Рекомендации</h2>
      <ContentIdItem
      :type="type"
      :getRecs="getRecs"
      @click="close"
      />
      </div>
    </section>
  </main>
  <Loader v-else/>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useTrailer } from "@/store/trailer";
import { onMounted, computed } from "vue";
import { useItemById } from "@/store/itembyid";
import { useActors } from "@/store/actors";
import { useRecs } from "@/store/recommendations";
import { fullImg } from "@/url";
import ContentIdItem from "@/components/ContentId/ContentIdItem.vue"
import Trailer from "@/components/UI/Trailer.vue"
const storeItemById = useItemById()
const actorsStore = useActors()
const recsStore = useRecs()
const storeTrailer = useTrailer()
const route = useRoute()
const props = defineProps(['type'])

onMounted(() => {
  storeItemById.getItemById({type: props.type, id: route.params.id})
  actorsStore.getActors({type: props.type, id: route.params.id})
  recsStore.getRecs({type: props.type, id: route.params.id})
  storeTrailer.getTrailer({type: props.type, id: route.params.id})
})

const getItemId = computed(() => props.type == 'movie' ? storeItemById.movie : storeItemById.tv)
const getActors = computed(() => props.type == 'movie' ? actorsStore.actorMovie : actorsStore.actorTv)
const getRecs = computed(() => props.type == 'movie' ? recsStore.recsMovies : recsStore.recsTvs)
const getTrailer = computed(() => props.type == 'movie' ? storeTrailer.trailerMovies : storeTrailer.trailerTvs)

const close = () => {
  props.type == "movie"
    ? (storeItemById.movie = null) && (actorsStore.actorMovie = null)
    : (storeItemById.tv = null) && (actorsStore.actorTv = null)
};

</script>

<style lang="scss" scoped>

</style>