import { prisma } from "../lib/prisma";
import { SETTINGS_ID } from "../lib/constants";
import { Weekday, AdPlacement } from "../lib/generated/prisma/client";

// Ported from the pre-CMS lib/data.ts so the rebuilt site isn't empty on
// first deploy. Every value here is admin-editable afterward.

const schedule: { day: Weekday; slots: { time: string; show: string; host: string }[] }[] = [
  {
    day: Weekday.MONDAY,
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "09:00 – 12:00", show: "Talk of the Town", host: "Emeka O." },
      { time: "18:00 – 20:00", show: "The Evening Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: Weekday.TUESDAY,
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "12:00 – 14:00", show: "Business Hour", host: "Ifeoma N." },
      { time: "20:00 – 22:00", show: "Late Night Vibes", host: "DJ Tunde" },
    ],
  },
  {
    day: Weekday.WEDNESDAY,
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "15:00 – 17:00", show: "Sports Roundup", host: "Chidi A." },
      { time: "18:00 – 20:00", show: "The Evening Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: Weekday.THURSDAY,
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "09:00 – 12:00", show: "Talk of the Town", host: "Emeka O." },
      { time: "20:00 – 22:00", show: "Late Night Vibes", host: "DJ Tunde" },
    ],
  },
  {
    day: Weekday.FRIDAY,
    slots: [
      { time: "06:00 – 09:00", show: "Morning Drive", host: "DJ Sade" },
      { time: "17:00 – 20:00", show: "Friday Freestyle", host: "DJ Kwame" },
      { time: "22:00 – 00:00", show: "Weekend Warmup", host: "DJ Tunde" },
    ],
  },
  {
    day: Weekday.SATURDAY,
    slots: [
      { time: "10:00 – 13:00", show: "Weekend Brunch", host: "Ifeoma N." },
      { time: "13:00 – 16:00", show: "Top of the Charts", host: "DJ Sade" },
      { time: "20:00 – 23:00", show: "Saturday Night Live Mix", host: "DJ Kwame" },
    ],
  },
  {
    day: Weekday.SUNDAY,
    slots: [
      { time: "09:00 – 11:00", show: "Sunday Inspiration", host: "Pastor J. Ade" },
      { time: "16:00 – 18:00", show: "Chill Sunday", host: "DJ Tunde" },
    ],
  },
];

const podcasts = [
  {
    slug: "ep-24-the-future-of-radio",
    title: "Ep. 24: The Future of Radio in a Streaming World",
    summary: "We sit down with industry veterans to talk about how radio is evolving alongside podcasts and streaming platforms.",
    date: "2026-07-28",
    durationMin: 42,
    category: "Media & Culture",
  },
  {
    slug: "ep-23-city-hustlers",
    title: "Ep. 23: City Hustlers: Building a Business from Scratch",
    summary: "Three local entrepreneurs share the highs and lows of building a business in today's economy.",
    date: "2026-07-21",
    durationMin: 51,
    category: "Business",
  },
  {
    slug: "ep-22-music-that-shaped-us",
    title: "Ep. 22: The Music That Shaped Us",
    summary: "Our hosts revisit the songs and albums that defined a generation, one decade at a time.",
    date: "2026-07-14",
    durationMin: 38,
    category: "Music",
  },
  {
    slug: "ep-21-late-night-conversations",
    title: "Ep. 21: Late Night Conversations: Mental Health Check-In",
    summary: "An honest, unscripted conversation about mental health, burnout, and finding balance.",
    date: "2026-07-07",
    durationMin: 47,
    category: "Lifestyle",
  },
  {
    slug: "ep-20-sports-weekly-recap",
    title: "Ep. 20: Sports Weekly Recap",
    summary: "A rundown of the week's biggest sporting moments, plus predictions for the weekend fixtures.",
    date: "2026-06-30",
    durationMin: 35,
    category: "Sports",
  },
  {
    slug: "ep-19-behind-the-mic",
    title: "Ep. 19: Behind the Mic: A Day in the Life of a Radio Host",
    summary: "Ever wondered what really happens before a show goes live? We go behind the scenes.",
    date: "2026-06-23",
    durationMin: 40,
    category: "Media & Culture",
  },
];

const news = [
  {
    slug: "yokoyoko-launches-new-morning-show",
    title: "YokoYoko Launches New Morning Show, 'Morning Drive'",
    excerpt: "Starting this month, tune in every weekday at 6 AM for a fresh mix of news, music, and community stories.",
    date: "2026-07-25",
    category: "Station News",
  },
  {
    slug: "top-5-podcast-episodes-this-quarter",
    title: "Top 5 Podcast Episodes This Quarter",
    excerpt: "From business hustlers to late-night mental health chats, here are the episodes our listeners loved most.",
    date: "2026-07-18",
    category: "Podcasts",
  },
  {
    slug: "yokoyoko-mobile-app-coming-soon",
    title: "The YokoYoko App Is Coming to Android and iOS",
    excerpt: "Live radio, podcasts, and schedules, right in your pocket. Here's what to expect when the app launches.",
    date: "2026-07-10",
    category: "Announcements",
  },
  {
    slug: "advertise-with-yokoyoko-2026",
    title: "Advertise With YokoYoko: New Packages for 2026",
    excerpt: "We've refreshed our advertising packages to help local businesses reach more listeners than ever.",
    date: "2026-07-02",
    category: "Business",
  },
];

