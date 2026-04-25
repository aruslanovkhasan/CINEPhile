import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useSearch = defineStore({
  id: 'search',
  state: () => ({
    url: 'https://api.themoviedb.org/3/search/',
    searchMovie: null,
    searchTv: null
  }),
  actions: {
    async getSearch({question}){
      try {
       const res = await axios.get(`/api/search?question=${question}`)
       this.searchMovie = res.data.movies
       this.searchTv = res.data.tvs
      } catch (error) {
        console.error('Ошибка при получении актёров фильмов', error);
      }
    }
  },
  getters:{

  }
})