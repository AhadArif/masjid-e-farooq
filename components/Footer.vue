<script setup>
const navLinks = ['Home', 'About', 'Prayer Times', 'Events', 'Donate', 'Contact']
const socialLinks = ['Instagram', 'YouTube', 'WhatsApp', 'Facebook']
</script>

<template>
  <footer id="contact">

    <p class="arabic basmala">
      بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
    </p>

    <div class="footer-grid">

      <div>
        <img
          src="/Namefooter.png"
          alt="Masjid e Farooq"
          class="footer-logo"
        />
        <p>
          15 Robertson Road, Frazer Town<br />
          Bengaluru, Karnataka — 560005
        </p>
      </div>

      <div>
        <b>Navigate</b>
        <a v-for="l in navLinks" :key="l" href="#">{{ l }}</a>
      </div>

      <div>
        <b>Connect</b>
        <a v-for="l in socialLinks" :key="l" href="#">{{ l }}</a>
      </div>

    </div>

    <p class="copyright">
      © 2026 Masjid E Farooq · Fraser Town, Bengaluru
    </p>

  </footer>
</template>

<style scoped>
footer {
  padding: 72px 32px 24px;
  background: var(--surface);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.basmala {
  margin-bottom: 48px;
  text-align: center;
  color: var(--gold-muted);
  font-size: 20px;
}

.footer-grid {
  max-width: 1380px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 60px;
}

.footer-logo {
  display: block;
  height: 48px;
  width: auto;
  object-fit: contain;
  object-position: left center;
  margin-bottom: 16px;
  opacity: 0.9;
}

.footer-grid p,
.footer-grid a {
  color: rgba(245, 239, 228, 0.65);
  font-size: 12px;
  line-height: 1.9;
}

.footer-grid b {
  display: block;
  margin-bottom: 12px;
  color: var(--gold);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.footer-grid a {
  display: block;
  transition: color 0.25s ease, transform 0.25s ease;
}

.copyright {
  max-width: 1380px;
  margin: 55px auto 0;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  color: rgba(245, 239, 228, 0.4);
  font-size: 10px;
}

@media (hover: hover) and (pointer: fine) {
  .footer-grid a:hover {
    color: var(--gold);
    transform: translateX(4px);
  }
}

@media (max-width: 767px) {
  footer {
    padding: 56px 20px 20px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .footer-logo {
    height: 40px;
  }

  .copyright {
    margin-top: 38px;
  }
}
</style>