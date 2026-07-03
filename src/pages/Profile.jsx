import BottomNav from "../components/BottomNav";

export default function Profile() {
  return (
    <div className="min-h-screen bg-black text-white pb-24">

      <div className="p-6">

        <h1 className="text-5xl font-black">
          Profile
        </h1>

        <p className="text-zinc-400 mt-2">
          Producer profile.
        </p>

      </div>

      <BottomNav />

    </div>
  );
}