<script setup>
import { ref } from "vue";

/* =========================================================
   SEO
   ========================================================= */

useSeoMeta({
  title: "Contact — Masjid E Farooq, Frazer Town",
  description:
    "Get in touch with Masjid E Farooq, Frazer Town, Bengaluru. Located at 15 Robertson Road, PIN 560005. Reach us for enquiries, events, and community matters.",

  ogTitle: "Contact — Masjid E Farooq",
  ogDescription:
    "Contact Masjid E Farooq at 15 Robertson Road, Frazer Town, Bengaluru — 560005.",
  ogUrl: "https://masjidefarooq.com/contact",
  ogType: "website",
  ogImage: "https://masjidefarooq.com/image.png",
  ogLocale: "en_IN",
  ogSiteName: "Masjid E Farooq",

  twitterCard: "summary_large_image",
  twitterTitle: "Contact — Masjid E Farooq",
  twitterDescription:
    "Contact Masjid E Farooq, Frazer Town, Bengaluru — 15 Robertson Road, 560005.",
  twitterImage: "https://masjidefarooq.com/image.png",
});

useHead({
  link: [
    {
      rel: "canonical",
      href: "https://masjidefarooq.com/contact",
    },
  ],
});


/* =========================================================
   FORM
   ========================================================= */

const form = ref({
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
});

const submitted = ref(false);

function handleSubmit() {
  if (
    !form.value.name.trim() ||
    !form.value.phone.trim() ||
    !form.value.message.trim()
  ) {
    return;
  }

  submitted.value = true;

  form.value = {
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  };
}
</script>


<template>

  <div class="contact-page">

    <main>

      <section class="contact-section section-shell">

        <div class="content">

          <!-- =================================================
               HEADING
               ================================================= -->

          <div class="contact-heading">

            <span class="eyebrow">
              Get In Touch
            </span>

            <h1>
              We'd love to
              <br />
              hear from you.
            </h1>

            <p>
              Whether you have a question, want to know more
              about the masjid, or would simply like to get
              in touch — we're here.
            </p>

          </div>


          <!-- =================================================
               MAIN LAYOUT
               ================================================= -->

          <div class="contact-layout">


            <!-- =================================================
                 FORM CARD
                 ================================================= -->

            <div class="contact-form-card">

              <div class="card-top">

                <span class="card-label">
                  Send a Message
                </span>

                <span class="card-number">
                  01
                </span>

              </div>


              <!-- SUCCESS -->

              <div
                v-if="submitted"
                class="success-message"
              >

                <span class="success-icon">
                  ✓
                </span>

                <h2>
                  Thank you.
                </h2>

                <p>
                  Your message has been received.
                  We'll get back to you soon.
                </p>

                <button
                  type="button"
                  class="reset-button"
                  @click="submitted = false"
                >
                  Send another message
                </button>

              </div>


              <!-- FORM -->

              <form
                v-else
                @submit.prevent="handleSubmit"
                novalidate
              >

                <!-- NAME -->

                <div class="field">

                  <label for="name">
                    Complete Name
                  </label>

                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    name="name"
                    autocomplete="name"
                    placeholder="Your name"
                    required
                  />

                </div>


                <!-- PHONE + EMAIL -->

                <div class="field-row">

                  <div class="field">

                    <label for="phone">
                      Phone No.
                    </label>

                    <input
                      id="phone"
                      v-model="form.phone"
                      type="tel"
                      name="phone"
                      autocomplete="tel"
                      placeholder="+91"
                      required
                    />

                  </div>


                  <div class="field">

                    <label for="email">

                      Email Address

                      <span>
                        Optional
                      </span>

                    </label>

                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      name="email"
                      autocomplete="email"
                      placeholder="you@example.com"
                    />

                  </div>

                </div>


                <!-- SUBJECT -->

                <div class="field">

                  <label for="subject">
                    Subject
                  </label>

                  <input
                    id="subject"
                    v-model="form.subject"
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                  />

                </div>


                <!-- MESSAGE -->

                <div class="field">

                  <label for="message">
                    Message
                  </label>

                  <textarea
                    id="message"
                    v-model="form.message"
                    name="message"
                    rows="6"
                    placeholder="Write your message here..."
                    required
                  ></textarea>

                </div>


                <!-- SUBMIT -->

                <button
                  type="submit"
                  class="submit-button"
                >

                  <span>
                    Send Message
                  </span>

                  <span class="submit-arrow">
                    →
                  </span>

                </button>

              </form>

            </div>


            <!-- =================================================
                 LOCATION CARD
                 ================================================= -->

            <div class="location-card">

              <div class="location-header">

                <div>

                  <span class="card-label">
                    Visit Us
                  </span>

                  <h2>
                    Masjid E Farooq
                  </h2>

                </div>

                <span class="location-number">
                  02
                </span>

              </div>


              <!-- =================================================
                   NORMAL GOOGLE MAP EMBED
                   NO API KEY
                   ================================================= -->

              <div class="map-wrapper">

                <iframe
                  src="https://www.google.com/maps?q=Masjid%20E%20Farooq%2C%2015%20Robertson%20Road%2C%20Frazer%20Town%2C%20Bengaluru%20560005&output=embed"
                  title="Masjid E Farooq location"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen
                ></iframe>

              </div>


              <!-- =================================================
                   ADDRESS
                   ================================================= -->

              <div class="location-details">

                <div class="detail">

                  <span class="detail-label">
                    Address
                  </span>

                  <p>
                    15 Robertson Road,
                    <br />
                    Frazer Town,
                    <br />
                    Bengaluru, Karnataka
                    <br />
                    560005
                  </p>

                </div>


                <div class="detail">

                  <span class="detail-label">
                    Location
                  </span>

                  <a
                    href="https://maps.app.goo.gl/UEvAsofQNMEbwzKs8"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="map-link"
                  >

                    Open in Google Maps

                    <span class="link-arrow">
                      →
                    </span>

                  </a>

                </div>

              </div>

            </div>

          </div>


          <!-- =================================================
               QUICK CONTACT
               ================================================= -->

          <div class="contact-bottom">


            <!-- EMAIL -->

            <a
              href="mailto:info@masjidefarooq.org"
              class="contact-item"
            >

              <span class="contact-item-label">
                Email
              </span>

              <strong>
                Send us an Email
              </strong>

              <span class="contact-item-arrow">
                →
              </span>

            </a>


            <!-- WHATSAPP COMMUNITY -->

            <a
              href="https://whatsapp.com/channel/0029VbCWQmrF1YlbtRyNpw1Z"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-item"
            >

              <span class="contact-item-label">
                WhatsApp
              </span>

              <strong>
                Join the Community
              </strong>

              <span class="contact-item-arrow">
                →
              </span>

            </a>

          </div>

        </div>

      </section>

    </main>


    <!-- =====================================================
         FOOTER
         ===================================================== -->

    <Footer />

  </div>

