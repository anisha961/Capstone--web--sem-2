import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  return (
    <div className="px-4 mt-2">
      <div className="flex items-center bg-yellow-200 rounded-full px-4 py-3">
        
        <FiSearch className="text-xl mr-2" />
        
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full"
        />
        
      </div>
    </div>
  );
}
