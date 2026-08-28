<script setup>

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({
  title: "Gallery — Masjid E Farooq, Frazer Town",
  description:
    "Photos of Masjid E Farooq — Islamic architecture, interior views, and community moments from Frazer Town, Bengaluru.",
  ogTitle: "Gallery — Masjid E Farooq",
  ogDescription:
    "Photos of Masjid E Farooq, Frazer Town — Islamic architecture and community moments.",
  ogUrl: "https://masjidefarooq.com/gallery",
  ogType: "website",
  ogImage: "https://masjidefarooq.com/image.png",
  ogLocale: "en_IN",
  ogSiteName: "Masjid E Farooq",
  twitterCard: "summary_large_image",
  twitterTitle: "Gallery — Masjid E Farooq",
  twitterDescription:
    "Photos of Masjid E Farooq, Frazer Town, Bengaluru — Islamic architecture and community.",
  twitterImage: "https://masjidefarooq.com/image.png",
});

useHead({
  link: [{ rel: "canonical", href: "https://masjidefarooq.com/gallery" }],
});


/* =========================================================
   GALLERY IMAGES
   ========================================================= */

const galleryImages = Array.from(
  { length: 20 },
  (_, index) => ({
    src: `/images/Farooq (${index + 1}).jpg`,
    number: String(index + 1).padStart(2, "0"),
  })
);

</script>


<template>

  <div class="gallery-page">



    <main>


      <!-- ===================================================
           HERO
           =================================================== -->

      <section class="gallery-hero section-shell">

        <FlutedPanel side="left" />
        <FlutedPanel side="right" />

        <div class="content">

          <div class="hero-inner">

            <div class="hero-copy">

              <span class="hero-eyebrow">
                Photography · Masjid E Farooq
              </span>

              <h1>
                The Masjid
              </h1>

              <p>
                A visual collection of Masjid E Farooq —
                its architecture, spaces and moments
                from around the masjid.
              </p>

            </div>


            <div class="hero-mark">

              <span>
                20
              </span>

              <small>
                Photographs
              </small>

            </div>

          </div>

        </div>

      </section>


      <!-- ===================================================
           INTRO
           =================================================== -->

      <section class="gallery-intro section-shell">

        <div class="content">

          <div class="intro-layout">

            <div>

              <span class="eyebrow">
                In Pictures
              </span>

              <h2>
                A place to pray,
                <br />
                gather and belong.
              </h2>

            </div>


            <p>
              Every corner carries a part of the
              masjid's story. Explore the spaces,
              details and atmosphere of Masjid E Farooq.
            </p>

          </div>

        </div>

      </section>


      <!-- ===================================================
           GALLERY
           =================================================== -->

      <section class="gallery-section section-shell">

        <div class="content">

          <div class="gallery-grid">

            <figure
              v-for="(image, index) in galleryImages"
              :key="image.src"
              class="gallery-item"
              :class="`gallery-item-${index + 1}`"
            >

              <img
                :src="image.src"
                alt="Masjid E Farooq"
                :loading="
                  index < 4
                    ? 'eager'
                    : 'lazy'
                "
                :fetchpriority="
                  index === 0
                    ? 'high'
                    : 'auto'
                "
              />


              <div class="gallery-overlay">

                <span class="gallery-number">
                  {{ image.number }}
                </span>

                <span class="gallery-label">
                  Masjid E Farooq
                </span>

              </div>

            </figure>

          </div>

        </div>

      </section>


      <!-- ===================================================
           EVENTS CTA
           =================================================== -->

      <section class="events-section section-shell">

        <div class="content">

          <div class="events-layout">


            <!-- =================================================
                 LEFT — LIGHT EDITORIAL CARD
                 ================================================= -->

            <div class="events-card">

              <span class="eyebrow">
                Community
              </span>


              <h2>
                There is always
                <br />
                something happening.
              </h2>


              <p>
                Discover upcoming programmes,
                gatherings and events at
                Masjid E Farooq.
              </p>


              <NuxtLink
                to="/events"
                class="gold-link"
              >

                <span>
                  Explore Events
                </span>

                <span class="link-arrow">
                  →
                </span>

              </NuxtLink>

            </div>


            <!-- =================================================
                 RIGHT — DARK EMBLEM CARD
                 ================================================= -->

            <NuxtLink
              to="/events"
              class="events-tile"
            >

              <div class="events-tile-inner">


                <span class="events-tile-label">
                  What's Happening
                </span>


                <span class="events-tile-number">
                  01
                </span>


                <!-- EMBLEM -->

                <div class="events-emblem-wrap">

                  <img
                    src="/images/emblem.png"
                    alt="Masjid E Farooq emblem"
                    class="events-emblem"
                  />

                </div>


                <!-- BOTTOM -->

                <div class="events-tile-bottom">

                  <div>

                    <span class="events-small-label">
                      Community
                    </span>

                    <h3>
                      Upcoming
                      <br />
                      Events
                    </h3>

                  </div>


                  <span class="events-tile-arrow">
                    →
                  </span>

                </div>

              </div>

            </NuxtLink>


          </div>

        </div>

      </section>


      <!-- ===================================================
           WHATSAPP COMMUNITY
           =================================================== -->

      <section class="community-section section-shell">

        <div class="content">

          <div class="community-layout">


            <!-- =================================================
                 LEFT
                 ================================================= -->

            <div class="community-message">

              <span class="eyebrow">
                Stay Connected
              </span>


              <h2>
                Keep up with
                <br />
                the masjid.
              </h2>


              <p>
                Stay connected with Masjid E Farooq
                for announcements, updates, events
                and important community information.
              </p>

            </div>


            <!-- =================================================
                 WHATSAPP CARD
                 ================================================= -->

            <div class="community-card">

              <span class="community-label">
                WhatsApp Community
              </span>


              <div class="community-icon">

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


              <h3>
                Join our
                <br />
                WhatsApp Community
              </h3>


              <p>
                Announcements, updates, events
                and important information from
                Masjid E Farooq.
              </p>


              <a
                href="https://whatsapp.com/channel/0029VbCWQmrF1YlbtRyNpw1Z"
                target="_blank"
                rel="noopener noreferrer"
                class="community-link"
              >

                <span>
                  Follow our Community
                </span>

                <span>
                  →
                </span>

              </a>

            </div>

          </div>

        </div>

      </section>


    </main>



  </div>

