<template>
  <div>
    <Banner />
  </div>
  <div id="About" :class="{ floor1: true, testenter: floorshow1 }" ref="floor1">
    <div class="article_title article_title1">
      <SectionTitle :show="floorshow1">關於薩卡</SectionTitle>
    </div>

    <About />
  </div>

  <div class="bgwhite" id="Activy">
    <div :class="{ floor1: true, testenter: floorshow2 }" ref="floor2">
      <div class="article_title article_title2">
        <SectionTitle :show="floorshow2">政治議題</SectionTitle>
      </div>

      <News />
    </div>
  </div>

  <div :class="{ floor2: true, testenter: floorshow3 }" ref="floor3" id="News">
    <div class="article_title article_title1">
      <SectionTitle :show="floorshow3">最新活動</SectionTitle>
    </div>
    <div class="activity-slot">
      <Activy />
    </div>
  </div>
  <div class="Planebg">
    <div :class="{ articlediv: true, testenter: floorshow4 }" ref="floor4">
      <div class="article_title article_title2">
        <SectionTitle :show="floorshow4">服務信箱</SectionTitle>
      </div>
      <div class="mailbox-container">
        <h3>您的聲音，我們的行動！</h3>
        <p>
          親愛的鄉親，每一位市民的意見都是我們社區前進的原動力。無論大小事，我都誠摯希望聽到您的建議。<br />
          分享您的想法，一同為我們的未來打造更美好！
        </p>
        <button type="button" class="btn-primary" @click="formTrue">
          填寫意見表單
        </button>
      </div>
      <div class="mailbox_bg">
        <img
          class="plane"
          :class="{ 'plane-fly': floorshow4 }"
          :src="currentImg"
          @mouseover="hoverImage"
          @mouseout="resetImage"
          @click="formTrue"
          alt=""
        />
        <img
          class="plane_sm"
          :src="currentImg"
          @mouseover="hoverImage"
          @mouseout="resetImage"
          @click="formTrue"
          alt=""
        />

        <svg id="svg_path" viewBox="0 0 1372 850" pres>
          <path
            class="cls-1"
            d="M1358,513.88c-172-76-390,44-576-16-158-50.97-162.6-160.41-298-298C360,73.88,170,15.88,14,29.88"
          />
        </svg>
      </div>
    </div>
  </div>
</template>
<script>
import { inject } from "vue";
import SectionTitle from "../components/SectionTitle.vue";
import Banner from "../components/Banner.vue";
import About from "./AboutPage.vue";
import News from "./NewsPage.vue";
import Activy from "./ActivityPage.vue";
import hoverplane from "../assets/images/01_homepage/airplane2.png";
import plane from "../assets/images/01_homepage/airplane1.png";
import PlaneBG from "../assets/images/01_homepage/planeMT.png";
export default {
  data() {
    return {
      // hoverplane: "../assets/images/01_homepage/airplane2.png",
      // plane: "../assets/images/01_homepage/airplane1.png",
      currentImg: plane,
      floorshow1: false,
      floorshow2: false,
      floorshow3: false,
      floorshow4: false,
    };
  },
  components: {
    SectionTitle,
    Banner,
    About,
    News,
    Activy,
  },
  methods: {
    hoverImage() {
      this.currentImg = hoverplane;
    },
    resetImage() {
      this.currentImg = plane;
    },
  },
  mounted() {
    // 區塊進入畫面時才顯示，並只觸發一次
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          this[entry.target.dataset.show] = true;
          this.observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    [1, 2, 3, 4].forEach((n) => {
      const el = this.$refs["floor" + n];
      el.dataset.show = "floorshow" + n;
      this.observer.observe(el);
    });
  },
  beforeUnmount() {
    this.observer.disconnect();
  },
  setup() {
    const openForm = inject("openForm");
    const formTrue = () => {
      openForm();
    };
    return {
      formTrue,
    };
  },
};
</script>
<style>
.floor1 {
  max-width: 1440px;
  margin: 0 auto;
  width: 90vw;
  opacity: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  padding: 20px 0;
  padding-top: 150px;
  margin-bottom: 50px;
}
#About {
  padding-top: 140px;
}
.bgwhite {
  background-color: #fff;
  width: 100%;
}
.floor2 {
  max-width: 1440px;
  margin: 0 auto;
  width: 90vw;
  opacity: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: space-between;
}
.articlediv {
  max-width: 1440px;
  width: 90vw;
  margin: 0 auto;
  opacity: 0;
  position: relative;
  display: flex;
  justify-content: center;
  text-align: center;
  flex-direction: column;
  overflow: hidden;

  /* background-color: #5E1ACD; */
}
/* .Planebg {
  background-image: url("../assets/images/01_homepage/planeMT.png");
  background-repeat: no-repeat; 
  background-size: contain; 
  background-position: bottom;
} */

