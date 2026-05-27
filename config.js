/**
 * WojtekMC – Konfiguracja strony
 * Ten plik jest generowany z config.yml lub edytowany ręcznie.
 * Zmień wartości tutaj aby dostosować stronę.
 * ============================================================
 */

const CONFIG = {

  // ── Czcionka ──────────────────────────────────────────────
  // Możesz podać ścieżkę do własnego pliku .ttf lub .woff/.woff2
  // np. "assets/fonts/MojaFontka.ttf"
  // Zostaw "" aby użyć domyślnej czcionki (Nunito z Google Fonts)
  font: {
    path:   "",          // np. "assets/fonts/MyCzcionka.ttf"
    name:   "Nunito",    // nazwa rodziny (dowolna, używana w CSS)
  },

  server: {
    name:        "WojtekMC",
    ip:          "play.wojtekmc.pl",
    version:     "1.21+",
    description: "Anarchia Practice – Graj bez zasad, walcz o dominację!",
    tagline:     "Najlepsza anarchia practice w Polsce",
  },

  banner: {
    // Ścieżka do banera relatywna od index.html
    path: "assets/baner.png",
    alt:  "WojtekMC Banner",
  },

  socials: {
    discord:   "https://discord.gg/wojtekmc",
    youtube:   "",       // zostaw "" aby ukryć
    tiktok:    "",
    instagram: "",
    twitter:   "",
  },

  shop: {
    paymentMethods: ["Przelew na telefon", "PaySafeCard"],
    maxQuantity:    64,
    currency:       "zł",
    contactEmail:   "sklep@wojtekmc.pl",
    discordUrl:     "https://discord.gg/wojtekmc",  // link do ticketów

    ranks: [
      {
        id:            "vip",
        name:          "VIP",
        color:         "#FFFF55",   // &e – żółty
        priceMonthly:  2.50,
        priceForever:  5.00,
        popular:       false,
        features: [
          "Prefix VIP na czacie",
          "Dostęp do /fly w lobby",
          "Priorytet w kolejce",
          "2 sloty EnderChest",
        ],
      },
      {
        id:            "svip",
        name:          "SVIP",
        color:         "#FFAA00",   // &6 – złoty
        priceMonthly:  5.00,
        priceForever:  10.00,
        popular:       false,
        features: [
          "Wszystko z VIP",
          "Prefix SVIP na czacie",
          "3 sloty EnderChest",
        ],
      },
      {
        id:            "gvip",
        name:          "GVIP",
        color:         "#55FFFF",   // &b – aqua
        priceMonthly:  10.00,
        priceForever:  15.00,
        popular:       true,
        features: [
          "Wszystko z SVIP",
          "Prefix GVIP na czacie",
          "4 sloty EnderChest",
        ],
      },
      {
        id:            "wojt",
        name:          "WOJT",
        color:         "#FFFFFF",   // &f – biały
        priceMonthly:  15.00,
        priceForever:  20.00,
        popular:       false,
        features: [
          "Wszystko z GVIP",
          "Prefix WOJT na czacie",
          "Dostęp do wszystkich komend",
          "Własna skrzynka WOJT",
          "5 slotów EnderChest (max)",
        ],
      },
    ],

    packages: [
      {
        id:       "starter",
        name:     "Pakiet Startowy",
        price:    7.00,
        popular:  false,
        contents: [
          "VIP na miesiąc",
          "1× Klucz Anarchiczny",
          "3× Klucz Epicki",
        ],
      },
      {
        id:       "beginner",
        name:     "Pakiet Początkującego",
        price:    15.00,
        popular:  true,
        contents: [
          "SVIP na miesiąc",
          "3× Klucz Anarchiczny",
          "8× Klucz Epicki",
          "1× Klucz z Petami",
        ],
      },
      {
        id:       "wojtek",
        name:     "Pakiet Wojtka",
        price:    25.00,
        popular:  false,
        contents: [
          "WOJT na miesiąc",
          "6× Klucz Anarchiczny",
          "12× Klucz Epicki",
          "3× Klucz z Petami",
          "1× Klucz WOJT",
        ],
      },
    ],

    keys: [
      {
        id:      "key_wojt",
        name:    "Klucz WOJT",
        price:   5.00,
        popular: false,
        color:   "#FFFFFF",   // &f – biały
      },
      {
        id:      "key_anarchic",
        name:    "Klucz Anarchiczny",
        price:   4.00,
        popular: false,
        color:   "#FFAA00",   // &6 – złoty
      },
      {
        id:      "key_pets",
        name:    "Klucz z Petami",
        price:   3.00,
        popular: false,
        color:   "#55FFFF",   // &b – aqua
      },
      {
        id:      "key_epic",
        name:    "Klucz Epicki",
        price:   2.00,
        popular: true,
        color:   "#FFFF55",   // &e – żółty
      },
      {
        id:      "key_rare",
        name:    "Klucz Rzadki",
        price:   1.00,
        popular: false,
        color:   "#AAAAAA",   // &7 – szary
      },
    ],
  },

  footer: {
    madeBy:        "kieye",
    year:          "2026",
    copyrightNote: "WojtekMC nie jest powiązany z Mojang AB ani Microsoft Corporation.",
  },
};
