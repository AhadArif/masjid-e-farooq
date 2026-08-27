<script setup>
defineProps({
  label: String,
  title: String,
  light: Boolean,
});
</script>

<template>
  <div class="section-header" :class="{ light }">
    <p class="sec-label">{{ label }}</p>
    <h2 class="sec-title">{{ title }}</h2>
  </div>
</template>

<style scoped>
.section-header {
  display: flex;
  flex-direction: column;
}

.sec-label {
  margin-bottom: 6px;
  font-family: "Inter", sans-serif;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.2em;
  line-height: 1.2;
  text-transform: uppercase;
  color: #8b7a58;
}

.sec-title {
  margin: 0;
  font-family: "Cormorant Garamond", serif;
  font-size: 26px;
  font-weight: 500;
  color: var(--text);
  line-height: 1;
}

.section-header.light .sec-label {
  color: var(--gold);
}

.section-header.light .sec-title {
  color: var(--text-light);
}
</style>