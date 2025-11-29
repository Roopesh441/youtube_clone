import React from "react";

const ButtonList = () => {
  const categories = [
    "All",
    "Music",
    "Gaming",
    "News",
    "Cricket",
    "Movies",
    "Live",
    "Comedy",
    "Trending",
    "Tech",
    "Vlogs",
    "Cooking",
    "Sports",
    "Education",
    "Motivation",
    "Mixes",
  ];

  return (
    <div className="w-full bg-white px-4 py-2">
      <div className="flex gap-3 overflow-x-auto no-scrollbar whitespace-nowrap">
        
        {categories.map((el, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-xl text-sm font-medium 
              ${index === 0 
                ? "bg-black text-white"                       // YouTube's ALL button
                : "bg-gray-200 text-black hover:bg-gray-300"   // Other buttons
              }
            `}
          >
            {el}
          </button>
        ))}

      </div>
    </div>
  );
};

export default ButtonList;
