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
          <em>Years of Dreams</em>
        </h1>

        <p>
          Masjid E Farooq was built for the people of Fraser Town —
          a place to pray, gather, and belong.
        </p>

      </div>

    </section>


    <!-- =====================================================
         STORY
         ===================================================== -->

    <section
      class="about-story section-shell"
    >

      <div class="content">

        <div class="story-grid">

          <!-- =================================================
               LEFT: HEADING + COPY
               ================================================= -->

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


          <!-- =================================================
               RIGHT: PLAQUE IMAGE
               ================================================= -->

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

          <!-- =================================================
               IDENTITY CARD
               ================================================= -->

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


          <!-- =================================================
               EMBLEM — OUTSIDE THE CARD
               ================================================= -->

          <div class="identity-emblem-wrap">

            <img
              src="public/image.png"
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

          <strong class="date-number">
            01 · 01 · 2026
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
         CLOSING
         ===================================================== -->

    <section class="about-closing section-shell">

      <div class="content">

        <span class="eyebrow">
          Masjid E Farooq
        </span>

        <h2>
          A Place To Pray.
          <br />
          A Place To Belong.
        </h2>

      </div>

    </section>

  </main>

</template>


<style scoped>

/* =========================================================
   PAGE BASE
   ========================================================= */

.about-page {
  background: var(--bg);
}


.content {
  width:
    min(1380px, calc(100% - 96px));

  margin-inline: auto;
}


.eyebrow {
  display: block;

  margin-bottom: 14px;

  color: var(--gold);

  font-family: "Inter", sans-serif;

  font-size: 9px;

  font-weight: 600;

  letter-spacing: 0.2em;

  text-transform: uppercase;
}


/* =========================================================
   ABOUT HERO
   ========================================================= */

.about-hero {
  min-height: 72vh;

  display: flex;

  align-items: center;

  background:
    radial-gradient(
      circle at 80% 30%,
      rgba(184, 131, 42, 0.12),
      transparent 35%
    ),
    var(--bg-alt);
}


.about-hero-inner {
  width:
    min(850px, calc(100% - 96px));

  margin-inline: auto;
}


.about-hero h1 {
  max-width: 800px;

  color: var(--text);

  font-size:
    clamp(54px, 7vw, 100px);

  line-height: 0.92;
}


.about-hero h1 em {
  display: block;

  color: var(--gold);

  font-style: normal;
}


.about-hero p {
  max-width: 600px;

  margin-top: 32px;

  color: var(--text-muted);

  font-size: 15px;

  line-height: 1.9;
}


/* =========================================================
   STORY
   ========================================================= */

.about-story {
  padding:
    100px 0 110px;

  background: var(--bg);
}


.story-grid {
  display: grid;

  grid-template-columns:
    0.86fr 1.14fr;

  gap: 60px;

  align-items: start;
}


/* =========================================================
   STORY LEFT
   ========================================================= */

.story-left {
  display: flex;

  flex-direction: column;
}


.story-heading {
  margin-bottom: 36px;
}


.story-h2 {
  margin: 0;

  color: var(--text);

  font-size:
    clamp(38px, 4.5vw, 62px);

  line-height: 1;
}


.story-copy p {
  margin:
    0 0 20px;

  color: var(--text-muted);

  font-size: 15px;

  line-height: 1.9;
}


.story-copy p:last-child {
  margin-bottom: 0;
}


/* =========================================================
   PLAQUE IMAGE CARD
   ========================================================= */

