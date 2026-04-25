<template>
<div class="search">
    <div class="container">
        <div class="search__block">
        <div class="search__box">
          <input 
            type="text" 
            class="search__input"
            placeholder="Найти фильм, сериал..."  
            v-model="search"
            @keydown.enter="getInfo"
           />
          <span @click="clear">
            <i class="fa-solid fa-x"></i>  
          </span>    
        </div>
        <button @click="getInfo" class="search__btn">
          <i class="fa-solid fa-search"></i>
        </button>
        </div>
        <div class="search-list">
            <router-link
                @click="scroll"
                v-for="item in infos"
                :key="item.id" :to="'/' + `${type}/` + item.id" 
                class="search-list-item">
                <img class="search-list-item-img" v-lazy="fullImg + item.poster_path" alt="">
                <h3 class="search-list-item-title">{{ item.title || item.name }}</h3>
            </router-link>
            <router-link
                @click="scroll"
                v-for="item in infosTv"
                :key="item.id" :to="'/' + `${variation}/` + item.id" 
                class="search-list-item">
                <img class="search-list-item-img" v-lazy="fullImg + item.poster_path" alt="">
                <h3 class="search-list-item-title">{{ item.title || item.name }}</h3>
            </router-link>
      </div>
    </div>  
</div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useSearch } from "@/store/search"; 
import { fullImg } from "@/url";

const searchStore = useSearch();

onMounted(() => searchStore.getSearch({ question: 'O' }));

let search = ref('');
let variation = ref('tv')
let type = ref('movie')

const getInfo = async (item) => {
  await searchStore.getSearch({ question: search.value });
};

const scroll = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })  
}

const infos = computed(() =>
  searchStore.searchMovie
);

const infosTv = computed(() => 
  searchStore.searchTv
)

const clear = () => {
  search.value = ''
}

</script>

<style lang="scss" scoped>
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content
  }
}
.search {
    margin-top: 150px;
    padding-bottom: 80px;
    &.container {
        display: flex;
        flex-direction: column;
        gap: 50px;
    }
    &__btn {
    padding: 10px;
    border: none;
    border-radius: 0px 4px 4px 0px;
    background: #3f3f3f;
    color: #ffffff;
    cursor: pointer;
  }
  &-list{
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, auto));
    grid-auto-rows: 460px;
    gap: 20px;
    &-item{
      border-radius: 10px;
      border: 1px solid black;
      position: relative;
      overflow: hidden;
      transition: .4s;
      box-shadow: 0px 4px 4px 0px #000;
      cursor: pointer;
      &:hover {
        box-shadow: 0px 0px 10px 5px rgb(91, 236, 255);
      }
      &:hover img {
        transform: scale(1.2);
      }
      &-img{
        transition: .4s;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      &-title{
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 50%;
        display: flex;
        justify-content: center;
        align-items: flex-end;
        text-align: center;
        padding: 20px;
        color: #fff;
        font-size: 18px;
        background: linear-gradient(
        359deg,
        #000 0%,
        rgba(0, 0, 0, 0.72) 51.56%,
        rgba(0, 0, 0, 0) 100%
      );
      }
    }
  }
  &__block{
    display: flex;
  }
  &__box {
    width: 95%;
    position: relative;
    border-radius: 10px 0 0 10px;
    overflow: hidden; 
    & span {
        padding: 20px;
        position: absolute;
        top: 0;
        right: 0;
        cursor: pointer;
    }
  }
  &__input {
    border: none;
    outline: none;
    width: 100%;
    padding: 20px;
    font-weight: 700;
    color: #141414;
    font-size: 18px;
    &::placeholder {
      color: #141414;
      @include media(768){
        font-size: 15px;
      }
    }
  }
  &__btn {
    padding: 15px;
    border: none;
    border-radius: 0px 4px 4px 0px;
    background: #3f3f3f;
    font-size: 14px;
    line-height: 120%;
    color: #ffffff;
    cursor: pointer;
  }
}
</style>