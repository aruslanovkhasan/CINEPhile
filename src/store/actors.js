import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useActors = defineStore({
  id: 'actors',
  state: () => ({
    url: 'https://api.themoviedb.org/3/',
    actorMovie: null,
    actorTv: null
  }),
  actions: {
    async getActors({type, id}){
      try {
       const res = await axios.get(`/api/actors?type=${type}&id=${id}`)
       let actors = res.data.cast.slice(0, 4)
       if (type == 'movie') {
        this.actorMovie = actors
       }else{
        this.actorTv = actors
       }
      } catch (error) {
        console.error('Ошибка при получении актёров фильмов', error);
      }
    }
  },
  getters:{

  }
})
