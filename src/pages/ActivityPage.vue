<template>
  <div ref="stage" class="activity">
    <span class="timeline" aria-hidden="true"
      ><span class="timeline-dot"></span
    ></span>
    <ul class="events">
      <li v-for="todo in activities" :key="todo.id" class="event">
        <div class="event-photo">
          <img :src="todo.img" alt="" loading="lazy" />
        </div>
        <div class="event-text">
          <h3>{{ todo.title }}</h3>
          <p>{{ todo.article }}</p>
        </div>
      </li>
    </ul>
    <img
      class="Act_scroll"
      :src="current === activities.length - 1 ? ScrollUp : ScrollDown"
      alt=""
    />
    <div class="Act_controls">
      <button
        type="button"
        aria-label="上一則活動"
        :disabled="current === 0"
        @click="goTo(current - 1)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 15l6-6 6 6" />
        </svg>
      </button>
      <span class="Act_page2" aria-live="polite"
        >{{ current + 1 }}/{{ activities.length }}</span
      >
      <button
        type="button"
        aria-label="下一則活動"
        :disabled="current === activities.length - 1"
        @click="goTo(current + 1)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollDown from "../assets/images/03_activity/scroll.png";
import ScrollUp from "../assets/images/03_activity/scrollup.png";
import Act01 from "../assets/images/03_activity/activity01.webp";
import Act02 from "../assets/images/03_activity/activity02.webp";
import Act03 from "../assets/images/03_activity/activity03.webp";
import Act04 from "../assets/images/03_activity/activity04.webp";
import Act05 from "../assets/images/03_activity/activity05.webp";
import Act06 from "../assets/images/03_activity/activity06.webp";

gsap.registerPlugin(ScrollTrigger);

const STAGE_HEIGHT = 500;
const HEADER_HEIGHT = 80;
const SCROLL_PER_EVENT = 400; // 每則活動停留的捲動距離（px）

export default {
  data() {
    return {
      ScrollDown,
      ScrollUp,
      current: 0,
      activities: [
        {
          id: 1,
          img: Act01,
          title: "參與台北寵物論壇，爭取貓咪友善環境",
          article:
            "炎炎夏日的周六，我走進了台北寵物論壇，帶著一副貓耳髮箍，決定要全力宣傳「貓咪至上」的理念！我相信，我們的都市中，每一隻貓咪都應該有自己的VIP休憩空間。",
        },
        {
          id: 2,
          img: Act02,
          title: "掃街模式開啟！帶著你的貓耳，來和我一起走！",
          article:
            "街上氣氛真的很棒，從小孩到大人，甚至有些狗狗朋友都帶著貓耳來找我握手，真的太可愛了！這次的活動不僅讓我看到大家的熱情，更加堅定了我推進「貓咪友善環境」政策的決心。",
        },
        {
          id: 3,
          img: Act03,
          title: "喵喵減肥班，成果發表會！",
          article:
            "為了讓更多人知道貓咪體重過重對貓身不好，我們開辦了喵喵減肥班，成果發表以「模特兒走秀」形式呈現，讓更多人意識到貓身健康有多麼重要！",
        },
        {
          id: 4,
          img: Act04,
          title: "寵物友善咖啡市集",
          article:
            "讓「咖啡」與「寵物」蹦出最新鮮的市集組合，歡迎帶著你心愛的寵物們來到這邊，除了可以一同享受咖啡香所帶來的色香味俱全饗宴，也可以與各個寵物與主人們互相交流。",
        },
        {
          id: 5,
          img: Act05,
          title: "與薩卡同行，浪貓關懷",
          article:
            "在看不見的角落裡，有那麼一群人為了浪浪，願意耗費自己的金錢、心力，甚至投入大量的時間，都是為了讓浪浪有個美好的家，薩卡舉辦的全台中途贈糧活動正式開跑，並努力保護流浪貓、改善飼養環境，協助毛孩們有飯吃，有機會成就一個愛他的家！",
        },
        {
          id: 6,
          img: Act06,
          title: "彈跳甲魚湯之長泳訓練營",
          article:
            "泳渡薩卡島是很多人的人生清單！是台灣一年一度的盛事，為了迎接泳渡薩卡島的盛事，薩卡舉辦訓練營方便夥伴一同來督促彼此的體力和意志力，讓我們一起來和薩卡游泳吧！畢竟有好的體力，才能當好鏟屎官！",
        },
      ],
    };
  },
  mounted() {
    this.media = gsap.matchMedia();
    // 空間足夠時固定畫面，隨捲動切換活動
    this.media.add(
      "(min-width: 769px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
      () => this.setupPinned(),
    );
    // 其餘情況維持一般清單，只加上淡入
    this.media.add(
      "(prefers-reduced-motion: no-preference) and (max-width: 768px), (prefers-reduced-motion: no-preference) and (max-height: 639px)",
      () => this.setupReveal(),
    );

    // 上方區塊高度改變時（例如切換頁籤）重新計算觸發位置
    let height = document.body.offsetHeight;
    this.resizeObserver = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      clearTimeout(this.refreshTimer);
      this.refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        height = document.body.offsetHeight;
      }, 200);
    });
    this.resizeObserver.observe(document.body);
  },
  beforeUnmount() {
    clearTimeout(this.refreshTimer);
    this.resizeObserver.disconnect();
    this.media.revert();
  },
  methods: {
    setupPinned() {
      const stage = this.$refs.stage;
      const photos = gsap.utils.toArray(".event-photo", stage);
      const texts = gsap.utils.toArray(".event-text", stage);
      const last = this.activities.length - 1;
      stage.classList.add("is-pinned");

      const show = (index, duration = 0.45) => {
        this.current = index;
        const options = { duration, ease: "power2.out", overwrite: true };
        photos.forEach((el, i) =>
          gsap.to(el, {
            ...options,
            autoAlpha: i === index ? 1 : 0,
            scale: i === index ? 1 : 0.94,
          }),
        );
        texts.forEach((el, i) =>
          gsap.to(el, {
            ...options,
            autoAlpha: i === index ? 1 : 0,
            y: i === index ? 0 : i < index ? -40 : 40,
          }),
        );
      };
      show(0, 0);

      this.trigger = gsap.fromTo(
        ".timeline-dot",
        { top: "8%" },
        {
          top: "92%",
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 0.3,
            start: () =>
              `top ${HEADER_HEIGHT + (window.innerHeight - HEADER_HEIGHT - STAGE_HEIGHT) / 2}px`,
            end: `+=${last * SCROLL_PER_EVENT}`,
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) => {
              const index = Math.round(progress * last);
              if (index !== this.current) show(index);
            },
          },
        },
      ).scrollTrigger;

      return () => {
        this.trigger = null;
        this.current = 0;
        stage.classList.remove("is-pinned");
        gsap.killTweensOf([...photos, ...texts]);
        gsap.set([...photos, ...texts], { clearProps: "all" });
      };
    },
    setupReveal() {
      gsap.utils.toArray(".event", this.$refs.stage).forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    goTo(index) {
      if (!this.trigger) return;
      const { start, end } = this.trigger;
      const step = (end - start) / (this.activities.length - 1);
      window.scrollTo({ top: start + step * index, behavior: "smooth" });
    },
  },
};
</script>