</template>


<style scoped>

/* =========================================================
   PAGE
   ========================================================= */

.gallery-page {
  min-height:
    100vh;

  background:
    var(--bg);

  color:
    var(--text);
}


.section-shell {
  position:
    relative;

  overflow:
    hidden;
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


/* =========================================================
   EYEBROW
   ========================================================= */

.eyebrow,
.hero-eyebrow {
  display:
    block;

  margin-bottom:
    15px;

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

.gallery-hero {
  min-height:
    520px;

  display:
    flex;

  align-items:
    center;

  padding:
    145px 0 90px;

  background:
    var(--surface);

  color:
    var(--text-light);
}


.hero-inner {
  display:
    grid;

  grid-template-columns:
    minmax(0, 1fr)
    180px;

  align-items:
    center;

  gap:
    80px;
}


.hero-copy {
  max-width:
    850px;

  padding-left:
    30px;

  border-left:
    2px solid
    var(--gold);
}


.hero-eyebrow {
  margin-bottom:
    20px;
}


.gallery-hero h1 {
  margin:
    0;

  color:
    var(--text-light);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    clamp(
      70px,
      10vw,
      125px
    );

  font-weight:
    400;

  line-height:
    0.82;
}


.gallery-hero p {
  max-width:
    620px;

  margin-top:
    30px;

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


.hero-mark {
  width:
    150px;

  height:
    150px;

  display:
    flex;

  flex-direction:
    column;

  align-items:
    center;

  justify-content:
    center;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.4
    );

  border-radius:
    50%;
}


.hero-mark span {
  color:
    var(--gold);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    52px;

  line-height:
    0.8;
}


.hero-mark small {
  margin-top:
    12px;

  color:
    var(--gold-muted);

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
   INTRO
   ========================================================= */

.gallery-intro {
  padding:
    105px 0 85px;

  background:
    var(--bg);
}


.intro-layout {
  display:
    grid;

  grid-template-columns:
    minmax(0, 1.35fr)
    minmax(280px, 0.65fr);

  gap:
    100px;

  align-items:
    end;
}


.intro-layout h2 {
  margin:
    0;

  font-size:
    clamp(
      48px,
      6vw,
      82px
    );

  line-height:
    0.88;
}


.intro-layout > p {
  max-width:
    420px;

  margin:
    0;

  color:
    var(--text-muted);

  font-size:
    13px;

  line-height:
    1.9;
}


/* =========================================================
   GALLERY
   ========================================================= */

.gallery-section {
  padding:
    0 0 120px;

  background:
    var(--bg);
}


.gallery-grid {
  display:
    grid;

  grid-template-columns:
    repeat(
      12,
      minmax(0, 1fr)
    );

  grid-auto-rows:
    75px;

  gap:
    14px;
}


/* =========================================================
   GALLERY ITEMS
   ========================================================= */

.gallery-item {
  position:
    relative;

  min-width:
    0;

  margin:
    0;

  overflow:
    hidden;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.16
    );

  border-radius:
    var(--radius-md);

  background:
    var(--surface);

  box-shadow:
    0 8px 28px
    rgba(
      40,
      32,
      22,
      0.08
    );
}


.gallery-item img {
  width:
    100%;

  height:
    100%;

  display:
    block;

  object-fit:
    cover;

  transition:
    transform
    0.65s
    cubic-bezier(
      .22,
      1,
      .36,
      1
    );
}


/* =========================================================
   GALLERY RHYTHM
   ========================================================= */

.gallery-item-1 {
  grid-column:
    span 5;

  grid-row:
    span 7;
}


.gallery-item-2 {
  grid-column:
    span 3;

  grid-row:
    span 5;
}


.gallery-item-3 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-4 {
  grid-column:
    span 3;

  grid-row:
    span 6;
}


.gallery-item-5 {
  grid-column:
    span 4;

  grid-row:
    span 7;
}


.gallery-item-6 {
  grid-column:
    span 5;

  grid-row:
    span 5;
}


.gallery-item-7 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-8 {
  grid-column:
    span 3;

  grid-row:
    span 7;
}


.gallery-item-9 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-10 {
  grid-column:
    span 5;

  grid-row:
    span 7;
}


.gallery-item-11 {
  grid-column:
    span 3;

  grid-row:
    span 5;
}


.gallery-item-12 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-13 {
  grid-column:
    span 5;

  grid-row:
    span 7;
}


.gallery-item-14 {
  grid-column:
    span 3;

  grid-row:
    span 5;
}


.gallery-item-15 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-16 {
  grid-column:
    span 5;

  grid-row:
    span 6;
}


.gallery-item-17 {
  grid-column:
    span 3;

  grid-row:
    span 7;
}


.gallery-item-18 {
  grid-column:
    span 4;

  grid-row:
    span 6;
}


.gallery-item-19 {
  grid-column:
    span 5;

  grid-row:
    span 5;
}


.gallery-item-20 {
  grid-column:
    span 3;

  grid-row:
    span 6;
}


/* =========================================================
   GALLERY OVERLAY
   ========================================================= */

.gallery-item::after {
  content:
    "";

  position:
    absolute;

  inset:
    0;

  background:
    linear-gradient(
      180deg,
      transparent 48%,
      rgba(
        20,
        18,
        14,
        0.7
      )
      100%
    );

  pointer-events:
    none;
}


.gallery-overlay {
  position:
    absolute;

  z-index:
    2;

  left:
    14px;

  right:
    14px;

  bottom:
    13px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    space-between;
}


.gallery-number {
  color:
    var(--gold);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    20px;
}


.gallery-label {
  color:
    rgba(
      245,
      239,
      228,
      0.65
    );

  font-size:
    8px;

  font-weight:
    500;

  letter-spacing:
    0.12em;

  text-transform:
    uppercase;
}


/* =========================================================
   EVENTS SECTION
   ========================================================= */

.events-section {
  padding:
    105px 0;

  background:
    var(--bg-alt);
}


.events-layout {
  display:
    grid;

  grid-template-columns:
    minmax(0, 2.1fr)
    minmax(300px, 0.9fr);

  gap:
    20px;

  align-items:
    stretch;
}


/* =========================================================
   LEFT — LIGHT CARD
   ========================================================= */

.events-card {
  min-height:
    390px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    center;

  padding:
    70px 78px;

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
      0.12
    );
}


.events-card h2 {
  margin:
    0;

  color:
    var(--text);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    clamp(
      48px,
      6vw,
      80px
    );

  font-weight:
    400;

  line-height:
    0.88;
}


.events-card p {
  max-width:
    570px;

  margin-top:
    25px;

  color:
    var(--text-muted);

  font-size:
    13px;

  line-height:
    1.8;
}


/* =========================================================
   EXPLORE EVENTS
   ========================================================= */

.gold-link {
  width:
    fit-content;

  display:
    inline-flex;

  align-items:
    center;

  gap:
    12px;

  margin-top:
    28px;

  padding:
    12px 15px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.45
    );

  border-radius:
    8px;

  color:
    var(--gold);

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.13em;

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


.link-arrow {
  font-size:
    15px;

  transition:
    transform
    0.25s ease;
}


/* =========================================================
   RIGHT — DARK EMBLEM CARD
   ========================================================= */

.events-tile {
  position:
    relative;

  min-height:
    390px;

  display:
    block;

  overflow:
    hidden;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.38
    );

  border-radius:
    var(--radius-lg);

  background:
    var(--surface);

  color:
    var(--text-light);

  text-decoration:
    none;

  box-shadow:
    0 14px 40px
    rgba(
      40,
      32,
      22,
      0.14
    );

  transition:
    transform
    0.35s ease,

    border-color
    0.35s ease;
}


