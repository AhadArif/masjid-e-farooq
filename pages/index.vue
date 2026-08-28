<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({
  title: "Masjid E Farooq — Frazer Town, Bengaluru",

  description:
    "Welcome to Masjid E Farooq — a newly opened mosque in the heart of Frazer Town, Bengaluru, Karnataka. Daily prayers, Jumu'ah, events, and community.",

  ogTitle: "Masjid E Farooq — Frazer Town, Bengaluru",

  ogDescription:
    "A mosque in the heart of Frazer Town, Bengaluru. Daily Salah, Jumu'ah, community events and more.",

  ogUrl: "https://masjidefarooq.com/",
  ogType: "website",
  ogImage: "https://masjidefarooq.com/image.png",
  ogLocale: "en_IN",
  ogSiteName: "Masjid E Farooq",

  twitterCard: "summary_large_image",

  twitterTitle:
    "Masjid E Farooq — Frazer Town, Bengaluru",

  twitterDescription:
    "A mosque in the heart of Frazer Town, Bengaluru. Daily Salah, Jumu'ah, and community events.",

  twitterImage:
    "https://masjidefarooq.com/image.png",
});

useHead({
  link: [
    {
      rel: "canonical",
      href: "https://masjidefarooq.com/",
    },
  ],
});


/* =========================================================
   PRAYER TIMES
   ========================================================= */

const prayers = [
  ["Fajr", "5:35", "AM"],
  ["Sunrise", "6:18", "AM"],
  ["Dhuhr", "1:20", "PM"],
  ["Asr", "5:15", "PM"],
  ["Maghrib", "6:40", "PM"],
  ["Isha", "8:30", "PM"],
];

const activePrayer = ref("Isha");

let prayerTimerId = null;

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
    now.getHours() * 60 + now.getMinutes();

  const salahPrayers = prayers.filter(
    ([name]) => name !== "Sunrise",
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
   ANNOUNCEMENTS
   ========================================================= */

const announcements = [
  {
    category: "Mawlid",

    title:
      "Mawlid-un-Nabi ﷺ Celebration",

    date:
      "15 Rabi al-Awwal 1448",

    description:
      "Alhamdulillah, Masjid-e-Farooq witnessed a truly beautiful and blessed gathering as Mu-e-Mubarak of our beloved Rasool Allah ﷺ was brought to the Masjid. Filled with Durood-o-Salaam - as hundreds gathered with one emotion: Ishq-e-Rasool ﷺ. A truly beautiful and memorable conclusion to the gathering. May this blessed Mu-e-Mubarak be a source of immense barakah, rahmah and blessings for our Masjid, our families and our entire community, and a means of strengthening the love of Rasool Allah ﷺ in our hearts. Aameen.",

    mediaType: "video",

    media:
      "/videos/milad.mp4",

    /* All announcement cards currently open Events */
    link:
      "/events",
  },

  {
    category:
      "MAJALIS-E-NOOR",

    title:
      "SEERAT-E-RASOOL-E-MUKHTAR",

    date:
      "Sunday, 30th August 2026",

    description:
      "Immediately after Maghrib Salah. Seerat MCQ's and Prizes for participants who successfully completed the Motivational Programme by maintaining Fajr Jama'at, Isha Jama'am the complete nightly Majlis throughou he 12 days.",

    mediaType: "image",

    media:
      "/Majlis.jpg",

    link:
      "/events",
  },

  {
    category:
      "Mehfil-E-Darood",

    title:
      "Coming Thursday",

    date:
      "After · 8:45 PM",

    description:
      "Every Thursday, we gather in love and remembrance to send Durood-o upon our beloved Rasool Allah. But as we are blessed to be in the beautiful days of RABI-UL-AWWAL with our hearts immersed in the SEERAT-E-RASOOL ﷺ, let us make tonight's gathering even more special.",

    mediaType: "image",

    /* Empty media intentionally gets the designed placeholder */
    media:
      "/darood.jpg",

    link:
      "/events",
  },
];


/* =========================================================
   NOTICE BOARD
   ========================================================= */

const notices = [
  {
    title:
      "Namaz Timings",

    description:
      "Timings are displayed on the live TV and on the website. Please check before coming to the masjid.",

    image:
      "/images/Farooq (4).jpg",

    link:
      "",
  },

  {
    title:
      "Friday Namaz",

    description:
      "Please make time for Jumu'ah. Arrive 15 min early. Entry from Robertson Road main gate.",

    image:
      "/images/left-day.webp",

    link:
      "",
  },

  {
    title:
      "Gates close early after Isha Salah",

    description:
      "Gates will be closed 20 minutes after Isha Salah. Please plan your visit accordingly.",

    image:
      "/images/left-night.webp",

    link:
      "",
  },

  {
    title:
      "Follow us on Instagram",

    description:
      "@masjidefaarooq — daily prayer times, updates and announcements.",

    image:
      "/images/insta.png",

    link:
      "https://www.instagram.com/masjidefarooq/",
  },
];


/* =========================================================
   CARD ROUTING
   ========================================================= */

const openCardLink = (link) => {
  if (!link) {
    return;
  }

  if (link.startsWith("http")) {
    window.open(
      link,
      "_blank",
      "noopener,noreferrer",
    );

    return;
  }

  window.location.href = link;
};


/* =========================================================
   TODAY
   ========================================================= */

const today =
  new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());


/* =========================================================
   HERO
   ========================================================= */

const heroVideoSrc =
  "/videos/hero.mp4";

const heroVideo =
  ref(null);

const heroSection =
  ref(null);

let rafId = null;

const updateHeroParallax = () => {
  if (
    !heroVideo.value ||
    !heroSection.value
  ) {
    return;
  }

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
  ) {
    heroVideo.value.style.transform = "";

    return;
  }

  /*
   * Mobile intentionally does not use
   * parallax because the video is shown
   * at its natural aspect ratio.
   */
  if (
    window.matchMedia(
      "(max-width: 767px)",
    ).matches
  ) {
    heroVideo.value.style.transform =
      "translate3d(0, 0, 0)";

    return;
  }

  const rect =
    heroSection.value.getBoundingClientRect();

  if (
    rect.bottom < 0 ||
    rect.top > window.innerHeight
  ) {
    return;
  }

  const progress =
    -rect.top /
    window.innerHeight;

  const offset =
    Math.max(
      -28,
      Math.min(
        28,
        progress * 55,
      ),
    );

  heroVideo.value.style.transform =
    `translate3d(0, ${offset}px, 0) scale(1.045)`;
};

const handleHeroScroll = () => {
  if (rafId) {
    return;
  }

  rafId =
    requestAnimationFrame(() => {
      updateHeroParallax();

      rafId = null;
    });
};

