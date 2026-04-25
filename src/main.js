import { createApp } from 'vue'
import { createPinia } from "pinia";
import { routers } from "@/router";
import './assets/style/main.scss'
import App from './App.vue'
import VueLazyload from 'vue-lazyload'

// Подключаем IU компоненты
import BtnMore from "@/components/UI/BtnMore.vue";
import Loader from "@/components/UI/Loader.vue";
import Actors from "@/components/UI/Actors.vue";

const app = createApp(App)
const pinia = createPinia()

import errorImage from "@/assets/images/error.png";
app.use(VueLazyload, {
  error: errorImage
})

app.component('BtnMore', BtnMore)
app.component('Loader', Loader)
app.component('Actors', Actors)
app.use(pinia)
app.use(routers)
app.mount('#app')
