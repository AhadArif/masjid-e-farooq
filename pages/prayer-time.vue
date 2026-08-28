<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({
  title: "Prayer Times — Masjid E Farooq, Frazer Town",
  description:
    "Daily Salah timings at Masjid E Farooq, Frazer Town, Bengaluru. View Fajr, Dhuhr, Asr, Maghrib, and Isha prayer times.",
  ogTitle: "Prayer Times — Masjid E Farooq",
  ogDescription:
    "Fajr, Dhuhr, Asr, Maghrib, and Isha timings at Masjid E Farooq, Frazer Town, Bengaluru.",
  ogUrl: "https://masjidefarooq.com/prayer-time",
  ogType: "website",
  ogImage: "https://masjidefarooq.com/image.png",
  ogLocale: "en_IN",
  ogSiteName: "Masjid E Farooq",
  twitterCard: "summary_large_image",
  twitterTitle: "Prayer Times — Masjid E Farooq",
  twitterDescription:
    "Daily Salah timings at Masjid E Farooq, Frazer Town, Bengaluru.",
  twitterImage: "https://masjidefarooq.com/image.png",
});

useHead({
  link: [{ rel: "canonical", href: "https://masjidefarooq.com/prayer-time" }],
});


/* =========================================================
   PRAYER TIMES
   ========================================================= */

const prayers = [
  ["Fajr", "5:02", "AM"],
  ["Sunrise", "6:18", "AM"],
  ["Dhuhr", "12:28", "PM"],
  ["Asr", "3:45", "PM"],
  ["Maghrib", "6:32", "PM"],
  ["Isha", "7:48", "PM"],
];

const activePrayer = ref("Isha");

let prayerTimerId = null;


/* =========================================================
   PRAYER HELPERS
   ========================================================= */

const prayerToMinutes = ([, time, period]) => {
  const [hours, minutes] = time.split(":").map(Number);

  let hour = hours;

  if (period === "PM" && hour !== 12) {
    hour += 12;
  }

  if (period === "AM" && hour === 12) {
    hour = 0;
  }

  return hour * 60 + minutes;
};


const updateActivePrayer = () => {
  const now = new Date();

  const currentMinutes =
    now.getHours() * 60 +
    now.getMinutes();

  const salahPrayers = prayers.filter(
    ([name]) => name !== "Sunrise"
  );

  let active =
    salahPrayers[salahPrayers.length - 1][0];

  for (const prayer of salahPrayers) {
    if (
      currentMinutes >=
      prayerToMinutes(prayer)
    ) {
      active = prayer[0];
    }
  }

  activePrayer.value = active;
};


/* =========================================================
   TODAY
   ========================================================= */

const today = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());


/* =========================================================
   LIFECYCLE
   ========================================================= */

onMounted(() => {
  updateActivePrayer();

  prayerTimerId =
    window.setInterval(
      updateActivePrayer,
      30 * 1000
    );
});


onBeforeUnmount(() => {
  if (prayerTimerId) {
    window.clearInterval(prayerTimerId);
    prayerTimerId = null;
  }
});
</script>


