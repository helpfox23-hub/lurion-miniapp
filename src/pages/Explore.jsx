import BottomNav from "../components/BottomNav";

export default function Explore() {
  return (
    <div className="min-h-screen bg-black text-white pb-24">

      <div className="p-6">

        <h1 className="text-5xl font-black">
          Explore
        </h1>

        <p className="text-zinc-400 mt-2">
          Browse thousands of premium beats.
        </p>

      </div>

      <BottomNav />

    </div>
  );
}