onMounted(() => {
  updateHeroParallax();

  updateActivePrayer();

  prayerTimerId =
    window.setInterval(
      updateActivePrayer,
      30 * 1000,
    );

  window.addEventListener(
    "scroll",
    handleHeroScroll,
    {
      passive: true,
    },
  );

  window.addEventListener(
    "resize",
    handleHeroScroll,
    {
      passive: true,
    },
  );
});

onBeforeUnmount(() => {
  window.removeEventListener(
    "scroll",
    handleHeroScroll,
  );

  window.removeEventListener(
    "resize",
    handleHeroScroll,
  );

  if (rafId) {
    cancelAnimationFrame(rafId);

    rafId = null;
  }

  if (prayerTimerId) {
    window.clearInterval(
      prayerTimerId,
    );

    prayerTimerId = null;
  }
});
</script>


<template>

  <main>

    <!-- =====================================================
         HERO
         ===================================================== -->

    <div class="hero-sticky-shell">

      <section
        id="home"
        ref="heroSection"
        class="hero section-shell"
      >

        <video
          ref="heroVideo"
          class="hero-video"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          aria-hidden="true"
        >

          <source
            :src="heroVideoSrc"
            type="video/mp4"
          />

        </video>

        <div class="hero-overlay" />

        <div class="hero-vignette" />

        <FlutedPanel side="left" />

        <FlutedPanel side="right" />

        <div class="hero-content">

          <div class="hero-brand-card">

            <div
              class="hero-brand-tile"
              aria-hidden="true"
            />

            <p
              class="hero-basmala arabic"
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
            </p>

            <img
              src="/image.png"
              alt="Masjid E Farooq"
              class="hero-logo"
            />

            <p class="hero-sub">
              Fraser Town · Bengaluru · Est. 2026
            </p>

          </div>

        </div>

        <div class="hero-bottom">
          <span>Swipe</span>
        </div>

        <span class="scroll-cue" />

      </section>


      <!-- =====================================================
           PRAYER TIMES
           ===================================================== -->

      <section
        id="prayer-times"
        class="prayers section-shell prayers-cover"
      >

        <FlutedPanel side="left" />

        <FlutedPanel side="right" />

        <div class="content">

          <div class="header-row">

            <SectionHeader
              label="Today's Salah"
              title="Prayer Times"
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

          <div
            class="section-lead prayer-intro"
          >

            <p>
              The five daily prayers are the rhythm
              of the masjid. Find today's timings below.
            </p>

          </div>

          <div class="prayer-grid">

            <article
              v-for="(p, index) in prayers"
              :key="p[0]"
              class="prayer"
              :class="{
                active:
                  p[0] === activePrayer,
              }"
              :aria-current="
                p[0] === activePrayer
                  ? 'time'
                  : undefined
              "
            >

              <div class="prayer-top">

                <span class="prayer-index">
                  0{{ index + 1 }}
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

                <span
                  class="prayer-now-dot"
                />

                LIVE

              </span>

              <span
                class="prayer-accent"
              />

            </article>

          </div>

          <div
            class="carousel-hint"
            aria-hidden="true"
          >

            <span
              class="carousel-hint-line"
            >
              <span />
            </span>

            <span>
              Swipe to explore
            </span>

            <span
              class="carousel-hint-arrow"
            >
              →
            </span>

          </div>

          <div class="jummah">

            <div>

              <span>
                Jumu'ah
              </span>

              <small>
                Every Friday
              </small>

            </div>

            <strong>
              Khutbah 1:15 PM
              <i>·</i>
              Salah 1:45 PM
            </strong>

            <span class="jummah-arrow">
              →
            </span>

          </div>

        </div>

      </section>

    </div>


    <!-- =====================================================
         ANNOUNCEMENTS
         ===================================================== -->

    <section
      id="events"
      class="announcements section-shell"
    >

      <div class="content">

        <div class="header-row">

          <SectionHeader
            label="Community"
            title="Announcements"
          />

          <b class="cms">
            CMS
          </b>

        </div>

        <div class="section-lead">

          <p>
            What is happening at Masjid E Farooq.
          </p>

        </div>

        <div class="announcement-grid">

          <article
            v-for="(a, index) in announcements"
            :key="a.title"
            class="announcement"
            :class="{
              'is-clickable':
                a.link,
            }"
            :role="
              a.link
                ? 'link'
                : undefined
            "
            :tabindex="
              a.link
                ? 0
                : undefined
            "
            @click="
              openCardLink(a.link)
            "
            @keydown.enter="
              openCardLink(a.link)
            "
          >

            <!-- =================================================
                 MEDIA
                 ================================================= -->

            <div class="image-box">

              <span
                class="announcement-tag"
              >
                {{ a.category }}
              </span>


              <!-- VIDEO -->

              <video
                v-if="
                  a.mediaType === 'video' &&
                  a.media
                "
                :src="a.media"
                class="announcement-img"
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
                :aria-label="a.title"
              />


              <!-- IMAGE -->

              <img
                v-else-if="
                  a.mediaType === 'image' &&
                  a.media
                "
                :src="a.media"
                :alt="a.title"
                class="announcement-img"
                loading="lazy"
              />


              <!-- EMPTY MEDIA -->

              <div
                v-else
                class="announcement-placeholder"
                aria-hidden="true"
              >

                <span
                  class="placeholder-mark"
                >
                  ✦
                </span>

                <span
                  class="placeholder-label"
                >
                  Image / Video
                </span>

              </div>


              <span
                class="announcement-number"
              >
                0{{ index + 1 }}
              </span>

            </div>


            <!-- =================================================
                 COPY
                 ================================================= -->

            <div
              class="announcement-copy"
            >

              <time>
                {{ a.date }}
              </time>

              <h3>
                {{ a.title }}
              </h3>

              <p>
                {{ a.description }}
              </p>

              <!-- CLICK CTA -->

              <span
                v-if="a.link"
                class="card-arrow"
              >
                <span>
                  Click here
                </span>
                →
              </span>

            </div>

          </article>

        </div>

        <div
          class="carousel-hint"
          aria-hidden="true"
        >

          <span
            class="carousel-hint-line"
          >
            <span />
          </span>

          <span>
            Swipe to explore
          </span>

          <span
            class="carousel-hint-arrow"
          >
            →
          </span>

        </div>

      </div>

    </section>


    <!-- =====================================================
         NOTICE BOARD
         ===================================================== -->

    <section
      class="notices section-shell"
    >

      <FlutedPanel side="left" />

      <FlutedPanel side="right" />

      <div class="content">

        <div class="header-row">

          <SectionHeader
            label="Updates"
            title="Notice Board"
          />

          <b class="cms">
            CMS
          </b>

        </div>

        <div class="notice-grid">

          <article
            v-for="(n, index) in notices"
            :key="n.title"
            class="notice"
            :class="{
              'is-clickable':
                n.link,
            }"
            :role="
              n.link
                ? 'link'
                : undefined
            "
            :tabindex="
              n.link
                ? 0
                : undefined
            "
            @click="
              openCardLink(n.link)
            "
            @keydown.enter="
              openCardLink(n.link)
            "
          >

            <div class="notice-image">

              <span
                class="notice-number"
              >
                0{{ index + 1 }}
              </span>

              <img
                v-if="n.image"
                :src="n.image"
                :alt="n.title"
                class="notice-img"
                loading="lazy"
              />

              <div
                v-else
                class="notice-placeholder"
                aria-hidden="true"
              >
                <span>
                  Image
                </span>
              </div>

            </div>

            <div class="notice-copy">

              <span
                class="notice-label"
              >
                Notice
              </span>

              <h3>
                {{ n.title }}
              </h3>

              <p>
                {{ n.description }}
              </p>

              <span
                v-if="n.link"
                class="card-arrow"
              >
                <span>
                  Click here
                </span>
                →
              </span>

            </div>

          </article>

        </div>

        <div
          class="carousel-hint"
          aria-hidden="true"
        >

          <span
            class="carousel-hint-line"
          >
            <span />
          </span>

          <span>
            Swipe to explore
          </span>

          <span
            class="carousel-hint-arrow"
          >
            →
          </span>

        </div>

      </div>

    </section>


    <!-- =====================================================
         OUR STORY
         ===================================================== -->

    <section
      id="about"
      class="story section-shell"
    >

      <div
        class="content story-layout"
      >

        <article
          class="story-card"
        >

          <div
            class="story-number"
          >
            01
          </div>

          <SectionHeader
            light
            label="Our Story"
            title="The Culmination of Years of Dreams"
          />

          <p>
            Masjid E Farooq was built for the people
            of Fraser Town - a place to pray, gather,
            and belong. Founded by Mohammed Fuzail
            Farook, it follows the Ahle Sunnat Wa
            Jama'at, Hanafi tradition. After years of
            planning and community effort, it opened
            its doors on the 1st of January 2026.
            This masjid is for everyone the young,
            the old, and all who seek it.
          </p>

          <div class="story-meta">

            <span>
              Inaugurated 01 · 01 · 2026
            </span>

            <span>
              11th Rajab 1447 AH
            </span>

          </div>

          <a
            href="/about"
            class="story-link"
          >
            Read our full story
            <span>
              →
            </span>
          </a>

        </article>


        <aside
          class="story-image-card"
        >

          <img
            src="/images/story.png"
            alt="Masjid E Farooq"
            loading="lazy"
          />

        </aside>

      </div>

    </section>


    <!-- =====================================================
         GALLERY
         ===================================================== -->

    <section
      class="gallery section-shell"
    >

      <FlutedPanel side="left" />

      <FlutedPanel side="right" />

      <div class="content">

        <div class="header-row">

          <SectionHeader
            label="Photography"
            title="The Masjid"
          />

          <a
            class="view-all"
            href="/gallery"
          >
            View all →
          </a>

        </div>

        <div
          class="section-lead gallery-intro"
        >

          <p>
            A glimpse of Masjid E Farooq,
            from its architecture to its spaces.
          </p>

        </div>

        <div class="gallery-row">

          <article>

            <img
              src="/images/Farooq (1).jpg"
              alt="Masjid E Farooq"
              class="gallery-img"
              loading="lazy"
            />

            <span
              class="gallery-index"
            >
              01
            </span>

            <p>
              Masjid E Farooq
            </p>

          </article>


          <article>

            <img
              src="/images/Farooq (2).jpg"
              alt="Masjid E Farooq"
              class="gallery-img"
              loading="lazy"
            />

            <span
              class="gallery-index"
            >
              02
            </span>

            <p>
              Masjid E Farooq
            </p>

          </article>


          <article>

            <img
              src="/images/Farooq (3).jpg"
              alt="Masjid E Farooq"
              class="gallery-img"
              loading="lazy"
            />

            <span
              class="gallery-index"
            >
              03
            </span>

            <p>
              Masjid E Farooq
            </p>

          </article>


          <article>

            <img
              src="/images/Farooq (4).jpg"
              alt="Masjid E Farooq"
              class="gallery-img"
              loading="lazy"
            />

            <span
              class="gallery-index"
            >
              04
            </span>

            <p>
              Masjid E Farooq
            </p>

          </article>


          <article>

            <img
              src="/images/Farooq (5).jpg"
              alt="Masjid E Farooq"
              class="gallery-img"
              loading="lazy"
            />

            <span
              class="gallery-index"
            >
              05
            </span>

            <p>
              Masjid E Farooq
            </p>

          </article>

        </div>

      </div>

    </section>

  </main>

