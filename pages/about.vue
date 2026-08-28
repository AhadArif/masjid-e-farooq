<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount,
} from "vue";

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({

  title:
    "About Us — Masjid E Farooq, Frazer Town",

  description:
    "Learn about the history, vision, and community behind Masjid E Farooq — a new mosque opened in January 2026 in Frazer Town, Bengaluru, Karnataka.",

  ogTitle:
    "About Masjid E Farooq — Frazer Town, Bengaluru",

  ogDescription:
    "The history, vision, and community behind Masjid E Farooq, Frazer Town, Bengaluru — opened 1st January 2026.",

  ogUrl:
    "https://masjidefarooq.com/about",

  ogType:
    "website",

  ogImage:
    "https://masjidefarooq.com/image.png",

  ogLocale:
    "en_IN",

  ogSiteName:
    "Masjid E Farooq",

  twitterCard:
    "summary_large_image",

  twitterTitle:
    "About Masjid E Farooq — Frazer Town, Bengaluru",

  twitterDescription:
    "The story behind Masjid E Farooq — opened January 2026 in Frazer Town, Bengaluru.",

  twitterImage:
    "https://masjidefarooq.com/image.png",

});

useHead({

  link: [
    {
      rel: "canonical",
      href: "https://masjidefarooq.com/about",
    },
  ],

});


/* =========================================================
   DATE COUNTER
   ========================================================= */

const displayDay = ref("00");
const displayMonth = ref("00");
const displayYear = ref("0000");

let counterObserver = null;
let counterFrames = [];
let counterStarted = false;


/* =========================================================
   ANIMATE NUMBER
   ========================================================= */

function animateValue(
  from,
  to,
  duration,
  update
) {

  const start =
    performance.now();

  function tick(now) {

    const progress =
      Math.min(
        (now - start) / duration,
        1
      );

    // Smooth ease-out
    const eased =
      1 -
      Math.pow(
        1 - progress,
        4
      );

    const value =
      Math.round(
        from +
        (to - from) *
        eased
      );

    update(value);

    if (progress < 1) {

      const frame =
        requestAnimationFrame(
          tick
        );

      counterFrames.push(frame);

    }

  }

  const frame =
    requestAnimationFrame(
      tick
    );

  counterFrames.push(frame);
}


/* =========================================================
   START DATE COUNTER
   ========================================================= */

function startDateCounter() {

  if (counterStarted) return;

  counterStarted = true;


  /* =======================================================
     REDUCED MOTION
     ======================================================= */

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {

    displayDay.value =
      "01";

    displayMonth.value =
      "01";

    displayYear.value =
      "2026";

    return;
  }


  /* =======================================================
     DAY
     ======================================================= */

  animateValue(
    0,
    1,
    650,
    (value) => {

      displayDay.value =
        String(value)
          .padStart(2, "0");

    }
  );


  /* =======================================================
     MONTH
     ======================================================= */

  const monthTimer =
    window.setTimeout(() => {

      animateValue(
        0,
        1,
        700,
        (value) => {

          displayMonth.value =
            String(value)
              .padStart(2, "0");

        }
      );

    }, 180);

  counterFrames.push(
    monthTimer
  );


  /* =======================================================
     YEAR
     ======================================================= */

  const yearTimer =
    window.setTimeout(() => {

      animateValue(
        0,
        2026,
        1500,
        (value) => {

          displayYear.value =
            String(value)
              .padStart(4, "0");

        }
      );

    }, 360);

  counterFrames.push(
    yearTimer
  );

}


/* =========================================================
   MOUNT
   ========================================================= */

onMounted(() => {

  const dateCard =
    document.querySelector(
      ".date-card"
    );

  if (!dateCard) return;


  counterObserver =
    new IntersectionObserver(
      (entries) => {

        if (
          entries[0]?.isIntersecting
        ) {

          startDateCounter();

          counterObserver?.disconnect();

        }

      },
      {
        threshold: 0.35,
      }
    );


  counterObserver.observe(
    dateCard
  );

});


/* =========================================================
   CLEANUP
   ========================================================= */

