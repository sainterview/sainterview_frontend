"use client";
import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { useRouter } from "next/navigation";

type NotificationType = "error" | "info" | "success";

type Notification = {
  id: number;
  type: NotificationType;
  message: string;
  arrival: Date;
};

type NotificationState = {
  notifications: Notification[];
};

type NotificationContextType = {
  state: NotificationState;
  notify: (type: NotificationType, message: string) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined,
);

let notificationIdCounter = 0;

type NotificationProviderProps = {
  children: ReactNode;
};

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const router = useRouter();
  const [state, setState] = useState<NotificationState>({
    notifications: [],
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (state.notifications.length > 0) {
        removeOldestNotification();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [state.notifications]);

  const removeOldestNotification = () => {
    setState((prevState) => ({
      ...prevState,
      notifications: prevState.notifications.slice(1),
    }));
  };

  const notify = (type: NotificationType, message: string) => {
    const newNotification: Notification = {
      id: ++notificationIdCounter,
      type,
      message,
      arrival: new Date(),
    };
    setState((prevState) => ({
      ...prevState,
      notifications: [...prevState.notifications, newNotification],
    }));
  };

  const contextValue: NotificationContextType = {
    state,
    notify,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      <NotificationDisplay notifications={state.notifications} />
    </NotificationContext.Provider>
  );
};

const NotificationDisplay: React.FC<{ notifications: Notification[] }> = ({
  notifications,
}) => {
  return (
    <div className="fixed top-7 z-[9999] left-0 right-0 items-center justify-center flex flex-col">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`px-4 py-2 rounded-lg bg-white border-2 border-gray-950 ${notification.type}`}
        >
          {notification.message}
        </div>
      ))}
      <style jsx>{`
        .error {
          color: #f44336;
        }
        .info {
          color: #2196f3;
        }
        .success {
          color: #4caf50;
        }
      `}</style>
    </div>
  );
};

export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("Notification must be used within a NotificationProvider");
  }
  return context;
};
