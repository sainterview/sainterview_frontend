"use client";

import { PrimaryButton } from "@/components/custom/button";
interface NotificationCardInterface {
  name: string;
  message: string;
  time: string;
}
export default function NotificationCard({
  name,
  message,
  time,
}: NotificationCardInterface) {
  return (
    <div className="rounded-md max-h-32 min-h-32 shadow-md w-full p-3 flex items-center justify-between">
      <span>
        <span className="text-black font-semibold">{name}</span>{" "}
        <span className="text-gray-400">{message}</span>{" "}
        <span className="text-black font-semibold">{time}</span>
      </span>
      <PrimaryButton title="View Result" radius={"lg"} />
    </div>
  );
}
