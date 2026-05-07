export default function FolderTabs() {
  return (
    <div className="relative px-4 mt-6 h- [260px]">

      {}
      <div className="absolute w-full bg-purple-300 p-6 rounded-t-[30px] rounded-b-xl shadow-lg top-0 z-40">
        <h2 className="font-semibold">DOCTORS</h2>
      </div>

      {}
      <div className="absolute w-full bg-green-300 p-6 rounded-t-[30px] rounded-b-xl shadow-lg top-12 z-30">
        <h2 className="font-semibold">MEDICINES</h2>
      </div>

      {}
      <div className="absolute w-full bg-pink-200 p-6 rounded-t-[30px] rounded-b-xl shadow-lg top-24 z-20">
        <h2 className="font-semibold">MY HEALTH</h2>
      </div>

      {}
      <div className="absolute w-full bg-red-800 text-yellow-300 p-6 rounded-2xl shadow-lg top-36 z-10">
        <h2 className="font-semibold">PERSONAL DOCS</h2>
      </div>

    </div>
  );
}