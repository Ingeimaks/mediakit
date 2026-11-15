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
  "updatedAt": "2026-11-15",
  "subscribers": 34700,
  "totalViews": 21079735,
  "videoCount": 364,
  "avgViewsPerVideo": 57911,
  "longFormAvgViews12m": 9748,
  "longFormMedianViews12m": 4075,
  "longFormCount12m": 28,
  "uploadsPerMonth": 5.8,
  "avgDurationReels": 55,
  "avgDurationVideos": 899,
  "engagementRatePct": 1.23,
  "topVideos": [
    {
      "title": "❌ Raspberry Pi ADDIO? Arduino UNO Q con LINUX costa solo 44€! impossibile 😱",
      "url": "https://www.youtube.com/watch?v=VjV9N_F22MY",
      "views": 35241
    },
    {
      "title": "💣I 10 MIGLIORI PROGETTI ESP32 del 2025! 🚀",
      "url": "https://www.youtube.com/watch?v=A7Ou_TAT00s",
      "views": 29575
    },
    {
      "title": "ADDIO Alexa! Ho costruito il mio Assistente AI con ESP32 🚀 - PARTE 1",
      "url": "https://www.youtube.com/watch?v=nHq7fxmyhAo",
      "views": 28200
    },
    {
      "title": "DA NAPOLI A ROMA IN BICI ELETTRICA : La Sfida su Due Ruote! [PARTE 1]",
      "url": "https://www.youtube.com/watch?v=q_G7ZzVIxtc",
      "views": 15204
    },
    {
      "title": "10 Progetti Arduino IMPERDIBILI per Principianti",
      "url": "https://www.youtube.com/watch?v=PJ5_F4s-FwY",
      "views": 15098
    },
    {
      "title": "ho USATO Clawdbot (OpenClaw) su un Raspberry Pi: è ASSURDO !!!!",
      "url": "https://www.youtube.com/watch?v=oPZTdArlgis",
      "views": 13235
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