<template>

  <main class="prayer-page">


    <!-- =====================================================
         PAGE HERO
         ===================================================== -->

    <section class="prayer-hero section-shell">

      <FlutedPanel side="left" />
      <FlutedPanel side="right" />

      <div class="content">

        <div class="hero-heading">

          <span class="hero-eyebrow">
            Masjid E Farooq · Fraser Town
          </span>

          <h1>
            Prayer Times
          </h1>

          <p>
            The five daily prayers are the rhythm
            of the masjid. Find today's timings,
            Jumu'ah schedule and prayer information below.
          </p>

        </div>

      </div>

    </section>


    <!-- =====================================================
         TODAY'S PRAYER TIMES
         ===================================================== -->

    <section class="prayer-section section-shell">

      <div class="content">

        <div class="header-row">

          <SectionHeader
            label="Today's Salah"
            title="Today's Prayer Times"
          />

          <div class="date">

            <span>
              {{ today }}
            </span>

            <b>
              CMS
            </b>

          </div>

        </div>


        <div class="section-lead">

          <p>
            Please check the timings before coming
            to the masjid. The active prayer is
            highlighted automatically.
          </p>

        </div>


        <!-- =================================================
             PRAYER GRID
             ================================================= -->

        <div class="prayer-grid">

          <article
            v-for="(p, index) in prayers"
            :key="p[0]"
            class="prayer"
            :class="{
              active: p[0] === activePrayer
            }"
            :aria-current="
              p[0] === activePrayer
                ? 'time'
                : undefined
            "
          >

            <div class="prayer-top">

              <span class="prayer-index">
                {{ String(index + 1).padStart(2, "0") }}
              </span>

              <p>
                {{ p[0] }}
              </p>

            </div>


            <strong>

              {{ p[1] }}

              <small>
                {{ p[2] }}
              </small>

            </strong>


            <span
              v-if="p[0] === activePrayer"
              class="prayer-now"
            >

              <span class="prayer-now-dot" />

              LIVE

            </span>


            <span class="prayer-accent" />

          </article>

        </div>


        <!-- =================================================
             IMPORTANT NOTE
             ================================================= -->

        <div class="timing-note">

          <div class="timing-note-mark">
            i
          </div>

          <div>

            <strong>
              Please note
            </strong>

            <p>
              Prayer timings may change according
              to the season and official masjid schedule.
              Please refer to the latest announcement
              or masjid display for any special changes.
            </p>

          </div>

        </div>

      </div>

    </section>


    <!-- =====================================================
         JUMU'AH
         ===================================================== -->

    <section class="jummah-section section-shell">

      <FlutedPanel side="left" />
      <FlutedPanel side="right" />

      <div class="content">

        <div class="jummah-heading">

          <SectionHeader
            light
            label="Every Friday"
            title="Jumu'ah"
          />

          <p>
            Make time for Jumu'ah and arrive early
            so you can settle comfortably before
            the Khutbah begins.
          </p>

        </div>


        <div class="jummah-card">

          <div class="jummah-card-number">
            01
          </div>


          <div class="jummah-main">

            <span class="jummah-label">
              Friday Prayer
            </span>

            <h2>
              Jumu'ah Salah
            </h2>

            <p>
              Every Friday at Masjid E Farooq.
            </p>

          </div>


          <div class="jummah-times">

            <div>

              <span>
                Khutbah
              </span>

              <strong>
                1:00 PM
              </strong>

            </div>


            <div class="jummah-divider" />


            <div>

              <span>
                Salah
              </span>

              <strong>
                1:15 PM
              </strong>

            </div>

          </div>


          <span class="jummah-card-accent" />

        </div>

      </div>

    </section>


    <!-- =====================================================
         PRAYER GUIDANCE
         ===================================================== -->

    <section class="guidance section-shell">

      <div class="content">

        <div class="header-row">

          <SectionHeader
            label="At The Masjid"
            title="Before You Pray"
          />

        </div>


        <div class="guidance-grid">


          <!-- CARD 01 -->

          <article class="guidance-card">

            <span class="guidance-number">
              01
            </span>

            <span class="guidance-icon">
              ﷽
            </span>

            <h3>
              Arrive Early
            </h3>

            <p>
              Give yourself enough time to enter
              the masjid, make Wudu and join the
              congregation without rushing.
            </p>

          </article>


          <!-- CARD 02 -->

          <article class="guidance-card">

            <span class="guidance-number">
              02
            </span>

            <span class="guidance-icon">
              ٢
            </span>

            <h3>
              Observe Adab
            </h3>

            <p>
              Keep the masjid peaceful and maintain
              consideration for those preparing
              for Salah and those already praying.
            </p>

          </article>


          <!-- CARD 03 -->

          <article class="guidance-card">

            <span class="guidance-number">
              03
            </span>

            <span class="guidance-icon">
              ٣
            </span>

            <h3>
              Join The Jama'at
            </h3>

            <p>
              Stand together with the congregation
              and follow the Imam throughout
              the prayer.
            </p>

          </article>


          <!-- CARD 04 -->

          <article class="guidance-card">

            <span class="guidance-number">
              04
            </span>

            <span class="guidance-icon">
              ٤
            </span>

            <h3>
              Keep It Peaceful
            </h3>

            <p>
              Please keep phones silent and help
              preserve the calm atmosphere of
              the masjid.
            </p>

          </article>


        </div>

      </div>

    </section>


    <!-- =====================================================
         CLOSING
         ===================================================== -->

    <section class="prayer-closing section-shell">

      <div class="content">

        <div class="closing-inner">

          <p class="arabic closing-basmala">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
          </p>

          <h2>
            May Allah accept
            our Salah.
          </h2>

          <p>
            May every prayer be a source of
            peace, guidance and closeness
            to Allah ﷻ.
          </p>

        </div>

      </div>

    </section>


  </main>

