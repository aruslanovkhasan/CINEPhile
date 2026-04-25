<template>
  <nav class="nav" :class="{active: scrollValue > 0}" id="navbar">
    <div class="container">
      <div class="nav__box">
        <router-link to="/">
          <img src="@/assets/images/logo.png" alt="">
        </router-link>
        <div class="menu" @click="menu = !menu" :class="{active: menu}">
          <span class="menu__span"></span>
        </div>
        <ul class="nav__list" :class="{active: menu}">
          <li v-for="link in links" :key="link.title">
            <router-link :to="link.url" class="nav__link">
              {{ link.title }}
            </router-link>
          </li>
          <router-link to="/search" class="nav__link">
            <i class="fa-solid fa-search"></i>
          </router-link>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";

const links = ref([
  {title: 'Главная', url: '/'},
  {title: 'Фильмы', url: '/movie'},
  {title: 'Сериалы', url: '/tv'},
])

let menu = ref(false)
const scrollValue = ref(0)
window.addEventListener('scroll', () => scrollValue.value = scrollY)


</script>

<style lang="scss" scoped>

</style>