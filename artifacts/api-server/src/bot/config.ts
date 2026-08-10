// ── Owner ─────────────────────────────────────────────────────────────────────
export const OWNER_IDS: string[] = [
  "1239041489779298358",
  "1491457883219693720",
];
export const CO_OWNER_IDS: string[] = [
  "1054720090639179866",
];
// Primary owner ID (kept for places that need a single value)
export const OWNER_ID = "1491457883219693720";

// ── Roles ─────────────────────────────────────────────────────────────────────
export const OWNER_ROLE_ID      = "1510677679693631627";
export const CO_OWNER_ROLE_ID   = "1532049305366433812";
export const TICKET_STAFF_ROLE_ID    = "1513597539566354502";
export const TRIAL_STAFF_ROLE_ID     = "1532426450802839662";
export const STAFF_ROLE_ID           = "1532426153795518554";
export const HELPER_ROLE_ID          = "1513594286283685908";
export const SR_HELPER_ROLE_ID       = "1513593799262343178";
export const MODERATOR_ROLE_ID       = "1510677679693631621";
export const TRIAL_BUILDER_ROLE_ID   = "1513601070754955465";
export const BUILDER_ROLE_ID         = "1510677679693631619";
export const SENIOR_BUILDER_ROLE_ID  = "1532662247581814954";
export const DIG_TICKET_ROLE_ID      = "1534034317053792397";

// The spawner role ID was already configured in the project; keep using it for
// spawner-ticket access because no replacement ID was included in the update.
export const SPAWNER_TICKET_ROLE_ID  = "1513602359568367867";

// Backwards-compatible aliases used by older ticket and task code.
export const BUILD_TICKET_ROLE_ID    = TRIAL_BUILDER_ROLE_ID;
// Giveaway management is restricted to admins; Trial Staff only has message
// deletion access and must not inherit this permission.
export const GIVEAWAY_ROLE_ID        = "";
export const GENERAL_TICKET_ROLE_ID  = TICKET_STAFF_ROLE_ID;
export const SKELLY_TICKET_ROLE_ID   = SPAWNER_TICKET_ROLE_ID;
export const MODLOG_STAFF_ROLE_ID    = STAFF_ROLE_ID;

// ── Channels ──────────────────────────────────────────────────────────────────
export const TICKET_LOG_CHANNEL_ID        = "1533937646089535589";
export const TRANSCRIPT_CHANNEL_ID        = "1533937609867399249";
export const STAFF_APP_RESPONSES_CHANNEL_ID = "1532426885601038357";
export const BUILD_APP_RESPONSES_CHANNEL_ID = "1532430509349535764";
export const SPAM_LOG_CHANNEL_ID          = "1532507267604156486";
export const MOD_LOG_CHANNEL_ID           = "1533938136525312070";
export const INVITE_LOG_CHANNEL_ID        = "1533938246931845240";
export const INVITE_LOG_NO_PING_USER_IDS = [
  "1321510122287136809",
  "1185689506570051746",
  "1054720090639179866",
  "1491457883219693720",
] as const;
export const COUNTING_CHANNEL_ID          = "1533944071683309762";

// Set these once you have the channel IDs:
export const LEVELUP_CHANNEL_ID = "1533939109423349854";
// Temporarily disable all XP awards and level-up announcements without
// deleting the existing level data.
export const LEVELS_ENABLED = false;

// ── Hardcoded in bot.ts — moved here for easy editing ─────────────────────────
export const WELCOME_CHANNEL_DEFAULT = "1510677680431956106";
export const WELCOME_RULES_CH   = "1532731381027962951";

export const BLACKLISTED_ROLE_ID  = "1532427785178710328";
export const AUTO_JOIN_ROLE_ID    = "1510677679693631626";
export const VOUCH_CHANNEL_IDS_LIST = ["1510677680683483227"] as const;
export const VOUCH_CHANNEL_ID_PRIMARY = "1533211309024481441";
export const SKELLY_PRICES_CHANNEL_ID = "1532438339293151407";

