import React, { useEffect, useState } from "react";
import Videocard from "./Videocard";
import Shimmer from "./Shimmer";

const API_KEY = "AIzaSyB4UNc6WgI-SNnnNMXiis1MXrrGADpTcxg";

const getvideos = async () => {
  try {
    const d = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&chart=mostPopular&regionCode=US&maxResults=20&key=${API_KEY}`
    );
    const j = await d.json();
    console.log(j);
    return j.items || [];
  } catch {
    return [];
  }
};

const VideoContainer = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const list = await getvideos();
      setData(list);
    };
    load();
  }, []);

  if (!data) return <Shimmer />;

  return (
    <div className="flex flex-wrap gap-4">
      {data.map((video) => (
        <Videocard
          key={video.id}
          videoId={video.id}  
          snippet={video.snippet}
          stats={video.statistics}
          content={video.contentDetails}
        />
      ))}
    </div>
  );
};

export default VideoContainer;
