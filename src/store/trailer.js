import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useTrailer = defineStore({
  id: 'trailer',
  state: () => ({
    url: 'https://api.themoviedb.org/3/',
    trailerMovies: null,
    trailerTvs: null
  }),
  actions: {
    async getTrailer({type, id}){
      try {
        const res = await axios.get(`/api/trailer?type=${type}&id=${id}`)
        if (type == 'movie') {
            this.trailerMovies = res.data.results[0]
          }else{
            this.trailerTvs = res.data.results[0]
          }
      } catch (error) {
        console.error('Ошибка при получении upcoming фильмов', error);
      }
    }
  },
  getters:{
    
  }
})