import { CustomProgressBar } from "@/components/custom/miscellaneous";
import PrimarySwitch from "@/components/custom/switch";

export default function Subscription() {
  return (
    <div className="flex flex-col gap-10 h-full p-5">
      <div className="shadow-custom-md p-5 flex-[0.7] rounded-3xl flex flex-col">
        <span className="text-gray-500 font-semibold text-xl p-6 ">
          Current Plan Details
        </span>
        <div className="m-auto">
          <div className="flex gap-3 items-baseline text-xl font-semibold justify-center">
            <span className="text-9xl font-bold">3</span>
            <span>more to go</span>
          </div>
          <CustomProgressBar progress="50" total="5" />
        </div>
      </div>
      <div className="flex-[0.3] shadow-custom-md rounded-3xl p-5 flex items-center justify-between">
        <span className="text-gray-400 font-semibold text-2xl">
          DO YOU NEED AN AVATAR?
        </span>
        <PrimarySwitch />
      </div>
    </div>
  );
}
