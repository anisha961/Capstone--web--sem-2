import { HiOutlineMenu } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";

export default function Header() {
  return (
    <div className="flex justify-between items-center p-4">
      
      {}
      <HiOutlineMenu className="text-2xl cursor-pointer" />

      {}
      <MdLocationOn className="text-2xl cursor-pointer" />

    </div>
  );
}
