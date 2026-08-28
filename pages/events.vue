<script setup>

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({
  title: "Events — Masjid E Farooq, Frazer Town",
  description:
    "Upcoming Islamic events, Majalis, and community programmes at Masjid E Farooq, Frazer Town, Bengaluru.",
  ogTitle: "Events — Masjid E Farooq",
  ogDescription:
    "Upcoming gatherings, Majalis-e-Noor, and community events at Masjid E Farooq, Frazer Town, Bengaluru.",
  ogUrl: "https://masjidefarooq.com/events",
  ogType: "website",
  ogImage: "https://masjidefarooq.com/image.png",
  ogLocale: "en_IN",
  ogSiteName: "Masjid E Farooq",
  twitterCard: "summary_large_image",
  twitterTitle: "Events — Masjid E Farooq",
  twitterDescription:
    "Upcoming Islamic events and Majalis at Masjid E Farooq, Frazer Town, Bengaluru.",
  twitterImage: "https://masjidefarooq.com/image.png",
});

useHead({
  link: [{ rel: "canonical", href: "https://masjidefarooq.com/events" }],
});


/* =========================================================
   UPCOMING EVENTS
   ========================================================= */

const upcomingEvents = [
  {
    month: "AUG",
    day: "30",

    title:
      "Seerat-e-Rasool-e-Mukhtar",

    date:
      "Sunday, 30th August 2026",

    time:
      "Immediately after Maghrib Salah",

    category:
      "Majalis-e-Noor",

    description:
      "A gathering centred around the Seerat of our beloved Rasool Allah ﷺ, with Seerat MCQs and prizes for participants.",

    image:
      "/Majlis.jpg",

    placeholder:
      false,
  },


  {
    month: "SEP",
    day: "—",

    title:
      "Community Gathering",

    date:
      "Coming Soon",

    time:
      "Details to be announced",

    category:
      "Community",

    description:
      "Details of the next community gathering will be shared here once confirmed.",

    image:
      "/image.png",

    placeholder:
      true,
  },


  {
    month: "SEP",
    day: "—",

    title:
      "Mehfil-e-Darood",

    date:
      "Coming Soon",

    time:
      "After Isha",

    category:
      "Mehfil",

    description:
      "Come together to send abundant Durood and express our love for Rasool Allah ﷺ.",

    image:
      "/image.png",

    placeholder:
      true,
  },


  {
    month: "—",
    day: "—",

    title:
      "New Event",

    date:
      "To Be Announced",

    time:
      "Details coming soon",

    category:
      "Masjid E Farooq",

    description:
      "Information about this upcoming gathering will appear here when it is announced.",

    image:
      "/image.png",

    placeholder:
      true,
  },


  {
    month: "—",
    day: "—",

    title:
      "Community Programme",

    date:
      "To Be Announced",

    time:
      "Details coming soon",

    category:
      "Community",

    description:
      "A future community programme at Masjid E Farooq. More details will be shared soon.",

    image:
      "/image.png",

    placeholder:
      true,
  },


  {
    month: "—",

    day: "—",

    title:
      "Special Gathering",

    date:
      "To Be Announced",

    time:
      "Details coming soon",

    category:
      "Masjid E Farooq",

    description:
      "Upcoming programme information will be published here once the details are confirmed.",

    image:
      "/image.png",

    placeholder:
      true,
  },
];

</script>


