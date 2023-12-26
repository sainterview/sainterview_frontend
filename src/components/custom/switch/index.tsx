"use client";
import React, { useState } from "react";
import { Switch as HeadlessSwitch } from "@headlessui/react";

interface SwitchProps {
  initialValue?: boolean;
  onStateChange?: (value: boolean) => void;
}

const Switch: React.FC<SwitchProps> = ({
  initialValue = false,
  onStateChange,
}) => {
  const [enabled, setEnabled] = useState(initialValue);

  const handleChange = (value: boolean) => {
    setEnabled(value);
    onStateChange && onStateChange(value);
  };

  return (
    <div className="relative">
      <HeadlessSwitch
        checked={enabled}
        onChange={handleChange}
        className={`${
          enabled ? "bg-gray-700" : "bg-gray-200  border-[1px] border-gray-500"
        }
          relative inline-flex h-[26px] w-[44px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2  focus-visible:ring-white/75`}
      >
        <span className="sr-only">Use setting</span>
        <span
          aria-hidden="true"
          className={`${enabled ? "translate-x-4" : "translate-x-0"}
            pointer-events-none inline-block h-[22px] w-[24px] transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out`}
        />
      </HeadlessSwitch>
    </div>
  );
};

export default Switch;
