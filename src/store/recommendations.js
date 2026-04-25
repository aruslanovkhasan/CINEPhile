import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useRecs = defineStore({
  id: 'recs',
  state: () => ({
    url: 'https://api.themoviedb.org/3/',
    recsMovies: null,
    recsTvs: null
  }),
  actions: {
    async getRecs({type, id}){
      try {
        const res = await axios.get(`/api/recommendations?type=${type}&id=${id}`)
        if (type == 'movie') {
            this.recsMovies = res.data.results
          }else{
            this.recsTvs = res.data.results
          }
      } catch (error) {
        console.error('Ошибка при получении upcoming фильмов', error);
      }
    }
  },
  getters:{
    
  }
})