<template>

  <main class="events-page">


    <!-- =====================================================
         HERO
         ===================================================== -->

    <section class="events-hero section-shell">

      <FlutedPanel side="left" />

      <FlutedPanel side="right" />


      <div class="content">

        <div class="events-hero-inner">

          <span class="hero-eyebrow">
            Community · Masjid E Farooq
          </span>


          <h1>
            Events
          </h1>


          <p>
            Gatherings, programmes and moments
            that bring our community together.
          </p>

        </div>

      </div>

    </section>


    <!-- =====================================================
         UPCOMING EVENTS
         ===================================================== -->

    <section
      class="upcoming section-shell"
    >

      <div class="content">


        <!-- =================================================
             SECTION HEADER
             ================================================= -->

        <div class="section-heading">

          <div>

            <span class="eyebrow">
              What's Happening
            </span>

            <h2>
              Upcoming Events
            </h2>

          </div>


          <p class="heading-note">
            Join us at Masjid E Farooq
            for gatherings of faith,
            learning and community.
          </p>

        </div>


        <!-- =================================================
             SIX EVENT CARDS
             ================================================= -->

        <div class="events-grid">

          <article
            v-for="(event, index) in upcomingEvents"
            :key="`${event.title}-${index}`"
            class="event-card"
            :class="{
              'event-card-placeholder':
                event.placeholder
            }"
          >


            <!-- =================================================
                 EVENT IMAGE
                 ================================================= -->

            <div class="event-image">


              <!-- ACTUAL EVENT IMAGE -->

              <img
                v-if="
                  event.image &&
                  !event.placeholder
                "
                :src="event.image"
                :alt="event.title"
                loading="lazy"
              />


              <!-- EMBLEM PLACEHOLDER -->

              <div
                v-else
                class="event-placeholder"
              >

                <img
                  src="/image.png"
                  alt=""
                  aria-hidden="true"
                />

                <span>
                  Details coming soon
                </span>

              </div>


              <!-- CATEGORY -->

              <span class="event-category">
                {{ event.category }}
              </span>


              <!-- NUMBER -->

              <span class="event-number">
                0{{ index + 1 }}
              </span>

            </div>


            <!-- =================================================
                 EVENT CONTENT
                 ================================================= -->

            <div class="event-content">


              <!-- DATE -->

              <div class="event-date">

                <span>
                  {{ event.month }}
                </span>

                <strong>
                  {{ event.day }}
                </strong>

              </div>


              <!-- DETAILS -->

              <div class="event-details">

                <span class="event-date-full">
                  {{ event.date }}
                </span>


                <h3>
                  {{ event.title }}
                </h3>


                <span class="event-time">
                  {{ event.time }}
                </span>


                <p>
                  {{ event.description }}
                </p>

              </div>

            </div>


            <!-- GOLD ACCENT -->

            <span class="event-accent" />

          </article>

        </div>


        <!-- =================================================
             MOBILE SWIPE HINT
             ================================================= -->

        <div
          class="carousel-hint"
          aria-hidden="true"
        >

          <span class="carousel-hint-line">
            <span />
          </span>

          <span>
            Swipe to explore
          </span>

          <span class="carousel-hint-arrow">
            →
          </span>

        </div>

      </div>

    </section>


    <!-- =====================================================
         COMMUNITY STATEMENT
         ===================================================== -->

    <section
      class="events-statement section-shell"
    >

      <div class="content">

        <div class="statement-card">

          <div class="statement-mark">
            01
          </div>


          <div class="statement-content">

            <span class="eyebrow">
              Together
            </span>


            <h2>
              A masjid is more than
              a place to pray.
            </h2>


            <p>
              It is where people meet, learn,
              remember, celebrate and grow together.
              Every gathering at Masjid E Farooq
              is an opportunity to strengthen
              the bonds of our community.
            </p>

          </div>


          <div class="statement-arabic arabic">
            وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى
          </div>

        </div>

      </div>

    </section>


    <!-- =====================================================
         CLOSING + WHATSAPP COMMUNITY
         ===================================================== -->

    <section
      class="events-closing section-shell"
    >

      <div class="content">

        <div class="closing-layout">


          <!-- =================================================
               LEFT: CLOSING MESSAGE
               ================================================= -->

          <div class="closing-inner">

            <span class="eyebrow">
              Masjid E Farooq
            </span>


            <h2>
              Come together.
              <br />
              Be part of it.
            </h2>


            <p>
              Stay connected with the masjid
              for the latest programmes,
              gatherings and announcements.
            </p>

          </div>


          <!-- =================================================
               RIGHT: WHATSAPP COMMUNITY
               ================================================= -->

          <div class="community-card">

            <span class="community-card-label">
              Stay Connected
            </span>


            <!-- WHATSAPP ICON -->

            <div class="community-card-icon">

              <svg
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

            </div>


            <!-- TITLE -->

            <h3>
              Join our
              <br />
              WhatsApp Community
            </h3>


            <!-- DESCRIPTION -->

            <p>
              Announcements, updates, events
              and important information from
              Masjid E Farooq.
            </p>


            <!-- BUTTON -->

            <a
              href="https://whatsapp.com/channel/0029VbCWQmrF1YlbtRyNpw1Z"
              target="_blank"
              rel="noopener noreferrer"
              class="community-card-button"
            >

              <span>
                Follow our Community
              </span>

              <span class="community-card-arrow">
                →
              </span>

            </a>

          </div>

        </div>

      </div>

    </section>


  </main>

