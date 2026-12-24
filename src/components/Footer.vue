<template>
  <div class="footer-container">
    <div class="footer">
      <img src="../assets/images/logo.png" alt="喵薩卡 MeowSakka" />

      <ul class="footer-links">
        <li>
          <a href="#News" @click.prevent="scrollToSection('News')">最新活動</a>
        </li>
        <li>
          <a href="#Activy" @click.prevent="scrollToSection('Activy')"
            >議題政策</a
          >
        </li>
        <li><button type="button" @click="openForm">民眾服務</button></li>
        <li><button type="button" @click="openSpon">小額捐款</button></li>
      </ul>

      <address class="footer-contact">
        <p>喵星區，毛茸茸大道88號，喵喵大樓3樓</p>
        <a href="tel:+88628885678">(02) 888-5678</a>
        <a href="mailto:meowoffice@linmeow.com">meowoffice@linmeow.com</a>
      </address>
    </div>
    <hr />
    <p class="copyright">&copy; 2023 喵薩卡 版權所有</p>
  </div>
</template>
<script>
import { inject } from "vue";
import { scrollToSection } from "../utils/scrollToSection";
export default {
  setup() {
    return {
      openForm: inject("openForm"),
      openSpon: inject("openSpon"),
      scrollToSection,
    };
  },
};
</script>
<style scoped>
.footer-container {
  padding: 24px 16px 16px;
  background-color: #ffeadd;
  color: #484848;
}
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  max-width: 1152px;
  margin: 0 auto;
}
.footer img {
  width: 200px;
  height: auto;
}
.footer-links {
  display: grid;
  grid-template-columns: repeat(2, auto);
  column-gap: 24px;
  margin: 0;
  padding: 0;
}
.footer-links a,
.footer-links button,
.footer-contact a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font-size: 18px;
  font-weight: bold;
  text-decoration: none;
  cursor: pointer;
}
.footer-links a:hover,
.footer-links button:hover,
.footer-contact a:hover {
  color: var(--color-blue-dark);
  text-decoration: underline;
}
.footer-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 18px;
  font-style: normal;
  font-weight: bold;
}
.footer-contact p {
  margin: 0;
  line-height: 1.6;
}
hr {
  max-width: 1152px;
  margin: 20px auto;
  border: 0;
  border-top: 1px solid #307cae;
}
.copyright {
  margin: 0;
  font-size: 16px;
  text-align: center;
}
@media (max-width: 992px) {
  .footer {
    flex-direction: column;
    gap: 16px;
  }
  .footer-links {
    column-gap: 48px;
  }
  .footer-contact {
    align-items: center;
    text-align: center;
  }
}
</style>
