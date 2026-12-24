<template>
  <h2 class="section-title" :class="{ show, small }">
    <svg class="ears" viewBox="0 0 120 34" aria-hidden="true">
      <path d="M6 34 L12 5 Q14 1 18 4 L46 34 Z" />
      <path d="M114 34 L108 5 Q106 1 102 4 L74 34 Z" />
      <path class="inner" d="M15 34 L18 15 L35 34 Z" />
      <path class="inner" d="M105 34 L102 15 L85 34 Z" />
    </svg>
    <span class="label"><slot /></span>
  </h2>
</template>

<script setup>
defineProps({
  // 進入畫面時設為 true，播放彈出動畫
  show: { type: Boolean, default: true },
  small: { type: Boolean, default: false },
});
</script>

<style scoped>
/* 薩卡的貓耳標籤：與「關於薩卡」卡片使用相同的粗線條 */
.section-title {
  --ink: #333;
  position: relative;
  display: block;
  width: fit-content;
  margin: 30px 8px 8px 0;
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.3;
  opacity: 0;
}
.section-title.show {
  opacity: 1;
  animation: title-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.label {
  position: relative;
  display: block;
  padding: 6px 28px 8px;
  border: 4px solid var(--ink);
  border-radius: 18px;
  background-color: var(--color-yellow);
  box-shadow: 6px 6px 0 var(--color-blue);
  color: var(--ink);
  font-weight: 700;
  letter-spacing: 0.08em;
  white-space: nowrap;
}
.ears {
  position: absolute;
  bottom: calc(100% - 6px);
  left: 50%;
  width: 3em;
  transform: translateX(-50%);
}
.ears path {
  fill: var(--ink);
}
.ears .inner {
  fill: #fcb1c9;
}
.small {
  margin: 20px auto 24px;
  font-size: clamp(22px, 3vw, 30px);
}
.small .label {
  padding: 4px 22px 6px;
  border-width: 3px;
  border-radius: 14px;
  box-shadow: 4px 4px 0 var(--color-blue);
}

@keyframes title-pop {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.85);
  }
}
@media (max-width: 768px) {
  .label {
    padding: 4px 20px 6px;
    border-width: 3px;
    box-shadow: 4px 4px 0 var(--color-blue);
  }
}
</style>