</template>


<style scoped>

/* =========================================================
   HERO STICKY SHELL
   ========================================================= */

.hero-sticky-shell {
  position: relative;
}


/* =========================================================
   HERO
   ========================================================= */

.hero {
  position: sticky;
  top: 0;

  height: 100svh;
  min-height: 720px;

  display: grid;
  place-items: center;

  overflow: hidden;

  background:
    var(--surface);

  isolation: isolate;

  z-index: 0;
}


/* =========================================================
   HERO VIDEO
   ========================================================= */

.hero-video {
  position: absolute;

  top: -3%;
  left: -3%;

  width: 106%;
  height: 106%;

  object-fit: cover;
  object-position: center;

  z-index: 0;

  will-change: transform;

  transform:
    translate3d(0, 0, 0)
    scale(1.045);
}


/* =========================================================
   HERO OVERLAY
   ========================================================= */

.hero-overlay {
  position: absolute;
  inset: 0;

  z-index: 1;

  background:
    linear-gradient(
      180deg,
      rgba(20, 18, 14, 0.54) 0%,
      rgba(20, 18, 14, 0.12) 32%,
      rgba(20, 18, 14, 0.18) 58%,
      rgba(20, 18, 14, 0.78) 100%
    );

  pointer-events: none;
}


/* =========================================================
   HERO VIGNETTE
   ========================================================= */

.hero-vignette {
  position: absolute;
  inset: 0;

  z-index: 1;

  background:
    radial-gradient(
      ellipse at center,
      transparent 30%,
      rgba(0, 0, 0, 0.22) 100%
    );

  pointer-events: none;
}


/* =========================================================
   HERO CONTENT
   ========================================================= */

.hero-content {
  position: relative;

  z-index: 4;

  width: 100%;

  display: flex;

  justify-content: center;
  align-items: center;

  pointer-events: none;
}


/* =========================================================
   HERO BRAND CARD
   ========================================================= */

