import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useUpcoming = defineStore({
  id: 'upcoming',
  state: () => ({
    url: 'https://api.themoviedb.org/3/movie/upcoming',
    upcoming: null
  }),
  actions: {
    async getUpcoming(){
      try {
        const res = await axios.get(`/api/upcoming`)
        this.upcoming = res.data.results
      } catch (error) {
        console.error('Ошибка при получении upcoming фильмов', error);
      }
    }
  },
  getters:{
    
  }
})