</template>


<style scoped>

/* =========================================================
   PAGE
   ========================================================= */

.contact-page {
  min-height: 100vh;

  background:
    var(--bg);

  color:
    var(--text);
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


/* =========================================================
   SECTION
   ========================================================= */

.contact-section {
  padding:
    145px 0 110px;

  background:
    var(--bg);
}


/* =========================================================
   HEADING
   ========================================================= */

.contact-heading {
  max-width:
    800px;

  margin-bottom:
    65px;
}


.eyebrow {
  display:
    block;

  margin-bottom:
    16px;

  color:
    var(--gold);

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.2em;

  text-transform:
    uppercase;
}


.contact-heading h1 {
  margin:
    0;

  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    clamp(
      65px,
      9vw,
      115px
    );

  font-weight:
    400;

  line-height:
    0.82;
}


.contact-heading p {
  max-width:
    590px;

  margin-top:
    30px;

  color:
    var(--text-muted);

  font-size:
    14px;

  line-height:
    1.85;
}


/* =========================================================
   MAIN LAYOUT
   ========================================================= */

.contact-layout {
  display:
    grid;

  grid-template-columns:
    minmax(0, 1.05fr)
    minmax(0, 0.95fr);

  gap:
    20px;

  align-items:
    stretch;
}


/* =========================================================
   FORM CARD
   ========================================================= */

.contact-form-card {
  position:
    relative;

  min-height:
    700px;

  padding:
    38px;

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
    var(--surface);

  color:
    var(--text-light);
}


.contact-form-card::before,
.location-card::before {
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
      0.14
    );

  border-radius:
    calc(
      var(--radius-lg) - 4px
    );

  pointer-events:
    none;
}


/* =========================================================
   CARD TOP
   ========================================================= */

