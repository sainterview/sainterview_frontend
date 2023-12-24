"use client";

interface commonButtonInterface {
  title: string;
  LeftIcon?: any;
  RightIcon?: any;
  radius?: string | number | "sm" | "md" | "lg" | "xl" | "full";
}
export const PrimaryButton = ({
  LeftIcon,
  radius,
  RightIcon,
  title,
}: commonButtonInterface) => {
  return (
    <button className={`bg-black text-white flex gap-2 rounded-${radius} p-3`}>
      {LeftIcon && <LeftIcon />}
      {title}
      {RightIcon && <RightIcon />}
    </button>
  );
};
