<template>
 <section class="top" v-if="topMoives">
  <h2 class="top__title">
    ТОП
    <span>10</span>
  </h2>
  <Swiper
    :navigation="true"
    :modules="modules"
    :breakpoints="swiperOptions.breakpoints"
    :space-between="25"
    class="top__swiper"
  >
    <Swiper-slide
    v-for="(item, index) in topMoives"
    :key="item.id"
    class="top__item"
    >
    <span class="top__item-numb">{{ index + 1 }}</span>
    <img v-lazy="fullImg + item.poster_path" alt="" class="top__item-img">
    
      
    </Swiper-slide>
  </Swiper>
 </section>
 <Loader v-else/>
</template>

<script setup>
import { useTop } from "@/store/top";
import { ref, onMounted, computed } from "vue";
import { fullImg } from "@/url";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay} from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";

const topStore = useTop()

onMounted(() => topStore.getTop())
const topMoives = computed(() => topStore.top10)

const modules = ref([Navigation]);
const swiperOptions = ref({
  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    // 576: {
    //   slidesPerView: 2,
    // },
    768:{
      slidesPerView: 2,
    },
    1200:{
      slidesPerView: 3
    },
    1400:{
      slidesPerView: 3.2,
    }
  },
});

</script>

<style lang="scss" scoped>

</style>