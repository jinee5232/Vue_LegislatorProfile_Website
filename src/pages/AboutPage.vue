<template>
  <div class="about-card">
    <div class="stage" :class="'stage-' + selected">
      <p class="bubble">{{ tab.bubble }}</p>
      <img :key="selected" class="stage-img" :src="tab.image" :alt="tab.alt" />
    </div>

    <div class="content">
      <div class="tabs" role="tablist" aria-label="關於薩卡">
        <button
          v-for="item in tabs"
          :id="'about-tab-' + item.id"
          :key="item.id"
          type="button"
          role="tab"
          class="tab"
          aria-controls="about-panel"
          :aria-selected="selected === item.id"
          :tabindex="selected === item.id ? 0 : -1"
          @click="selected = item.id"
          @keydown.left.prevent="moveTab(-1)"
          @keydown.right.prevent="moveTab(1)"
        >
          <span v-if="item.before" class="tab-extra">{{ item.before }}</span>{{
            item.name
          }}<span v-if="item.after" class="tab-extra">{{ item.after }}</span>
        </button>
      </div>

      <div
        id="about-panel"
        :key="selected"
        class="panel"
        role="tabpanel"
        :aria-labelledby="'about-tab-' + selected"
      >
        <template v-if="selected === 1">
          <p class="lead">
            我堅信，藉由推動更完善的<mark>貓咪福利</mark>和相關政策，更是間接地投資於台灣的未來。
          </p>
          <p>
            畢竟，民眾的身心健康與工作熱情是推動經濟的核心動力。透過完善的<strong>貓咪福利政策</strong>，為台灣的GDP經濟帶來巨大效益。
          </p>
          <p>
            因此，我期望能在立法院內推進這些政策，確保每一隻貓咪都能得到他們應有的照顧，同時也為台灣的經濟發展助一臂之力。
          </p>
          <p class="closing">
            讓我們一同護航台灣的幸福經濟，從照顧每一隻貓咪開始。
          </p>
        </template>

        <template v-else-if="selected === 2">
          <section v-for="group in resume" :key="group.title" class="group">
            <h3>{{ group.title }}</h3>
            <ul>
              <li v-for="row in group.rows" :key="row.text">
                <span class="tag">{{ row.tag }}</span>
                <span>{{ row.text }}</span>
              </li>
            </ul>
          </section>
        </template>

        <ol v-else class="story">
          <li>
            薩卡出生於澳洲附近的海域，隨著洋流去過很多地方，某天在躲避掠食者的攻擊時，努力的一躍跳上了岸，發現自己竟然可以在空氣中自由呼吸，於是薩卡開始了地面上的旅行。
          </li>
          <li>
            風和日麗的某個夏天，薩卡走進了貓咪咖啡廳，馬上就被許多<mark>世界上最可愛的生物們</mark>包圍了，基於散播歡樂散播愛的理念，薩卡決定要將<mark>貓貓的可愛</mark>發揚光大。
          </li>
          <li>
            「就從改善這個太平洋小島的貓貓權益開始吧！」於是薩卡戴上了貓耳，決心參選下一屆立委！
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script>
import photo from "../assets/images/02_about/about-photo-crop.webp";
import animation from "../assets/images/02_about/sakka_animation.gif";
import intro from "../assets/images/02_about/sakka_intro_dark.webp";
export default {
  data() {
    return {
      selected: 1,
      tabs: [
        {
          id: 1,
          before: "我的",
          name: "主張",
          image: photo,
          alt: "穿著西裝的喵薩卡站在城市街頭",
          bubble: "薩卡是站在貓咪這邊的！",
        },
        {
          id: 2,
          name: "經歷",
          after: "背景",
          image: animation,
          alt: "穿著西裝的喵薩卡",
          bubble: "我也是來歷不小的！",
        },
        {
          id: 3,
          before: "薩卡的",
          name: "起源",
          image: intro,
          alt: "薩卡圖解：來自約4.7億年前奧陶紀的遠古生物，沒有下巴的脊椎動物，有扁扁的臉和小尾鰭，討厭游泳，收藏於芬蘭自然歷史博物館",
          bubble: "我可能比你想的還要年長⋯",
        },
      ],
      resume: [
        {
          title: "經歷",
          rows: [
            { tag: "曾任", text: "「喵星宇宙」顧問" },
            { tag: "現任", text: "「喵喵大好」榮譽理事長" },
            { tag: "講師", text: "國立喵喵大學特聘講師及榮譽校友" },
          ],
        },
        {
          title: "學歷",
          rows: [
            { tag: "博士", text: "英國哈喵大學 喵行為學系" },
            { tag: "碩士", text: "國立喵喵大學 喵行為學系" },
            { tag: "學士", text: "國立喵喵大學 喵喵心理系" },
          ],
        },
      ],
    };
  },
  computed: {
    tab() {
      return this.tabs[this.selected - 1];
    },
  },
  methods: {
    moveTab(step) {
      const count = this.tabs.length;
      this.selected = ((this.selected - 1 + step + count) % count) + 1;
      document.getElementById("about-tab-" + this.selected).focus();
    },
  },
};
</script>

