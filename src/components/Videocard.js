import { Link } from "react-router-dom";

const Videocard = ({ snippet,videoId }) => {
  if (!snippet) return null; // safety guard

  const { title, channelTitle, thumbnails, resourceId } = snippet;

  // for playlist items, use resourceId.videoId
  const Id =videoId;

  const thumb =
    thumbnails?.medium?.url || thumbnails?.default?.url;

  return (
    <div className="w-64 p-2 shadow-lg rounded hover:scale-105 transition-transform cursor-pointer">
      <Link to={`/watch?v=${Id}`}>
        <img
          className="rounded w-full object-cover"
          src={thumb}
          alt={title}
        />
      </Link>
      <h2 className="font-bold mt-2 text-sm line-clamp-2">{title}</h2>
      <p className="text-gray-600 text-xs mt-1">{channelTitle}</p>
    </div>
  );
};

export default Videocard;
