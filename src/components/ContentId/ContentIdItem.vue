<template>
    <div 
      class="about__bot-list"
      >
        <router-link
        @click="getItem(item)"
        v-for="item in getRecs"
        :key="item.id" :to="'/' + `${type}/` + item.id" 
        class="about__bot-list-item">
          <img class="about__bot-list-item-img" v-lazy="fullImg + item.poster_path" alt="">
          <h3 class="about__bot-list-item-title">{{ item.title || item.name }}</h3>
        </router-link>
      </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { onMounted, computed } from "vue";
import { fullImg } from "@/url";
import { useActors } from "@/store/actors";
import { useItemById } from "@/store/itembyid";
import { useTrailer } from "@/store/trailer";
import { useRecs } from "@/store/recommendations";

const actorsStore = useActors()
const storeTrailer = useTrailer()
const recsStore = useRecs()
const route = useRoute()
const itemByIdStore = useItemById()

const props = defineProps(['getRecs', 'type'])

onMounted(() => {
  itemByIdStore.getItemById({type: props.type, id: route.params.id})
  actorsStore.getActors({type: props.type, id: route.params.id})
  storeTrailer.getTrailer({type: props.type, id: route.params.id})
  recsStore.getRecs({type: props.type, id: route.params.id})
})

const getItem = async (item) => {
  await itemByIdStore.getItemById({ type: props.type, id: route.params.id });
  await actorsStore.getActors({ type: props.type, id: route.params.id});
   window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}


</script>

<style lang="scss" scoped>

</style>