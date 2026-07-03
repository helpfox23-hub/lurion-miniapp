import BottomNav from "../components/BottomNav";

export default function Upload() {
  return (
    <div className="min-h-screen bg-black text-white pb-24">

      <div className="p-6">

        <h1 className="text-5xl font-black">
          Upload Beat
        </h1>

        <p className="text-zinc-400 mt-2">
          Upload your new beat.
        </p>

      </div>

      <BottomNav />

    </div>
  );
}