</template>


<style scoped>

/* =========================================================
   SHARED
   ========================================================= */

.prayer-page {
  background: var(--bg);
  color: var(--text);
}


.content {
  width:
    min(1380px, calc(100% - 96px));

  margin-inline: auto;

  position: relative;

  z-index: 2;
}


.section-shell {
  position: relative;
}


.header-row {
  display: flex;

  align-items: flex-end;

  justify-content: space-between;

  gap: 30px;

  margin-bottom: 34px;
}


.date {
  display: flex;

  align-items: center;

  gap: 10px;

  color: var(--text-muted);

  font-size: 11px;
}


.date b {
  padding: 6px 9px;

  border-radius: 999px;

  border:
    1px solid
    rgba(184, 131, 42, 0.28);

  background:
    var(--gold-dim);

  color: var(--gold);

  font-size: 9px;

  letter-spacing: 0.14em;
}


.section-lead {
  max-width: 580px;

  margin-bottom: 32px;
}


.section-lead p {
  color: var(--text-muted);

  font-size: 14px;

  line-height: 1.8;
}


/* =========================================================
   PAGE HERO
   ========================================================= */

.prayer-hero {
  min-height: 470px;

  display: flex;

  align-items: center;

  padding:
    150px 0 100px;

  background:
    radial-gradient(
      circle at 50% 0%,
      rgba(184, 131, 42, 0.14),
      transparent 42%
    ),
    var(--surface);

  color: var(--text-light);

  overflow: hidden;
}


.hero-heading {
  max-width: 820px;

  padding-left: 30px;

  border-left:
    2px solid
    var(--gold);
}


.hero-eyebrow {
  display: block;

  margin-bottom: 22px;

  color: var(--gold);

  font-family: "Inter", sans-serif;

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.2em;

  text-transform: uppercase;
}


.hero-heading h1 {
  font-size:
    clamp(58px, 8vw, 105px);

  line-height: 0.9;

  color: var(--text-light);

  margin: 0;
}


.hero-heading p {
  max-width: 620px;

  margin-top: 30px;

  color:
    rgba(245, 239, 228, 0.62);

  font-size: 15px;

  line-height: 1.9;
}


/* =========================================================
   PRAYER SECTION
   ========================================================= */

.prayer-section {
  padding:
    105px 0;

  background:
    radial-gradient(
      circle at 80% 0%,
      rgba(184, 131, 42, 0.08),
      transparent 30%
    ),
    var(--bg-alt);
}


/* =========================================================
   PRAYER GRID
   ========================================================= */

.prayer-grid {
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 18px;
}


.prayer {
  position: relative;

  min-height: 260px;

  display: flex;

  flex-direction: column;

  padding: 26px;

  overflow: hidden;

  background: var(--surface);

  border:
    1px solid
    rgba(184, 131, 42, 0.16);

  border-radius:
    var(--radius-lg);

  color: var(--text-light);

  box-shadow:
    0 8px 30px
    rgba(40, 32, 22, 0.08);

  transition:
    transform 0.45s
      cubic-bezier(.22, 1, .36, 1),
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    background 0.35s ease;
}


.prayer-top {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 12px;
}


.prayer-index {
  color:
    rgba(245, 239, 228, 0.32);

  font-family: "Inter", sans-serif;

  font-size: 9px;

  letter-spacing: 0.12em;
}


.prayer p {
  color: var(--text-light);

  font-family: "Inter", sans-serif;

  font-size: 10px;

  font-weight: 600;

  letter-spacing: 0.12em;

  text-transform: uppercase;
}


