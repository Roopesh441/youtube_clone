import React from "react";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const isSideOpen = useSelector((store) => store.sidebar.isSideOpen);

  if (!isSideOpen) return null;

  return (
    <div className="
        bg-slate-200 
        shadow-xl 
        w-56 
        h-screen 
        p-4
        grid 
        grid-rows-[auto_auto_1fr] 
        gap-6
      "
    >
      {/* Section 1 - Main links */}
      <div className="grid gap-3 text-lg">
        <h1 className="font-semibold">Home</h1>
        <h1 className="font-semibold">Shorts</h1>
      </div>

      {/* Section 2 - Subscriptions */}
      <div>
        <h1 className="font-semibold mb-2">Subscriptions</h1>
        <ul className="grid gap-1">
          <li>Food</li>
          <li>Tech</li>
          <li>Movies</li>
          <li>Music</li>
        </ul>
      </div>

      {/* Section 3 - More Subscriptions (scrollable) */}
      <div className="overflow-y-auto">
        <h1 className="font-semibold mb-2">More</h1>
        <ul className="grid gap-1">
          <li>Gaming</li>
          <li>Sports</li>
          <li>Travel</li>
          <li>Comedy</li>
          <li>Pets</li>
          <li>News</li>
          <li>Vlogs</li>
        </ul>
      </div>

    </div>
  );
};

export default Sidebar;
