<template>
  <div v-if="thanks" ref="thanks" class="thanks" tabindex="-1">
    <SectionTitle small>感謝您的支持！</SectionTitle>
    <div class="donate-img">
      <img :src="donatItem[imgSrc].img" alt="" width="450" height="300" />
    </div>
    <div role="status">
      <p class="thanks-plan">喵{{ thanks.title }}・{{ thanks.cost }}</p>
      <p>有您的支持，薩卡會繼續為每一隻貓咪努力！</p>
      <p class="thanks-note">本網站為展示作品，不會實際扣款。</p>
    </div>
    <button type="button" class="btn-primary" @click="$emit('close')">
      回到首頁（{{ countdown }}）
    </button>
  </div>
  <div v-else>
    <SectionTitle small>小額捐款</SectionTitle>
    <div class="now">
      <p class="now-p">目前小額贊助總金額</p>
      <p class="now-number">987,655,873</p>
      <p class="now-p">\ 薩卡感謝您 /</p>
    </div>
    <div class="donate-img">
      <img :src="donatItem[imgSrc].img" alt="" width="450" height="300" />
    </div>
    <ul class="donate">
      <li
        v-for="todo in donatItem"
        :key="todo.id"
        class="donate-plan"
        :class="{ active: imgSrc === todo.id }"
        @mouseenter="changeImage(todo.id)"
      >
        <button
          type="button"
          class="donate-select"
          @click="donate(todo)"
          @focus="changeImage(todo.id)"
        >
          <span class="donate-level"><span>喵</span>{{ todo.title }}</span>
          <span class="donate-amount">{{
            todo.other ? "自訂金額" : todo.cost
          }}</span>
          <span class="donate-people">
            <span class="rounded" aria-hidden="true"></span>
            已有 {{ todo.person }} 人贊助
          </span>
        </button>
        <label v-if="todo.other" class="donate-other">
          NTD $
          <input
            :id="'amount-' + todo.id"
            v-model="amount"
            type="number"
            min="1"
            inputmode="numeric"
            placeholder="請輸入數字"
            aria-label="自訂捐款金額（新台幣）"
            :aria-invalid="amountError"
            aria-describedby="amount-error"
            @input="amountError = false"
            @keydown.enter.prevent="donate(todo)"
            @focus="changeImage(todo.id)"
          />
        </label>
        <p
          v-if="todo.other && amountError"
          id="amount-error"
          class="amount-error"
        >
          請輸入 1 以上的整數金額
        </p>
      </li>
    </ul>
    <div class="donate-notion">
      <div>
        <h3>捐贈者注意事項</h3>
      </div>
      <div>
        <ol>
          <li>捐款人必須為本國國民且具有選舉權。</li>
          <li>
            請註明捐款人姓名、身分證字號、電話，以及收件人地址，以便寄發收據。
          </li>
          <li>任何人不得以本人以外之名義捐贈。</li>
          <li>匿名捐贈不得超過新台幣1萬元。</li>
          <li>
            個人對同一擬參選人每年捐贈總額不得超過新台幣10萬元；對不同擬參選人每年捐贈總額合計不得超過新台幣30萬元。
          </li>
          <li>
            營利事業對同一擬參選人每年捐贈總額不得超過新台幣100萬元；對不同擬參選人每年捐贈總額合計不得超過新台幣200萬元。
          </li>
          <li>
            個人於申報所得稅時，捐款金額可作為列舉扣除額；每申報戶最高為綜合所得額20%，且上限為新台幣20萬元。
          </li>
          <li>
            營利事業於申報所得稅時，捐款金額可作為當年度費用或損失，不適用所得稅法第三十六條規定；其可減除金額不得超過所得額10%，其總額並不得超過新台幣50萬元。
          </li>
          <li>其他規定請參閱政治獻金法或監察院網站。</li>
        </ol>
      </div>
    </div>
  </div>