.card-top {
  position:
    relative;

  z-index:
    2;

  display:
    flex;

  align-items:
    center;

  justify-content:
    space-between;

  margin-bottom:
    45px;
}


.card-label {
  color:
    var(--gold);

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.18em;

  text-transform:
    uppercase;
}


.card-number,
.location-number {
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
    42px;

  line-height:
    1;
}


/* =========================================================
   FORM
   ========================================================= */

form {
  position:
    relative;

  z-index:
    2;
}


.field {
  margin-bottom:
    24px;
}


.field-row {
  display:
    grid;

  grid-template-columns:
    1fr 1fr;

  gap:
    18px;
}


.field label {
  display:
    block;

  margin-bottom:
    9px;

  color:
    rgba(
      245,
      239,
      228,
      0.65
    );

  font-size:
    9px;

  font-weight:
    500;

  letter-spacing:
    0.12em;

  text-transform:
    uppercase;
}


.field label span {
  margin-left:
    6px;

  color:
    rgba(
      245,
      239,
      228,
      0.3
    );

  font-size:
    7px;
}


.field input,
.field textarea {
  width:
    100%;

  border:
    0;

  border-bottom:
    1px solid
    rgba(
      245,
      239,
      228,
      0.18
    );

  border-radius:
    0;

  outline:
    none;

  background:
    transparent;

  color:
    var(--text-light);

  font-family:
    "Inter",
    sans-serif;

  font-size:
    14px;

  line-height:
    1.5;

  transition:
    border-color
    0.25s ease;
}


.field input {
  min-height:
    42px;

  padding:
    7px 0;
}


.field textarea {
  min-height:
    130px;

  padding:
    10px 0;

  resize:
    vertical;
}


.field input::placeholder,
.field textarea::placeholder {
  color:
    rgba(
      245,
      239,
      228,
      0.27
    );
}


.field input:focus,
.field textarea:focus {
  border-color:
    var(--gold);
}


/* =========================================================
   SUBMIT
   ========================================================= */

.submit-button {
  width:
    100%;

  min-height:
    52px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    space-between;

  margin-top:
    10px;

  padding:
    0 18px;

  border:
    1px solid
    var(--gold);

  border-radius:
    var(--radius-sm);

  background:
    var(--gold);

  color:
    var(--surface);

  cursor:
    pointer;

  font-family:
    "Inter",
    sans-serif;

  font-size:
    9px;

  font-weight:
    600;

  letter-spacing:
    0.14em;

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


.submit-arrow {
  font-size:
    18px;

  transition:
    transform
    0.25s ease;
}


/* =========================================================
   SUCCESS
   ========================================================= */

.success-message {
  position:
    relative;

  z-index:
    2;

  min-height:
    500px;

  display:
    flex;

  flex-direction:
    column;

  align-items:
    center;

  justify-content:
    center;

  text-align:
    center;
}


.success-icon {
  width:
    54px;

  height:
    54px;

  display:
    flex;

  align-items:
    center;

  justify-content:
    center;

  margin-bottom:
    22px;

  border:
    1px solid
    var(--gold);

  border-radius:
    50%;

  color:
    var(--gold);

  font-size:
    22px;
}


.success-message h2 {
  color:
    var(--text-light);

  font-size:
    48px;
}


.success-message p {
  max-width:
    350px;

  margin-top:
    15px;

  color:
    var(--text-faint);

  font-size:
    12px;

  line-height:
    1.8;
}


.reset-button {
  margin-top:
    25px;

  padding:
    11px 15px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.45
    );

  border-radius:
    7px;

  background:
    transparent;

  color:
    var(--gold);

  cursor:
    pointer;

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
   LOCATION CARD
   ========================================================= */

.location-card {
  position:
    relative;

  min-height:
    700px;

  padding:
    38px;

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
    var(--bg-alt);
}


.location-header {
  position:
    relative;

  z-index:
    2;

  display:
    flex;

  align-items:
    flex-start;

  justify-content:
    space-between;

  margin-bottom:
    25px;
}


.location-header h2 {
  margin-top:
    7px;

  font-size:
    38px;

  line-height:
    0.95;
}


/* =========================================================
   MAP
   ========================================================= */

.map-wrapper {
  position:
    relative;

  z-index:
    2;

  width:
    100%;

  height:
    390px;

  overflow:
    hidden;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.25
    );

  border-radius:
    var(--radius-md);

  background:
    var(--surface);
}


