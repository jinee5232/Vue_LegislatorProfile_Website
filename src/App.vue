<template>
  <a class="skip-link" href="#main" @click.prevent="skipToMain">跳到主要內容</a>
  <header>
    <router-view name="nav"></router-view>
  </header>
  <main id="main" ref="main" tabindex="-1">
    <router-view></router-view>
  </main>
  <footer>
    <router-view name="footer"></router-view>
  </footer>
  <BaseModal v-if="openform" label="民眾服務信箱" @close="closeForm">
    <Form />
  </BaseModal>
  <BaseModal v-if="openspon" label="小額捐款" @close="closeSpon">
    <Sponsor @donated="donated = true" @close="closeSpon" />
  </BaseModal>
</template>

<script>
import { nextTick, provide, ref } from "vue";
import { scrollToSection } from "./utils/scrollToSection";
import "./assets/reset.css";
import "./assets/theme.css";
import BaseModal from "./components/BaseModal.vue";
import Form from "./components/form.vue";
import Sponsor from "./components/Sponsor.vue";
export default {
  components: {
    BaseModal,
    Form,
    Sponsor,
  },

  setup() {
    const main = ref(null);
    const openform = ref(false);
    const openspon = ref(false);

    const openForm = () => (openform.value = true);
    const closeForm = () => (openform.value = false);
    const donated = ref(false);
    const openSpon = () => {
      donated.value = false;
      openspon.value = true;
    };
    const closeSpon = async () => {
      openspon.value = false;
      if (!donated.value) return;
      // 完成捐款後回到首頁最上方
      await nextTick();
      main.value.focus({ preventScroll: true });
      scrollToSection("app");
    };
    const skipToMain = () => main.value.focus();

    provide("openForm", openForm);
    provide("closeForm", closeForm);
    provide("openSpon", openSpon);
    return {
      main,
      openform,
      closeForm,
      openspon,
      closeSpon,
      donated,
      skipToMain,
    };
  },
};
</script>

<style>
header {
  height: var(--header-height);
}
.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 200;
  padding: 10px 16px;
  border-radius: 8px;
  background-color: #fff;
  color: var(--color-blue-dark);
  font-weight: 600;
  transform: translateY(-200%);
}
.skip-link:focus {
  transform: none;
}
main:focus {
  outline: none;
}
main {
  min-height: 100vh;
  background-image: url("./assets/images/bg.jpg");
}
@media screen and (min-width: 1200px) {
  h2 {
    font-size: 2.5rem;
  }
  h3 {
    font-size: 2rem;
  }
}
@media (max-width: 1200px) {
  .plane_sm {
    display: none;
  }
  .plane {
    display: block;
  }
  h2 {
    font-size: 2.5rem;
  }
  h3 {
    font-size: 2rem;
  }
}
@media (min-width: 769px) and (max-width: 992px) {
  .plane {
    display: none;
  }
  .plane_sm {
    display: block;
  }
  h2 {
    font-size: 2rem;
  }
  h3 {
    font-size: 1.5rem;
  }
}
@media (max-width: 768px) {
  .plane {
    display: none;
  }
  .plane_sm {
    display: block;
  }
  h2 {
    font-size: 2rem;
  }
  h3 {
    font-size: 1.5rem;
  }
}
</style>