onBeforeUnmount(() => {

  counterObserver?.disconnect();


  counterFrames.forEach(
    (item) => {

      if (
        typeof item === "number"
      ) {

        cancelAnimationFrame(
          item
        );

      } else {

        clearTimeout(
          item
        );

      }

    }
  );

  counterFrames = [];

});
</script>


<template>

  <main class="about-page">


    <!-- =====================================================
         ABOUT HERO
         ===================================================== -->

    <section class="about-hero section-shell">

      <div class="about-hero-inner">

        <span class="eyebrow">
          Our Story
        </span>

        <h1>

          The Culmination of

          <em>
            Years of Dreams
          </em>

        </h1>

        <p>
          Masjid E Farooq was built for the people of
          Fraser Town — a place to pray, gather, and belong.
        </p>

      </div>

    </section>



    <!-- =====================================================
         STORY
         ===================================================== -->

    <section class="about-story section-shell">

      <div class="content">

        <div class="story-grid">


          <!-- LEFT -->

          <div class="story-left">

            <div class="story-heading">

              <span class="eyebrow">
                The Beginning
              </span>

              <h2 class="story-h2">

                A Masjid Built

                <br />

                With Purpose

              </h2>

            </div>


            <div class="story-copy">

              <p>
                Masjid E Farooq stands as a landmark of faith
                and community in the heart of Fraser Town, Bengaluru.
              </p>

              <p>
                Founded by Mohammed Fuzail Farook, the masjid
                follows the Ahle Sunnat Wa Jama'at, Hanafi tradition.
              </p>

              <p>
                After years of planning, dedication and community
                effort, Masjid E Farooq opened its doors on the
                1st of January 2026.
              </p>

              <p>
                It was created not simply as a place of prayer,
                but as a place where people can gather, learn,
                reflect and belong.
              </p>

            </div>

          </div>



          <!-- RIGHT: PLAQUE -->

          <div class="story-image-card">

            <img
              src="/images/story.png"
              alt="Foundation plaques of Masjid E Farooq"
            />

          </div>

        </div>

      </div>

    </section>



    <!-- =====================================================
         IDENTITY
         ===================================================== -->

    <section class="about-identity section-shell">

      <div class="content">

        <div class="identity-layout">


          <div class="identity-card">

            <span class="eyebrow">
              Our Identity
            </span>

            <h2>
              Faith. Community. Belonging.
            </h2>

            <p>
              Masjid E Farooq is a place for everyone —
              the young, the old, families, neighbours and
              all who seek a place of prayer and community.
            </p>

          </div>


          <div class="identity-emblem-wrap">

            <img
              src="/image.png"
              alt="Masjid E Farooq emblem"
              class="identity-emblem"
            />

          </div>

        </div>

      </div>

    </section>



    <!-- =====================================================
         INAUGURATION
         ===================================================== -->

    <section class="about-date section-shell">

      <div class="content">

        <div class="date-card">

          <span class="eyebrow">
            Inauguration
          </span>


          <strong
            class="date-number"
            aria-label="1 January 2026"
          >

            <span class="date-part">
              {{ displayDay }}
            </span>

            <span
              class="date-dot"
              aria-hidden="true"
            >
              ·
            </span>

            <span class="date-part">
              {{ displayMonth }}
            </span>

            <span
              class="date-dot"
              aria-hidden="true"
            >
              ·
            </span>

            <span
              class="date-part date-year"
            >
              {{ displayYear }}
            </span>

          </strong>


          <span class="date-hijri">
            11th Rajab 1447 AH
          </span>

        </div>

      </div>

    </section>



    <!-- =====================================================
         FOUNDER
         ===================================================== -->

    <section class="about-founder section-shell">

      <div class="content founder-grid">

        <div>

          <span class="eyebrow">
            The Founder
          </span>

          <h2 class="founder-h2">

            Mohammed

            <br />

            Fuzail Farook

          </h2>

        </div>


        <div>

          <p class="founder-p">

            Masjid E Farooq was founded with the vision of
            creating a lasting place of faith and community
            for the people of Fraser Town. His dedication
            and generosity made this masjid a reality for
            generations to come.

          </p>

        </div>

      </div>

    </section>



    <!-- =====================================================
         TEAM
         ===================================================== -->

    <section class="about-team section-shell">

      <div class="content">

        <div class="team-header">

          <span class="eyebrow">
            The People Behind The Masjid
          </span>

          <h2 class="team-h2">
            Our Team
          </h2>

          <p class="team-p">

            The masjid is guided by a dedicated team of scholars,
            staff, and volunteers who ensure every aspect of
            Masjid E Farooq runs with care, sincerity, and purpose.

          </p>

        </div>


        <div class="team-image-wrap">

          <img
            src="/images/team.png"
            alt="The team of Masjid E Farooq"
          />

        </div>

      </div>

    </section>



    <!-- =====================================================
         COMMUNITY + MAP
         ===================================================== -->

    <section class="about-closing section-shell">

      <div class="content">

        <div class="community-layout">


          <!-- LEFT -->

          <div class="community-copy">

            <span class="eyebrow">
              Masjid E Farooq
            </span>

            <h2>

              A Place

              <br />

              Everyone Belongs.

            </h2>

            <p>

              Stay connected with Masjid E Farooq through
              our WhatsApp Community for announcements,
              updates, events and important information.

            </p>


            <!-- WHATSAPP -->

            <a
              href="https://whatsapp.com/channel/0029VbCWQmrF1YlbtRyNpw1Z"
              target="_blank"
              rel="noopener noreferrer"
              class="community-button"
            >

              <svg
                class="whatsapp-icon"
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


              <span>
                Follow our Community
              </span>


              <span class="community-arrow">
                →
              </span>

            </a>

          </div>



          <!-- RIGHT: MAP -->

          <div class="community-map-wrap">

            <iframe
              src="https://www.google.com/maps?q=Masjid%20E%20Farooq%2C%2015%20Robertson%20Road%2C%20Frazer%20Town%2C%20Bengaluru%20560005&output=embed"
              title="Masjid E Farooq location"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>

          </div>

        </div>

      </div>

    </section>


  </main>

