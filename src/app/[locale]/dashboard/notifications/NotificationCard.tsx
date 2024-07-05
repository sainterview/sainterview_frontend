interface NotificationCardInterface {
  name?: string;
  message?: string;
  time: string;
}
export default function NotificationCard({
  name,
  message,
  time,
}: NotificationCardInterface) {
  throw new Error();

  return (
    <div className="rounded-lg flex items-center justify-center flex-col max-h-32 min-h-fit shadow-md w-full px-5">
      <p className="text-2xl text-[#35373a] ml-2 w-full text-left h-28 flex items-center">
        {message}
      </p>
      <span className="text-[#4E5359] text-base font-semibold w-full max-h-fit text-right pb-2">
        {time}
      </span>
    </div>
  );
}
