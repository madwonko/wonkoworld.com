export type Status = "live" | "development" | "survey" | "workshop";
export type RegionId = "signal" | "bands" | "fret" | "wired" | "logic" | "travel" | "rpg";
export type Layout = "wide" | "tall";
export type Point = readonly [x: number, y: number];

export type Site = {
  slug: string;
  name: string;
  /** Only places with a real page get a link: "live" or "development". */
  href?: string;
  /** Short label under the name on the wide map. */
  kind?: string;
  summary: string;
  status: Status;
  region: RegionId;
  /** Marker position in each map layout's own coordinates. */
  at: Record<Layout, Point>;
};

export const regions: { id: RegionId; name: string; blurb: string }[] = [
  { id: "signal", name: "The Signal Coast", blurb: "Radio, broadcast, and talking too much." },
  { id: "bands", name: "The Bandlands", blurb: "The technical side of making noise with other humans." },
  { id: "fret", name: "The Fretwood", blurb: "Where trees become instruments." },
  { id: "wired", name: "The Wired Marches", blurb: "Decimetric territory. Small tools that stop recurring problems from coming back." },
  { id: "rpg", name: "The Campaign Isle", blurb: "Role-playing tools, because every world needs paperwork. No road, by design." },
  { id: "logic", name: "The Isles of Reasonable Doubt", blurb: "For an internet full of confident arguments." },
  { id: "travel", name: "The Slow Isle", blurb: "Sicily, at the pace of real life." },
];

const UNSURVEYED = "No site to visit yet.";

