<script setup>
defineProps({ side: { type: String, default: "left" } });
</script>

<template>
  <aside class="fluted-panel" :class="side" aria-hidden="true">
    <span v-for="n in 10" :key="n" :class="n % 2 ? 'raised' : 'groove'" />
    <i class="marble-band" />
  </aside>
</template>

<style scoped>
.fluted-panel {
  position: absolute;
  inset: 0 auto 0 0;
  width: 52px;
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  z-index: 1;
  pointer-events: none;
}
.fluted-panel.right {
  left: auto;
  right: 0;
}
.raised {
  background: linear-gradient(
    90deg,
    #c8c1ae,
    #d8d2c0,
    #dedacc,
    #d0cabc,
    #c4bca8
  );
}
.groove {
  background: linear-gradient(
    90deg,
    #a2998a,
    #aba296,
    #b0a99c,
    #a8a090,
    #9e968a
  );
}
.marble-band {
  position: absolute;
  top: 42%;
  left: 0;
  width: 100%;
  height: 14px;
  background:
    repeating-linear-gradient(
      72deg,
      transparent 0 7px,
      rgba(255, 255, 255, 0.04) 7px 8px
    ),
    linear-gradient(180deg, #2a2420, #1a1612, #262220);
}
@media (max-width: 767px) {
  .fluted-panel {
    display: none;
  }
}
</style>