const foundationCauses = [
  {
    title: "Education & Youth",
    description: "Scholarships, mentorship, and media-literacy programs for young people in underserved communities.",
  },
  {
    title: "Emergency Relief",
    description: "Rapid-response support for families affected by fires, flooding, and other local emergencies we cover on air.",
  },
  {
    title: "Community Media",
    description: "Equipment and training grants to help grassroots reporters and creators tell their own stories.",
  },
];

async function main() {
  console.log("Seeding…");

  await prisma.scheduleSlot.deleteMany();
  await prisma.podcastEpisode.deleteMany();
  await prisma.newsPost.deleteMany();
  await prisma.foundationCause.deleteMany();
  await prisma.advert.deleteMany();

  for (const day of schedule) {
    for (const [i, slot] of day.slots.entries()) {
      const [startTime, endTime] = slot.time.split("–").map((s) => s.trim());
      await prisma.scheduleSlot.create({
        data: { day: day.day, startTime, endTime, show: slot.show, host: slot.host, order: i },
      });
    }
  }

  for (const ep of podcasts) {
    await prisma.podcastEpisode.create({
      data: {
        slug: ep.slug,
        title: ep.title,
        summary: ep.summary,
        category: ep.category,
        durationMin: ep.durationMin,
        publishedAt: new Date(ep.date),
        published: true,
      },
    });
  }

  for (const post of news) {
    await prisma.newsPost.create({
      data: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        body: `${post.excerpt}\n\nFull article content coming soon. This is a placeholder post generated during initial site setup.`,
        category: post.category,
        publishedAt: new Date(post.date),
        published: true,
      },
    });
  }

  for (const [i, cause] of foundationCauses.entries()) {
    await prisma.foundationCause.create({ data: { ...cause, order: i } });
  }

  await prisma.siteSettings.upsert({
    where: { id: SETTINGS_ID },
    update: {},
    create: {
      id: SETTINGS_ID,
      // TODO (admin): replace with the real live stream URL in /admin/settings.
      liveStreamUrl: "https://ice1.somafm.com/groovesalad-256-mp3",
      breakingNewsSource: "CapeTalk",
      breakingNewsHeadlines: [
        "Cape Town city council to vote on new water restrictions this week.",
        "Traffic disruption expected on the N1 near Century City through Friday.",
        "Weather: strong south-easter winds forecast for the Cape Peninsula this afternoon.",
        "Local economy: Western Cape tourism numbers up ahead of the summer season.",
      ],
      youtube: "https://www.youtube.com/@yokoyoko_tv",
      youtubeChannelId: "UCYpoRmFX8bO2B3k0MjHrqEA",
      instagram: "https://instagram.com/yokoyoko__tv",
      // TODO (admin): replace with the real X/Facebook URLs in /admin/settings.
      x: "https://x.com/yokoyoko",
      facebook: "https://facebook.com/yokoyoko",
      contactEmail: "info@yokoyoko.tv",
      advertiseEmail: "adverts@yokoyoko.tv",
      donationsEmail: "donations@yokoyoko.tv",
      contactPhone: "+27 (0) 67 4820 580",
      whatsapp: "27674820580",
      address: "Cape Town, South Africa",
      foundationMission:
        "The YokoYoko TV Foundation exists to turn the stories we broadcast into direct support for the communities they come from, funding education, emergency relief, and grassroots initiatives across Cape Town and beyond.",
      foundationTagline: "REAL PEOPLE. REAL STORIES. REAL IMPACT.",
      donateEnabled: false,
      announcementText: "The YokoYoko mobile app is currently in development. Stay tuned!",
    },
  });

  const now = new Date();
  const oneYearOut = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
  await prisma.advert.createMany({
    data: [
      {
        advertiser: "YokoYoko Advertise",
        imageUrl: "/mark.png",
        linkUrl: "/advertise",
        placement: AdPlacement.HOME_HERO,
        startDate: now,
        endDate: oneYearOut,
        active: true,
      },
      {
        advertiser: "YokoYoko TV Foundation",
        imageUrl: "/mark.png",
        linkUrl: "/foundation",
        placement: AdPlacement.HOME_SIDEBAR,
        startDate: now,
        endDate: oneYearOut,
        active: true,
      },
    ],
  });

  console.log("Done.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
