export default function Categories({ active, setActive }) {
  const categories = [
    "All",
    "Techno",
    "Hard Techno",
    "House",
    "Trap",
    "Phonk",
    "Drum&Bass",
    "Industrial",
  ];

  return (
    <div className="flex gap-3 overflow-x-auto py-4 no-scrollbar">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`px-5 py-2 rounded-full whitespace-nowrap transition-all ${
            active === item
              ? "bg-violet-600 text-white"
              : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}