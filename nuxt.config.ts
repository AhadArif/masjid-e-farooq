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
      title: "Masjid e Farooq | Frazer Town",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [{ rel: "icon", type: "image/svg+xml", href: "/masjid-e-farooq-logo.svg" }],
    },
  },
});
