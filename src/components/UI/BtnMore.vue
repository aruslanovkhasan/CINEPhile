<template>
  <router-link :to="`${type}/` + id" class="btn__more">
    <img src="@/assets/images/btn.svg" alt="" class="btn__more-img" />
    <span class="btn__more-text">Подробнее</span>
  </router-link>
</template>

<script setup>
const props = defineProps(["type", "id"]);
</script>

<style lang="scss" scoped>
.btn__more {
  width: max-content;
  border-radius: 10px;
  background: #149a03;
  padding: 10px 15px;
  display: flex;
  align-items: center;
  gap: 15px;
  &-text {
    color: #fff;
    font-size: 20px;
    line-height: 1.5;
  }
}
</style>
