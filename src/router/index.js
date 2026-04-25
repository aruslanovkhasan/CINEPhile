import { createWebHistory, createRouter } from "vue-router";


import Home from "@/pages/Home.vue";
export const routers = createRouter({
  history: createWebHistory(),
  routes: [
    {path: '/', name: 'home', component: Home},
    {path: '/movie', name: 'movie', component: ()=> import('@/pages/MoviesPage.vue')},
    {path: '/tv', name: 'tv', component: ()=> import('@/pages/TvsPage.vue')},
    {path: '/movie/:id', name: 'movieid', component: ()=> import('@/pages/MovieId.vue')},
    {path: '/tv/:id', name: 'tvid', component: ()=> import('@/pages/TvsId.vue')},
    {path: '/search', name: 'search', component: ()=> import('@/pages/SearchPage.vue')},
  ]
})