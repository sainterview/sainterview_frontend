import Link from "next/link";
import { useRouter } from "next/router";

interface BottomBarProps {
  onNext: () => void;
  onBack: () => void;
}

const BottomBar: React.FC<BottomBarProps> = ({ onNext, onBack }) => {
  return (
    <div className="flex justify-end items-center space-x-5 ">
      <button
        onClick={() => onBack()}
        className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2"
      >
        Back
      </button>
      <button
        onClick={() => onNext()}
        className="px-4 py-2 rounded-full text-white bg-black text-xl font-semibold"
      >
        Next
      </button>
    </div>
  );
};

export default BottomBar;