.testenter {
  opacity: 1;
  transition: all 0.5s ease;
}

/* 飛機在此 */

.mailbox-container {
  position: relative;
  z-index: 3;
  .btn-primary {
    margin-top: 24px;
  }
  h3 {
    font-weight: 600;
    letter-spacing: 10%;
    line-height: 50px;
    color: var(--color-coral);
    text-align: center;
  }
  p {
    text-align: center;
  }
}

.mailbox_bg {
  width: 100%;
  margin: 0 auto;
  position: relative;
}
#svg_path {
  position: absolute;
  top: -350px;
  left: 0px;
  z-index: 0;
  pointer-events: none;
}

.cls-1 {
  fill: none;
  stroke: #dcdddd;
  stroke-dasharray: 0 0 10 10;
  stroke-linejoin: round;
  stroke-opacity: 0.5;
  stroke-width: 5px;
}
.plane {
  position: absolute;
  top: -350px;
  left: -15px;
  z-index: 2;
  cursor: pointer;
}
.plane_sm {
  cursor: pointer;
  position: absolute;
  right: 0px;
  bottom: -90px;
}

.plane-fly {
  cursor: pointer;
  offset-path: path(
    "M6.41,19.69S335.34-22.48,546.26,271.33c77.41,108.74,140.92,258.28,395.89,232.32s304.48-38.42,408.26,.04"
  );
  animation: motion-move 3s ease-in-out 0s 1 alternate forwards;
}
.plane_sm:hover {
  transform: scale(0.7);
}
.plane:hover {
  transform: scale(1.2);
}
@keyframes motion-move {
  from {
    offset-distance: 5%;
    z-index: 2;
  }
  to {
    offset-distance: 90%;
    z-index: 6;
  }
}

.article_title {
  position: absolute;
  z-index: 10;
}
@media screen and (min-width: 1200px) {
  .plane_sm {
    display: none;
  }
  .plane {
    display: block;
  }
  .mailbox-container {
    p {
      font-size: 24px;
      line-height: 50px;
      letter-spacing: 0.08em;
    }
  }
  .articlediv {
    height: 800px;
  }
  .floor2 {
    padding: 200px 0 50px 0;
    margin-bottom: 50px;
  }
  .article_title2 {
    right: 0;
    top: 0;
  }
  .article_title1 {
    left: 0;
    top: 0;
  }
}
@media (min-width: 993px) and (max-width: 1200px) {
  .plane_sm {
    display: block;
  }
  .plane {
    display: none;
  }
  .mailbox-container {
    p {
      font-size: 24px;
      line-height: 40px;
      letter-spacing: 0px;
    }
  }
  .articlediv {
    height: 700px;
  }
  .floor2 {
    padding: 200px 0 50px 0;
    margin-bottom: 50px;
  }
  .article_title2 {
    right: 0;
    top: 0;
  }
  .article_title1 {
    left: 0;
    top: 0;
  }
}
@media (min-width: 769px) and (max-width: 992px) {
  .plane {
    display: none;
  }
  .plane_sm {
    display: block;
  }
  .mailbox-container {
    p {
      font-size: 24px;
      line-height: 30px;
      letter-spacing: 0px;
    }
  }
  .articlediv {
    height: 600px;
  }
  .floor2 {
    padding: 150px 0 30px 0;
    margin-bottom: 20px;
  }
  .article_title2 {
    right: 0;
    top: 0;
  }
  .article_title1 {
    left: 0;
    top: 0;
  }
}
@media (max-width: 768px) {
  .plane {
    display: none;
  }
  .plane_sm {
    display: block;
    transform: scale(0.5);
  }
  .mailbox-container {
    p {
      font-size: 16px;
      line-height: 30px;
      letter-spacing: 0px;
    }
  }
  .articlediv {
    height: 500px;
  }
  .floor2 {
    padding: 120px 0 20px 0;
    margin-bottom: 0px;
  }
  .article_title1 {
    position: absolute;
    right: 0;
    top: 0;
  }
  .article_title2 {
    position: absolute;
    left: 0;
    top: 0;
  }
}
</style>
