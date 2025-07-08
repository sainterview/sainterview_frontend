"use client";
import axios from "axios";
import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { API_BASE_URL } from "@/utils/config";
import { useRouter } from "next/navigation";
import { useNotification } from "./NotificationContext";

type AuthState = {
  loggedIn: boolean;
  email: string | null;
  error: string | null;
  name: string | null;
  orgName: string | null;
  orgType: string | null;
  orgDateFounded: string | null;
  orgEmployees: string | null;
  orgAddress: string | null;
  personalName: string | null;
  personalTitle: string | null;
  personalEmail: string | null;
  personalMobile: string | null;
};
type AuthContextType = {
  state: AuthState;
  mounted: boolean;
  verifyToken: () => void;
  login: (username: string, password: string) => void;
  logout: () => void;
  signup: (
    username: string,
    password: string,
    email: string,
    useCase: string,
  ) => void;
  verifyOTP: (otp: string) => Promise<boolean>;
  updateCompanyInfo: (
    name: string,
    type: string,
    date: string,
    employees: string,
    orgAddress: string,
  ) => void;
  updatePersonalInfo: (
    name: string,
    title: string,
    email: string,
    mobile: string,
  ) => void;
  forgotPassword: (email: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<AuthState>({
    loggedIn: false,
    email: null,
    error: null,
    name: null,
    orgName: null,
    orgType: null,
    orgDateFounded: null,
    orgEmployees: null,
    orgAddress: null,
    personalName: null,
    personalTitle: null,
    personalEmail: null,
    personalMobile: null,
  });

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  const login = (email: string, password: string) => {
    console.log("Logging In");
    axios
      .post(
        `${API_BASE_URL}/organization/login`,
        {
          email: email,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then((response) => {
        console.log(response);
        if (typeof window !== "undefined") {
          localStorage.setItem("jwtToken", response.data.token);
        }
        setState({
          ...state,
          loggedIn: true,
          email: email,
          error: null,
        });
        router.push("/dashboard/interview");
      })
      .catch((error) => {
        setState({
          ...state,
          loggedIn: false,
          email: null,
          error:
            error.response?.data?.message ||
            error.response?.data?.error ||
            "Something went wrong",
        });
      });
  };

  const verifyToken = () => {
    // Only access localStorage on the client side
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("jwtToken");
      if (!token) {
        router.push(`/auth/login`);
      }
    }
  };

  const signup = (
    name: string,
    password: string,
    email: string,
    useCase: string,
  ) => {
    axios
      .post(
        `${API_BASE_URL}/organization/register`,
        {
          name: name,
          password: password,
          email: email,
          useCase: useCase,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then((response) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("jwtToken", response.data.token);
        }
        console.log(response.data);
        setState({
          ...state,
          loggedIn: false,
          email: email,
          personalEmail: email,
          error: null,
        });
      })
      .catch((error) => {
        console.log(error.response);
        setState({
          ...state,
          loggedIn: false,
          email: null,
          error: error.response?.data?.message || "Something went wrong",
        });
      });
  };
  const verifyOTP = async (otp: string): Promise<boolean> => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/verify-email`,
        {
          email: state.personalEmail,
          otp: otp,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log(response.data);
      setState({
        ...state,
        loggedIn: true,
        email: state.email,
        error: null,
      });

      // Adding a special case for intercepting routes in the signup flow
      return true;
    } catch (error) {
      console.log((error as any).response);
      setState({
        ...state,
        loggedIn: false,
        email: null,
        error: (error as any).response?.data.message || "Something went wrong",
      });

      return false;
    }
  };

  const logout = () => {
    // Only access localStorage on the client side
    if (typeof window !== "undefined") {
      localStorage.removeItem("jwtToken");
      localStorage.removeItem("attendeeToken");
    }
    setState({
      loggedIn: false,
      email: null,
      error: null,
      name: null,
      orgName: null,
      orgType: null,
      orgDateFounded: null,
      orgEmployees: null,
      orgAddress: null,
      personalName: null,
      personalTitle: null,
      personalEmail: null,
      personalMobile: null,
    });
    router.push("/auth/login");
  };

  const forgotPassword = (email: string) => {
    // Implement forgot password logic
  };

  const updateCompanyInfo = (
    name: string,
    type: string,
    date: string,
    employees: string,
    orgAddress: string,
  ) => {
    setState({
      ...state,
      orgName: name,
      orgType: type,
      orgDateFounded: date,
      orgEmployees: employees,
      orgAddress: orgAddress,
    });
  };

  const updatePersonalInfo = (
    name: string,
    title: string,
    email: string,
    mobile: string,
  ) => {
    setState({
      ...state,
      personalName: name,
      personalTitle: title,
      personalEmail: email,
      personalMobile: mobile,
    });
    axios
      .post(
        `${API_BASE_URL}/add-organization-details`,
        {
          personalName: state.personalName,
          personalTitle: state.personalTitle,
          personalEmail: state.personalEmail,
          personalMobile: state.personalMobile,
          orgName: state.orgName,
          orgType: state.orgType,
          orgDateFounded: state.orgDateFounded,
          orgEmployees: state.orgEmployees,
          orgAddress: state.orgAddress,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then(() => {
        console.log("Personal info updated successfully");
      })
      .catch((error) => {
        console.error("Error updating personal info:", error);
        // Handle error appropriately
      });
  };

  const contextValue: AuthContextType = {
    state,
    mounted,
    login,
    logout,
    signup,
    verifyOTP,
    updateCompanyInfo,
    updatePersonalInfo,
    forgotPassword,
    verifyToken,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
