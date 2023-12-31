import NotificationCard from "./NotificationCard";

export default function Notifications() {
  const dummyNotification = [
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
    {
      name: "Notification",
      message:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, voluptatum?",
      time: "10:30 AM",
    },
  ];
  return (
    <div className="flex flex-col gap-5 p-5">
      {dummyNotification.map((items) => (
        <NotificationCard {...items} key={items.name} />
      ))}
    </div>
  );
}