.events-tile-inner {
  position:
    relative;

  min-height:
    390px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    space-between;

  padding:
    34px;
}


/* Inner plaque border */

.events-tile-inner::before {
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
      0.18
    );

  border-radius:
    calc(
      var(--radius-lg) - 4px
    );

  pointer-events:
    none;
}


/* =========================================================
   LABEL
   ========================================================= */

.events-tile-label {
  position:
    relative;

  z-index:
    3;

  color:
    var(--gold);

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
   NUMBER
   ========================================================= */

.events-tile-number {
  position:
    absolute;

  z-index:
    3;

  top:
    24px;

  right:
    28px;

  color:
    rgba(
      184,
      131,
      42,
      0.22
    );

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    50px;

  line-height:
    1;
}


/* =========================================================
   EMBLEM
   ========================================================= */

.events-emblem-wrap {
  position:
    absolute;

  z-index:
    1;

  top:
    50%;

  left:
    50%;

  width:
    190px;

  height:
    190px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;

  transform:
    translate(
      -50%,
      -54%
    );
}


.events-emblem {
  width:
    100%;

  height:
    100%;

  object-fit:
    contain;

  opacity:
    0.88;

  filter:
    drop-shadow(
      0 10px 20px
      rgba(
        0,
        0,
        0,
        0.22
      )
    );
}


/* =========================================================
   EVENT BOTTOM
   ========================================================= */

.events-tile-bottom {
  position:
    relative;

  z-index:
    3;

  display:
    flex;

  align-items:
    flex-end;

  justify-content:
    space-between;

  gap:
    20px;
}


.events-small-label {
  display:
    block;

  margin-bottom:
    8px;

  color:
    rgba(
      245,
      239,
      228,
      0.42
    );

  font-size:
    8px;

  font-weight:
    500;

  letter-spacing:
    0.16em;

  text-transform:
    uppercase;
}


.events-tile-bottom h3 {
  margin:
    0;

  color:
    var(--text-light);

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    40px;

  font-weight:
    400;

  line-height:
    0.88;
}


.events-tile-arrow {
  width:
    42px;

  height:
    42px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.35
    );

  border-radius:
    50%;

  color:
    var(--gold);

  font-size:
    20px;

  transition:
    transform
    0.3s ease,

    background
    0.3s ease;
}


