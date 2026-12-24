<template>
  <div class="mailbox">
    <SectionTitle small>民眾服務信箱</SectionTitle>

    <div
      v-if="submitted"
      ref="result"
      class="result"
      role="status"
      tabindex="-1"
    >
      <p class="result-title">感謝您的建議！</p>
      <p>本網站為展示作品，您填寫的內容不會實際送出或保存。</p>
      <button type="button" class="btn-primary" @click="closeForm">關閉</button>
    </div>

    <form v-else novalidate @submit.prevent="submit">
      <p class="hint">標示 <span class="required">*</span> 為必填欄位</p>
      <div v-for="field in fields" :key="field.id" class="field">
        <label :for="field.id"
          >{{ field.label
          }}<span v-if="field.required" class="required" aria-hidden="true">
            *</span
          ></label
        >
        <component
          :is="field.type ? 'input' : 'textarea'"
          :id="field.id"
          :value="values[field.id]"
          class="input"
          :type="field.type"
          :rows="field.type ? undefined : 6"
          :placeholder="field.placeholder"
          :autocomplete="field.autocomplete"
          :required="field.required"
          :aria-invalid="!!errors[field.id]"
          :aria-describedby="errors[field.id] ? field.id + '-error' : undefined"
          @blur="values[field.id] && validate(field)"
          @input="onInput(field, $event)"
        />
        <p v-if="errors[field.id]" :id="field.id + '-error'" class="error">
          {{ errors[field.id] }}
        </p>
      </div>
      <button class="btn-primary btn-mailbox" type="submit">確認送出</button>
    </form>

    <img
      class="img-mailbox"
      src="../assets/images/01_homepage/sent_ message.png"
      alt=""
    />
  </div>
</template>
<script>
import SectionTitle from "./SectionTitle.vue";
import { inject } from "vue";
export default {
  components: { SectionTitle },
  data() {
    return {
      submitted: false,
      values: {
        "mail-name": "",
        "mail-email": "",
        "mail-phone": "",
        "mail-advice": "",
      },
      errors: {},
      fields: [
        {
          id: "mail-name",
          label: "姓名",
          type: "text",
          placeholder: "例：喵喵喵",
          autocomplete: "name",
          required: true,
        },
        {
          id: "mail-email",
          label: "Email",
          type: "email",
          placeholder: "例：meowmeow@meow.com",
          autocomplete: "email",
          required: true,
          pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Email 格式不正確，例：meowmeow@meow.com",
        },
        {
          id: "mail-phone",
          label: "手機",
          type: "tel",
          placeholder: "例：0912-345-678",
          autocomplete: "tel",
          pattern: /^09\d{2}-?\d{3}-?\d{3}$/,
          message: "手機格式不正確，例：0912-345-678",
        },
        {
          id: "mail-advice",
          label: "建議",
          placeholder: "例：我覺得某活動...",
          required: true,
        },
      ],
    };
  },
  methods: {
    onInput(field, event) {
      this.values[field.id] = event.target.value;
      if (this.errors[field.id]) this.validate(field);
    },
    validate(field) {
      const value = this.values[field.id].trim();
      let error = "";
      if (!value) {
        if (field.required) error = `請填寫${field.label}`;
      } else if (field.pattern && !field.pattern.test(value)) {
        error = field.message;
      }
      this.errors[field.id] = error;
      return !error;
    },
    async submit() {
      const invalid = this.fields.filter((field) => !this.validate(field));
      if (invalid.length) {
        document.getElementById(invalid[0].id).focus();
        return;
      }
      // 目前沒有後端；串接 API 時在這裡送出 this.values
      this.submitted = true;
      await this.$nextTick();
      this.$refs.result.focus();
    },
  },
  setup() {
    return { closeForm: inject("closeForm") };
  },
};
</script>
<style scoped>
.mailbox {
  position: relative;
  z-index: 0;
  max-width: 800px;
  margin: 0 auto;
}
.hint {
  margin-bottom: 16px;
  font-size: 16px;
}
.required {
  color: var(--color-coral);
}
.field {
  margin-bottom: 20px;
}
label {
  display: block;
  margin-bottom: 6px;
  color: #505050;
  font-size: 20px;
  font-weight: 600;
}
.input {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 52px;
  padding: 12px 16px;
  border: 1px solid #767676;
  border-radius: 12px;
  background-color: rgba(245, 245, 245, 0.92);
  color: #141414;
  font-family: inherit;
  font-size: 18px;
  line-height: 1.5;
}
textarea.input {
  resize: vertical;
}
.input::placeholder {
  color: #666;
  opacity: 1;
}
.input[aria-invalid="true"] {
  border: 2px solid var(--color-coral);
}
.error {
  margin-top: 6px;
  color: var(--color-coral);
  font-size: 16px;
}
.btn-mailbox {
  display: block;
  margin-left: auto;
}
.result {
  padding: 48px 0;
  font-size: 18px;
  line-height: 1.8;
  text-align: center;
}
.result:focus {
  outline: none;
}
.result-title {
  color: var(--color-coral);
  font-size: 28px;
  font-weight: 600;
}
.result .btn-primary {
  margin-top: 24px;
}
.img-mailbox {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: -1;
  width: min(500px, 100%);
  opacity: 0.25;
}
@media (max-width: 768px) {
  .btn-mailbox {
    width: 100%;
  }
}
</style>