</template>



<style scoped>

/* =========================================================
   PAGE BASE
   ========================================================= */

.about-page {
  background:
    var(--bg);
}


.content {
  width:
    min(
      1380px,
      calc(100% - 96px)
    );

  margin-inline:
    auto;
}


.eyebrow {
  display:
    block;

  margin-bottom:
    14px;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.2em;

  text-transform:
    uppercase;
}



/* =========================================================
   ABOUT HERO
   ========================================================= */

.about-hero {
  min-height:
    72vh;

  display:
    flex;

  align-items:
    center;

  background:
    radial-gradient(
      circle at 80% 30%,
      rgba(
        184,
        131,
        42,
        0.12
      ),
      transparent 35%
    ),
    var(--bg-alt);
}


.about-hero-inner {
  width:
    min(
      850px,
      calc(100% - 96px)
    );

  margin-inline:
    auto;
}


.about-hero h1 {
  max-width:
    800px;

  color:
    var(--text);

  font-size:
    clamp(
      54px,
      7vw,
      100px
    );

  line-height:
    0.92;
}


.about-hero h1 em {
  display:
    block;

  color:
    var(--gold);

  font-style:
    normal;
}


.about-hero p {
  max-width:
    600px;

  margin-top:
    32px;

  color:
    var(--text-muted);

  font-size:
    15px;

  line-height:
    1.9;
}



/* =========================================================
   STORY
   ========================================================= */

.about-story {
  padding:
    100px 0 110px;

  background:
    var(--bg);
}


.story-grid {
  display:
    grid;

  grid-template-columns:
    0.86fr 1.14fr;

  gap:
    60px;

  align-items:
    start;
}


.story-left {
  display:
    flex;

  flex-direction:
    column;
}


.story-heading {
  margin-bottom:
    36px;
}


.story-h2 {
  margin:
    0;

  color:
    var(--text);

  font-size:
    clamp(
      38px,
      4.5vw,
      62px
    );

  line-height:
    1;
}


.story-copy p {
  margin:
    0 0 20px;

  color:
    var(--text-muted);

  font-size:
    15px;

  line-height:
    1.9;
}


.story-copy p:last-child {
  margin-bottom:
    0;
}



/* =========================================================
   PLAQUE
   ========================================================= */

