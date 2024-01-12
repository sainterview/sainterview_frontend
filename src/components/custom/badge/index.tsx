interface BadgeInterface {
  content: string;
  type?: "filled" | "outlined" | "light" | "custom";
  color?: string;
  radius?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
  Icon?: any;
  customClassName?: string;
}
//this component returns the light variant by default if no type is passed
export const Badge = ({
  color,
  content,
  type,
  radius,
  Icon,
  customClassName,
}: BadgeInterface) => {
  switch (type) {
    case "light": {
      return (
        <div
          className={`bg-${color}-200 text-${color}-500 px-2 rounded-${
            radius ? radius : "md"
          } w-fit flex gap-2 items-center py-0.5 text-sm`}
        >
          {Icon && <Icon size={20} />}
          {content}
        </div>
      );
    }
    case "outlined": {
      return (
        <div
          className={`border-2 border-${color}-500 text-${color}-500 px-2 rounded-${
            radius ? radius : "md"
          } w-fit flex gap-2 items-center py-0.5 text-sm`}
        >
          {Icon && <Icon size={20} />}
          {content}
        </div>
      );
    }
    case "filled": {
      return (
        <div
          className={`bg-${color}-500 text-${color}-50 px-2 rounded-${
            radius ? radius : "md"
          } w-fit flex gap-2 items-center py-0.5 text-sm`}
        >
          {Icon && <Icon size={20} />}
          {content}
        </div>
      );
    }
    case "custom": {
      return (
        <div className={customClassName}>
          {Icon && <Icon size={20} />}
          {content}
        </div>
      );
    }
    default: {
      return (
        <div
          className={`bg-${color}-200 text-${color}-500 px-2 rounded-${
            radius ? radius : "md"
          } w-fit flex gap-2 items-center py-0.5 text-sm`}
        >
          {Icon && <Icon size={20} />}
          {content}
        </div>
      );
    }
  }
};
