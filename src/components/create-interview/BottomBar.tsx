import Link from "next/link";
import { useRouter } from "next/router";
import Spinner from "../custom/spinner";

interface BottomBarProps {
  onNext: () => void;
  onBack: () => void;
  loading: boolean;
}

const BottomBar: React.FC<BottomBarProps> = ({ onNext, onBack, loading }) => {
  return (
    <div className="flex justify-end items-center space-x-5 ">
      <button
        onClick={() => onBack()}
        disabled={loading}
        className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2"
      >
        Back
      </button>
      <button
        onClick={() => onNext()}
        className={`px-4 py-2 rounded-full text-white text-xl font-semibold ${
          loading ? "bg-gray-800" : "bg-black"
        }`}
        disabled={loading}
      >
        {loading ? (
          <div className="mx-3">
            <Spinner h="8" w="8" />
          </div>
        ) : (
          "Next"
        )}
      </button>
    </div>
  );
};

export default BottomBar;