.story-image-card {
  position:
    relative;

  width:
    100%;

  background:
    var(--surface);

  border:
    1px solid
    var(--gold);

  border-radius:
    var(--radius-lg);

  overflow:
    hidden;

  padding:
    14px;

  box-shadow:
    inset 0 0 0 2px var(--surface),
    inset 0 0 0 3px rgba(
      184,
      131,
      42,
      0.72
    ),
    0 14px 50px rgba(
      40,
      32,
      22,
      0.14
    );

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;
}


.story-image-card::before {
  content:
    "";

  position:
    absolute;

  inset:
    7px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.45
    );

  border-radius:
    calc(
      var(--radius-lg) - 4px
    );

  pointer-events:
    none;

  z-index:
    2;
}


.story-image-card img {
  position:
    relative;

  z-index:
    1;

  width:
    100%;

  height:
    auto;

  display:
    block;

  border-radius:
    calc(
      var(--radius-lg) - 4px
    );
}



/* =========================================================
   IDENTITY
   ========================================================= */

.about-identity {
  padding:
    110px 0;

  background:
    var(--surface);
}


.identity-layout {
  display:
    flex;

  align-items:
    center;

  justify-content:
    flex-start;

  gap:
    170px;
}


.identity-card {
  max-width:
    850px;

  flex:
    0 1 850px;

  padding:
    70px;

  background:
    radial-gradient(
      circle at 0% 0%,
      rgba(
        184,
        131,
        42,
        0.12
      ),
      transparent 45%
    ),
    var(--surface-soft);

  border:
    1px solid
    rgba(
      255,
      255,
      255,
      0.08
    );

  border-radius:
    var(--radius-lg);
}


.identity-card h2 {
  max-width:
    700px;

  color:
    var(--text-light);

  font-size:
    clamp(
      42px,
      5vw,
      70px
    );

  line-height:
    0.95;
}


.identity-card p {
  max-width:
    650px;

  margin-top:
    28px;

  color:
    rgba(
      245,
      239,
      228,
      0.68
    );

  font-size:
    15px;

  line-height:
    1.9;
}



/* =========================================================
   EMBLEM
   ========================================================= */

.identity-emblem-wrap {
  flex:
    0 0 260px;

  width:
    260px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;
}


.identity-emblem {
  width:
    100%;

  height:
    auto;

  display:
    block;

  object-fit:
    contain;
}



/* =========================================================
   INAUGURATION
   ========================================================= */

.about-date {
  padding:
    130px 0;

  background:
    var(--bg-alt);
}


.date-card {
  display:
    flex;

  flex-direction:
    column;

  align-items:
    center;

  text-align:
    center;
}


.date-number {
  display:
    flex;

  align-items:
    center;

  justify-content:
    center;

  gap:
    0.18em;

  margin-top:
    8px;

  color:
    var(--text);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    clamp(
      48px,
      7vw,
      92px
    );

  font-weight:
    300;

  letter-spacing:
    0.08em;

  line-height:
    1;

  font-variant-numeric:
    tabular-nums;

  white-space:
    nowrap;
}


.date-part {
  display:
    inline-block;

  min-width:
    2ch;

  text-align:
    center;
}


.date-year {
  min-width:
    4ch;
}


.date-dot {
  display:
    inline-block;

  color:
    var(--gold-muted);

  font-family:
    "Cormorant Garamond",
    serif;

  font-weight:
    400;
}


.date-hijri {
  display:
    block;

  margin-top:
    20px;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    10px;

  font-weight:
    600;

  letter-spacing:
    0.2em;

  text-transform:
    uppercase;
}



/* =========================================================
   FOUNDER
   ========================================================= */

.about-founder {
  padding:
    120px 0;

  background:
    var(--bg);
}


.founder-grid {
  display:
    grid;

  grid-template-columns:
    1fr 1fr;

  gap:
    80px;

  align-items:
    center;
}


.founder-h2 {
  margin:
    0;

  color:
    var(--text);

  font-size:
    clamp(
      42px,
      5vw,
      68px
    );

  line-height:
    1;
}


.founder-p {
  max-width:
    520px;

  margin:
    0;

  color:
    var(--text-muted);

  font-size:
    15px;

  line-height:
    1.9;
}



/* =========================================================
   TEAM
   ========================================================= */

.about-team {
  padding:
    120px 0;

  background:
    var(--bg-alt);
}