</template>


<style scoped>

/* =========================================================
   BASE
   ========================================================= */

.events-page {
  background:
    var(--bg);

  color:
    var(--text);
}


.content {
  position:
    relative;

  z-index:
    2;

  width:
    min(
      1380px,
      calc(100% - 96px)
    );

  margin-inline:
    auto;
}


.section-shell {
  position:
    relative;

  overflow:
    hidden;
}


/* =========================================================
   SHARED EYEBROW
   ========================================================= */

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
   HERO
   ========================================================= */

.events-hero {
  min-height:
    470px;

  display:
    flex;

  align-items:
    center;

  padding:
    150px 0 100px;

  background:
    radial-gradient(
      circle at 75% 0%,
      rgba(
        184,
        131,
        42,
        0.13
      ),
      transparent 40%
    ),

    var(--surface);

  color:
    var(--text-light);
}


.events-hero-inner {
  max-width:
    850px;

  padding-left:
    30px;

  border-left:
    2px solid
    var(--gold);
}


.hero-eyebrow {
  display:
    block;

  margin-bottom:
    20px;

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


.events-hero h1 {
  margin:
    0;

  color:
    var(--text-light);

  font-size:
    clamp(
      64px,
      9vw,
      112px
    );

  line-height:
    0.88;
}


.events-hero p {
  max-width:
    610px;

  margin-top:
    28px;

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
   UPCOMING
   ========================================================= */

.upcoming {
  padding:
    110px 0 115px;

  background:
    var(--bg);
}


.section-heading {
  display:
    flex;

  align-items:
    flex-end;

  justify-content:
    space-between;

  gap:
    60px;

  margin-bottom:
    48px;
}


.section-heading h2 {
  margin:
    0;

  color:
    var(--text);

  font-size:
    clamp(
      44px,
      5vw,
      70px
    );

  line-height:
    0.9;
}


.heading-note {
  max-width:
    400px;

  margin:
    0;

  color:
    var(--text-muted);

  font-size:
    13px;

  line-height:
    1.8;
}


/* =========================================================
   SIX CARD GRID
   ========================================================= */

.events-grid {
  display:
    grid;

  grid-template-columns:
    repeat(
      3,
      minmax(0, 1fr)
    );

  gap:
    20px;
}


/* =========================================================
   EVENT CARD
   ========================================================= */

.event-card {
  position:
    relative;

  overflow:
    hidden;

  min-width:
    0;

  background:
    var(--surface);

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.16
    );

  border-radius:
    var(--radius-lg);

  box-shadow:
    0 8px 30px
    rgba(
      40,
      32,
      22,
      0.07
    );

  transition:
    transform
    0.45s
    cubic-bezier(
      .22,
      1,
      .36,
      1
    ),

    box-shadow
    0.45s
    ease,

    border-color
    0.35s
    ease;
}


/* =========================================================
   EVENT IMAGE
   ========================================================= */

.event-image {
  position:
    relative;

  height:
    255px;

  overflow:
    hidden;

  background:
    var(--surface-soft);
}


.event-image > img {
  width:
    100%;

  height:
    100%;

  display:
    block;

  object-fit:
    cover;

  object-position:
    center;

  transition:
    transform
    0.6s
    cubic-bezier(
      .22,
      1,
      .36,
      1
    );
}


/* =========================================================
   PLACEHOLDER
   ========================================================= */

.event-placeholder {
  position:
    absolute;

  inset:
    0;

  display:
    flex;

  flex-direction:
    column;

  align-items:
    center;

  justify-content:
    center;

  gap:
    16px;

  background:
    radial-gradient(
      circle at center,
      rgba(
        184,
        131,
        42,
        0.09
      ),
      transparent 55%
    ),

    var(--surface);
}


.event-placeholder img {
  width:
    78px;

  height:
    78px;

  object-fit:
    contain;

  opacity:
    0.28;

  filter:
    saturate(0.8);
}


.event-placeholder span {
  color:
    var(--gold-muted);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.15em;

  text-transform:
    uppercase;
}


/* =========================================================
   IMAGE OVERLAY
   ========================================================= */

.event-image::after {
  content:
    "";

  position:
    absolute;

  inset:
    0;

  background:
    linear-gradient(
      180deg,
      transparent 45%,
      rgba(
        0,
        0,
        0,
        0.52
      )
      100%
    );

  pointer-events:
    none;
}


/* =========================================================
   CATEGORY
   ========================================================= */

.event-category {
  position:
    absolute;

  z-index:
    2;

  top:
    18px;

  left:
    18px;

  padding:
    7px 10px;

  border:
    1px solid
    rgba(
      210,
      164,
      79,
      0.55
    );

  border-radius:
    999px;

  background:
    rgba(
      20,
      18,
      14,
      0.78
    );

  color:
    #D9AE5B;

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.12em;

  text-transform:
    uppercase;
}


/* =========================================================
   NUMBER
   ========================================================= */

.event-number {
  position:
    absolute;

  z-index:
    2;

  right:
    18px;

  bottom:
    15px;

  color:
    rgba(
      255,
      255,
      255,
      0.62
    );

  font:
    20px
    "Cormorant Garamond",
    serif;
}


/* =========================================================
   EVENT CONTENT
   ========================================================= */

.event-content {
  display:
    grid;

  grid-template-columns:
    70px 1fr;

  gap:
    18px;

  padding:
    25px 24px 30px;
}


/* =========================================================
   DATE BLOCK
   ========================================================= */

.event-date {
  display:
    flex;

  flex-direction:
    column;

  align-items:
    center;

  justify-content:
    flex-start;

  padding-top:
    2px;

  padding-right:
    18px;

  border-right:
    1px solid
    rgba(
      184,
      131,
      42,
      0.18
    );
}


.event-date span {
  color:
    var(--gold);

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.14em;
}


.event-date strong {
  margin-top:
    3px;

  color:
    var(--text-light);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    38px;

  font-weight:
    400;

  line-height:
    0.9;
}


/* =========================================================
   EVENT DETAILS
   ========================================================= */

.event-date-full {
  display:
    block;

  margin-bottom:
    8px;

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
    0.04em;
}


.event-details h3 {
  color:
    var(--text-light);

  font-size:
    25px;

  line-height:
    1.05;
}


.event-time {
  display:
    block;

  margin-top:
    10px;

  color:
    rgba(
      245,
      239,
      228,
      0.48
    );

  font-size:
    10px;

  line-height:
    1.5;
}


.event-details p {
  margin-top:
    14px;

  color:
    rgba(
      245,
      239,
      228,
      0.64
    );

  font-size:
    12px;

  line-height:
    1.75;
}


/* =========================================================
   CARD ACCENT
   ========================================================= */

.event-accent {
  position:
    absolute;

  left:
    0;

  bottom:
    0;

  width:
    0;

  height:
    3px;

  background:
    var(--gold);

  transition:
    width
    0.45s
    ease;
}


.event-card-placeholder {
  background:
    linear-gradient(
      145deg,
      rgba(
        184,
        131,
        42,
        0.04
      ),
      var(--surface)
    );
}


/* =========================================================
   COMMUNITY STATEMENT
   ========================================================= */

.events-statement {
  padding:
    105px 0;

  background:
    var(--surface);
}


.statement-card {
  position:
    relative;

  min-height:
    390px;

  display:
    flex;

  align-items:
    center;

  padding:
    70px;

  overflow:
    hidden;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.28
    );

  border-radius:
    var(--radius-lg);

  background:
    radial-gradient(
      circle at 0% 50%,
      rgba(
        184,
        131,
        42,
        0.13
      ),
      transparent 42%
    ),

    var(--surface-soft);
}


