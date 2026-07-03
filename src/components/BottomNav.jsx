import {
  House,
  Search,
  PlusSquare,
  Heart,
  User,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 h-20 flex justify-around items-center">

      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center ${
            isActive ? "text-violet-500" : "text-zinc-400"
          }`
        }
      >
        <House size={24} />
        <span className="text-xs mt-1">Home</span>
      </NavLink>

      <NavLink
        to="/explore"
        className={({ isActive }) =>
          `flex flex-col items-center ${
            isActive ? "text-violet-500" : "text-zinc-400"
          }`
        }
      >
        <Search size={24} />
        <span className="text-xs mt-1">Explore</span>
      </NavLink>

      <NavLink
        to="/upload"
        className={({ isActive }) =>
          `flex flex-col items-center ${
            isActive ? "text-violet-500" : "text-zinc-400"
          }`
        }
      >
        <PlusSquare size={24} />
        <span className="text-xs mt-1">Upload</span>
      </NavLink>

      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          `flex flex-col items-center ${
            isActive ? "text-violet-500" : "text-zinc-400"
          }`
        }
      >
        <Heart size={24} />
        <span className="text-xs mt-1">Favorites</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center ${
            isActive ? "text-violet-500" : "text-zinc-400"
          }`
        }
      >
        <User size={24} />
        <span className="text-xs mt-1">Profile</span>
      </NavLink>

    </div>
  );
}