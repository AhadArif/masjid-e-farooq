<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { useRoute } from "vue-router";

const open = ref(false);
const scrolled = ref(false);
const route = useRoute();

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Prayer Times", href: "/prayer-time" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

/* Active tab: exact match for home, startsWith for all other routes */
const isActive = (href) => {
  if (href === "/") return route.path === "/";
  return route.path.startsWith(href);
};

const checkScroll = () => {
  scrolled.value = window.scrollY > 60;
};

const closeMenu = () => {
  open.value = false;
};

onMounted(() => {
  checkScroll();

  window.addEventListener("scroll", checkScroll, {
    passive: true,
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", checkScroll);
});
</script>


<template>

  <header
    class="nav"
    :class="{ scrolled }"
  >

    <!-- =====================================================
         LOGO
         ===================================================== -->

    <a
      href="/"
      class="brand"
      aria-label="Masjid E Farooq, Frazer Town"
      @click="closeMenu"
    >

      <img
        src="/image.png"
        alt="Masjid E Farooq"
      />

    </a>


    <!-- =====================================================
         DESKTOP NAVIGATION
         ===================================================== -->

    <nav
      class="desktop-links"
      aria-label="Main navigation"
    >

      <a
        v-for="link in links"
        :key="link.label"
        :href="link.href"
        :class="{ active: isActive(link.href) }"
      >
        {{ link.label }}
      </a>

    </nav>


    <!-- =====================================================
         DESKTOP DONATE
         ===================================================== -->

    <a
      class="donate desktop-donate"
      href="#donate"
    >
      Donate
    </a>


    <!-- =====================================================
         MOBILE MENU BUTTON
         ===================================================== -->

    <button
      class="menu-button"
      type="button"
      aria-label="Toggle navigation menu"
      :aria-expanded="open"
      @click="open = !open"
    >

      <span></span>
      <span></span>
      <span></span>

    </button>


    <!-- =====================================================
         MOBILE NAVIGATION
         ===================================================== -->

    <Transition name="menu">

      <nav
        v-if="open"
        class="mobile-menu"
        aria-label="Mobile navigation"
      >

        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>


        <a
          class="donate"
          href="#donate"
          @click="closeMenu"
        >
          Donate
        </a>

      </nav>

    </Transition>

  </header>

</template>


<style scoped>

/* =========================================================
   NAVBAR
   ========================================================= */

.nav {
  position: fixed;

  inset: 0 0 auto;

  z-index: 100;

  height: 74px;

  display: flex;

  align-items: center;

  padding: 0 5.5vw;

  background:
    rgba(235, 226, 207, 0.98);

  border-bottom:
    1px solid
    rgba(120, 92, 48, 0.14);

  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    backdrop-filter 0.3s ease;
}


/* =========================================================
   SCROLLED STATE
   ========================================================= */

.nav.scrolled {
  background:
    rgba(20, 18, 14, 0.94);

  border-bottom-color:
    rgba(184, 131, 42, 0.25);

  backdrop-filter: blur(14px);

  -webkit-backdrop-filter: blur(14px);

  box-shadow:
    0 8px 30px
    rgba(0, 0, 0, 0.12);
}


/* =========================================================
   LOGO
   ========================================================= */

.brand {
  height: 60px;

  display: flex;

  align-items: center;

  flex-shrink: 0;

  text-decoration: none;
}


.brand img {
  display: block;

  width: auto;

  height: 66px;

  max-width: 135px;

  object-fit: contain;
}


/* =========================================================
   DESKTOP NAVIGATION
   ========================================================= */

.desktop-links {
  display: flex;

  align-items: center;

  gap: 30px;

  margin-inline: auto;
}


.desktop-links a {
  position: relative;

  color:
    rgba(45, 40, 32, 0.72);

  font-family: "Inter", sans-serif;

  font-size: 10px;

  font-weight: 500;

  letter-spacing: 0.12em;

  line-height: 1;

  text-transform: uppercase;

  text-decoration: none;

  transition:
    color 0.25s ease,
    opacity 0.25s ease;
}


/* =========================================================
   GOLD UNDERLINE
   ========================================================= */

.desktop-links a::after {
  content: "";

  position: absolute;

  left: 50%;

  bottom: -9px;

  width: 0;

  height: 1px;

  background: var(--gold);

  transform: translateX(-50%);

  transition:
    width 0.25s ease;
}


/* =========================================================
   ACTIVE HOME
   ========================================================= */

.desktop-links a.active {
  color: #17140f;
}


.desktop-links a.active::after {
  width: 18px;
}


/* =========================================================
   SCROLLED NAVIGATION
   ========================================================= */

.nav.scrolled .desktop-links a {
  color:
    rgba(245, 239, 228, 0.68);
}


.nav.scrolled .desktop-links a.active {
  color: var(--gold);
}


/* =========================================================
   DESKTOP HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .desktop-links a:hover {
    color: var(--gold);
  }


  .desktop-links a:hover::after {
    width: 18px;
  }

}


/* =========================================================
   DONATE
   ========================================================= */

.donate {
  display: inline-flex;

  align-items: center;

  justify-content: center;

  min-width: 96px;

  padding: 10px 20px;

  border-radius: 10px;

  background: #17140f;

  color: var(--gold) !important;

  font-family: "Inter", sans-serif;

  font-size: 10px;

  font-weight: 500;

  letter-spacing: 0.14em;

  line-height: 1;

  text-transform: uppercase;

  text-decoration: none;

  white-space: nowrap;

  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}


/* =========================================================
   SCROLLED DONATE
   ========================================================= */

.nav.scrolled .donate {
  background: #181512;

  color: var(--gold) !important;
}


/* =========================================================
   DONATE HOVER — FIXED
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .nav .donate:hover {
    background: var(--gold);

    color: #17140f !important;

    transform: translateY(-1px);
  }

}


/* =========================================================
   MOBILE BUTTON
   ========================================================= */

.menu-button {
  display: none;

  width: 34px;

  height: 34px;

  margin-left: auto;

  padding: 6px;

  border: 0;

  outline: none;

  background: transparent;

  cursor: pointer;
}


.menu-button span {
  display: block;

  width: 20px;

  height: 1px;

  margin: 5px auto;

  background: #17140f;

  transition:
    background 0.25s ease;
}


.nav.scrolled .menu-button span {
  background: #f5efe4;
}


/* =========================================================
   MOBILE MENU
   ========================================================= */

.mobile-menu {
  display: none;
}


/* =========================================================
   MOBILE
   ========================================================= */

@media (max-width: 767px) {

  .nav {
    height: 60px;

    padding: 0 16px;
  }


  /* -----------------------------------------
     CENTER MOBILE LOGO
     ----------------------------------------- */

  .brand {
    position: absolute;

    left: 50%;

    transform:
      translateX(-50%);

    height: 52px;
  }


  .brand img {
    height: 54px;

    max-width: 115px;
  }


  /* -----------------------------------------
     HIDE DESKTOP NAV
     ----------------------------------------- */

  .desktop-links,
  .desktop-donate {
    display: none;
  }


  /* -----------------------------------------
     SHOW HAMBURGER
     ----------------------------------------- */

  .menu-button {
    display: block;
  }


  /* -----------------------------------------
     MOBILE DROPDOWN
     ----------------------------------------- */

  .mobile-menu {
    position: absolute;

    top: 59px;

    left: 0;

    right: 0;

    display: flex;

    flex-direction: column;

    gap: 0;

    padding: 18px 22px 24px;

    background:
      rgba(235, 226, 207, 0.98);

    border-top:
      1px solid
      rgba(120, 92, 48, 0.14);

    border-bottom:
      1px solid
      rgba(120, 92, 48, 0.16);

    box-shadow:
      0 18px 40px
      rgba(0, 0, 0, 0.12);

    backdrop-filter: blur(14px);

    -webkit-backdrop-filter: blur(14px);
  }


  /* -----------------------------------------
     DARK MOBILE MENU AFTER SCROLL
     ----------------------------------------- */

  .nav.scrolled .mobile-menu {
    background:
      rgba(20, 18, 14, 0.98);

    border-top-color:
      rgba(184, 131, 42, 0.25);

    border-bottom-color:
      rgba(184, 131, 42, 0.2);
  }


  /* -----------------------------------------
     MOBILE LINKS
     ----------------------------------------- */

  .mobile-menu > a:not(.donate) {
    padding: 13px 2px;

    color: #2b261e;

    font-family:
      "Cormorant Garamond",
      serif;

    font-size: 23px;

    font-weight: 500;

    text-decoration: none;

    border-bottom:
      1px solid
      rgba(120, 92, 48, 0.1);
  }


  .nav.scrolled
  .mobile-menu > a:not(.donate) {
    color: #f5efe4;

    border-bottom-color:
      rgba(255, 255, 255, 0.07);
  }


  /* -----------------------------------------
     MOBILE DONATE
     ----------------------------------------- */

  .mobile-menu .donate {
    width: 100%;

    margin-top: 18px;

    padding: 12px 20px;
  }


  /* -----------------------------------------
     MOBILE MENU TRANSITION
     ----------------------------------------- */

  .menu-enter-active,
  .menu-leave-active {
    transition:
      opacity 0.25s ease,
      transform 0.25s ease;
  }


  .menu-enter-from,
  .menu-leave-to {
    opacity: 0;

    transform:
      translateY(-12px);
  }

}


/* =========================================================
   ACCESSIBILITY
   ========================================================= */

.donate:focus-visible {
  outline:
    2px solid var(--gold);

  outline-offset: 3px;
}

</style>