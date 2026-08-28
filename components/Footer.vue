<script setup>
const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Prayer Times", href: "/prayer-times" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/masjidefarooq/",
  },
  {
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029VbCWQmrF1YlbtRyNpw1Z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@masjidefarooq",
  },

  // Add more socials later if required:
  // {
  //   label: "Twitter",
  //   href: "YOUR_LINK_HERE",
  // },
];

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
</script>


<template>

  <footer id="contact">

    <!-- =====================================================
         BASMALA
         ===================================================== -->

    <p class="arabic basmala">
      بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
    </p>


    <!-- =====================================================
         FOOTER GRID
         ===================================================== -->

    <div class="footer-grid">


      <!-- ===================================================
           BRAND
           =================================================== -->

      <div class="footer-brand">

        <a
          href="#"
          class="footer-logo-link"
          aria-label="Back to top"
          @click.prevent="scrollToTop"
        >

          <img
            src="/Namefooter.png"
            alt="Masjid e Farooq"
            class="footer-logo"
          />

        </a>


        <p class="address">
          15 Robertson Road, Frazer Town<br />
          Bengaluru, Karnataka — 560005
        </p>

      </div>


      <!-- ===================================================
           NAVIGATE
           =================================================== -->

      <div class="footer-column">

        <b>
          Navigate
        </b>

        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
        >
          {{ link.label }}
        </a>

      </div>


      <!-- ===================================================
           CONNECT
           =================================================== -->

      <div class="footer-column">

        <b>
          Connect
        </b>


        <a
          v-for="social in socialLinks"
          :key="social.label"
          :href="social.href"
          target="_blank"
          rel="noopener noreferrer"
          class="social-link"
        >

          <!-- =================================================
               INSTAGRAM ICON
               ================================================= -->

          <svg
            v-if="social.label === 'Instagram'"
            class="social-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >

            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            />

            <circle
              cx="12"
              cy="12"
              r="4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            />

            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
            />

          </svg>


          <!-- =================================================
               WHATSAPP ICON
               ================================================= -->

          <svg
            v-if="social.label === 'WhatsApp'"
            class="social-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >

            <path
              d="M12 3.5a8.5 8.5 0 0 0-7.3 12.85L3.5 20.5l4.3-1.15A8.5 8.5 0 1 0 12 3.5Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />

            <path
              d="M8.7 8.4c.2-.35.45-.37.72-.37h.5c.18 0 .37.07.46.3l.6 1.45c.1.24.08.43-.08.62l-.48.58c-.13.16-.18.3-.08.5.38.78 1 1.4 1.78 1.78.2.1.34.05.5-.08l.58-.48c.19-.16.38-.18.62-.08l1.45.6c.23.09.3.28.3.46v.5c0 .27-.02.52-.37.72-.35.2-1.2.45-2.05.1-.85-.35-2.95-1.45-4.15-2.65-1.2-1.2-2.3-3.3-2.65-4.15-.35-.85-.1-1.7.1-2.05Z"
              fill="currentColor"
            />

          </svg>


          <!-- =================================================
               YOUTUBE ICON
               ================================================= -->

          <svg
            v-if="social.label === 'YouTube'"
            class="social-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >

            <rect
              x="2.5"
              y="5"
              width="19"
              height="14"
              rx="4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            />

            <path
              d="M10 9 L16 12 L10 15 Z"
              fill="currentColor"
            />

          </svg>


          <span>
            {{ social.label }}
          </span>

        </a>

      </div>

    </div>


    <!-- =====================================================
         FOOTER BOTTOM
         ===================================================== -->

    <div class="footer-bottom">

      <p class="copyright">
        © 2026 Masjid E Farooq · Fraser Town, Bengaluru
      </p>


      <p class="made-by">
        Made by

        <a
          href="https://abdulahadarif.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abdul Ahad Arif
        </a>
      </p>

    </div>

  </footer>

</template>


<style scoped>

/* =========================================================
   FOOTER
   ========================================================= */

footer {
  position: relative;

  z-index: 5;

  display: block;

  width: 100%;

  min-height: 300px;

  padding: 72px 32px 24px;

  background: var(--surface);

  border-top:
    1px solid
    rgba(255, 255, 255, 0.08);

  box-sizing: border-box;
}


/* =========================================================
   BASMALA
   ========================================================= */

.basmala {
  margin: 0 0 48px;

  text-align: center;

  color: var(--gold-muted);

  font-size: 20px;

  line-height: 1.5;
}


/* =========================================================
   FOOTER GRID
   ========================================================= */

.footer-grid {
  width: 100%;

  max-width: 1380px;

  margin-inline: auto;

  display: grid;

  grid-template-columns: 2fr 1fr 1fr;

  gap: 60px;
}


/* =========================================================
   BRAND
   ========================================================= */

.footer-brand {
  min-width: 0;
}


/* =========================================================
   LOGO LINK
   ========================================================= */

.footer-logo-link {
  display: inline-block;

  width: fit-content;

  text-decoration: none;

  outline: none;
}


/* =========================================================
   FOOTER LOGO
   ========================================================= */

.footer-logo {
  display: block;

  width: auto;

  height: 48px;

  max-width: 100%;

  object-fit: contain;

  object-position: left center;

  margin-bottom: 16px;

  opacity: 0.9;

  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}


/* =========================================================
   LOGO HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .footer-logo-link:hover .footer-logo {
    opacity: 1;

    transform: translateY(-2px);
  }

}


/* =========================================================
   ADDRESS
   ========================================================= */