.hero-brand-card {
  position: relative;

  width:
    min(560px, calc(100% - 64px));

  min-height: 270px;

  padding:
    38px 54px 34px;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  text-align: center;

  isolation: isolate;

  animation:
    hero-card-in
    1s
    cubic-bezier(.22, 1, .36, 1)
    both;
}


/* =========================================================
   HERO TILE
   ========================================================= */

.hero-brand-tile {
  position: absolute;

  inset: 0;

  z-index: -1;

  border-radius: 20px;

  background:
    rgba(20, 18, 14, 0.40);

  border:
    1px solid
    rgba(210, 164, 79, 0.28);

  backdrop-filter:
    blur(10px);

  -webkit-backdrop-filter:
    blur(10px);

  box-shadow:
    inset 0 1px 0
      rgba(255, 255, 255, 0.06),

    0 25px 80px
      rgba(0, 0, 0, 0.22);

  animation:
    hero-tile-out
    2s
    ease
    3s
    forwards;
}


/* =========================================================
   HERO BASMALA
   ========================================================= */

.hero-basmala {
  position: relative;

  z-index: 2;

  margin:
    0 0 18px;

  color:
    var(--gold);

  font-size: 20px;

  line-height: 1.5;

  text-align: center;

  opacity: 0;

  animation:
    hero-basmala-sequence
    3s
    ease
    forwards;
}


/* =========================================================
   HERO LOGO
   ========================================================= */

.hero-logo {
  display: block;

  position: relative;

  z-index: 2;

  width:
    min(390px, 72%);

  height: auto;

  object-fit: contain;

  transform-origin:
    center center;

  animation:
    hero-logo-in
    1s
    0.7s
    cubic-bezier(.22, 1, .36, 1)
    both,

    hero-logo-watermark
    2s
    ease
    3s
    forwards;
}


/* =========================================================
   HERO SUBTITLE
   ========================================================= */

.hero-sub {
  position: relative;

  z-index: 2;

  margin-top: 14px;

  font-size: 9px;

  line-height: 1.7;

  letter-spacing: 0.22em;

  text-transform: uppercase;

  color:
    rgba(245, 239, 228, 0.62);

  animation:
    hero-support-fade
    2s
    ease
    3s
    forwards;
}


/* =========================================================
   HERO BOTTOM
   ========================================================= */

.hero-bottom {
  position: absolute;

  z-index: 4;

  bottom: 70px;

  left: 50%;

  transform:
    translateX(-50%);

  white-space: nowrap;

  color:
    rgba(245, 239, 228, 0.62);

  font-size: 9px;

  letter-spacing: 0.18em;

  text-transform: uppercase;
}


/* =========================================================
   SCROLL CUE
   ========================================================= */

.scroll-cue {
  position: absolute;

  z-index: 4;

  bottom: 25px;

  width: 1px;

  height: 34px;

  background:
    linear-gradient(
      to bottom,
      rgba(184, 131, 42, 0.85),
      transparent
    );

  animation:
    pulse
    2.4s
    ease-in-out
    infinite;
}


/* =========================================================
   HERO ANIMATIONS
   ========================================================= */

@keyframes hero-card-in {

  from {
    opacity: 0;

    transform:
      translateY(28px);
  }

  to {
    opacity: 1;

    transform:
      translateY(0);
  }

}


@keyframes hero-basmala-sequence {

  0% {
    opacity: 0;

    transform:
      translateY(8px);
  }

  20% {
    opacity: 1;

    transform:
      translateY(0);
  }

  75% {
    opacity: 1;

    transform:
      translateY(0);
  }

  100% {
    opacity: 0;

    transform:
      translateY(-4px);
  }

}


@keyframes hero-logo-in {

  from {
    opacity: 0;

    transform:
      scale(0.92)
      translateY(12px);
  }

  to {
    opacity: 1;

    transform:
      scale(1)
      translateY(0);
  }

}


@keyframes hero-tile-out {

  0% {
    opacity: 1;

    background:
      rgba(20, 18, 14, 0.40);

    border-color:
      rgba(210, 164, 79, 0.28);

    backdrop-filter:
      blur(10px);

    -webkit-backdrop-filter:
      blur(10px);

    box-shadow:
      inset 0 1px 0
        rgba(255, 255, 255, 0.06),

      0 25px 80px
        rgba(0, 0, 0, 0.22);
  }

  100% {
    opacity: 0;

    background:
      transparent;

    border-color:
      transparent;

    backdrop-filter:
      blur(0);

    -webkit-backdrop-filter:
      blur(0);

    box-shadow:
      none;
  }

}


@keyframes hero-logo-watermark {

  0% {
    width:
      min(390px, 72%);

    opacity: 1;

    transform:
      translateY(0)
      scale(1);
  }

  100% {
    width:
      min(250px, 45%);

    opacity: 0.25;

    transform:
      translateY(90px)
      scale(0.72);
  }

}


@keyframes hero-support-fade {

  0% {
    opacity: 0.85;
  }

  100% {
    opacity: 0;
  }

}


@keyframes pulse {

  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.8;
  }

}


/* =========================================================
   PRAYER TIMES — COVER
   ========================================================= */

.prayers-cover {
  position: relative;

  z-index: 2;

  border-radius:
    24px 24px 0 0;

  box-shadow:
    0 -12px 48px
      rgba(0, 0, 0, 0.35);
}


/* =========================================================
   SHARED
   ========================================================= */

.content {
  width:
    min(1380px, calc(100% - 96px));

  margin-inline: auto;

  position: relative;

  z-index: 2;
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

  color:
    var(--text-muted);

  font-size: 11px;
}


.date b,
.cms {
  padding:
    6px 9px;

  border-radius:
    999px;

  border:
    1px solid
    rgba(184, 131, 42, 0.28);

  background:
    var(--gold-dim);

  color:
    #D2A44F;

  font-size: 9px;

  letter-spacing: 0.14em;
}


.section-lead {
  max-width: 580px;

  margin-bottom: 30px;
}


.section-lead p {
  color:
    var(--text-muted);

  font-size: 14px;

  line-height: 1.8;
}


/* =========================================================
   PRAYER TIMES
   ========================================================= */

.prayers {
  padding: 100px 0;

  background:
    radial-gradient(
      circle at 80% 0%,
      rgba(184, 131, 42, 0.08),
      transparent 30%
    ),
    var(--bg-alt);
}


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

  background:
    var(--surface);

  border:
    1px solid
    rgba(184, 131, 42, 0.16);

  border-radius:
    var(--radius-lg);

  color:
    var(--text-light);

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

  font-family:
    "Inter",
    sans-serif;

  font-size: 9px;

  letter-spacing: 0.12em;
}


