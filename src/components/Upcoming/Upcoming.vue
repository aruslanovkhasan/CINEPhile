<template>
  <div class="upcoming" v-if="upcomingMovies">
    <UpcomingItem
    v-for="(movie, idx) in upcomingMovies"
    :key="movie.id"
    :movie="movie"
    :idx="idx"
    :slideView="slideView"
    :nextMovie="upcomingMovies[idx + 1 == upcomingMovies.length ? 0 : idx + 1]"
    @slideNext="slideNext"
    />
  </div>
  <Loader v-else/>
</template>

<script setup>
import UpcomingItem from "./UpcomingItem.vue";
import { onMounted, computed, ref } from "vue";
import { useUpcoming } from "@/store/upcoming";

const upcomingStore = useUpcoming()

onMounted(() => upcomingStore.getUpcoming())

const upcomingMovies = computed(()=> upcomingStore.upcoming) 

let slideView = ref(0)
let timeout = ref(null)

const slide = () => {      
  if (upcomingMovies.value.length - 1 == slideView.value) {
    slideView.value = 0
  }else{
    slideView.value++
  }
  timeout = setTimeout(() => {
    slide()
  }, 5000);
}

onMounted(() => timeout = setTimeout(() => slide(), 5000))

const slideNext = () => {
  clearTimeout(timeout)
  slide()
}

</script>

<style lang="scss" scoped>



</style>