.team-header {
  max-width:
    680px;

  margin-bottom:
    56px;
}


.team-h2 {
  margin:
    0 0 18px;

  color:
    var(--text);

  font-size:
    clamp(
      40px,
      5vw,
      68px
    );

  line-height:
    0.95;
}


.team-p {
  margin:
    0;

  color:
    var(--text-muted);

  font-size:
    15px;

  line-height:
    1.9;
}


.team-image-wrap {
  width:
    100%;

  overflow:
    hidden;

  border:
    1px solid
    var(--border);

  border-radius:
    var(--radius-lg);

  background:
    var(--surface);

  box-shadow:
    0 10px 45px
    rgba(
      40,
      32,
      22,
      0.10
    );
}


.team-image-wrap img {
  width:
    100%;

  height:
    auto;

  display:
    block;
}



/* =========================================================
   COMMUNITY
   ========================================================= */

.about-closing {
  min-height:
    55vh;

  display:
    flex;

  align-items:
    center;

  background:
    radial-gradient(
      circle at 75% 50%,
      rgba(
        184,
        131,
        42,
        0.08
      ),
      transparent 40%
    ),
    var(--surface);
}


.community-layout {
  display:
    grid;

  grid-template-columns:
    1.15fr 0.85fr;

  gap:
    90px;

  align-items:
    center;
}


.community-copy {
  max-width:
    720px;
}


.community-copy h2 {
  margin:
    0;

  color:
    var(--text-light);

  font-size:
    clamp(
      50px,
      7vw,
      100px
    );

  line-height:
    0.9;
}


.community-copy p {
  max-width:
    560px;

  margin:
    28px 0 30px;

  color:
    rgba(
      245,
      239,
      228,
      0.62
    );

  font-size:
    15px;

  line-height:
    1.9;
}



/* =========================================================
   WHATSAPP
   ========================================================= */

.community-button {
  display:
    inline-flex;

  align-items:
    center;

  justify-content:
    center;

  gap:
    9px;

  min-height:
    44px;

  padding:
    11px 17px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.55
    );

  border-radius:
    9px;

  background:
    transparent;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.12em;

  line-height:
    1;

  text-transform:
    uppercase;

  text-decoration:
    none;

  transition:
    background
    0.25s ease,

    color
    0.25s ease,

    transform
    0.25s ease;
}


.whatsapp-icon {
  width:
    17px;

  height:
    17px;

  flex-shrink:
    0;
}


.community-arrow {
  margin-left:
    3px;

  font-size:
    14px;

  line-height:
    1;

  transition:
    transform
    0.25s ease;
}


@media (
  hover: hover
) and (
  pointer: fine
) {

  .community-button:hover {
    background:
      var(--gold);

    color:
      #17140f;

    transform:
      translateY(-2px);
  }


  .community-button:hover
  .community-arrow {
    transform:
      translateX(3px);
  }

}



/* =========================================================
   COMMUNITY MAP
   ========================================================= */

.community-map-wrap {
  position:
    relative;

  width:
    100%;

  max-width:
    430px;

  aspect-ratio:
    1 / 1;

  margin-inline:
    auto;

  overflow:
    hidden;

  background:
    var(--surface);

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.35
    );

  border-radius:
    var(--radius-lg);

  box-shadow:
    0 14px 50px
    rgba(
      0,
      0,
      0,
      0.18
    );
}


.community-map-wrap::before {
  content:
    "";

  position:
    absolute;

  inset:
    9px;

  z-index:
    2;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.25
    );

  border-radius:
    calc(
      var(--radius-lg) - 5px
    );

  pointer-events:
    none;
}


.community-map-wrap iframe {
  width:
    100%;

  height:
    100%;

  display:
    block;

  border:
    0;

  filter:
    saturate(0.72)
    sepia(0.08);
}