.address {
  margin: 0;

  color:
    rgba(245, 239, 228, 0.65);

  font-size: 12px;

  line-height: 1.9;
}


/* =========================================================
   FOOTER COLUMNS
   ========================================================= */

.footer-column {
  min-width: 0;
}


/* =========================================================
   COLUMN HEADINGS
   ========================================================= */

.footer-column b {
  display: block;

  margin-bottom: 12px;

  color: var(--gold);

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.14em;

  line-height: 1.2;

  text-transform: uppercase;
}


/* =========================================================
   FOOTER LINKS
   ========================================================= */

.footer-column > a {
  display: block;

  width: fit-content;

  color:
    rgba(245, 239, 228, 0.65);

  font-size: 12px;

  line-height: 1.9;

  text-decoration: none;

  transition:
    color 0.25s ease,
    transform 0.25s ease;
}


/* =========================================================
   LINK HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .footer-column > a:hover {
    color: var(--gold);

    transform: translateX(4px);
  }

}


/* =========================================================
   SOCIAL LINKS
   ========================================================= */

.social-link {
  display: flex !important;

  align-items: center;

  gap: 9px;

  width: fit-content !important;
}


/* =========================================================
   SOCIAL ICONS
   ========================================================= */

.social-icon {
  width: 16px;

  height: 16px;

  flex-shrink: 0;

  color: currentColor;
}


/* =========================================================
   FOOTER BOTTOM
   ========================================================= */

.footer-bottom {
  width: 100%;

  max-width: 1380px;

  margin: 55px auto 0;

  padding-top: 18px;

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 30px;

  border-top:
    1px solid
    rgba(255, 255, 255, 0.08);
}


/* =========================================================
   COPYRIGHT
   ========================================================= */

.copyright {
  margin: 0;

  color:
    rgba(245, 239, 228, 0.4);

  font-size: 10px;

  line-height: 1.5;
}


/* =========================================================
   MADE BY
   ========================================================= */

.made-by {
  margin: 0;

  color:
    rgba(245, 239, 228, 0.45);

  font-size: 10px;

  line-height: 1.5;

  text-align: right;

  white-space: nowrap;
}


.made-by a {
  display: inline-flex;

  align-items: center;

  gap: 4px;

  color: var(--gold);

  text-decoration: none;

  transition:
    opacity 0.25s ease,
    color 0.25s ease;
}


/* External link arrow */

.made-by a::after {
  content: "↗";

  font-size: 11px;

  line-height: 1;

  transition:
    transform 0.25s ease;
}


/* Made-by hover */

@media (hover: hover) and (pointer: fine) {

  .made-by a:hover {
    color: var(--gold);

    opacity: 0.8;
  }

  .made-by a:hover::after {
    transform:
      translate(2px, -2px);
  }

}


/* =========================================================
   FOCUS
   ========================================================= */

.footer-logo-link:focus-visible,
.footer-column a:focus-visible,
.made-by a:focus-visible {
  outline:
    1px solid
    var(--gold);

  outline-offset: 4px;
}


/* =========================================================
   MOBILE FOOTER
   ========================================================= */

@media (max-width: 767px) {

  footer {
    position: relative !important;

    display: block !important;

    width: 100% !important;

    min-height: 420px;

    margin: 0;

    padding:
      56px 20px 28px !important;

    overflow: visible;

    visibility: visible !important;

    opacity: 1 !important;

    box-sizing: border-box;
  }


  /* -----------------------------------------
     BASMALA
     ----------------------------------------- */

  .basmala {
    margin-bottom: 40px;

    font-size: 18px;
  }


  /* -----------------------------------------
     GRID
     ----------------------------------------- */

  .footer-grid {
    display: grid !important;

    grid-template-columns: 1fr !important;

    width: 100% !important;

    gap: 34px;
  }


  /* -----------------------------------------
     COLUMNS
     ----------------------------------------- */

  .footer-brand,
  .footer-column {
    display: block !important;

    width: 100% !important;

    min-width: 0;

    visibility: visible !important;

    opacity: 1 !important;
  }


  /* -----------------------------------------
     LOGO
     ----------------------------------------- */

  .footer-logo-link {
    display: inline-block !important;
  }


  .footer-logo {
    display: block !important;

    height: 40px !important;

    width: auto !important;

    max-width: 100%;
  }


  /* -----------------------------------------
     ADDRESS
     ----------------------------------------- */

  .address {
    display: block !important;

    width: 100%;

    font-size: 12px;

    line-height: 1.8;
  }


  /* -----------------------------------------
     HEADINGS
     ----------------------------------------- */

  .footer-column b {
    display: block !important;

    margin-bottom: 12px;
  }


  /* -----------------------------------------
     LINKS
     ----------------------------------------- */

  .footer-column > a {
    display: flex !important;

    visibility: visible !important;

    opacity: 1 !important;
  }


  /* -----------------------------------------
     FOOTER BOTTOM
     ----------------------------------------- */

  .footer-bottom {
    display: flex !important;

    width: 100% !important;

    margin:
      38px auto 0 !important;

    padding-top: 18px;

    flex-direction: column;

    align-items: center;

    justify-content: center;

    gap: 10px;

    text-align: center;

    visibility: visible !important;

    opacity: 1 !important;

    box-sizing: border-box;
  }


  .copyright {
    display: block !important;

    width: 100%;

    margin: 0;

    text-align: center;

    font-size: 9px;
  }


  .made-by {
    display: block !important;

    width: 100%;

    margin: 0;

    text-align: center;

    font-size: 10px;
  }

}

</style>