.map-wrapper iframe {
  width:
    100%;

  height:
    100%;

  display:
    block;

  border:
    0;

  filter:
    saturate(
      0.72
    )
    sepia(
      0.08
    );
}


/* =========================================================
   LOCATION DETAILS
   ========================================================= */

.location-details {
  position:
    relative;

  z-index:
    2;

  display:
    grid;

  grid-template-columns:
    1fr 1fr;

  gap:
    25px;

  margin-top:
    28px;
}


.detail-label {
  display:
    block;

  margin-bottom:
    8px;

  color:
    var(--gold);

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.15em;

  text-transform:
    uppercase;
}


.detail p {
  color:
    var(--text-muted);

  font-size:
    11px;

  line-height:
    1.75;
}


.map-link {
  display:
    inline-flex;

  align-items:
    center;

  gap:
    10px;

  color:
    var(--text);

  font-size:
    11px;

  font-weight:
    500;

  text-decoration:
    none;
}


.map-link .link-arrow {
  color:
    var(--gold);

  font-size:
    16px;

  transition:
    transform
    0.25s ease;
}


/* =========================================================
   QUICK CONTACT
   ========================================================= */

.contact-bottom {
  display:
    grid;

  grid-template-columns:
    repeat(
      2,
      1fr
    );

  gap:
    12px;

  margin-top:
    20px;
}


.contact-item {
  position:
    relative;

  min-height:
    120px;

  display:
    flex;

  flex-direction:
    column;

  justify-content:
    center;

  padding:
    24px;

  border:
    1px solid
    rgba(
      184,
      131,
      42,
      0.2
    );

  border-radius:
    var(--radius-md);

  background:
    rgba(
      255,
      255,
      255,
      0.08
    );

  color:
    var(--text);

  text-decoration:
    none;

  transition:
    transform
    0.25s ease,

    border-color
    0.25s ease;
}


.contact-item-label {
  margin-bottom:
    8px;

  color:
    var(--gold);

  font-size:
    8px;

  font-weight:
    600;

  letter-spacing:
    0.15em;

  text-transform:
    uppercase;
}


.contact-item strong {
  font-family:
    "Cormorant Garamond",
    serif;

  font-size:
    24px;

  font-weight:
    400;
}


.contact-item-arrow {
  position:
    absolute;

  right:
    20px;

  bottom:
    18px;

  color:
    var(--gold);

  font-size:
    17px;
}


/* =========================================================
   HOVER
   ========================================================= */

@media (hover: hover) and (pointer: fine) {

  .submit-button:hover {
    background:
      transparent;

    color:
      var(--gold);

    transform:
      translateY(-2px);
  }


  .submit-button:hover
  .submit-arrow {
    transform:
      translateX(4px);
  }


  .map-link:hover
  .link-arrow {
    transform:
      translateX(4px);
  }


  .contact-item:hover {
    transform:
      translateY(-3px);

    border-color:
      rgba(
        184,
        131,
        42,
        0.45
      );
  }

}


/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 1050px) {

  .content {
    width:
      calc(100% - 56px);
  }


  .contact-layout {
    grid-template-columns:
      1fr;
  }


  .contact-form-card,
  .location-card {
    min-height:
      auto;
  }


  .map-wrapper {
    height:
      420px;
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


  .contact-section {
    padding:
      125px 0 70px;
  }


  .contact-heading {
    margin-bottom:
      42px;
  }


  .contact-heading h1 {
    font-size:
      clamp(
        58px,
        17vw,
        78px
      );
  }


  .contact-heading p {
    margin-top:
      22px;

    font-size:
      13px;
  }


  .contact-form-card,
  .location-card {
    padding:
      28px 22px;

    border-radius:
      var(--radius-md);
  }


  .contact-form-card::before,
  .location-card::before {
    inset:
      7px;

    border-radius:
      10px;
  }


  .field-row {
    grid-template-columns:
      1fr;

    gap:
      0;
  }


  .field input,
  .field textarea {
    font-size:
      16px;
  }


  .location-header h2 {
    font-size:
      32px;
  }


  .map-wrapper {
    height:
      320px;
  }


  .location-details {
    grid-template-columns:
      1fr;

    gap:
      22px;
  }


  .contact-bottom {
    grid-template-columns:
      1fr;

    gap:
      10px;
  }


  .contact-item {
    min-height:
      100px;
  }

}

</style>