// Video mostrati nel media kit: top video (da stats.ts) filtrati con le preferenze manuali.
import { stats, type TopVideo } from "@/data/stats";
import prefs from "@/data/video-prefs.json";

export const videoId = (video: TopVideo) => new URL(video.url).searchParams.get("v") ?? "";

const visible = stats.topVideos.filter((v) => !prefs.hidden.includes(videoId(v)));

export const featuredVideo: TopVideo | undefined =
  visible.find((v) => videoId(v) === prefs.featured) ?? visible[0];

export const topVideos = visible.filter((v) => v !== featuredVideo).slice(0, 3);
