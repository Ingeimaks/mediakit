export type TopVideo = {
  title: string;
  url: string;
  views: number;
};

export type SocialStats = {
  label: string;
  url: string;
  followers?: number;
  subscribers?: number;
};

export type AudienceStats = {
  malePct: number;
  age1834Pct: number;
  italyPct: number;
  switzerlandPct: number;
  otherPct: number;
};

export type ChannelStats = {
  updatedAt: string;
  subscribers: number;
  totalViews: number;
  videoCount: number;
  avgViewsPerVideo: number;
  longFormAvgViews12m: number;
  longFormMedianViews12m: number;
  longFormCount12m: number;
  uploadsPerMonth: number;
  avgDurationReels: number;
  avgDurationVideos: number;
  engagementRatePct: number;
  topVideos: TopVideo[];
  avatarUrl: string;
  audience: AudienceStats;
};

export const stats: ChannelStats = {
  "updatedAt": "2026-12-01",
  "subscribers": 34900,
  "totalViews": 21237368,
  "videoCount": 373,
  "avgViewsPerVideo": 56937,
  "longFormAvgViews12m": 10749,
  "longFormMedianViews12m": 4207,
  "longFormCount12m": 24,
  "uploadsPerMonth": 6.3,
  "avgDurationReels": 55,
  "avgDurationVideos": 899,
  "engagementRatePct": 1.12,
  "topVideos": [
    {
      "title": "❌ Raspberry Pi ADDIO? Arduino UNO Q con LINUX costa solo 44€! impossibile 😱",
      "url": "https://www.youtube.com/watch?v=VjV9N_F22MY",
      "views": 35672
    },
    {
      "title": "💣I 10 MIGLIORI PROGETTI ESP32 del 2025! 🚀",
      "url": "https://www.youtube.com/watch?v=A7Ou_TAT00s",
      "views": 30754
    },
    {
      "title": "ADDIO Alexa! Ho costruito il mio Assistente AI con ESP32 🚀 - PARTE 1",
      "url": "https://www.youtube.com/watch?v=nHq7fxmyhAo",
      "views": 29612
    },
    {
      "title": "10 Progetti Arduino IMPERDIBILI per Principianti",
      "url": "https://www.youtube.com/watch?v=PJ5_F4s-FwY",
      "views": 17153
    },
    {
      "title": "DA NAPOLI A ROMA IN BICI ELETTRICA : La Sfida su Due Ruote! [PARTE 1]",
      "url": "https://www.youtube.com/watch?v=q_G7ZzVIxtc",
      "views": 15430
    },
    {
      "title": "ho USATO Clawdbot (OpenClaw) su un Raspberry Pi: è ASSURDO !!!!",
      "url": "https://www.youtube.com/watch?v=oPZTdArlgis",
      "views": 13306
    }
  ],
  "avatarUrl": "https://yt3.ggpht.com/ytc/AIdro_mLbavdK-jYX6Q-PKeU4nIcEOqMrFlHX7MA-XSkia9rEKQ=s800-c-k-c0x00ffffff-no-rj",
  "audience": {
    "malePct": 94,
    "age1834Pct": 65,
    "italyPct": 92,
    "switzerlandPct": 3,
    "otherPct": 5
  }
};
