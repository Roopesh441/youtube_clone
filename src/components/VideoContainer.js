import React, { useEffect } from 'react'

const API_KEY = "AIzaSyB4UNc6WgI-SNnnNMXiis1MXrrGADpTcxg";

const getvideos = async () => {
  const d = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&chart=mostPopular&regionCode=US&maxResults=20&key=${API_KEY}`
  );

  const j = await d.json();
  console.log(j);
};

const VideoContainer = () => {

  useEffect(() => {
    getvideos();
  }, []);

  return (
    <div>VideoContainer</div>
  )
}

export default VideoContainer;
