<template>
  <div class="video" v-if="content">
    <router-link :to="props.type" class="video__title">
      {{ props.type == "movie" ? "Фильмы" : "Сериалы" }}
      <img src="@/assets/images/arrow.svg" alt="" />
    </router-link>
    <Swiper
      :navigation="true"
      :modules="modules"
      :breakpoints="swiperOptions.breakpoints"
      :space-between="25"
      :autoplay="autoDelay"
      :grabCursor="true"
      :speed="props.type == 'movie' ? 800 : 600"
      class="video__swiper"
    >
      <Swiper-slide
        class="video__swiper-item"
        v-for="item in content"
        :key="item.id"
        @click="getItem(item)"
      >
        <img
          v-lazy="fullImg + item.poster_path"
          alt=""
          class="video__swiper-img"
        />
        <h2 class="video__swiper-title">{{ item.title ?? item.name }}</h2>
      </Swiper-slide>
      <Swiper-slide class="video__swiper-item">
        <router-link
          :to="props.type == 'movie' ? 'movie' : 'tv'"
          class="video__swiper-link"
          @click="scrolled"
        >
          {{ props.type == "movie" ? "Все фильмы" : "Все сериалы" }}
        </router-link>
      </Swiper-slide>
    </Swiper>
    <div class="video__in" ref="itemBlock">
      <ItemBlock 
      :open="open" 
      @close="close" 
      :current="current" 
      :type="type" />
    </div>
  </div>
  <Loader v-else />
</template>

<script setup>
const props = defineProps(["type"]);
import { fullImg } from "@/url";
import { ref, onMounted, computed } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import ItemBlock from "@/components/ItemBlock/ItemBlock.vue";
import "swiper/css/navigation";
import "swiper/css";
import { usePopular } from "@/store/popular";
import { useItemById } from "@/store/itembyid";
import { useActors } from "@/store/actors";

const popularStore = usePopular();
const itemByIdStore = useItemById();
const actorsStore = useActors()

onMounted(() => popularStore.getPopular({ type: props.type }));

const content = computed(() =>
  props.type == "movie" ? popularStore.popularMovies : popularStore.popularTvs
);
const modules = ref([Navigation, Autoplay]);

// Добовляем функционал при клике
let open = ref(false);
let current = ref(null);
let itemBlock = ref(null)

const getItem = async (item) => {
  await itemByIdStore.getItemById({ type: props.type, id: item.id });
  await actorsStore.getActors({ type: props.type, id: item.id});
  current.value = props.type == "movie" ? itemByIdStore.movie : itemByIdStore.tv;
  open.value = true;
  let itemTop = itemBlock.value.offsetTop - navbar.clientHeight

  window.scrollTo({
    top: itemTop,
    behavior: 'smooth'
  })
};

const scrolled = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const close = () => {
  open.value = false;
  props.type == "movie"
    ? (itemByIdStore.movie = null) && (actorsStore.actorMovie = null)
    : (itemByIdStore.tv = null) && (actorsStore.actorTv = null)
};

const autoDelay = ref({
  delay: 1000,
  disableOnInteraction: false,
});

const swiperOptions = ref({
  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    576: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1200: {
      slidesPerView: 4,
    },
    1400: {
      slidesPerView: 5.3,
    },
  },
});
</script>

<style lang="scss" scoped></style>