.story-image-card {
  position: relative;

  width: 100%;

  background: var(--surface);

  border: 1px solid var(--gold);

  border-radius: var(--radius-lg);

  overflow: hidden;

  padding: 14px;

  box-shadow:
    inset 0 0 0 2px var(--surface),
    inset 0 0 0 3px rgba(184, 131, 42, 0.72),
    0 14px 50px rgba(40, 32, 22, 0.14);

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
   IDENTITY
   ========================================================= */

.about-identity {
  padding:
    110px 0;

  background: var(--surface);
}


/*
   Card + emblem sit side by side.

   The emblem is deliberately OUTSIDE
   the identity card.
*/

.identity-layout {
  display: flex;

  align-items: center;

  justify-content: flex-start;

  gap: 170px;
}


.identity-card {
  max-width: 850px;

  flex:
    0 1 850px;

  padding: 70px;

  background:
    radial-gradient(
      circle at 0% 0%,
      rgba(184, 131, 42, 0.12),
      transparent 45%
    ),
    var(--surface-soft);

  border:
    1px solid
    rgba(255, 255, 255, 0.08);

  border-radius: var(--radius-lg);
}


.identity-card h2 {
  max-width: 700px;

  color: var(--text-light);

  font-size:
    clamp(42px, 5vw, 70px);

  line-height: 0.95;
}


.identity-card p {
  max-width: 650px;

  margin-top: 28px;

  color:
    rgba(245, 239, 228, 0.68);

  font-size: 15px;

  line-height: 1.9;
}


/* =========================================================
   IDENTITY EMBLEM — OUTSIDE CARD
   ========================================================= */

.identity-emblem-wrap {
  flex:
    0 0 260px;

  width: 260px;

  display: flex;

  align-items: center;

  justify-content: center;
}


.identity-emblem {
  width: 100%;

  height: auto;

  display: block;

  object-fit: contain;
}


/* =========================================================
   INAUGURATION
   ========================================================= */

.about-date {
  padding:
    130px 0;

  background: var(--bg-alt);
}


.date-card {
  display: flex;

  flex-direction: column;

  align-items: center;

  text-align: center;
}


.date-number {
  display: block;

  margin-top: 8px;

  color: var(--text);

  font-family: "Inter", sans-serif;

  font-size:
    clamp(48px, 7vw, 92px);

  font-weight: 300;

  letter-spacing: 0.12em;

  line-height: 1;
}


.date-hijri {
  display: block;

  margin-top: 20px;

  color: var(--gold);

  font-family: "Inter", sans-serif;

  font-size: 10px;

  font-weight: 600;

  letter-spacing: 0.2em;

  text-transform: uppercase;
}


/* =========================================================
   FOUNDER
   ========================================================= */

.about-founder {
  padding:
    120px 0;

  background: var(--bg);
}


.founder-grid {
  display: grid;

  grid-template-columns:
    1fr 1fr;

  gap: 80px;

  align-items: center;
}


.founder-h2 {
  margin: 0;

  color: var(--text);

  font-size:
    clamp(42px, 5vw, 68px);

  line-height: 1;
}


.founder-p {
  max-width: 520px;

  margin: 0;

  color: var(--text-muted);

  font-size: 15px;

  line-height: 1.9;
}


/* =========================================================
   TEAM
   ========================================================= */

.about-team {
  padding:
    120px 0;

  background: var(--bg-alt);
}


.team-header {
  max-width: 680px;

  margin-bottom: 56px;
}


.team-h2 {
  margin:
    0 0 18px;

  color: var(--text);

  font-size:
    clamp(40px, 5vw, 68px);

  line-height: 0.95;
}


.team-p {
  margin: 0;

  color: var(--text-muted);

  font-size: 15px;

  line-height: 1.9;
}


/* =========================================================
   TEAM IMAGE
   ========================================================= */

.team-image-wrap {
  width: 100%;

  overflow: hidden;

  border:
    1px solid
    var(--border);

  border-radius: var(--radius-lg);

  background: var(--surface);

  box-shadow:
    0 10px 45px
    rgba(40, 32, 22, 0.10);
}


.team-image-wrap img {
  width: 100%;

  height: auto;

  display: block;
}


/* =========================================================
   CLOSING
   ========================================================= */

.about-closing {
  min-height: 55vh;

  display: flex;

  align-items: center;

  background:
    radial-gradient(
      circle at 50% 50%,
      rgba(184, 131, 42, 0.08),
      transparent 45%
    ),
    var(--surface);
}


.about-closing h2 {
  color: var(--text-light);

  font-size:
    clamp(50px, 7vw, 100px);

  line-height: 0.9;
}


/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 1100px) and (min-width: 768px) {

  .content {
    width:
      min(calc(100% - 56px), 1000px);
  }


  .story-grid {
    grid-template-columns:
      0.9fr 1.1fr;

    gap: 42px;
  }


  .story-image-card {
    padding: 12px;
  }


  .identity-layout {
    gap: 40px;
  }


  .identity-card {
    padding: 55px;
  }


  .identity-emblem-wrap {
    flex-basis: 200px;

    width: 200px;
  }


  .founder-grid {
    gap: 50px;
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

  .about-hero {
    min-height: 72vh;
  }


  .about-hero-inner {
    width:
      calc(100% - 32px);
  }


  .about-hero h1 {
    font-size:
      clamp(48px, 14vw, 72px);
  }


  .about-hero p {
    margin-top: 26px;

    font-size: 14px;
  }


  /* =======================================================
     STORY
     ======================================================= */

  .about-story {
    padding:
      80px 0;
  }


  .story-grid {
    grid-template-columns: 1fr;

    gap: 42px;
  }


  .story-heading {
    margin-bottom: 30px;
  }


  .story-h2 {
    font-size:
      clamp(38px, 11vw, 58px);
  }


  .story-copy p {
    font-size: 14px;

    line-height: 1.85;
  }


  .story-image-card {
    padding: 11px;

    border-radius:
      var(--radius-lg);
  }


  .story-image-card::before {
    inset: 6px;

    border-radius:
      calc(var(--radius-lg) - 5px);
  }


  .story-image-card img {
    border-radius:
      calc(var(--radius-lg) - 5px);
  }


  /* =======================================================
     IDENTITY
     ======================================================= */

  .about-identity {
    padding:
      82px 0;
  }


  .identity-layout {
    flex-direction: column;

    align-items: center;

    gap: 38px;
  }


  .identity-card {
    width: 100%;

    max-width: none;

    padding:
      38px 26px;
  }


  .identity-card h2 {
    font-size:
      clamp(42px, 12vw, 60px);
  }


  .identity-card p {
    margin-top: 22px;

    font-size: 14px;

    line-height: 1.85;
  }


  .identity-emblem-wrap {
    width: 170px;

    flex-basis: auto;
  }


  .identity-emblem {
    width: 170px;

    height: auto;
  }


  /* =======================================================
     DATE
     ======================================================= */

  .about-date {
    padding:
      90px 0;
  }


  .date-number {
    font-size:
      clamp(48px, 15vw, 76px);

    letter-spacing:
      0.04em;
  }


  .date-hijri {
    margin-top: 18px;

    font-size: 9px;

    letter-spacing:
      0.16em;
  }


  /* =======================================================
     FOUNDER
     ======================================================= */

  .about-founder {
    padding:
      82px 0;
  }


  .founder-grid {
    grid-template-columns: 1fr;

    gap: 30px;
  }


  .founder-h2 {
    font-size:
      clamp(42px, 12vw, 62px);
  }


  .founder-p {
    font-size: 14px;

    line-height: 1.85;
  }


  /* =======================================================
     TEAM
     ======================================================= */

  .about-team {
    padding:
      82px 0;
  }


  .team-header {
    margin-bottom: 36px;
  }


  .team-h2 {
    font-size:
      clamp(42px, 12vw, 62px);
  }


  .team-p {
    font-size: 14px;

    line-height: 1.85;
  }


  .team-image-wrap {
    border-radius:
      var(--radius-lg);
  }


  /* =======================================================
     CLOSING
     ======================================================= */

  .about-closing {
    min-height: 50vh;
  }


  .about-closing h2 {
    font-size:
      clamp(50px, 14vw, 78px);
  }

}

</style>