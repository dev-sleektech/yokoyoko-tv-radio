export const site = {
  name: "YokoYoko TV & Radio",
  shortName: "YokoYoko",
  tagline: "REAL PEOPLE. REAL STORIES. REAL IMPACT.",
  description:
    "YokoYoko TV & Radio is a live streaming station broadcasting podcasts, news, and entertainment programming around the clock.",
  liveStreamUrl: "https://ice1.somafm.com/groovesalad-256-mp3", // TODO: replace with real live stream URL
  contact: {
    address: "Cape Town, South Africa",
    email: "news@Yokoyoko.tv",
    advertiseEmail: "adverts@Yokoyoko.tv",
    phone: "+27 (0) 67 4820 580",
    whatsapp: "27674820580",
  },
  social: {
    youtube: "https://www.youtube.com/@yokoyoko_tv",
    youtubeChannelId: "UCYpoRmFX8bO2B3k0MjHrqEA",
    instagram: "https://instagram.com/yokoyoko__tv",
    x: "https://x.com/yokoyoko", // TODO
    facebook: "https://facebook.com/yokoyoko", // TODO
  },
};

export type ScheduleItem = {
  day: string;
  slots: { time: string; show: string; host: string }[];
};

export const schedule: ScheduleItem[] = [
  {
    day: "Monday",
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "09:00 – 12:00", show: "Talk of the Town", host: "Emeka O." },
      { time: "18:00 – 20:00", show: "The Evening Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: "Tuesday",
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "12:00 – 14:00", show: "Business Hour", host: "Ifeoma N." },
      { time: "20:00 – 22:00", show: "Late Night Vibes", host: "DJ Tunde" },
    ],
  },
  {
    day: "Wednesday",
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "15:00 – 17:00", show: "Sports Roundup", host: "Chidi A." },
      { time: "18:00 – 20:00", show: "The Evening Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: "Thursday",
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "09:00 – 12:00", show: "Talk of the Town", host: "Emeka O." },
      { time: "20:00 – 22:00", show: "Late Night Vibes", host: "DJ Tunde" },
    ],
  },
  {
    day: "Friday",
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "17:00 – 20:00", show: "Friday Freestyle", host: "DJ Kwame" },
      { time: "22:00 – 00:00", show: "Weekend Warmup", host: "DJ Tunde" },
    ],
  },
  {
    day: "Saturday",
    slots: [
      { time: "10:00 – 13:00", show: "Weekend Brunch", host: "Ifeoma N." },
      { time: "13:00 – 16:00", show: "Top of the Charts", host: "DJ Sade" },
      { time: "20:00 – 23:00", show: "Saturday Night Live Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: "Sunday",
    slots: [
      { time: "09:00 – 11:00", show: "Sunday Inspiration", host: "Pastor J. Ade" },
      { time: "16:00 – 18:00", show: "Chill Sunday", host: "DJ Tunde" },
    ],
  },
];

export type PodcastEpisode = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  duration: string;
  category: string;
};

export const podcasts: PodcastEpisode[] = [
  {
    slug: "ep-24-the-future-of-radio",
    title: "Ep. 24 — The Future of Radio in a Streaming World",
    summary:
      "We sit down with industry veterans to talk about how radio is evolving alongside podcasts and streaming platforms.",
    date: "2026-07-28",
    duration: "42 min",
    category: "Media & Culture",
  },
  {
    slug: "ep-23-city-hustlers",
    title: "Ep. 23 — City Hustlers: Building a Business from Scratch",
    summary:
      "Three local entrepreneurs share the highs and lows of building a business in today's economy.",
    date: "2026-07-21",
    duration: "51 min",
    category: "Business",
  },
  {
    slug: "ep-22-music-that-shaped-us",
    title: "Ep. 22 — The Music That Shaped Us",
    summary:
      "Our hosts revisit the songs and albums that defined a generation, one decade at a time.",
    date: "2026-07-14",
    duration: "38 min",
    category: "Music",
  },
  {
    slug: "ep-21-late-night-conversations",
    title: "Ep. 21 — Late Night Conversations: Mental Health Check-In",
    summary:
      "An honest, unscripted conversation about mental health, burnout, and finding balance.",
    date: "2026-07-07",
    duration: "47 min",
    category: "Lifestyle",
  },
  {
    slug: "ep-20-sports-weekly-recap",
    title: "Ep. 20 — Sports Weekly Recap",
    summary:
      "A rundown of the week's biggest sporting moments, plus predictions for the weekend fixtures.",
    date: "2026-06-30",
    duration: "35 min",
    category: "Sports",
  },
  {
    slug: "ep-19-behind-the-mic",
    title: "Ep. 19 — Behind the Mic: A Day in the Life of a Radio Host",
    summary:
      "Ever wondered what really happens before a show goes live? We go behind the scenes.",
    date: "2026-06-23",
    duration: "40 min",
    category: "Media & Culture",
  },
];