.statement-mark {
  position:
    absolute;

  top:
    26px;

  right:
    30px;

  color:
    rgba(
      210,
      164,
      79,
      0.25
    );

  font:
    22px
    "Cormorant Garamond",
    serif;
}


.statement-content {
  max-width:
    720px;
}


.statement-content h2 {
  margin:
    0;

  color:
    var(--text-light);

  font-size:
    clamp(
      42px,
      5vw,
      70px
    );

  line-height:
    0.92;
}


.statement-content p {
  max-width:
    620px;

  margin-top:
    25px;

  color:
    rgba(
      245,
      239,
      228,
      0.6
    );

  font-size:
    14px;

  line-height:
    1.9;
}


.statement-arabic {
  position:
    absolute;

  right:
    60px;

  bottom:
    50px;

  color:
    rgba(
      184,
      131,
      42,
      0.28
    );

  font-size:
    34px;

  white-space:
    nowrap;
}


/* =========================================================
   CLOSING
   ========================================================= */

.events-closing {
  padding:
    100px 0;

  background:
    var(--bg);
}


.closing-layout {
  display:
    grid;

  grid-template-columns:
    minmax(0, 2.2fr)
    minmax(300px, 0.8fr);

  gap:
    22px;

  align-items:
    stretch;
}


/* =========================================================
   LEFT CLOSING CARD
   ========================================================= */