.prayer strong {
  flex: 1;

  display: flex;

  align-items: center;

  justify-content: center;

  flex-direction: column;

  color: #ffffff;

  font-family: "Inter", sans-serif;

  font-size:
    clamp(42px, 5vw, 62px);

  font-weight: 400;

  line-height: 1;

  text-align: center;
}


.prayer small {
  display: block;

  margin-top: 10px;

  color:
    rgba(255, 255, 255, 0.62);

  font-family: "Inter", sans-serif;

  font-size: 9px;

  font-weight: 500;

  letter-spacing: 0.16em;

  line-height: 1;
}


.prayer.active {
  background:
    linear-gradient(
      145deg,
      rgba(184, 131, 42, 0.18),
      rgba(26, 22, 18, 0.98)
    );

  border-color:
    rgba(210, 164, 79, 0.95);

  border-width: 1.5px;

  box-shadow:
    0 16px 45px
      rgba(184, 131, 42, 0.18),
    0 0 0 1px
      rgba(210, 164, 79, 0.12),
    inset 0 1px 0
      rgba(255, 255, 255, 0.08);
}


.prayer.active .prayer-index {
  color:
    rgba(210, 164, 79, 0.7);
}


/* =========================================================
   LIVE BADGE
   ========================================================= */

.prayer-now {
  display: inline-flex;

  align-items: center;

  gap: 6px;

  position: absolute;

  top: 18px;

  left: 50%;

  transform:
    translateX(-50%);

  padding:
    5px 10px 5px 8px;

  border-radius: 999px;

  background:
    rgba(245, 239, 228, 0.96);

  color:
    rgba(20, 18, 14, 0.88);

  font-family: "Inter", sans-serif;

  font-size: 8px;

  font-weight: 700;

  letter-spacing: 0.18em;

  white-space: nowrap;

  box-shadow:
    0 2px 10px
      rgba(0, 0, 0, 0.22);
}


.prayer-now-dot {
  display: block;

  width: 6px;
  height: 6px;

  flex-shrink: 0;

  border-radius: 50%;

  background:
    var(--gold);

  box-shadow:
    0 0 0 3px
      rgba(184, 131, 42, 0.22),
    0 0 8px 2px
      rgba(184, 131, 42, 0.45);

  animation:
    live-pulse
    1.8s
    ease-in-out
    infinite;
}


@keyframes live-pulse {

  0%,
  100% {
    box-shadow:
      0 0 0 3px
        rgba(184, 131, 42, 0.22),
      0 0 8px 2px
        rgba(184, 131, 42, 0.45);
  }

  50% {
    box-shadow:
      0 0 0 5px
        rgba(184, 131, 42, 0.14),
      0 0 14px 4px
        rgba(184, 131, 42, 0.55);
  }

}


/* =========================================================
   GOLD ACCENT
   ========================================================= */

.prayer-accent {
  position: absolute;

  left: 0;
  bottom: 0;

  width: 0;
  height: 3px;

  background: var(--gold);

  transition:
    width 0.45s ease;
}


.prayer.active .prayer-accent {
  width: 100%;
}


/* =========================================================
   TIMING NOTE
   ========================================================= */

.timing-note {
  display: flex;

  align-items: flex-start;

  gap: 16px;

  margin-top: 24px;

  padding:
    20px 22px;

  background:
    rgba(184, 131, 42, 0.06);

  border:
    1px solid
    rgba(184, 131, 42, 0.18);

  border-radius:
    var(--radius-md);
}


.timing-note-mark {
  width: 24px;
  height: 24px;

  flex-shrink: 0;

  display: grid;

  place-items: center;

  border:
    1px solid
    rgba(184, 131, 42, 0.5);

  border-radius: 50%;

  color: var(--gold);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size: 16px;
}


.timing-note strong {
  display: block;

  margin-bottom: 5px;

  color: var(--text);

  font-size: 10px;

  font-weight: 700;

  letter-spacing: 0.12em;

  text-transform: uppercase;
}


.timing-note p {
  color: var(--text-muted);

  font-size: 12px;

  line-height: 1.7;
}


/* =========================================================
   JUMU'AH SECTION
   ========================================================= */

.jummah-section {
  padding:
    110px 0;

  background: var(--surface);

  color: var(--text-light);
}


.jummah-heading {
  display: grid;

  grid-template-columns:
    1fr 0.7fr;

  gap: 60px;

  align-items: end;

  margin-bottom: 42px;
}


