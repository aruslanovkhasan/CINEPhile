<template>
    <div v-if="getTrailer">
        <a :href="'https://www.youtube.com/watch?v=' + `${getTrailer.key}/`" class="about__top-more" v-if="isLoaded">
          <i class="fa-solid fa-play"></i>
          <span class="about__top-more-text">Смотерть трейлер</span>
        </a>
    </div>
</template>

<script setup>
import { onMounted, computed, ref } from "vue";
import { useTrailer } from "@/store/trailer";
import { useRoute } from "vue-router";

const route = useRoute()
const props = defineProps(['type'])
const isLoaded = ref(false); 

const storeTrailer = useTrailer()
const getTrailer = computed(() => props.type == 'movie' ? storeTrailer.trailerMovies : storeTrailer.trailerTvs)

onMounted(async () => {
  storeTrailer.getTrailer({type: props.type, id: route.params.id})
  isLoaded.value = true;
})
</script>

<style lang="scss" scoped>

</style>