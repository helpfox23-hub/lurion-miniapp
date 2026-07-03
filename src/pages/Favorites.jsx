import BottomNav from "../components/BottomNav";

export default function Favorites() {
  return (
    <div className="min-h-screen bg-black text-white pb-24">

      <div className="p-6">

        <h1 className="text-5xl font-black">
          Favorites
        </h1>

        <p className="text-zinc-400 mt-2">
          Your favorite beats.
        </p>

      </div>

      <BottomNav />

    </div>
  );
}