.closing-inner {
  min-height:
    390px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    center;

  padding:
    70px 80px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.22
    );

  border-radius:
    var(--radius-lg);

  background:
    rgba(
      255,
      255,
      255,
      0.1
    );
}


.closing-inner h2 {
  color:
    var(--text);

  font-size:
    clamp(
      50px,
      7vw,
      92px
    );

  line-height:
    0.88;
}


.closing-inner p {
  max-width:
    560px;

  margin-top:
    24px;

  color:
    var(--text-muted);

  font-size:
    13px;

  line-height:
    1.8;
}


/* =========================================================
   WHATSAPP COMMUNITY CARD
   ========================================================= */

.community-card {
  position:
    relative;

  min-height:
    390px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    center;

  padding:
    46px 40px;

  overflow:
    hidden;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.3
    );

  border-radius:
    var(--radius-lg);

  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(
        184,
        131,
        42,
        0.13
      ),
      transparent 48%
    ),

    var(--surface);

  color:
    var(--text-light);

  box-shadow:
    0 14px 45px
    rgba(
      40,
      32,
      22,
      0.12
    );
}


/* INNER BORDER */

.community-card::before {
  content:
    "";

  position:
    absolute;

  inset:
    10px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.13
    );

  border-radius:
    calc(
      var(--radius-lg) - 4px
    );

  pointer-events:
    none;
}


/* =========================================================
   COMMUNITY LABEL
   ========================================================= */

.community-card-label {
  position:
    relative;

  z-index:
    1;

  margin-bottom:
    24px;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.18em;

  text-transform:
    uppercase;
}


/* =========================================================
   WHATSAPP ICON
   ========================================================= */

.community-card-icon {
  position:
    absolute;

  top:
    34px;

  right:
    34px;

  width:
    38px;

  height:
    38px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;

  color:
    var(--gold);

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.38
    );

  border-radius:
    50%;
}


.community-card-icon svg {
  width:
    19px;

  height:
    19px;
}


/* =========================================================
   COMMUNITY TITLE
   ========================================================= */

.community-card h3 {
  position:
    relative;

  z-index:
    1;

  margin:
    0;

  color:
    var(--text-light);

  font-size:
    clamp(
      30px,
      3vw,
      43px
    );

  line-height:
    0.95;
}


/* =========================================================
   COMMUNITY DESCRIPTION
   ========================================================= */

.community-card p {
  position:
    relative;

  z-index:
    1;

  max-width:
    290px;

  margin:
    20px 0 25px;

  color:
    rgba(
      245,
      239,
      228,
      0.58
    );

  font-size:
    11px;

  line-height:
    1.75;
}


/* =========================================================
   COMMUNITY BUTTON
   ========================================================= */

.community-card-button {
  position:
    relative;

  z-index:
    1;

  width:
    fit-content;

  display:
    inline-flex;

  align-items:
    center;

  gap:
    12px;

  padding:
    11px 14px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.5
    );

  border-radius:
    8px;

  color:
    var(--gold);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.12em;

  text-transform:
    uppercase;

  transition:
    background
    0.25s ease,

    color
    0.25s ease,

    transform
    0.25s ease;
}


.community-card-arrow {
  font-size:
    14px;

  transition:
    transform
    0.25s ease;
}


