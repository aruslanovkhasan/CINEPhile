<template>
  <section class="content" v-if="content">
    <div class="container">
      <h2 class="content__title">
        {{ props.type == 'movie' ? 'Все фильмы' : 'Все сериалы' }}
      </h2>
      <div class="content__list">
        <ContentItem
        :type="type"
        v-for="item in content"
        :key="item.id"    
        :item="item"
        />
      </div>
      
      <div class="pagination">
        <button @click="page(current - 1)" :disabled="current == 1"><i class="fa-solid fa-arrow-left"></i></button>
         <span>Страница {{current}} из {{ total }}</span>
        <button @click="page(current + 1)" :disabled="current == total"><i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>
  </section>
  <Loader v-else />
</template>

<script setup>
import ContentItem from './ContentItem.vue'
import { usePopular } from "@/store/popular";
import { ref, onMounted, computed } from "vue";
const props = defineProps(['type'])

const popularStore = usePopular()

onMounted(() => popularStore.getPopular({type: props.type, page: 1}))

const content = computed(() => props.type == 'movie' ? popularStore.popularMovies : popularStore.popularTvs)

// Кнопки

const current = ref(1)
const total = ref(500)

const page = async (newPage) => {
  current.value = newPage
  await popularStore.getPopular({type: props.type, page: current.value})
}

</script>

<style lang="scss" scoped>

</style>