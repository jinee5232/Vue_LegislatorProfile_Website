<template>
  <div
    class="header"
    :class="{ shrink: scrollPosition >= 120 }"
    @keydown.esc="closeMenu"
  >
    <div class="wrap">
      <router-link
        to="/Vue_LegislatorProfile_Website/"
        class="logo-link"
        @click="goTop"
      >
        <img
          class="meow-logo"
          src="../assets/images/logo.png"
          alt="喵薩卡 MeowSakka 首頁"
        />
      </router-link>

      <button
        ref="menuButton"
        type="button"
        class="menuOpenBtn"
        :class="{ open: menuOpen }"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? '關閉選單' : '開啟選單'"
        aria-controls="main-nav"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
      </button>

      <nav id="main-nav" :class="{ open: menuOpen }" aria-label="主選單">
        <ul class="menu">
          <li>
            <router-link to="/Vue_LegislatorProfile_Website/" @click="goTop"
              >首頁</router-link
            >
          </li>
          <li v-for="item in sections" :key="item.id">
            <a :href="'#' + item.id" @click.prevent="goSection(item.id)">{{
              item.name
            }}</a>
          </li>
        </ul>
        <button type="button" class="SponerBtn" @click="OpenSponer">
          <span class="icon_money" aria-hidden="true">$</span>
          <span>小額捐款</span>
        </button>
      </nav>
    </div>
  </div>
</template>

<script>
import { inject } from "vue";
import { scrollToSection } from "../utils/scrollToSection";
export default {
  data() {
    return {
      scrollPosition: 0,
      menuOpen: false,
      sections: [
        { id: "About", name: "關於薩卡" },
        { id: "Activy", name: "政治議題" },
        { id: "News", name: "最新活動" },
      ],
    };
  },
  methods: {
    updateScroll() {
      this.scrollPosition = window.scrollY;
    },
    closeMenu() {
      if (!this.menuOpen) return;
      this.menuOpen = false;
      this.$refs.menuButton.focus();
    },
    goTop() {
      this.menuOpen = false;
      scrollToSection("app");
    },
    goSection(id) {
      this.menuOpen = false;
      scrollToSection(id);
    },
    OpenSponer() {
      // 先把焦點移到選單按鈕，視窗關閉後焦點才能回到看得見的元素
      this.closeMenu();
      this.openSpon();
    },
  },
  mounted() {
    window.addEventListener("scroll", this.updateScroll, { passive: true });
    this.updateScroll();
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.updateScroll);
  },
  setup() {
    return { openSpon: inject("openSpon") };
  },
};
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 90;
  width: 100%;
  height: var(--header-height);
  background-color: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  transition: height 0.3s ease-out;
}
.header.shrink {
  height: var(--header-height-shrink);
}
.wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  height: 100%;
  max-width: 1780px;
  margin: 0 auto;
  padding: 0 24px;
}
.logo-link {
  flex-shrink: 0;
  height: 80%;
}
.meow-logo {
  display: block;
  width: auto;
  height: 100%;
}

nav,
.menu {
  display: flex;
  align-items: center;
}
.menu {
  gap: clamp(4px, 1.5vw, 32px);
  margin: 0;
  padding: 0;
}
.menu a {
  position: relative;
  display: block;
  padding: 12px 8px;
  color: var(--color-blue);
  font-size: clamp(20px, 2vw, 28px);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.menu a:hover {
  color: var(--color-blue-dark);
}
.menu a::before {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 4px;
  background-color: var(--color-coral);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease-out;
}
.menu a:hover::before {
  transform: scaleX(1);
}

.SponerBtn {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: clamp(12px, 2vw, 40px);
  padding: 8px 20px 8px 10px;
  border: none;
  border-radius: 30px;
  background-color: var(--color-coral);
  color: #fff;
  font-size: clamp(20px, 2vw, 28px);
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.SponerBtn:hover {
  background-color: var(--color-coral-dark);
}
.icon_money {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #fff;
  color: var(--color-coral);
  line-height: 40px;
  text-align: center;
}

.menuOpenBtn {
  display: none;
  position: relative;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  background-color: transparent;
  cursor: pointer;
}
.menuOpenBtn::before,
.menuOpenBtn::after,
.menuOpenBtn span {
  content: "";
  position: absolute;
  top: 23px;
  left: 10px;
  width: 28px;
  height: 3px;
  border-radius: 2px;
  background-color: var(--color-blue);
  transition:
    transform 0.25s ease-out,
    opacity 0.25s ease-out;
}
.menuOpenBtn::before {
  transform: translateY(-9px);
}
.menuOpenBtn::after {
  transform: translateY(9px);
}
.menuOpenBtn.open span {
  opacity: 0;
}
.menuOpenBtn.open::before {
  transform: rotate(-45deg);
}
.menuOpenBtn.open::after {
  transform: rotate(45deg);
}

@media (max-width: 992px) {
  .wrap {
    padding: 0 12px 0 16px;
  }
  .menuOpenBtn {
    display: block;
  }
  nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    max-height: calc(100vh - 64px);
    padding: 8px 16px 20px;
    background-color: #fff;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
    overflow-y: auto;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    transition:
      opacity 0.2s ease-out,
      transform 0.2s ease-out,
      visibility 0.2s;
  }
  nav.open {
    opacity: 1;
    visibility: visible;
    transform: none;
  }
  .menu {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }
  .menu li + li {
    border-top: 1px solid #e5e5e5;
  }
  .menu a {
    padding: 16px 8px;
  }
  .menu a::before {
    display: none;
  }
  .SponerBtn {
    justify-content: center;
    margin: 12px 0 0;
  }
}
</style>
