import axios from 'axios'
import { defineStore } from 'pinia'
import { apiKey } from "@/url";

export const useItemById = defineStore({
  id: 'itemById',
  state: () => ({
    url: 'https://api.themoviedb.org/3/',
    movie: null,
    tv: null
  }),
  actions: {
    async getItemById({type, id}){
      try {
        const res = await axios.get(`/api/itembyid?type=${type}&id=${id}`)
        if (type == 'movie') {
          this.movie = res.data
        }else{
          this.tv = res.data
        }
      } catch (error) {
        console.error('Ошибка при получении фильма или сериала по его id', error);
      }
    }
  },

})
