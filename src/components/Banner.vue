<template>
  <div>
    <div class="banner-bg">
      <div class="banner">
        <BannerScene />
        <div class="BannerWord">
          <h1 class="BannerTitle">
            <span class="firstT">喵的未來，</span>
            <span class="secondT">薩卡來守護</span>
          </h1>
          <p>你的一票，為台灣展開新的篇章</p>
        </div>
      </div>
    </div>

    <!-- marquee start -->
    <div class="marquee-container">
      <div class="marquee-content">
        立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／
      </div>
      <div class="marquee-content" aria-hidden="true">
        立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／
      </div>
      <div class="marquee-content" aria-hidden="true">
        立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／立委候選人請支持貓黨１號＼＼喵薩卡／／
      </div>
    </div>
    <!-- marquee end -->
  </div>
</template>
<script>
import BannerScene from "./BannerScene.vue";
export default {
  components: { BannerScene },
};
</script>
<style scoped>
.banner-bg {
  background-color: #fcb1c9;
}
.banner {
  position: relative;
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
  overflow: hidden;
}
.BannerWord {
  position: absolute;
  top: 35%;
  right: 11%;
  pointer-events: none;
}
.BannerTitle {
  display: flex;
  margin-bottom: 10px;
  color: aliceblue;
  font-size: clamp(24px, 3.4vw, 48px);
  font-weight: bolder;
}
.BannerWord p {
  color: var(--color-yellow);
  font-size: clamp(16px, 1.7vw, 24px);
  font-weight: bold;
}
.firstT,
.secondT,
.BannerWord p {
  opacity: 0;
  animation: opacityCH 1s ease forwards;
}
.firstT {
  animation-delay: 0.8s;
}
.secondT {
  animation-delay: 1.1s;
}
.BannerWord p {
  animation-delay: 1.4s;
}
.marquee-container {
  display: flex;
  height: 60px;
  margin-bottom: 50px;
  border-top: 3px solid var(--color-rose);
  border-bottom: 3px solid var(--color-rose);
  color: var(--color-rose);
  font-size: 30px;
  font-weight: bold;
  line-height: 60px;
  overflow: hidden;
}
.marquee-container:hover .marquee-content {
  animation-play-state: paused;
}
.marquee-content {
  display: inline-block;
  white-space: nowrap;
  animation: marquee-content 10s linear infinite;
}

/* 跑馬燈動畫 */
@keyframes marquee-content {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}
@keyframes opacityCH {
  to {
    opacity: 1;
  }
}
@media (max-width: 992px) {
  .banner {
    width: 100%;
  }
  .marquee-container {
    height: 40px;
    margin-bottom: 30px;
    font-size: 24px;
    line-height: 40px;
  }
}
@media (max-width: 768px) {
  .BannerTitle {
    flex-direction: column;
  }
  .BannerWord p {
    display: none;
  }
}
</style>