.prayer p {
  color:
    var(--text-light);

  font-family:
    "Inter",
    sans-serif;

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

  color:
    #ffffff;

  font-family:
    "Inter",
    sans-serif;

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

  font-family:
    "Inter",
    sans-serif;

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


.prayer.active .prayer-accent {
  background:
    var(--gold);
}


/* =========================================================
   LIVE
   ========================================================= */

.prayer-now {
  display: inline-flex;

  align-items: center;

  gap: 6px;

  position: absolute;

  top: 16px;

  left: 50%;

  transform:
    translateX(-50%);

  padding:
    5px 10px 5px 8px;

  border-radius:
    999px;

  background:
    rgba(245, 239, 228, 0.96);

  border: none;

  box-shadow:
    0 2px 10px
      rgba(0, 0, 0, 0.22),

    0 0 0 1px
      rgba(210, 164, 79, 0.18);

  color:
    rgba(20, 18, 14, 0.88);

  font-family:
    "Inter",
    sans-serif;

  font-size: 8px;

  font-weight: 700;

  letter-spacing: 0.18em;

  white-space: nowrap;
}


.prayer-now-dot {
  display: block;

  width: 6px;
  height: 6px;

  border-radius:
    50%;

  background:
    var(--gold);

  box-shadow:
    0 0 0 3px
      rgba(184, 131, 42, 0.22),

    0 0 8px 2px
      rgba(184, 131, 42, 0.45);

  flex-shrink: 0;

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
   PRAYER ACCENT
   ========================================================= */

.prayer-accent {
  position: absolute;

  left: 0;

  bottom: 0;

  width: 0;

  height: 3px;

  background:
    var(--gold);

  transition:
    width 0.45s ease;
}


.prayer.active .prayer-accent {
  width: 100%;
}


/* =========================================================
   JUMMAH
   ========================================================= */

.jummah {
  min-height: 76px;

  margin-top: 22px;

  display: flex;

  align-items: center;

  gap: 24px;

  padding: 18px 24px;

  background:
    var(--surface);

  border:
    1px solid
    rgba(184, 131, 42, 0.28);

  border-radius:
    var(--radius-md);

  color:
    var(--text-light);

  overflow: hidden;
}


.jummah > div {
  display: flex;

  flex-direction: column;

  flex-shrink: 0;

  gap: 4px;
}


.jummah > div span {
  display: block;

  color:
    #D2A44F;

  font-family:
    "Inter",
    sans-serif;

  font-size: 10px;

  font-weight: 600;

  letter-spacing: 0.12em;

  line-height: 1.2;

  text-transform: uppercase;
}


.jummah > div small {
  display: block;

  color:
    var(--text-faint);

  font-family:
    "Inter",
    sans-serif;

  font-size: 10px;

  font-weight: 400;

  line-height: 1.3;
}


.jummah strong {
  display: block;

  margin-left: auto;

  color:
    var(--text-light);

  font-family:
    "Inter",
    sans-serif;

  font-size: 13px;

  font-weight: 500;

  letter-spacing: 0.01em;

  line-height: 1.5;

  white-space: nowrap;
}


.jummah i {
  margin-inline: 5px;

  color:
    var(--gold);

  font-style: normal;
}


.jummah-arrow {
  flex-shrink: 0;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size: 18px;

  font-weight: 400;

  line-height: 1;

  transition:
    transform 0.3s ease;
}


/* =========================================================
   ANNOUNCEMENTS
   ========================================================= */

.announcements {
  padding: 110px 0;

  background:
    var(--bg);
}


.announcement-grid {
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 24px;
}


.announcement {
  overflow: hidden;

  background:
    var(--surface);

  border:
    1px solid
    rgba(62, 54, 40, 0.12);

  border-radius:
    var(--radius-lg);

  box-shadow:
    0 5px 25px
      rgba(40, 32, 22, 0.05);

  transition:
    transform 0.5s
      cubic-bezier(.22, 1, .36, 1),

    box-shadow 0.5s ease;
}


.announcement.is-clickable {
  cursor: pointer;
}


/* =========================================================
   ANNOUNCEMENT IMAGE
   ========================================================= */

.image-box {
  position: relative;

  /*
   * Instead of a fixed height, this gives every
   * image/placeholder a clean editorial proportion.
   */
  aspect-ratio: 16 / 10;

  min-height: 0;

  overflow: hidden;

  background:
    var(--surface);
}


.image-box::after {
  content: "";

  position: absolute;

  inset: 0;

  background:
    linear-gradient(
      180deg,
      transparent 40%,
      rgba(0, 0, 0, 0.5)
    );

  pointer-events: none;

  z-index: 1;
}


.announcement-img {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  object-fit: contain;

  object-position:
    center;

  display: block;

  background:
    #15130f;
}


/* =========================================================
   ANNOUNCEMENT PLACEHOLDER
   ========================================================= */

.announcement-placeholder {
  position: absolute;

  inset: 0;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  overflow: hidden;

  background:
    radial-gradient(
      circle at 50% 45%,
      rgba(184, 131, 42, 0.14),
      transparent 32%
    ),

    linear-gradient(
      135deg,
      #211d17 0%,
      #15130f 48%,
      #1d1914 100%
    );

  color:
    rgba(210, 164, 79, 0.6);
}


.announcement-placeholder::before {
  content: "";

  position: absolute;

  inset: 0;

  background-image:

    linear-gradient(
      45deg,
      transparent 46%,
      rgba(210, 164, 79, 0.055) 47%,
      rgba(210, 164, 79, 0.055) 53%,
      transparent 54%
    ),

    linear-gradient(
      -45deg,
      transparent 46%,
      rgba(210, 164, 79, 0.055) 47%,
      rgba(210, 164, 79, 0.055) 53%,
      transparent 54%
    );

  background-size:
    42px 42px;

  opacity:
    0.55;
}


.announcement-placeholder::after {
  content: "";

  position: absolute;

  inset: 12%;

  border:
    1px solid
    rgba(210, 164, 79, 0.12);

  border-radius:
    50%;

  box-shadow:
    0 0 80px
      rgba(184, 131, 42, 0.08);
}


.placeholder-mark {
  position: relative;

  z-index: 2;

  width: 42px;
  height: 42px;

  display: grid;

  place-items: center;

  border:
    1px solid
    rgba(210, 164, 79, 0.3);

  border-radius:
    50%;

  color:
    rgba(210, 164, 79, 0.72);

  font-size: 14px;

  line-height: 1;
}


.placeholder-label {
  position: relative;

  z-index: 2;

  margin-top: 14px;

  color:
    rgba(245, 239, 228, 0.42);

  font-family:
    "Inter",
    sans-serif;

  font-size: 8px;

  font-weight: 500;

  letter-spacing: 0.18em;

  text-transform: uppercase;
}


.announcement-tag {
  position: absolute;

  z-index: 3;

  top: 18px;
  left: 18px;

  padding:
    7px 10px;

  border-radius:
    999px;

  border:
    1px solid
    rgba(210, 164, 79, 0.55);

  background:
    rgba(20, 18, 14, 0.76);

  color:
    #D9AE5B;

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.1em;

  text-transform: uppercase;
}


.announcement-number {
  position: absolute;

  z-index: 3;

  right: 18px;

  bottom: 16px;

  color:
    rgba(255, 255, 255, 0.65);

  font:
    20px
    "Cormorant Garamond",
    serif;
}


/* =========================================================
   ANNOUNCEMENT COPY
   ========================================================= */

.announcement-copy {
  position: relative;

  padding:
    26px 26px 30px;
}


.announcement-copy time {
  display: block;

  margin-bottom: 10px;

  color:
    #D2A44F;

  font-size: 10px;

  font-weight: 600;

  letter-spacing: 0.04em;
}


.announcement h3 {
  color:
    #ffffff;

  font-size: 27px;

  line-height: 1.05;
}


.announcement-copy p {
  margin-top: 14px;

  color:
    rgba(245, 239, 228, 0.68);

  font-size: 12px;

  line-height: 1.75;
}


/*
 * CTA now sits immediately after the description.
 */

.card-arrow {
  display: inline-flex;

  align-items: center;

  gap: 9px;

  margin-top: 14px;

  color:
    #D2A44F;

  font-family:
    "Inter",
    sans-serif;

  font-size: 10px;

  font-weight: 500;

  letter-spacing: 0.1em;

  text-transform: uppercase;

  transition:
    transform 0.3s ease;
}


.card-arrow::first-letter {
  font-size: 18px;
}


/* =========================================================
   NOTICE BOARD
   ========================================================= */

.notices {
  padding: 100px 0;

  background:
    var(--bg-alt);
}


.notice-grid {
  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 20px;
}


.notice {
  min-height: 190px;

  display: flex;

  overflow: hidden;

  background:
    var(--surface);

  border:
    1px solid
    rgba(62, 54, 40, 0.1);

  border-radius:
    var(--radius-lg);

  transition:
    transform 0.4s ease,

    box-shadow 0.4s ease;
}


.notice.is-clickable {
  cursor: pointer;
}


.notice-image {
  position: relative;

  width: 150px;

  flex:
    0 0 150px;

  overflow: hidden;

  background:
    var(--surface);
}


.notice-img {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  object-fit: cover;

  object-position:
    center;

  display: block;
}


.notice-number {
  position: absolute;

  top: 12px;
  left: 12px;

  z-index: 2;

  color:
    rgba(255, 255, 255, 0.7);

  font-size: 9px;

  font-family:
    "Inter",
    sans-serif;

  letter-spacing: 0.1em;

  text-shadow:
    0 1px 4px
    rgba(0, 0, 0, 0.5);
}


.notice-copy {
  position: relative;

  padding:
    26px 28px;
}


.notice-label {
  color:
    #D2A44F;

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.14em;

  text-transform: uppercase;
}


.notice h3 {
  margin-top: 10px;

  color:
    #ffffff;

  font:
    500 18px
    "Inter",
    sans-serif;

  line-height: 1.3;
}


.notice p {
  margin-top: 10px;

  color:
    rgba(245, 239, 228, 0.68);

  font-size: 12px;

  line-height: 1.7;
}


.notice-placeholder {
  position: absolute;

  inset: 0;

  display: grid;

  place-items: center;

  background:
    linear-gradient(
      135deg,
      rgba(184, 131, 42, 0.07),
      rgba(20, 18, 14, 0.08)
    );

  color:
    rgba(107, 94, 69, 0.45);

  font-size: 8px;

  font-weight: 600;

  letter-spacing: 0.12em;

  text-transform: uppercase;
}


/* =========================================================
   STORY
   ========================================================= */

.story {
  padding: 110px 0;

  background:
    var(--surface);
}


.story-layout {
  display: grid;

  grid-template-columns:
    0.85fr 1.15fr;

  gap: 24px;

  min-height: 650px;
}


.story-card {
  position: relative;

  display: flex;

  flex-direction: column;

  justify-content: center;

  padding:
    clamp(40px, 6vw, 82px);

  overflow: hidden;

  background:
    radial-gradient(
      circle at 0% 0%,
      rgba(184, 131, 42, 0.13),
      transparent 38%
    ),

    var(--surface-soft);

  border:
    1px solid
    rgba(255, 255, 255, 0.08);

  border-radius:
    var(--radius-lg);
}


.story-number {
  position: absolute;

  top: 30px;

  right: 34px;

  color:
    rgba(210, 164, 79, 0.3);

  font:
    20px
    "Cormorant Garamond",
    serif;
}


.story-card > p {
  max-width: 560px;

  margin:
    28px 0;

  color:
    rgba(245, 239, 228, 0.68);

  font-size: 15px;

  line-height: 1.9;
}


.story-meta {
  display: flex;

  flex-direction: column;

  gap: 4px;

  color:
    var(--gold);

  font-size: 9px;

  letter-spacing: 0.12em;

  text-transform: uppercase;
}


.story-link {
  display: inline-flex;

  align-items: center;

  gap: 12px;

  width: fit-content;

  margin-top: 26px;

  color:
    var(--gold);

  font-size: 10px;

  letter-spacing: 0.12em;

  text-transform: uppercase;
}


.story-link span {
  font-size: 18px;

  transition:
    transform 0.3s ease;
}


/* =========================================================
   STORY IMAGE
   ========================================================= */

.story-image-card {
  position: relative;

  width: 100%;

  background:
    var(--surface);

  border:
    1px solid
    var(--gold);

  border-radius:
    var(--radius-lg);

  overflow: hidden;

  padding: 14px;

  box-shadow:
    inset 0 0 0 2px
      var(--surface),

    inset 0 0 0 3px
      rgba(184, 131, 42, 0.72),

    0 14px 50px
      rgba(40, 32, 22, 0.14);

  display: flex;

  align-items: center;

  justify-content: center;
}


.story-image-card::before {
  content: "";

  position: absolute;

  inset: 7px;

  border:
    1px solid
    rgba(184, 131, 42, 0.45);

  border-radius:
    calc(var(--radius-lg) - 4px);

  pointer-events: none;

  z-index: 2;
}


.story-image-card img {
  position: relative;

  z-index: 1;

  width: 100%;

  height: auto;

  display: block;

  border-radius:
    calc(var(--radius-lg) - 4px);
}


/* =========================================================
   GALLERY
   ========================================================= */

.gallery {
  padding: 100px 0;

  background:
    var(--bg);
}


.gallery-row {
  display: grid;

  grid-template-columns:
    1.4fr 1fr 1fr;

  grid-template-rows:
    260px 200px;

  gap: 18px;
}


.gallery-row article {
  position: relative;

  overflow: hidden;

  min-width: 0;

  display: grid;

  place-items: center;

  background:
    var(--surface);

  border-radius:
    var(--radius-lg);

  transition:
    transform 0.5s
      cubic-bezier(.22, 1, .36, 1);
}


.gallery-row article:first-child {
  grid-row:
    span 2;
}


.gallery-img {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  object-fit: cover;

  object-position:
    center;

  display: block;

  transition:
    transform 0.5s
      cubic-bezier(.22, 1, .36, 1);
}


.gallery-row article::after {
  content: "";

  position: absolute;

  inset: 0;

  background:
    linear-gradient(
      180deg,
      transparent 55%,
      rgba(0, 0, 0, 0.55)
    );

  z-index: 1;

  pointer-events: none;
}


.gallery-index {
  position: absolute;

  top: 16px;

  right: 16px;

  z-index: 2;

  color:
    rgba(255, 255, 255, 0.6);

  font-size: 9px;
}


.gallery-row p {
  position: absolute;

  z-index: 2;

  left: 18px;

  bottom: 18px;

  color:
    var(--text-light);

  font-size: 10px;

  letter-spacing: 0.1em;

  text-transform: uppercase;
}


/* =========================================================
   HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .prayer:hover {
    transform:
      translateY(-6px);

    box-shadow:
      0 20px 50px
        rgba(40, 32, 22, 0.14);
  }


  .prayer.active:hover {
    transform:
      translateY(-6px);
  }


  .announcement:hover {
    transform:
      translateY(-10px);

    box-shadow:
      0 28px 65px
        rgba(40, 32, 22, 0.13);
  }


  .announcement:hover .card-arrow,
  .notice:hover .card-arrow {
    transform:
      translateX(6px);
  }


  .notice:hover {
    transform:
      translateY(-6px);

    box-shadow:
      0 18px 45px
        rgba(40, 32, 22, 0.10);
  }


  .gallery-row article:hover {
    transform:
      scale(1.015);
  }


  .gallery-row article:hover .gallery-img {
    transform:
      scale(1.04);
  }


  .jummah:hover .jummah-arrow {
    transform:
      translateX(4px);
  }


  .story-link:hover span {
    transform:
      translateX(6px);
  }

}


/* =========================================================
   CAROUSEL HINT
   ========================================================= */

.carousel-hint {
  display: none;
}


/* =========================================================
   TABLET ≤ 1100px
   ========================================================= */

@media (max-width: 1100px) {

  .content {
    width:
      min(calc(100% - 56px), 1000px);
  }


  .prayer-grid {
    grid-template-columns:
      repeat(3, minmax(0, 1fr));
  }


  .announcement-grid {
    grid-template-columns:
      repeat(2, 1fr);
  }


  .announcement:last-child {
    grid-column:
      1 / -1;
  }


  .story-layout {
    grid-template-columns:
      1fr 1fr;
  }


  .story-image-card {
    padding: 12px;
  }


  .gallery-row {
    grid-template-columns:
      repeat(2, 1fr);

    grid-template-rows:
      repeat(2, 230px);
  }


  .gallery-row article:first-child {
    grid-row: auto;
  }

}


/* =========================================================
   TABLET STORY FIX
   ========================================================= */

@media (max-width: 1100px) and (min-width: 768px) {

  .story-layout {
    grid-template-columns:
      0.9fr 1.1fr;

    gap: 42px;

    min-height: auto;
  }

}


/* =========================================================
   MOBILE ≤ 767px
   ========================================================= */

@media (max-width: 767px) {

  .content {
    width:
      calc(100% - 32px);
  }


  /* =======================================================
     MOBILE HERO
     ======================================================= */
@media (max-width: 767px) {

  .hero {
    min-height: 100svh;
    height: 100svh;

    background: #11100d;
  }

  .hero-video {
  object-fit: cover;
  object-position: 58% center;
  transform: scale(1.03) !important;
}

  /*
   * Soft atmospheric layer behind the video.
   * This removes the ugly black-bar feeling
   * when the source video has a different ratio.
   */
  .hero::before {
    content: "";

    position: absolute;
    inset: -8%;

    z-index: -1;

    background:
      inherit;

    filter:
      blur(24px);

    transform:
      scale(1.08);

    opacity:
      0.8;
  }

  .hero-overlay {
    background:
      linear-gradient(
        180deg,
        rgba(10, 9, 7, 0.42) 0%,
        rgba(10, 9, 7, 0.08) 38%,
        rgba(10, 9, 7, 0.18) 62%,
        rgba(10, 9, 7, 0.78) 100%
      );
  }

  .hero-vignette {
    background:
      radial-gradient(
        ellipse at center,
        transparent 30%,
        rgba(0, 0, 0, 0.38) 100%
      );
  }

  .hero-content {
    width: 100%;
  }

  .hero-brand-card {
    width:
      calc(100% - 32px);

    min-height: 220px;

    padding:
      28px 22px 24px;
  }

  .hero-logo {
    width: 76%;
  }

  .hero-bottom {
    bottom: 62px;
  }

  .scroll-cue {
    bottom: 24px;
  }
}


  /* =======================================================
     SECTION SPACING
     ======================================================= */

  .prayers-cover {
    border-radius:
      18px 18px 0 0;
  }


  .prayers,
  .notices,
  .gallery {
    padding:
      76px 0;
  }


  .announcements,
  .story {
    padding:
      82px 0;
  }


  .header-row {
    align-items:
      flex-start;

    margin-bottom:
      26px;
  }


  .date > span {
    display:
      none;
  }


  /* =======================================================
     PRAYER MOBILE CAROUSEL
     ======================================================= */

  .prayer-grid {
    display:
      flex;

    overflow-x:
      auto;

    overflow-y:
      hidden;

    gap:
      14px;

    margin-inline:
      -16px;

    padding:
      4px 16px 18px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline:
      16px;

    -webkit-overflow-scrolling:
      touch;

    overscroll-behavior-x:
      contain;

    scrollbar-width:
      none;
  }


  .prayer-grid::-webkit-scrollbar {
    display:
      none;
  }


  .prayer {
    flex:
      0 0 72vw;

    min-height:
      220px;

    padding:
      22px;

    scroll-snap-align:
      start;

    transform:
      none;
  }


  .prayer strong {
    font-size:
      clamp(36px, 10vw, 44px);
  }


  .prayer.active {
    transform:
      none;
  }


  .prayer-now {
    top:
      16px;

    font-size:
      8px;

    padding:
      5px 10px 5px 7px;
  }


  .prayer-now-dot {
    width:
      5px;

    height:
      5px;
  }


  /* =======================================================
     JUMMAH
     ======================================================= */

  .jummah {
    min-height:
      0;

    align-items:
      flex-start;

    flex-direction:
      column;

    gap:
      12px;

    padding:
      20px;
  }


  .jummah > div {
    width:
      100%;
  }


  .jummah strong {
    margin-left:
      0;

    font-size:
      13px;

    white-space:
      normal;
  }


  .jummah-arrow {
    display:
      none;
  }


  /* =======================================================
     ANNOUNCEMENT MOBILE CAROUSEL
     ======================================================= */

  .announcement-grid {

    display:
      flex;

    overflow-x:
      auto;

    overflow-y:
      hidden;

    gap:
      16px;

    margin-inline:
      -16px;

    padding:
      0 16px 14px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline:
      16px;

    -webkit-overflow-scrolling:
      touch;

    overscroll-behavior-x:
      contain;

    scrollbar-width:
      none;

    /*
     * IMPORTANT:
     * Do NOT stretch cards to the
     * same height.
     */
    align-items:
      flex-start;
  }


  .announcement-grid::-webkit-scrollbar {
    display:
      none;
  }


  .announcement {

    /*
     * Natural height based on
     * image + actual content.
     */
    flex:
      0 0 82vw;

    height:
      auto;

    min-height:
      0;

    align-self:
      flex-start;

    scroll-snap-align:
      start;
  }


  /*
   * Consistent image size while
   * allowing the card below it
   * to naturally shrink.
   */
  .image-box {

    height:
      auto;

    min-height:
      0;

    aspect-ratio:
      4 / 3;
  }


  .announcement-copy {

    padding:
      20px 18px 22px;

    height:
      auto;

    min-height:
      0;
  }


  .announcement-copy time {
    margin-bottom:
      9px;

    font-size:
      9px;
  }


  .announcement h3 {

    font-size:
      24px;

    line-height:
      1.06;
  }


  .announcement-copy p {

    margin-top:
      12px;

    font-size:
      11.5px;

    line-height:
      1.7;
  }


  /*
   * The CTA follows the description
   * immediately instead of being
   * pushed to the bottom.
   */
  .announcement-copy .card-arrow {

    margin-top:
      13px;

    font-size:
      9px;

    gap:
      8px;
  }


  .announcement-tag {

    top:
      14px;

    left:
      14px;

    padding:
      6px 9px;

    font-size:
      8px;
  }


  .announcement-number {

    right:
      14px;

    bottom:
      12px;

    font-size:
      17px;
  }


  /*
   * Empty media gets exactly the
   * same image footprint as real media.
   */
  .announcement-placeholder {
    min-height:
      0;
  }


  /* =======================================================
     NOTICE MOBILE CAROUSEL
     ======================================================= */

  .notice-grid {

    display:
      flex;

    overflow-x:
      auto;

    gap:
      14px;

    margin-inline:
      -16px;

    padding:
      0 16px 12px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline:
      16px;

    -webkit-overflow-scrolling:
      touch;

    overscroll-behavior-x:
      contain;

    scrollbar-width:
      none;
  }


  .notice-grid::-webkit-scrollbar {
    display:
      none;
  }


  .notice {

    flex:
      0 0 84vw;

    min-height:
      190px;

    scroll-snap-align:
      start;
  }


  .notice-image {

    width:
      110px;

    flex-basis:
      110px;
  }


  .notice-copy {

    padding:
      22px;
  }


  /* =======================================================
     STORY
     ======================================================= */

  .story-layout {
    display:
      block;

    min-height:
      auto;
  }


  .story-card {
    padding:
      38px 26px;

    border-radius:
      var(--radius-lg);
  }


  .story-card > p {

    margin:
      22px 0;

    font-size:
      14px;

    line-height:
      1.85;
  }


  .story-image-card {

    min-height:
      320px;

    margin-top:
      14px;

    padding:
      11px;

    border-radius:
      var(--radius-lg);
  }


  .story-image-card::before {

    inset:
      6px;

    border-radius:
      calc(var(--radius-lg) - 5px);
  }


  .story-image-card img {

    border-radius:
      calc(var(--radius-lg) - 5px);
  }


  /* =======================================================
     GALLERY MOBILE
     ======================================================= */

  .gallery-row {

    display:
      flex;

    overflow-x:
      auto;

    gap:
      14px;

    margin-inline:
      -16px;

    padding:
      0 16px 12px;

    scroll-snap-type:
      x proximity;

    scroll-padding-inline:
      16px;

    -webkit-overflow-scrolling:
      touch;

    overscroll-behavior-x:
      contain;

    scrollbar-width:
      none;
  }


  .gallery-row::-webkit-scrollbar {
    display:
      none;
  }


  .gallery-row article,
  .gallery-row article:first-child {

    flex:
      0 0 82vw;

    height:
      300px;

    scroll-snap-align:
      start;
  }


  /* =======================================================
     MOBILE CAROUSEL HINT
     ======================================================= */

  .carousel-hint {

    display:
      flex;

    align-items:
      center;

    gap:
      10px;

    margin-top:
      14px;

    color:
      var(--text-muted);

    font-family:
      "Inter",
      sans-serif;

    font-size:
      9px;

    font-weight:
      500;

    letter-spacing:
      0.12em;

    text-transform:
      uppercase;
  }


  .carousel-hint-line {

    position:
      relative;

    width:
      34px;

    height:
      1px;

    overflow:
      hidden;

    background:
      rgba(107, 94, 69, 0.25);
  }


  .carousel-hint-line span {

    position:
      absolute;

    top:
      0;

    left:
      0;

    width:
      14px;

    height:
      1px;

    background:
      var(--gold);

    animation:
      carousel-slide
      1.8s
      ease-in-out
      infinite;
  }


  .carousel-hint-arrow {

    color:
      var(--gold);

    font-size:
      15px;

    animation:
      carousel-arrow
      1.8s
      ease-in-out
      infinite;
  }


  @keyframes carousel-slide {

    0%,
    100% {
      transform:
        translateX(0);
    }

    50% {
      transform:
        translateX(20px);
    }

  }


  @keyframes carousel-arrow {

    0%,
    100% {
      transform:
        translateX(0);
    }

    50% {
      transform:
        translateX(4px);
    }

  }

}


/* =========================================================
   REDUCED MOTION
   ========================================================= */

@media (prefers-reduced-motion: reduce) {

  html {
    scroll-behavior:
      auto;
  }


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


  .hero-video {
    transform:
      translate3d(0, 0, 0)
      scale(1) !important;
  }


  .hero-brand-tile {
    opacity:
      1;
  }


  .hero-logo {
    width:
      min(390px, 72%);

    opacity:
      1;

    transform:
      none;
  }


  .hero-basmala {
    opacity:
      0.85;
  }


  .hero-sub {
    opacity:
      0.85;
  }

}

</style>