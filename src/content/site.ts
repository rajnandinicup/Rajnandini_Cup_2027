/**
 * RAJNANDINI CUP - WEBSITE CONTENT
 * --------------------------------
 * Every text, number, date and link on the website comes from this file.
 * Edit the values, save, run `npm run build`, and upload the `out` folder.
 *
 * Rules of thumb:
 * - Leave a value as "" (empty) to hide that item on the site.
 * - Dates use the format "YYYY-MM-DD" (Indian time is applied automatically).
 * - Phone / WhatsApp numbers: country code + number, digits only. Example: "919800000000".
 * - Photos are NOT listed here. Drop them into the folders inside /public (see README).
 */

export const site = {
  /* ---------- Basics ---------- */
  name: "Rajnandini Cup",
  nameBengali: "রাজনন্দিনী কাপ",
  shortName: "RC",
  tagline: "Bengal's biggest tennis-ball cricket tournament",
  description:
    "Rajnandini Cup is an invitational tennis-ball cricket tournament organised by Rajnandini Sporting Club at Malir Bagan Ground, Burdwan, West Bengal. Top teams from across India, day-night 8-over cricket and lakhs in prize money.",
  // Final website address (used for Google / social sharing). No trailing slash.
  url: "https://www.rajnandinicup.com",

  organiser: {
    name: "Rajnandini Sporting Club",
    city: "Burdwan",
    district: "Purba Bardhaman",
    state: "West Bengal",
  },

  venue: {
    name: "Malir Bagan Ground",
    address: "Malir Bagan Ground, Burdwan, Purba Bardhaman, West Bengal",
    // Text used to show the Google Map. Make it more exact if the pin is wrong.
    mapQuery: "Malir Bagan Math, Burdwan, West Bengal",
    spectatorNote: "Free entry for spectators. Temporary gallery for around 10,000 fans.",
  },

  /* ---------- Current season ----------
   * The site switches itself automatically:
   *   before startDate  -> countdown
   *   startDate..endDate -> "LIVE NOW" badges + live stream buttons
   *   after endDate     -> "Season concluded, watch the replays"
   * Leave the dates empty while they are not announced.
   */
  season: {
    number: 14,
    year: "2027",
    startDate: "2027-01-26", // e.g. "2026-11-26"
    endDate: "2027-01-31", // e.g. "2026-11-29"
    // First ball time on the opening day (24h, IST). Leave "" to count down to midnight.
    firstBallTime: "",
  },

  /* ---------- Live matches ----------
   * No live score system is needed. Paste the YouTube playlist link the club uses
   * for live streams. The site embeds it and every "Watch Live" button opens it.
   */
  live: {
    youtubePlaylistUrl: "", // e.g. "https://www.youtube.com/playlist?list=PLxxxxxxxx"
    youtubeChannelUrl: "", // e.g. "https://www.youtube.com/@rajnandinicup"
    cricheroesUrl: "", // optional: CricHeroes tournament page for ball-by-ball scores
  },

  /* ---------- Contact ---------- */
  contact: {
    whatsapp: "919434312012", // digits only, with 91. Used for team entry, sponsorship and the contact form.
    phone: "+91 94343 12012", // shown as "Call" button, e.g. "+91 98000 00000"
    email: "",
    officeAddress: "Rajnandini Sporting Club, Burdwan, Purba Bardhaman, West Bengal",
  },

  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },

  /* ---------- Big numbers (home page band) ---------- */
  stats: [
    { value: "13", label: "Seasons played", note: "Season 13 in 2025" },
    { value: "₹20L", label: "Champions' prize", note: "Rajnandini Cup 2027" },
    { value: "16", label: "Teams", note: "From across India" },
    { value: "10K", label: "Fans in the gallery", note: "Free entry" },
  ],

  /* ---------- Prize money (latest announced) ---------- */
  prizes: {
    seasonLabel: "Rajnandini Cup 2027 prizes",
    champion: { amount: "₹20,00,000", extra: "+ Rajnandini Cup trophy" },
    runnerUp: { amount: "₹12,00,000", extra: "+ Runners-up trophy" },
    semiFinalist: { amount: "Electric scooty", extra: "for each of the 2 losing semi-finalists" },
    // Special awards. icon: "car" | "bike" | "scooter" | "trophy" | "medal" | "star"
    awards: [
      { title: "Man of the Tournament", prize: "A car", icon: "car" },
      { title: "Man of the Match, Final", prize: "A two-wheeler", icon: "bike" },
    ] as { title: string; prize: string; icon: "car" | "bike" | "scooter" | "trophy" | "medal" | "star" }[],
  },

  /* ---------- Format ---------- */
  format: {
    overs: 8,
    teams: 16,
    ball: "Tennis ball",
    session: "Day-night, under floodlights",
    summary:
      "Sixteen invited teams play short, explosive 8-over matches over six days, from 26 to 31 January 2027. The league stage decides the four semi-finalists, and finals night decides the champion.",
    // Day-by-day plan. Update every season.
    schedule: [
      { day: "26 January", title: "Opening night", detail: "Inauguration with a live cultural programme, then the first matches." },
      { day: "League stage", title: "Knockout league matches", detail: "Teams battle through the knockout rounds for a semi-final place." },
      { day: "Semi-finals", title: "The final four", detail: "Both losing semi-finalists ride home on an electric scooty." },
      { day: "31 January", title: "Finals night", detail: "The Final under lights and the prize ceremony: ₹20 lakh, the trophy and a car." },
    ],
  },

  /* ---------- Team entry ----------
   * mode: "invitation" -> teams apply, the committee selects (current reality)
   *       "open"       -> anyone can apply (same WhatsApp flow, different wording)
   *       "closed"     -> hides all team entry buttons
   */
  teamEntry: {
    mode: "invitation" as "invitation" | "open" | "closed",
    fee: "₹1,00,000 per team",
    feeNote: "Entry fee for Season 13. The committee confirms the fee for each season.",
    steps: [
      "Send your team details on WhatsApp: team name, city, captain and contact number.",
      "Share your team's recent tournament record. The committee selects the final 16.",
      "Selected teams receive the rules, fixtures and payment details from the committee.",
    ],
  },

  /* ---------- Teams ----------
   * Add this season's teams when confirmed. While the list is empty, the site shows
   * the regions below instead.
   */
  teams: [] as { name: string; city: string }[],
  regions: [
    "Purba Bardhaman",
    "Kolkata",
    "Other Bengal districts",
    "Uttar Pradesh",
    "Bihar",
    "Jharkhand",
    "Hyderabad",
    "Mumbai",
    "Gujarat",
  ],

  /* ---------- Guests and legends ---------- */
  legends: [
    { name: "Brian Lara", from: "West Indies", year: "" },
    { name: "Kapil Dev", from: "India", year: "" },
    { name: "Chris Gayle", from: "West Indies", year: "2023" },
    { name: "Virender Sehwag", from: "India", year: "2025" },
    { name: "Harbhajan Singh", from: "India", year: "" },
    { name: "Gautam Gambhir", from: "India", year: "" },
    { name: "Irfan Pathan", from: "India", year: "" },
  ],
  stars: ["Ranjit Mallick", "Koel Mallick", "Jisshu Sengupta", "Idhika Paul", "Rachana Banerjee", "Fossils (live)"],

  /* ---------- History ---------- */
  history: [
    { year: "2019", title: "18 teams, one trophy", text: "Played from 24 to 27 January with 6-over knockouts and an 8-over Final, scored live on CricHeroes." },
    { year: "2023", title: "The Universe Boss in Burdwan", text: "Chris Gayle attended finals day at Malir Bagan as chief guest." },
    { year: "2024", title: "Cricket under lights", text: "The club moved the tournament to day-night matches." },
    { year: "2025", title: "Season 13", text: "16 teams from across India, ₹13 lakh for the champions, and Virender Sehwag at the Final on 30 November." },
  ],

  /* ---------- Champions roll ----------
   * Add a row every season. The section stays hidden until at least one row exists.
   * Example: { season: "Season 13 (2025)", champion: "Team name", runnerUp: "Team name" }
   */
  champions: [] as { season: string; champion: string; runnerUp: string }[],

  /* ---------- Organising committee ---------- */
  committee: [
    { name: "Debashis Nandi", role: "President, Rajnandini Sporting Club" },
    { name: "Partha Nandi", role: "Tournament Co-ordinator" },
  ],

  aboutClub: [
    "Rajnandini Sporting Club is a Burdwan sports club best known for the Rajnandini Cup, the tennis-ball tournament that brings top teams and star players from across India to Malir Bagan Ground every season.",
    "Beyond the Cup, the club runs a cricket coaching camp, has formed a committee to create new playing grounds in and around Burdwan, and also fields a football side in district competitions.",
  ],

  /* ---------- FAQ ---------- */
  faq: [
    {
      q: "When is the Rajnandini Cup 2027?",
      a: "From 26 to 31 January 2027 at Malir Bagan Ground, Burdwan. For anything else, call or WhatsApp the committee on +91 94343 12012.",
    },
    {
      q: "Can any team register for the Rajnandini Cup?",
      a: "The Rajnandini Cup is an invitational tournament. Teams apply through WhatsApp with their details and recent record, and the organising committee selects the 16 teams for the season.",
    },
    {
      q: "How do I watch the matches live?",
      a: "Every match is streamed on the tournament's YouTube channel. Use any \"Watch Live\" button on this site to open the live playlist.",
    },
    {
      q: "Is there a ticket for spectators?",
      a: "Entry to the ground has been free for spectators. Seating in the gallery is limited, so come early on finals day.",
    },
    {
      q: "How many overs is each match?",
      a: "Matches are 8 overs a side with a tennis ball, played day-night under floodlights.",
    },
    {
      q: "How can my business sponsor the tournament?",
      a: "Send a message from the Contact page with \"Sponsorship\" selected and the committee will get back to you.",
    },
  ],

  /* ---------- Navigation ---------- */
  nav: [
    { label: "Home", href: "/" },
    { label: "Matches", href: "/matches/" },
    { label: "About", href: "/about/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Contact", href: "/contact/" },
  ],
};

export type Site = typeof site;