/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 1100px) and (min-width: 768px) {

  .content {
    width:
      min(
        calc(100% - 56px),
        1000px
      );
  }


  .story-grid {
    grid-template-columns:
      0.9fr 1.1fr;

    gap:
      42px;
  }


  .story-image-card {
    padding:
      12px;
  }


  .identity-layout {
    gap:
      40px;
  }


  .identity-card {
    padding:
      55px;
  }


  .identity-emblem-wrap {
    flex-basis:
      200px;

    width:
      200px;
  }


  .founder-grid {
    gap:
      50px;
  }


  .community-layout {
    gap:
      50px;
  }


  .community-copy h2 {
    font-size:
      clamp(
        48px,
        6vw,
        78px
      );
  }


  .community-map-wrap {
    max-width:
      350px;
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


  /* HERO */

  .about-hero {
    min-height:
      72vh;
  }


  .about-hero-inner {
    width:
      calc(100% - 32px);
  }


  .about-hero h1 {
    font-size:
      clamp(
        48px,
        14vw,
        72px
      );
  }


  .about-hero p {
    margin-top:
      26px;

    font-size:
      14px;
  }



  /* STORY */

  .about-story {
    padding:
      80px 0;
  }


  .story-grid {
    grid-template-columns:
      1fr;

    gap:
      42px;
  }


  .story-heading {
    margin-bottom:
      30px;
  }


  .story-h2 {
    font-size:
      clamp(
        38px,
        11vw,
        58px
      );
  }


  .story-copy p {
    font-size:
      14px;

    line-height:
      1.85;
  }


  .story-image-card {
    padding:
      11px;

    border-radius:
      var(--radius-lg);
  }


  .story-image-card::before {
    inset:
      6px;

    border-radius:
      calc(
        var(--radius-lg) - 5px
      );
  }


  .story-image-card img {
    border-radius:
      calc(
        var(--radius-lg) - 5px
      );
  }


/* =========================================================
   IDENTITY — MOBILE
   ========================================================= */

@media (max-width: 767px) {
  .about-identity {
    padding: 40px 0;
  }

  .identity-layout {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
  }

  .identity-card {
    width: 100%;
    max-width: 100%;

    /* IMPORTANT: remove inherited desktop height */
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;

    align-self: stretch;

    padding: 26px 20px;

    /* Let content determine the card height */
    flex: 0 0 auto;
  }

  .identity-card h2 {
    margin: 0;
    font-size: clamp(38px, 10vw, 52px);
    line-height: 0.98;
  }

  .identity-card p {
    margin-top: 14px;
    font-size: 13px;
    line-height: 1.6;
  }

  .identity-emblem-wrap {
    width: 120px;
    height: auto;
    flex: 0 0 auto;
  }

  .identity-emblem {
    display: block;
    width: 120px;
    height: auto;
  }
}

  /* DATE */

  .about-date {
    padding:
      90px 0;
  }


  .date-number {
    font-size:
      clamp(
        48px,
        15vw,
        76px
      );

    gap:
      0.12em;

    letter-spacing:
      0.03em;
  }


  .date-hijri {
    margin-top:
      18px;

    font-size:
      9px;

    letter-spacing:
      0.16em;
  }



  /* FOUNDER */

  .about-founder {
    padding:
      82px 0;
  }


  .founder-grid {
    grid-template-columns:
      1fr;

    gap:
      30px;
  }


  .founder-h2 {
    font-size:
      clamp(
        42px,
        12vw,
        62px
      );
  }


  .founder-p {
    font-size:
      14px;

    line-height:
      1.85;
  }



  /* TEAM */

  .about-team {
    padding:
      82px 0;
  }


  .team-header {
    margin-bottom:
      36px;
  }


  .team-h2 {
    font-size:
      clamp(
        42px,
        12vw,
        62px
      );
  }


  .team-p {
    font-size:
      14px;

    line-height:
      1.85;
  }


  .team-image-wrap {
    border-radius:
      var(--radius-lg);
  }



  /* COMMUNITY */

  .about-closing {
    min-height:
      auto;

    padding:
      90px 0;
  }


  .community-layout {
    grid-template-columns:
      1fr;

    gap:
      48px;
  }


  .community-copy h2 {
    font-size:
      clamp(
        50px,
        14vw,
        78px
      );
  }


  .community-copy p {
    margin-top:
      24px;

    font-size:
      14px;

    line-height:
      1.85;
  }


  .community-map-wrap {
    width:
      100%;

    max-width:
      320px;

    margin-inline:
      auto;
  }


  .community-button {
    min-height:
      44px;
  }

}

</style>