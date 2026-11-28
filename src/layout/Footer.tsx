import { FaRegCopyright } from "react-icons/fa";

export default function footer() {
  return (
    <footer className="border-t border-gray-200 text-center py-3">
      <p className="flex items-center justify-center gap-2">
        <FaRegCopyright />
        <span>copyright All right reserved</span>
      </p>
    </footer>
  );
}
