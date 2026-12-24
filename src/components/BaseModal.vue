<template>
  <dialog
    ref="dialog"
    class="modal"
    :aria-label="label"
    @cancel.prevent="$emit('close')"
    @mousedown="pressedBackdrop = $event.target === dialog"
    @click.self="pressedBackdrop && $emit('close')"
  >
    <div class="modal-panel">
      <button
        type="button"
        class="modal-close"
        aria-label="關閉視窗"
        @click="$emit('close')"
      >
        <img src="../assets/images/01_homepage/exit.png" alt="" />
      </button>
      <div class="modal-body">
        <slot />
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

defineProps({ label: { type: String, required: true } });
defineEmits(["close"]);

const dialog = ref(null);
// 避免在輸入框內拖曳選字、於背景放開滑鼠時誤關視窗
const pressedBackdrop = ref(false);

// 原生 dialog 會處理焦點鎖定，並在關閉後將焦點還給開啟者
onMounted(() => {
  dialog.value.showModal();
  document.body.style.overflow = "hidden";
});
onBeforeUnmount(() => {
  dialog.value.close();
  document.body.style.overflow = "";
});
</script>

<style scoped>
.modal {
  width: min(1100px, calc(100% - 32px));
  max-width: none;
  max-height: 88vh;
  max-height: 88dvh;
  margin: auto;
  padding: 0;
  border: none;
  border-radius: 15px;
  background-color: #fff;
  color: var(--color-text);
  overflow: hidden;
}
.modal::backdrop {
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(20px);
}
.modal-panel {
  position: relative;
}
.modal-body {
  box-sizing: border-box;
  max-height: 88vh;
  max-height: 88dvh;
  padding: 32px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.modal-close {
  position: absolute;
  top: 12px;
  right: 20px;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: #fff;
  cursor: pointer;
}
.modal-close:hover {
  background-color: #eee;
}
.modal-close img {
  width: 22px;
  height: 22px;
}
@media (max-width: 768px) {
  .modal-body {
    padding: 24px 16px;
  }
}
</style>