// ── Role arrays ───────────────────────────────────────────────────────────────
export const MOD_ROLE_IDS: string[] = [
  HELPER_ROLE_ID,
  SR_HELPER_ROLE_ID,
  MODERATOR_ROLE_ID,
];

export const STAFF_ROLE_IDS: string[] = [
  STAFF_ROLE_ID,
  HELPER_ROLE_ID,
  SR_HELPER_ROLE_ID,
  MODERATOR_ROLE_ID,
];

// ── Colors ────────────────────────────────────────────────────────────────────
export const BOT_COLOR      = 0x5865f2;
export const SUCCESS_COLOR  = 0x57f287;
export const ERROR_COLOR    = 0xed4245;
export const WARNING_COLOR  = 0xfee75c;
export const GOLD_COLOR     = 0xf1c40f;

// ── Ticket categories ─────────────────────────────────────────────────────────
export interface TicketCategory {
  id: string;
  label: string;
  description: string;
  color: number;
  channelPrefix: string;
  discordCategoryName: string;
  isFarm?: boolean;
}

export const REGULAR_CATEGORIES: TicketCategory[] = [
  {
    id: "support",
    label: "Reports & Support",
    description:
      "For users who need help with server features, commands, roles, bots, or general issues. This ticket should be used when you encounter technical problems or require help from staff members. This also serves to document rule violations together with suspicious activities and harassment incidents and scam attempts and all other types of unacceptable behavior. Please provide clear evidence (screenshots, usernames, timestamps) when possible.",
    color: 0x5865f2,
    channelPrefix: "support",
    discordCategoryName: "Support Tickets",
  },
  {
    id: "giveaway",
    label: "Giveaway",
    description:
      "For giveaway-related questions, issues with entering or claiming prizes, or any concerns about a giveaway. Please include the Giveaway ID if applicable.",
    color: 0xf47bff,
    channelPrefix: "giveaway",
    discordCategoryName: "Giveaway Support Tickets",
  },
  {
    id: "skellys",
    label: "Buy/Sell Skellys",
    description:
      `For purchasing or selling Skelly Spawners. You can view current prices in <#${SKELLY_PRICES_CHANNEL_ID}> before opening a ticket.`,
    color: 0x5865f2,
    channelPrefix: "skelly",
    discordCategoryName: "Skelly Tickets",
  },
  {
    id: "builder-application",
    label: "Builder Application",
    description:
      "Want to become a builder on bluqoyt? Open this ticket and a staff member will review your application. Please be ready to share your builds or portfolio.",
    color: 0xe67e22,
    channelPrefix: "builder-app",
    discordCategoryName: "Support Tickets",
  },
  {
    id: "schematic-application",
    label: "Schematic Application",
    description:
      "Want to become a Schematic Poster on bluqoyt? Open this ticket and a staff member will review your submission. Please be ready to share your schematics.",
    color: 0x9b59b6,
    channelPrefix: "schematic-app",
    discordCategoryName: "Support Tickets",
  },
];

export const SKELLY_CATEGORY: TicketCategory = {
  id: "skellys",
  label: "Buy/Sell Skellys",
  description:
    "For purchase questions, payment issues, donation inquiries, reward claims, buying/selling Skelly Spawners, or anything not covered under Support or Reports.",
  color: 0x5865f2,
  channelPrefix: "skelly",
  discordCategoryName: "Skelly Tickets",
};

export const FARM_CATEGORY: TicketCategory = {
  id: "buy-farms",
  label: "Buy Farms",
  description:
    "Buy Farms – For users interested in purchasing a farm. Use this ticket for farm availability, pricing, purchase inquiries, or any questions related to buying a farm.",
  color: SUCCESS_COLOR,
  channelPrefix: "build",
  discordCategoryName: "Build Tickets",
  isFarm: true,
};

export const BUILDER_CATEGORY: TicketCategory = REGULAR_CATEGORIES.find((c) => c.id === "builder-application")!;

export const ALL_CATEGORIES: TicketCategory[] = [...REGULAR_CATEGORIES, SKELLY_CATEGORY, FARM_CATEGORY];

export const PAYMENT_PARTNER_IGN = "bluqoyt";
export const PAYMENT_PARTNER_CUT = 0.15;