/* =========================================================
   WHATSAPP
   ========================================================= */

.community-section {
  padding:
    105px 0;

  background:
    var(--bg);
}


.community-layout {
  display:
    grid;

  grid-template-columns:
    minmax(0, 1.5fr)
    minmax(320px, 0.7fr);

  gap:
    22px;
}


/* =========================================================
   COMMUNITY MESSAGE
   ========================================================= */

.community-message {
  min-height:
    390px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    center;

  padding:
    70px 78px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.2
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


.community-message h2 {
  margin:
    0;

  color:
    var(--text);

  font-size:
    clamp(
      48px,
      6vw,
      80px
    );

  line-height:
    0.88;
}


.community-message p {
  max-width:
    520px;

  margin-top:
    25px;

  color:
    var(--text-muted);

  font-size:
    13px;

  line-height:
    1.8;
}


/* =========================================================
   WHATSAPP CARD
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
    48px 42px;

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
        0.14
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


.community-label {
  position:
    relative;

  z-index:
    1;

  margin-bottom:
    24px;

  color:
    var(--gold);

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.18em;

  text-transform:
    uppercase;
}


.community-icon {
  position:
    absolute;

  top:
    34px;

  right:
    34px;

  width:
    39px;

  height:
    39px;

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


.community-icon svg {
  width:
    19px;

  height:
    19px;
}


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


.community-card p {
  position:
    relative;

  z-index:
    1;

  max-width:
    300px;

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


.community-link {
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

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.12em;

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


/* =========================================================
   HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .gallery-item:hover img {
    transform:
      scale(1.045);
  }


  .gold-link:hover {
    background:
      var(--gold);

    color:
      var(--surface);

    transform:
      translateY(-2px);
  }


  .gold-link:hover .link-arrow {
    transform:
      translateX(4px);
  }


  .events-tile:hover {
    transform:
      translateY(-5px);

    border-color:
      rgba(
        184,
        131,
        42,
        0.58
      );
  }


  .events-tile:hover
  .events-tile-arrow {
    transform:
      translateX(4px);

    background:
      rgba(
        184,
        131,
        42,
        0.08
      );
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


  .community-link:hover {
    background:
      var(--gold);

    color:
      var(--surface);

    transform:
      translateY(-2px);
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


  .hero-inner {
    grid-template-columns:
      minmax(0, 1fr)
      130px;

    gap:
      45px;
  }


  .hero-mark {
    width:
      125px;

    height:
      125px;
  }


  .intro-layout {
    gap:
      55px;
  }


  .gallery-grid {
    grid-auto-rows:
      65px;

    gap:
      11px;
  }


  .events-card {
    padding:
      55px;
  }


  .community-message {
    padding:
      55px;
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

  .gallery-hero {
    min-height:
      440px;

    padding:
      135px 0 75px;
  }


  .hero-inner {
    display:
      block;
  }


  .hero-copy {
    padding-left:
      20px;
  }


  .gallery-hero h1 {
    font-size:
      clamp(
        58px,
        17vw,
        80px
      );
  }


  .gallery-hero p {
    margin-top:
      22px;

    font-size:
      13px;

    line-height:
      1.8;
  }


  .hero-mark {
    display:
      none;
  }


  /* =======================================================
     INTRO
     ======================================================= */

  .gallery-intro {
    padding:
      75px 0 55px;
  }


  .intro-layout {
    display:
      block;
  }


  .intro-layout h2 {
    font-size:
      clamp(
        46px,
        13vw,
        64px
      );
  }


  .intro-layout > p {
    margin-top:
      25px;

    font-size:
      13px;
  }


  /* =======================================================
     GALLERY
     ======================================================= */

  .gallery-section {
    padding:
      0 0 75px;
  }


  .gallery-grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    grid-auto-rows:
      145px;

    gap:
      9px;
  }


  .gallery-item {
    grid-column:
      span 1 !important;

    grid-row:
      span 1 !important;
  }


  .gallery-item:nth-child(3n),
  .gallery-item:nth-child(8n) {
    grid-column:
      span 2 !important;

    grid-row:
      span 2 !important;
  }


  .gallery-overlay {
    left:
      9px;

    right:
      9px;

    bottom:
      8px;
  }


  .gallery-number {
    font-size:
      16px;
  }


  .gallery-label {
    font-size:
      7px;
  }


  /* =======================================================
     EVENTS
     ======================================================= */

  .events-section {
    padding:
      75px 0;
  }


  .events-layout {
    grid-template-columns:
      1fr;

    gap:
      14px;
  }


  /* Light card first */

  .events-card {
    min-height:
      350px;

    padding:
      48px 26px;

    order:
      1;
  }


  .events-card h2 {
    font-size:
      clamp(
        46px,
        13vw,
        68px
      );
  }


  .events-card p {
    font-size:
      13px;
  }


  /* Dark card second */

  .events-tile {
    min-height:
      340px;

    order:
      2;
  }


  .events-tile-inner {
    min-height:
      340px;

    padding:
      30px 26px;
  }


  .events-emblem-wrap {
    width:
      150px;

    height:
      150px;
  }


  .events-tile-bottom h3 {
    font-size:
      36px;
  }


  .events-tile-arrow {
    width:
      38px;

    height:
      38px;

    font-size:
      18px;
  }


  /* =======================================================
     WHATSAPP
     ======================================================= */

  .community-section {
    padding:
      75px 0;
  }


  .community-layout {
    grid-template-columns:
      1fr;

    gap:
      15px;
  }


  .community-message {
    min-height:
      320px;

    padding:
      48px 26px;
  }


  .community-message h2 {
    font-size:
      clamp(
        48px,
        14vw,
        70px
      );
  }


  .community-message p {
    font-size:
      13px;
  }


  .community-card {
    min-height:
      330px;

    padding:
      42px 26px;
  }


  .community-icon {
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

    transition-duration:
      0.01ms !important;

    animation-duration:
      0.01ms !important;

    animation-iteration-count:
      1 !important;

    scroll-behavior:
      auto !important;
  }

}

</style>