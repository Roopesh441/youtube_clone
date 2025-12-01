import React from "react";

const Shimmer = () => {
  return (
    <div className="flex flex-wrap gap-4">
      {Array(12)
        .fill("")
        .map((_, i) => (
          <div
            key={i}
            className="w-64 p-2 shadow-lg rounded animate-pulse"
          >
            {/* Thumbnail skeleton */}
            <div className="w-full h-36 bg-gray-300 rounded"></div>

            {/* Title skeleton */}
            <div className="h-4 bg-gray-300 mt-3 rounded"></div>
            <div className="h-4 bg-gray-300 mt-2 w-3/4 rounded"></div>

            {/* Channel skeleton */}
            <div className="h-3 bg-gray-300 mt-3 w-1/2 rounded"></div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
