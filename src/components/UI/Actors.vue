<template>
  <div class="actors">
    <div 
    class="actors__box"
    v-for="actor in actors"
    :key="actor.id"
    >
      <img v-lazy="miniImg + actor.profile_path" class="actors__box-img" alt="">  
      <p class="actors__box-text">{{ actor.original_name }}</p>
    </div>
  </div>
</template>

<script setup>
import { useActors } from "@/store/actors";
import { miniImg } from "@/url";
import { computed, onMounted } from "vue";
const props = defineProps(['type', 'id'])

const actorsStore = useActors()

onMounted(()=> actorsStore.getActors({type: props.type, id: props.id}))

const actors = computed(() => props.type == 'movie' ? actorsStore.actorMovie : actorsStore.actorTv)

</script>

<style lang="scss" scoped>
.actors{  
  margin: 5px 0;
  max-width: 450px;
  display: flex;
  flex-wrap: wrap;  
  gap: 15px;
  &__box{
    border: 2px solid white;
    border-radius: 25px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 2px 10px 2px 0;
    &-img{
      width: 45px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
    }
    &-text{
      line-height: 30px;
      font-size: 16px;
      color: #fff;
    }
  }
}
</style>