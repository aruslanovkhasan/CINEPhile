<template>
  <footer class="footer">
    <div class="footer__social">
      <a href="" class="footer__social-link">
        <img src="@/assets/images/footer-1.svg" alt="" />
      </a>
      <a href="" class="footer__social-link">
        <img src="@/assets/images/footer-2.svg" alt="" />
      </a>
      <a href="" class="footer__social-link">
        <img src="@/assets/images/footer-3.svg" alt="" />
      </a>
    </div>

    <div class="footer__descr">
      <p>
        © 2022 CINEPHILE. Может содержать информацию, не предназначенную для
        несовершеннолетних
      </p>
      <p>Данные получены с сайта themoviedb.org</p>
    </div>
    <a href="" class="footer__logo">
      <img src="@/assets/images/footer-4.svg" alt="" />
    </a>
  </footer>
</template>

<script setup></script>

<style lang="scss" scoped>
.footer {
  padding: 30px 50px 80px;
  background: #1f1f1f;
  display: flex;
  flex-direction: column;
  align-items: center;
  &__social {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  &__descr {
    margin: 50px 0 60px;
    width: 100%;
    & p {
      color: #a5a5a5;
      font-family: 'Montserrat';
      font-size: 20px;
      font-weight: 300;
    }
    & p:first-child{
      margin-bottom: 20px;
    }
  }
}
</style>
