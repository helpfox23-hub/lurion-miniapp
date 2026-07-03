import { Heart, Play, ShoppingCart, Eye } from "lucide-react";

export default function BeatCard({
  title,
  genre,
  bpm,
  keyNote,
  price,
  likes,
}) {
  return (
    <div className="rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-violet-500 transition-all duration-300">

      {/* Cover */}
      <div className="h-44 bg-gradient-to-br from-violet-700 via-fuchsia-600 to-purple-900 relative">

        <button className="absolute bottom-4 right-4 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition">
          <Play fill="black" size={22} />
        </button>

      </div>

      {/* Content */}

      <div className="p-5">

        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        <p className="text-zinc-400 mt-1">
          {genre}
        </p>

        <div className="flex gap-3 mt-4 text-sm">

          <span className="bg-zinc-800 px-3 py-1 rounded-full">
            🎵 {bpm} BPM
          </span>

          <span className="bg-zinc-800 px-3 py-1 rounded-full">
            🎹 {keyNote}
          </span>

        </div>

        <div className="flex justify-between mt-6">

          <div className="flex gap-5 text-zinc-400">

            <span className="flex items-center gap-1">
              <Heart size={18}/>
              {likes}
            </span>

            <span className="flex items-center gap-1">
              <Eye size={18}/>
              {Number(likes) * 40}
            </span>

          </div>

          <span className="text-2xl font-bold text-violet-400">
            ${price}
          </span>

        </div>

        <button className="mt-6 w-full bg-violet-600 hover:bg-violet-500 transition rounded-2xl py-4 flex justify-center items-center gap-3 font-semibold">

          <ShoppingCart size={20}/>

          Buy Beat

        </button>

      </div>

    </div>
  );
}