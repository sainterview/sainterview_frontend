"use client";
import axios from "axios";
import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useState,
} from "react";
import { API_BASE_URL } from "@/utils/config";
import { useRouter } from "next/navigation";

type AuthState = {
  loggedIn: boolean;
  username: string | null;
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
  login: (username: string, password: string) => void;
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
  const [state, setState] = useState<AuthState>({
    loggedIn: false,
    username: null,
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

  const login = (username: string, password: string) => {
    axios
      .post(
        `${API_BASE_URL}auth/login`,
        {
          username: username,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then((response) => {
        localStorage.setItem("jwtToken", response.data.token);
        setState({
          ...state,
          loggedIn: true,
          username: username,
          error: null,
        });
      })
      .catch((error) => {
        setState({
          ...state,
          loggedIn: false,
          username: null,
          error: error.response.data.message || "Something went wrong",
        });
      });
  };

  const signup = (
    username: string,
    password: string,
    email: string,
    useCase: string,
  ) => {
    axios
      .post(
        `${API_BASE_URL}auth/signup`,
        {
          username: username,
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
        localStorage.setItem("jwtToken", response.data.token);
        console.log(response.data);
        setState({
          ...state,
          loggedIn: false,
          username: username,
          personalEmail: email,
          error: null,
        });
      })
      .catch((error) => {
        console.log(error.response);
        setState({
          ...state,
          loggedIn: false,
          username: null,
          error: error.response.data.message || "Something went wrong",
        });
      });
  };
  const verifyOTP = async (otp: string): Promise<boolean> => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}auth/verify-email`,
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
        username: state.username,
        error: null,
      });

      // Adding a special case for intercepting routes in the signup flow
      return true;
    } catch (error) {
      console.log((error as any).response);
      setState({
        ...state,
        loggedIn: false,
        username: null,
        error: (error as any).response?.data.message || "Something went wrong",
      });

      return false;
    }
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
  };

  const contextValue: AuthContextType = {
    state,
    login,
    signup,
    verifyOTP,
    updateCompanyInfo,
    updatePersonalInfo,
    forgotPassword,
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