.jummah-heading p {
  max-width: 420px;

  color:
    rgba(245, 239, 228, 0.58);

  font-size: 14px;

  line-height: 1.85;
}


.jummah-card {
  position: relative;

  min-height: 250px;

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 50px;

  padding:
    46px 52px;

  overflow: hidden;

  background:
    radial-gradient(
      circle at 0% 50%,
      rgba(184, 131, 42, 0.15),
      transparent 45%
    ),
    var(--surface-soft);

  border:
    1px solid
    rgba(184, 131, 42, 0.3);

  border-radius:
    var(--radius-lg);
}


.jummah-card-number {
  position: absolute;

  top: 24px;
  right: 30px;

  color:
    rgba(210, 164, 79, 0.25);

  font:
    22px
    "Cormorant Garamond",
    serif;
}


.jummah-main {
  flex: 1;
}


.jummah-label {
  display: block;

  margin-bottom: 10px;

  color: var(--gold);

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.16em;

  text-transform: uppercase;
}


.jummah-main h2 {
  color: var(--text-light);

  font-size:
    clamp(38px, 5vw, 62px);

  line-height: 0.95;
}


.jummah-main p {
  margin-top: 16px;

  color:
    rgba(245, 239, 228, 0.5);

  font-size: 12px;
}


.jummah-times {
  display: flex;

  align-items: center;

  gap: 38px;

  flex-shrink: 0;
}


.jummah-times div:not(.jummah-divider) {
  display: flex;

  flex-direction: column;

  gap: 8px;
}


.jummah-times span {
  color:
    rgba(245, 239, 228, 0.45);

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.14em;

  text-transform: uppercase;
}


.jummah-times strong {
  color: var(--gold);

  font-family: "Inter", sans-serif;

  font-size: 24px;

  font-weight: 400;
}


.jummah-divider {
  width: 1px;
  height: 54px;

  background:
    rgba(184, 131, 42, 0.25);
}


.jummah-card-accent {
  position: absolute;

  left: 0;
  bottom: 0;

  width: 35%;

  height: 3px;

  background:
    linear-gradient(
      90deg,
      var(--gold),
      transparent
    );
}


/* =========================================================
   GUIDANCE
   ========================================================= */

.guidance {
  padding:
    105px 0;

  background: var(--bg);
}


.guidance-grid {
  display: grid;

  grid-template-columns:
    repeat(4, minmax(0, 1fr));

  gap: 16px;
}


.guidance-card {
  position: relative;

  min-height: 300px;

  padding:
    30px 26px;

  overflow: hidden;

  background:
    rgba(255, 255, 255, 0.18);

  border:
    1px solid
    rgba(184, 131, 42, 0.2);

  border-radius:
    var(--radius-lg);

  transition:
    transform 0.4s
      cubic-bezier(.22, 1, .36, 1),
    box-shadow 0.4s ease;
}


.guidance-number {
  position: absolute;

  top: 20px;
  right: 22px;

  color:
    rgba(184, 131, 42, 0.4);

  font:
    20px
    "Cormorant Garamond",
    serif;
}


.guidance-icon {
  display: block;

  margin-bottom: 30px;

  color: var(--gold);

  font-family:
    "Noto Naskh Arabic",
    serif;

  font-size: 24px;
}


.guidance-card h3 {
  color: var(--text);

  font-size: 28px;

  line-height: 1;
}


.guidance-card p {
  margin-top: 18px;

  color: var(--text-muted);

  font-size: 12px;

  line-height: 1.8;
}


/* =========================================================
   CLOSING
   ========================================================= */

.prayer-closing {
  padding:
    100px 0;

  background: var(--bg-alt);

  text-align: center;
}


.closing-inner {
  max-width: 700px;

  margin-inline: auto;

  padding:
    70px 30px;

  border:
    1px solid
    rgba(184, 131, 42, 0.25);

  background:
    rgba(255, 255, 255, 0.08);

  border-radius:
    var(--radius-lg);
}


.closing-basmala {
  margin-bottom: 24px;

  color: var(--gold);

  font-size: 22px;
}


.closing-inner h2 {
  color: var(--text);

  font-size:
    clamp(40px, 6vw, 68px);

  line-height: 0.95;
}