export const sites: Site[] = [
  {
    slug: "radiopeng",
    name: "RadioPeng",
    href: "https://radiopeng.net",
    kind: "Internet radio",
    summary: "Independent internet radio station. Weird signals for difficult ears.",
    status: "live",
    region: "signal",
    at: { wide: [700, 235], tall: [95, 645] },
  },
  {
    slug: "wonkos-hole",
    name: "Wonko's Hole",
    href: "https://wonkoshole.com",
    kind: "Live show and podcast",
    summary: "RadioPeng's live show and podcast. Music talk, musician gossip, and industry dirt.",
    status: "live",
    region: "signal",
    at: { wide: [680, 345], tall: [120, 720] },
  },
  {
    slug: "wonkomusic",
    name: "WonkoMusic",
    href: "https://wonkomusic.com",
    kind: "Music and audio",
    summary: "Recordings, studio notes, gear in real use, and small audio tools that actually make noise.",
    status: "live",
    region: "signal",
    at: { wide: [844, 205], tall: [200, 777] },
  },
  {
    slug: "radiofoundry",
    name: "RadioFoundry",
    href: "https://radiofoundry.dev",
    kind: "Tools for radio",
    summary: "Small, practical tools for people who run internet radio stations, tested on RadioPeng first. First up: Pulse, free stream monitoring.",
    status: "live",
    region: "signal",
    at: { wide: [900, 275], tall: [110, 575] },
  },
  {
    slug: "gigg",
    name: "Gigg",
    href: "https://gigg.live",
    kind: "Band management",
    summary: "One place for the whole band. Learn the songs, book the shows, split the money.",
    status: "live",
    region: "bands",
    at: { wide: [1130, 190], tall: [470, 598] },
  },
  {
    slug: "the-occasionals",
    name: "The Occasionals",
    href: "https://theoccasionals.org",
    kind: "Rock cover band",
    summary: "Rock covers from the 70s, 80s, and 90s, for parties, bars, and weddings.",
    status: "live",
    region: "bands",
    at: { wide: [1250, 290], tall: [440, 680] },
  },
  {
    slug: "band-manager",
    name: "Band Manager",
    kind: "WordPress plugin",
    summary: "WordPress plugin for a band's shows, members, music, and photos.",
    status: "workshop",
    region: "bands",
    at: { wide: [1110, 370], tall: [450, 790] },
  },
  {
    slug: "pedalboard",
    name: "Pedalboard",
    kind: "Visual editor",
    summary: "A visual pedalboard editor, headed for pedalr.net.",
    status: "workshop",
    region: "bands",
    at: { wide: [1320, 215], tall: [450, 736] },
  },
  {
    slug: "thefret-club",
    name: "thefret.club",
    href: "https://thefret.club",
    kind: "Luthiery guides",
    summary: "Guides, materials, tools, and community for luthiers at every stage.",
    status: "live",
    region: "fret",
    at: { wide: [655, 532], tall: [110, 950] },
  },
  {
    slug: "guitar-tone",
    name: "Guitar Tone",
    kind: "Gear finder",
    summary: "Find the gear behind the sound.",
    status: "workshop",
    region: "fret",
    at: { wide: [760, 470], tall: [100, 1005] },
  },
  {
    slug: "luthiery-club",
    name: "luthiery.club",
    summary: UNSURVEYED,
    status: "survey",
    region: "fret",
    at: { wide: [840, 592], tall: [85, 1060] },
  },
  {
    slug: "decimetric",
    name: "Decimetric",
    href: "https://decimetric.net",
    kind: "Infrastructure tools",
    summary: "Home of the IT work. Focused tools for operators who want useful signal, clear alerts, and less dashboard noise.",
    status: "live",
    region: "wired",
    at: { wide: [1255, 522], tall: [515, 1100] },
  },
  {
    slug: "printmonitor",
    name: "PrinterMonitor Pro",
    href: "https://prntr.org",
    kind: "In development",
    summary: "Printer monitoring for networks, over SNMP, at prntr.org. In development and not yet accepting customers.",
    status: "development",
    region: "wired",
    at: { wide: [1225, 576], tall: [465, 1040] },
  },
  {
    slug: "snmp-scanner",
    name: "SNMP Scanner",
    kind: "Network scanner",
    summary: "Scans a network range for SNMP devices, from the command line or a dashboard.",
    status: "workshop",
    region: "wired",
    at: { wide: [1210, 630], tall: [500, 1160] },
  },
  {
    slug: "alertmanager",
    name: "AlertManager",
    kind: "Network alerts",
    summary: "Sends popup alerts from a web page to computers on the network, and shows who clicked OK.",
    status: "workshop",
    region: "wired",
    at: { wide: [1175, 684], tall: [490, 1220] },
  },
  {
    slug: "netmonitor",
    name: "NetMonitor",
    summary: "Planned. Service and network health checks without the bloat.",
    status: "survey",
    region: "wired",
    at: { wide: [1048, 548], tall: [290, 1080] },
  },
  {
    slug: "devicepulse",
    name: "DevicePulse",
    summary: "Planned. Heartbeat monitoring and inventory visibility.",
    status: "survey",
    region: "wired",
    at: { wide: [1030, 606], tall: [298, 1150] },
  },
  {
    slug: "logscope",
    name: "LogScope",
    summary: "Planned. Lightweight log insight and actionable alerts.",
    status: "survey",
    region: "wired",
    at: { wide: [1005, 664], tall: [290, 1220] },
  },
  {
    slug: "glorantha-traveler",
    name: "gloranthantraveler.com",
    summary: UNSURVEYED,
    status: "survey",
    region: "rpg",
    at: { wide: [565, 948], tall: [100, 1865] },
  },
  {
    slug: "rpg-campaign-manager",
    name: "RPG Campaign Manager",
    summary: "Runs role-playing campaigns, with a RuneQuest ruleset.",
    status: "workshop",
    region: "rpg",
    at: { wide: [545, 876], tall: [100, 1755] },
  },
  {
    slug: "runequest",
    name: "RuneQuest",
    summary: "A desktop tool for RuneQuest characters, cultures, and professions.",
    status: "workshop",
    region: "rpg",
    at: { wide: [545, 912], tall: [100, 1810] },
  },
  {
    slug: "townbuilder",
    name: "TownBuilder",
    summary: "A medieval and fantasy town builder.",
    status: "workshop",
    region: "rpg",
    at: { wide: [847, 876], tall: [440, 1810] },
  },
  {
    slug: "coc-client",
    name: "CoC Client",
    summary: "Desktop character creation for Call of Cthulhu, starting with your choice of era.",
    status: "workshop",
    region: "rpg",
    at: { wide: [847, 912], tall: [440, 1865] },
  },
  {
    slug: "openlogic",
    name: "openlogic.club",
    href: "https://openlogic.club",
    kind: "Logic and fallacies",
    summary: "Logical fallacies and thinking tools, including how to steelman before you criticize.",
    status: "live",
    region: "logic",
    at: { wide: [1070, 872], tall: [105, 1380] },
  },
  {
    slug: "unapologetic-atheism",
    name: "Unapologetic Atheism",
    href: "https://unapologeticatheism.org",
    kind: "Positive atheism",
    summary: "Living a meaningful, ethical life without religion, and clear answers to the common arguments for God.",
    status: "live",
    region: "logic",
    at: { wide: [1304, 872], tall: [450, 1500] },
  },
  {
    slug: "loon-registrar",
    name: "The Loon Registrar",
    href: "https://loonregistrar.com",
    kind: "Register of bad claims",
    summary: "An official register of religious statements that don't hold up. Exact quotes, with sources.",
    status: "live",
    region: "logic",
    at: { wide: [1058, 936], tall: [85, 1485] },
  },
  {
    slug: "no-rush-travels",
    name: "No Rush Travels",
    href: "https://www.norushtravels.com",
    kind: "Slow travel in Sicily",
    summary: "Boutique, personalized slow-travel journeys through Sicily, with your own English-speaking host.",
    status: "live",
    region: "travel",
    at: { wide: [1330, 782], tall: [450, 1385] },
  },
];

/** Places that sit on their own island, with the label out on the water. */
export const isIsle = (site: Site) => site.region === "logic" || site.region === "travel";

export const statusLabel: Record<Status, string> = {
  live: "Settled",
  development: "In development",
  survey: "Under survey",
  workshop: "Workshop",
};