<style scoped>
.activity {
  position: relative;
  width: 100%;
}
.events {
  display: grid;
  gap: 24px;
  margin: 0;
  padding: 0;
}
.event {
  display: flex;
  background-color: #fff;
}
.event-photo {
  flex: 0 0 40%;
  height: 300px;
  overflow: hidden;
  background-color: aliceblue;
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.event-text {
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  padding: 28px;
  h3 {
    margin-bottom: 20px;
    color: var(--color-coral);
    font-size: clamp(24px, 2.6vw, 36px);
    font-weight: bolder;
    line-height: 1.35;
    text-wrap: balance;
  }
  p {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.05em;
    line-height: 1.7;
  }
}
.timeline,
.Act_scroll,
.Act_controls {
  display: none;
}

/* 固定畫面模式：所有活動疊在同一個舞台上 */
.activity.is-pinned {
  --photo: clamp(300px, 36vw, 500px);
  height: 500px;
  /* 白色卡片，左側留 100px 讓照片突出 */
  background: linear-gradient(#fff, #fff) 100px 0 no-repeat;
  .event {
    position: static;
    background: none;
  }
  .event-photo {
    position: absolute;
    top: -20px;
    left: 0;
    z-index: 5;
    width: var(--photo);
    height: var(--photo);
    box-shadow:
      rgba(46, 65, 240, 0.4) 5px 5px,
      rgba(46, 65, 240, 0.3) 10px 10px,
      rgba(46, 65, 240, 0.2) 15px 15px,
      rgba(46, 65, 240, 0.1) 20px 20px,
      rgba(46, 65, 240, 0.05) 25px 25px;
  }
  .event-text {
    position: absolute;
    inset: 0;
    /* 左側讓出照片寬度，右側讓出 SCROLL 圖示 */
    padding: 40px 80px 80px calc(var(--photo) + 72px);
  }
  .timeline {
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--photo) + 40px);
    width: 5px;
    background-color: #aa8747;
  }
  .timeline-dot {
    position: absolute;
    left: 50%;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background-color: #aa8747;
    transform: translate(-50%, -50%);
  }
  .Act_scroll {
    display: block;
    position: absolute;
    top: 40px;
    right: 12px;
    pointer-events: none;
    animation: scrollMove 1s infinite alternate;
  }
  .Act_controls {
    display: flex;
    position: absolute;
    right: 16px;
    bottom: 16px;
    z-index: 6;
    align-items: center;
    gap: 12px;
  }
}
.Act_controls {
  button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 2px solid var(--color-blue);
    border-radius: 50%;
    background-color: #fff;
    color: var(--color-blue);
    cursor: pointer;
    &:hover:not(:disabled) {
      background-color: var(--color-blue);
      color: #fff;
    }
    &:disabled {
      opacity: 0.35;
      cursor: default;
    }
  }
  svg {
    width: 24px;
    height: 24px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}
.Act_page2 {
  min-width: 40px;
  color: var(--color-coral);
  font-size: 20px;
  font-weight: 600;
  text-align: center;
}
@keyframes scrollMove {
  to {
    transform: translateY(20px);
  }
}
@media (max-width: 768px) {
  .event {
    flex-direction: column;
  }
  .event-photo {
    flex: none;
    width: 100%;
    height: 220px;
  }
  .event-text {
    padding: 20px;
    h3 {
      margin-bottom: 12px;
    }
  }
}
</style>
