window.NAF_CONFIG = {
  SUPABASE_URL: "https://your-project.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_your_publishable_key",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_your_publishable_key",
  SUPABASE_SERVICE_KEY: "",
  ADMIN_API_URL: "",
  ADMIN_PASSWORD_HASH: "",
  GOAL_EUR: 10000,
  TARGET_DATE: "2027-02-01",
  IBAN: "NL00 BANK 0000 0000 00",
  IBAN_NAME: "Stichting naam",
  TIKKIE_URL: "https://tikkie.me/pay/example",
  FUNDRAISING_URL: "https://www.gofundme.com/f/guido-de-bres-voor-noahs-ark",
  BOLUS_ACTION_ENABLED: true,
  BOLUS_PRICE_EUR: 5,
  BOLUSES_PER_PACKAGE: 4,
  BOLUS_ACTION_DATE: "2027-01-14",
  BOLUS_ORDER_DEADLINE: "2027-01-13T23:59:59+01:00",
  ACTIONS: [
    {
      title: "Sponsorloop",
      description: "Leerlingen laten zich sponsoren per ronde en verzamelen zo direct donaties voor de reis en het project.",
      status_label: "Status",
      status: "Actief",
      tags: ["Loopt nu", "Schoolactie"],
      variant: "featured"
    },
    {
      title: "Actiemarkt",
      description: "Een middag met kleine verkoopacties, eten, drinken en creatieve manieren om geld op te halen.",
      status_label: "Status",
      status: "In voorbereiding",
      tags: ["Binnenkort", "Samen"],
      variant: "coral"
    }
  ],
  SPONSORS: [
    {
      name: "Voorbeeldbedrijf",
      logo_url: "images/sponsor-logo.png",
      website_url: "https://voorbeeldbedrijf.nl",
      tier: "platinum"
    },
    {
      name: "Lokale sponsor",
      logo_url: "",
      website_url: "https://lokalesponsor.nl",
      tier: "bronze"
    }
  ]
};
