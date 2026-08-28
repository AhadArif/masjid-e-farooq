<script setup>
defineProps({
  side: {
    type: String,
    default: "left",
  },
});
</script>

<template>
  <aside
    class="fluted-panel"
    :class="side"
    aria-hidden="true"
  >
    <span
      v-for="n in 10"
      :key="n"
      :class="n % 2 ? 'raised' : 'groove'"
    />
  </aside>
</template>

<style scoped>
/* =========================================================
   FLUTED PANEL
   ========================================================= */

.fluted-panel {
  position: absolute;

  inset: 0 auto 0 0;

  width: 52px;

  display: grid;

  grid-template-columns:
    repeat(10, 1fr);

  z-index: 1;

  pointer-events: none;
}


/* =========================================================
   RIGHT PANEL
   ========================================================= */

.fluted-panel.right {
  left: auto;

  right: 0;
}


/* =========================================================
   RAISED FLUTES
   ========================================================= */

.raised {
  background:
    linear-gradient(
      90deg,
      #c8c1ae,
      #d8d2c0,
      #dedacc,
      #d0cabc,
      #c4bca8
    );
}


/* =========================================================
   GROOVES
   ========================================================= */

.groove {
  background:
    linear-gradient(
      90deg,
      #a2998a,
      #aba296,
      #b0a99c,
      #a8a090,
      #9e968a
    );
}


/* =========================================================
   MOBILE
   ========================================================= */

@media (max-width: 767px) {

  .fluted-panel {
    display: none;
  }

}
</style>