.closing-inner > p:last-child {
  max-width: 480px;

  margin:
    24px auto 0;

  color: var(--text-muted);

  font-size: 13px;

  line-height: 1.8;
}


/* =========================================================
   HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .prayer:hover {
    transform:
      translateY(-7px);

    box-shadow:
      0 20px 50px
      rgba(40, 32, 22, 0.14);
  }


  .prayer.active:hover {
    transform:
      translateY(-7px);
  }


  .guidance-card:hover {
    transform:
      translateY(-6px);

    box-shadow:
      0 18px 45px
      rgba(40, 32, 22, 0.1);
  }

}


/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 1100px) {

  .content {
    width:
      min(
        calc(100% - 56px),
        1000px
      );
  }


  .prayer-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }


  .guidance-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }


  .jummah-heading {
    grid-template-columns:
      1fr 1fr;

    gap: 35px;
  }


  .jummah-card {
    align-items: flex-start;

    flex-direction: column;

    gap: 35px;
  }


  .jummah-times {
    width: 100%;
  }

}


/* =========================================================
   MOBILE
   ========================================================= */

@media (max-width: 767px) {

  .content {
    width:
      calc(100% - 32px);
  }


  .prayer-hero {
    min-height: 440px;

    padding:
      135px 0 75px;
  }


  .hero-heading {
    padding-left: 20px;
  }


  .hero-eyebrow {
    margin-bottom: 18px;

    font-size: 8px;

    letter-spacing: 0.16em;
  }


  .hero-heading h1 {
    font-size:
      clamp(54px, 16vw, 78px);
  }


  .hero-heading p {
    margin-top: 24px;

    font-size: 13px;

    line-height: 1.8;
  }


  .prayer-section,
  .guidance {
    padding:
      76px 0;
  }


  .jummah-section {
    padding:
      82px 0;
  }


  .prayer-closing {
    padding:
      72px 0;
  }


  .header-row {
    align-items:
      flex-start;

    margin-bottom: 26px;
  }


  .date > span {
    display: none;
  }


  .prayer-grid {
    display: flex;

    overflow-x: auto;

    gap: 14px;

    margin-inline: -16px;

    padding:
      4px 16px 18px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline: 16px;

    -webkit-overflow-scrolling:
      touch;

    scrollbar-width: none;
  }


  .prayer-grid::-webkit-scrollbar {
    display: none;
  }


  .prayer {
    flex:
      0 0 78vw;

    min-height: 235px;

    scroll-snap-align: start;
  }


  .prayer strong {
    font-size:
      clamp(42px, 12vw, 54px);
  }


  .timing-note {
    padding:
      18px;
  }


  .jummah-heading {
    display: block;
  }


  .jummah-heading p {
    margin-top: 24px;

    font-size: 13px;
  }


  .jummah-card {
    min-height: 0;

    padding:
      34px 26px;
  }


  .jummah-main h2 {
    font-size:
      clamp(38px, 12vw, 54px);
  }


  .jummah-times {
    gap: 22px;

    align-items:
      flex-start;
  }


  .jummah-times strong {
    font-size: 20px;
  }


  .jummah-divider {
    height: 46px;
  }


  .guidance-grid {
    display: flex;

    overflow-x: auto;

    gap: 14px;

    margin-inline: -16px;

    padding:
      0 16px 14px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline: 16px;

    -webkit-overflow-scrolling:
      touch;

    scrollbar-width: none;
  }


  .guidance-grid::-webkit-scrollbar {
    display: none;
  }


  .guidance-card {
    flex:
      0 0 78vw;

    min-height: 280px;

    scroll-snap-align: start;
  }


  .closing-inner {
    padding:
      55px 24px;
  }


  .closing-inner h2 {
    font-size:
      clamp(40px, 13vw, 58px);
  }

}


/* =========================================================
   REDUCED MOTION
   ========================================================= */

@media (prefers-reduced-motion: reduce) {

  *,
  *::before,
  *::after {
    animation-duration:
      0.01ms !important;

    animation-iteration-count:
      1 !important;

    transition-duration:
      0.01ms !important;

    scroll-behavior:
      auto !important;
  }

}

</style>