</template>
<script>
import SectionTitle from "./SectionTitle.vue";
import level0 from "../assets/images/06_donate/donate_1.png";
import level1 from "../assets/images/06_donate/donate_2.png";
import level2 from "../assets/images/06_donate/donate_3.png";
import level3 from "../assets/images/06_donate/donate_4.png";
export default {
  components: { SectionTitle },
  emits: ["donated", "close"],
  data() {
    return {
      thanks: null,
      countdown: 5,
      amount: "",
      amountError: false,
      imgSrc: 0,
      donatItem: [
        {
          id: 0,
          img: level0,
          title: "星人之友",
          cost: "NTD $ 600",
          person: 9957,
          other: false,
        },
        {
          id: 1,
          img: level1,
          title: "星大使",
          cost: "NTD $ 6,000",
          person: 2000,
          other: false,
        },
        {
          id: 2,
          img: level2,
          title: "星傳奇",
          cost: "NTD $ 60,000",
          other: false,
          person: 999,
        },
        {
          id: 3,
          img: level3,
          title: "星大法好",
          cost: "NTD $ ",
          other: true,
          person: 168,
        },
      ],
    };
  },
  beforeUnmount() {
    clearInterval(this.timer);
  },
  methods: {
    async donate(plan) {
      this.changeImage(plan.id);
      let cost = plan.cost;
      if (plan.other) {
        const amount = Number(this.amount);
        if (!Number.isSafeInteger(amount) || amount < 1) {
          this.amountError = true;
          document.getElementById("amount-" + plan.id).focus();
          return;
        }
        cost += amount.toLocaleString("en-US");
      }
      // 目前沒有金流；串接付款時在這裡處理，成功後再顯示感謝畫面
      this.thanks = { title: plan.title, cost };
      this.$emit("donated");
      this.timer = setInterval(() => {
        this.countdown -= 1;
        if (this.countdown <= 0) {
          clearInterval(this.timer);
          this.$emit("close");
        }
      }, 1000);
      await this.$nextTick();
      this.$refs.thanks.focus();
    },
    changeImage(img) {
      this.imgSrc = img;
    },
  },
};
</script>
<style scoped>
.thanks {
  text-align: center;
  font-size: 18px;
  line-height: 1.8;
}
.thanks:focus {
  outline: none;
}
.thanks-plan {
  margin-top: 12px;
  color: var(--color-coral);
  font-size: 24px;
  font-weight: 700;
}
.thanks-note {
  color: #595959;
  font-size: 16px;
}
.thanks .btn-primary {
  margin: 20px 0 8px;
}
.amount-error {
  margin: -8px 20px 14px 28px;
  color: var(--color-coral);
  font-size: 16px;
}
.donate-notion h3 {
  color: var(--color-blue);
  font-size: 28px;
  font-weight: 600;
  text-align: center;
}
.now {
  max-width: 800px;
  margin: 12px auto;
  text-align: center;
  background:
    linear-gradient(to right, var(--color-yellow), transparent) left center /
      30% 20px no-repeat,
    linear-gradient(to left, var(--color-yellow), transparent) right center /
      30% 20px no-repeat;
}
.now-p {
  margin: 6px 0;
  font-size: 16px;
}
.now-number {
  color: var(--color-coral);
  font-size: 28px;
  font-weight: 600;
}
.donate-img img {
  display: block;
  width: min(450px, 100%);
  height: auto;
  margin: 0 auto;
}
.donate {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 20px;
  max-width: 640px;
  margin: 16px auto 0;
  padding: 0;
}
.donate-plan {
  display: flex;
  flex-direction: column;
  border: 1px solid #141414;
  border-radius: 40px 5px 5px 5px;
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}
.donate-plan.active {
  background-color: #fdf9cf;
  box-shadow: 0 0 0 2px var(--color-blue);
}
.donate-select {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  width: 100%;
  padding: 18px 20px 14px 28px;
  border: none;
  border-radius: inherit;
  background: none;
  color: #141414;
  text-align: left;
  cursor: pointer;
}
.donate-level {
  font-size: 24px;
  font-weight: 600;
}
.donate-plan.active .donate-level > span {
  color: #5e1acd;
}
.donate-amount {
  font-size: 20px;
}
.donate-people {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
  color: #4a4a4a;
  font-size: 16px;
}
.rounded {
  width: 0.8em;
  height: 0.8em;
  border-radius: 50%;
  background-color: #c1c1c1;
}
.donate-plan.active .rounded {
  background-color: var(--color-blue);
}
.donate-other {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px 16px 28px;
  font-size: 18px;
}
.donate-other input {
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #767676;
  border-radius: 8px;
  background-color: #fff;
  color: #141414;
  font-size: 16px;
}
.donate-notion {
  max-width: 700px;
  margin: 0 auto 20px;
}
.donate-notion h3 {
  margin: 32px 0 16px;
}
/* reset 會移除 ol 的序號，這裡加回來 */
.donate-notion ol {
  padding-left: 1.5em;
}
.donate-notion li {
  margin-bottom: 6px;
  color: #141414;
  font-size: 18px;
  line-height: 1.6;
  list-style: decimal outside;
}
@media (max-width: 768px) {
  .donate-notion li {
    font-size: 16px;
  }
}
</style>