export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export const news: NewsPost[] = [
  {
    slug: "yokoyoko-launches-new-morning-show",
    title: "YokoYoko Launches New Morning Show, 'Morning Drive'",
    excerpt:
      "Starting this month, tune in every weekday at 6 AM for a fresh mix of news, music, and community stories.",
    date: "2026-07-25",
    category: "Station News",
  },
  {
    slug: "top-5-podcast-episodes-this-quarter",
    title: "Top 5 Podcast Episodes This Quarter",
    excerpt:
      "From business hustlers to late-night mental health chats, here are the episodes our listeners loved most.",
    date: "2026-07-18",
    category: "Podcasts",
  },
  {
    slug: "yokoyoko-mobile-app-coming-soon",
    title: "The YokoYoko App Is Coming to Android and iOS",
    excerpt:
      "Live radio, podcasts, and schedules — right in your pocket. Here's what to expect when the app launches.",
    date: "2026-07-10",
    category: "Announcements",
  },
  {
    slug: "advertise-with-yokoyoko-2026",
    title: "Advertise With YokoYoko: New Packages for 2026",
    excerpt:
      "We've refreshed our advertising packages to help local businesses reach more listeners than ever.",
    date: "2026-07-02",
    category: "Business",
  },
];

export const breakingNews = {
  source: "CapeTalk", // TODO: replace with a live feed once CapeTalk/Primedia+ publish a public API or RSS feed
  headlines: [
    "Cape Town city council to vote on new water restrictions this week.",
    "Traffic disruption expected on the N1 near Century City through Friday.",
    "Weather: strong south-easter winds forecast for the Cape Peninsula this afternoon.",
    "Local economy: Western Cape tourism numbers up ahead of the summer season.",
  ], // TODO: placeholder headlines — wire up to a real CapeTalk feed when available
};

export const foundation = {
  name: "YokoYoko TV Foundation",
  tagline: "REAL PEOPLE. REAL STORIES. REAL IMPACT.",
  mission:
    "The YokoYoko TV Foundation exists to turn the stories we broadcast into direct support for the communities they come from — funding education, emergency relief, and grassroots initiatives across Cape Town and beyond.",
  donateEnabled: false, // TODO: set to true and add donateUrl once a payment processor (e.g. PayFast, PayPal) is connected
  donateUrl: "",
  causes: [
    {
      title: "Education & Youth",
      description:
        "Scholarships, mentorship, and media-literacy programs for young people in underserved communities.",
    },
    {
      title: "Emergency Relief",
      description:
        "Rapid-response support for families affected by fires, flooding, and other local emergencies we cover on air.",
    },
    {
      title: "Community Media",
      description:
        "Equipment and training grants to help grassroots reporters and creators tell their own stories.",
    },
  ],
};

export const announcements: string[] = [
  "New episode of \"Talk of the Town\" drops every Monday at 9 AM.",
  "The YokoYoko mobile app is currently in development — stay tuned!",
  "Advertise with us and reach thousands of listeners weekly. Visit our Advertise page for packages.",
];
