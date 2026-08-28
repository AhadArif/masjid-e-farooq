export default defineNuxtConfig({
  modules: ["@nuxt/image", "@nuxtjs/google-fonts"],
  css: ["~/assets/css/tokens.css", "~/assets/css/main.css"],
  googleFonts: {
    families: {
      "Cormorant Garamond": { wght: [400, 500], ital: [400] },
      Inter: { wght: [400, 500] },
      "Noto Naskh Arabic": { wght: [400, 500] },
    },
  },
  app: {
    head: {
      titleTemplate: "%s",
      title: "Masjid E Farooq — Frazer Town, Bengaluru",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { charset: "utf-8" },
        {
          name: "description",
          content:
            "Masjid E Farooq — a newly opened mosque in Frazer Town, Bengaluru. Daily Salah, Jumu'ah, events, and community.",
        },
        { name: "robots", content: "index, follow" },
        { name: "theme-color", content: "#17140f" },

        /* Open Graph */
        { property: "og:site_name", content: "Masjid E Farooq" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:type", content: "website" },
        {
          property: "og:title",
          content: "Masjid E Farooq — Frazer Town, Bengaluru",
        },
        {
          property: "og:description",
          content:
            "A mosque in the heart of Frazer Town, Bengaluru. Daily Salah, Jumu'ah, and community events.",
        },
        {
          property: "og:image",
          content: "https://masjidefarooq.com/image.png",
        },
        { property: "og:url", content: "https://masjidefarooq.com/" },

        /* Twitter Card */
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "Masjid E Farooq — Frazer Town, Bengaluru",
        },
        {
          name: "twitter:description",
          content:
            "A mosque in the heart of Frazer Town, Bengaluru. Daily Salah, Jumu'ah, and community events.",
        },
        {
          name: "twitter:image",
          content: "https://masjidefarooq.com/image.png",
        },
      ],
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/masjid-e-farooq-logo.svg",
        },
        { rel: "canonical", href: "https://masjidefarooq.com/" },
      ],
      /*
       * Google Tag Manager — add your GTM-XXXXXXX container ID here when ready:
       *
       * script: [
       *   {
       *     innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
       *       new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
       *       j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
       *       'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
       *     })(window,document,'script','dataLayer','GTM-XXXXXXX');`,
       *   },
       * ],
       */
    },
  },
});
