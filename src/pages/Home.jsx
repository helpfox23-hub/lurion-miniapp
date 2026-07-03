import { useState } from "react";
import BeatCard from "../components/BeatCard";
import BottomNav from "../components/BottomNav";
import Categories from "../components/Categories";
import beats from "../data/beats";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredBeats = beats.filter((beat) => {
    const matchSearch =
      beat.title.toLowerCase().includes(search.toLowerCase()) ||
      beat.genre.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      activeCategory === "All" || beat.genre === activeCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-black text-white pb-24">

      {/* Hero */}
      <div className="px-6 pt-8">

        <p className="text-zinc-500 text-sm">
          Welcome back 👋
        </p>

        <h1 className="text-5xl font-black mt-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
          LURION
        </h1>

        <p className="text-zinc-400 mt-3">
          Discover, Buy & Sell Premium Beats
        </p>

      </div>

      {/* Search */}

      <div className="px-6 mt-8">

        <input
          type="text"
          placeholder="🔍 Search beats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-violet-500"
        />

      </div>

      {/* Categories */}

      <div className="px-6">

        <Categories
          active={activeCategory}
          setActive={setActiveCategory}
        />

      </div>

      {/* Trending */}

      <div className="px-6 mt-6 flex justify-between items-center">

        <h2 className="text-2xl font-bold">
          🔥 Trending Beats
        </h2>

        <button className="text-violet-400">
          View all
        </button>

      </div>

      {/* Beats */}

      <div className="px-6 mt-5 space-y-5">

        {filteredBeats.length > 0 ? (

          filteredBeats.map((beat) => (
            <BeatCard
              key={beat.id}
              {...beat}
            />
          ))

        ) : (

          <div className="bg-zinc-900 rounded-3xl p-10 text-center">

            <h2 className="text-xl font-bold">
              😔 Nothing found
            </h2>

            <p className="text-zinc-500 mt-2">
              Try another search.
            </p>

          </div>

        )}

      </div>

      <BottomNav />

    </div>
  );
}