import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useTop = defineStore({
  id: 'top',
  state: () => ({
    url: 'https://api.themoviedb.org/3/movie/top_rated',
    top10: null
  }),
  actions: {
    async getTop(){
      try {
        const res = await axios.get(`/api/top`)
        const array = res.data.results
        const data = []
        array.forEach((item) => {
          if (data.length < 10) {
            data.push(item)
          }
        })
        this.top10 = data
      } catch (error) {
        console.error('Ошибка при получении топовых фильмов', error);
      }
    }
  },
})