/* =========================================================
   HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .event-card:hover {
    transform:
      translateY(-7px);

    border-color:
      rgba(
        184,
        131,
        42,
        0.35
      );

    box-shadow:
      0 22px 55px
      rgba(
        40,
        32,
        22,
        0.14
      );
  }


  .event-card:hover
  .event-image > img {
    transform:
      scale(1.04);
  }


  .event-card:hover
  .event-accent {
    width:
      100%;
  }


  .community-card:hover {
    border-color:
      rgba(
        184,
        131,
        42,
        0.5
      );
  }


  .community-card-button:hover {
    background:
      var(--gold);

    color:
      var(--surface);

    transform:
      translateY(-2px);
  }


  .community-card-button:hover
  .community-card-arrow {
    transform:
      translateX(4px);
  }

}


/* =========================================================
   CAROUSEL HINT
   ========================================================= */

.carousel-hint {
  display:
    none;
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


  .events-grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }


  .statement-arabic {
    opacity:
      0.55;

    right:
      35px;
  }


  .closing-layout {
    grid-template-columns:
      minmax(0, 1.7fr)
      minmax(260px, 0.8fr);
  }


  .closing-inner {
    padding:
      60px;
  }


  .community-card {
    padding:
      40px 30px;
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


  /* =======================================================
     HERO
     ======================================================= */

  .events-hero {
    min-height:
      440px;

    padding:
      135px 0 75px;
  }


  .events-hero-inner {
    padding-left:
      20px;
  }


  .hero-eyebrow {
    font-size:
      8px;

    letter-spacing:
      0.16em;
  }


  .events-hero h1 {
    font-size:
      clamp(
        56px,
        17vw,
        78px
      );
  }


  .events-hero p {
    margin-top:
      22px;

    font-size:
      13px;

    line-height:
      1.8;
  }


  /* =======================================================
     UPCOMING
     ======================================================= */

  .upcoming {
    padding:
      76px 0;
  }


  .section-heading {
    display:
      block;

    margin-bottom:
      32px;
  }


  .section-heading h2 {
    font-size:
      clamp(
        44px,
        13vw,
        62px
      );
  }


  .heading-note {
    margin-top:
      22px;

    font-size:
      13px;
  }


  /* =======================================================
     EVENT GRID
     ======================================================= */

  .events-grid {
    display:
      flex;

    overflow-x:
      auto;

    gap:
      14px;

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
  }


  .events-grid::-webkit-scrollbar {
    display:
      none;
  }


  .event-card {
    flex:
      0 0 82vw;

    scroll-snap-align:
      start;
  }


  .event-image {
    height:
      245px;
  }


  .event-content {
    grid-template-columns:
      62px 1fr;

    gap:
      15px;

    padding:
      22px 20px 27px;
  }


  .event-date {
    padding-right:
      14px;
  }


  .event-date strong {
    font-size:
      34px;
  }


  .event-details h3 {
    font-size:
      24px;
  }


  /* =======================================================
     CAROUSEL HINT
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
      rgba(
        107,
        94,
        69,
        0.25
      );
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


  /* =======================================================
     STATEMENT
     ======================================================= */

  .events-statement {
    padding:
      76px 0;
  }


  .statement-card {
    min-height:
      420px;

    padding:
      38px 26px;
  }


  .statement-content h2 {
    font-size:
      clamp(
        42px,
        12vw,
        58px
      );
  }


  .statement-content p {
    font-size:
      13px;

    line-height:
      1.85;
  }


  .statement-arabic {
    right:
      22px;

    bottom:
      25px;

    font-size:
      23px;

    opacity:
      0.5;
  }


  /* =======================================================
     CLOSING
     ======================================================= */

  .events-closing {
    padding:
      76px 0;
  }


  .closing-layout {
    grid-template-columns:
      1fr;

    gap:
      16px;
  }


  .closing-inner {
    min-height:
      360px;

    padding:
      48px 26px;
  }


  .closing-inner h2 {
    font-size:
      clamp(
        48px,
        14vw,
        70px
      );
  }


  .closing-inner p {
    font-size:
      13px;
  }


  /* =======================================================
     WHATSAPP COMMUNITY
     ======================================================= */

  .community-card {
    min-height:
      330px;

    padding:
      42px 26px;
  }


  .community-card-icon {
    top:
      27px;

    right:
      27px;
  }


  .community-card h3 {
    font-size:
      34px;
  }


  .community-card p {
    font-size:
      11px;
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