<style scoped>
/* 粗線條與平塗色塊呼應薩卡的插畫風格 */
.about-card {
  --ink: #333;
  display: grid;
  grid-template-columns: 44% 1fr;
  min-height: 648px;
  border: 4px solid var(--ink);
  border-radius: 32px;
  background-color: #fff;
  box-shadow: 10px 10px 0 var(--color-blue);
  overflow: hidden;
}

/* 左側角色舞台 */
.stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 28px;
  border-right: 4px solid var(--ink);
  transition: background-color 0.3s ease;
}
.stage-1 {
  background-color: #a9d3ea;
}
.stage-2 {
  background-color: var(--color-yellow);
}
.stage-3 {
  background-color: #ffeadd;
}
.bubble {
  position: relative;
  z-index: 2;
  margin: 0;
  padding: 12px 22px;
  border: 3px solid var(--ink);
  border-radius: 24px;
  background-color: #fff;
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}
/* 對話框尖角：外層黑框＋內層白底 */
.bubble::before,
.bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  border: solid transparent;
  border-bottom-width: 0;
}
.bubble::before {
  top: 100%;
  margin-left: -13px;
  border-width: 16px 13px 0;
  border-top-color: var(--ink);
}
.bubble::after {
  top: calc(100% - 1px);
  margin-left: -9px;
  border-width: 11px 9px 0;
  border-top-color: #fff;
}
.stage-img {
  flex: 1;
  width: 100%;
  min-height: 0;
  height: 0;
  margin-top: 20px;
  object-fit: contain;
  animation: pop 0.35s ease-out;
}
/* 照片本身有背景，直接填滿舞台 */
.stage-1 .stage-img {
  position: absolute;
  inset: 0;
  height: 100%;
  margin: 0;
  object-fit: cover;
}

/* 右側內容 */
.content {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 32px 40px 40px;
}
.tabs {
  display: flex;
  gap: 12px;
}
.tab {
  flex: 1;
  min-height: 52px;
  padding: 8px;
  border: 3px solid var(--ink);
  border-radius: 999px;
  background-color: #fff;
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.tab:hover {
  background-color: #fdf6bd;
}
.tab[aria-selected="true"] {
  background-color: var(--color-coral);
  color: #fff;
}
.panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  padding-top: 28px;
  color: var(--ink);
  font-size: 18px;
  line-height: 1.8;
  animation: rise 0.35s ease-out;
}
.panel p {
  margin: 0 0 16px;
}
.panel .lead {
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 700;
  line-height: 1.6;
}
/* 螢光筆效果 */
mark {
  background: linear-gradient(transparent 60%, var(--color-yellow) 60%);
  color: inherit;
  font-weight: 700;
}
strong {
  color: var(--color-coral);
  font-weight: 700;
}
.panel .closing {
  margin: 8px 0 0;
  padding: 16px 20px;
  border-radius: 16px;
  background-color: #ffeadd;
  font-weight: 700;
}

.group + .group {
  margin-top: 24px;
}
.group h3 {
  margin: 0 0 8px;
  color: var(--color-coral);
  font-size: 26px;
  font-weight: 700;
}
.group ul {
  margin: 0;
  padding: 0;
}
.group li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 9px 0;
  border-bottom: 2px dashed #d5d5d5;
}
.group li:last-child {
  border-bottom: none;
}
.tag {
  flex-shrink: 0;
  padding: 2px 12px;
  border-radius: 999px;
  background-color: var(--color-blue);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.6;
}

.story {
  margin: 0;
  padding: 0;
  counter-reset: story;
}
.story li {
  position: relative;
  padding: 0 0 24px 60px;
  counter-increment: story;
}
.story li:last-child {
  padding-bottom: 0;
  font-weight: 700;
}
.story li::before {
  content: counter(story);
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  box-sizing: border-box;
  width: 40px;
  height: 40px;
  border: 3px solid var(--ink);
  border-radius: 50%;
  background-color: var(--color-yellow);
  font-size: 20px;
  font-weight: 700;
  line-height: 34px;
  text-align: center;
}
.story li:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 40px;
  bottom: 0;
  left: 18px;
  width: 4px;
  background-color: var(--ink);
}

@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}

@media (max-width: 1200px) {
  .content {
    padding: 24px 28px 32px;
  }
  .tabs {
    gap: 8px;
  }
  .tab {
    font-size: 18px;
  }
}
@media (max-width: 992px) {
  .about-card {
    grid-template-columns: 1fr;
    min-height: 0;
  }
  .stage {
    height: 400px;
    padding: 20px;
    border-right: none;
    border-bottom: 4px solid var(--ink);
  }
}
@media (max-width: 768px) {
  .about-card {
    border-width: 3px;
    border-radius: 24px;
    box-shadow: 6px 6px 0 var(--color-blue);
  }
  .stage {
    height: 320px;
    padding: 16px 12px;
    border-bottom-width: 3px;
  }
  .bubble {
    padding: 8px 16px;
    font-size: 17px;
  }
  .content {
    padding: 20px 16px 24px;
  }
  .tab-extra {
    display: none;
  }
  .panel {
    padding-top: 20px;
  }
  .story li {
    padding-left: 52px;
  }
}
</style>
