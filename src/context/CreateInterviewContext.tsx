"use client";
import React, { createContext, useReducer, useContext, ReactNode } from "react";
import { CreateInterviewType } from "@/types/interview-modal";

type Action =
  | { type: "UPDATE_BASIC_DETAILS"; payload: Record<string, any> }
  | { type: "UPDATE_CUSTOM_QUESTIONS"; payload: Record<string, any> };

type Dispatch = (action: Action) => void;

const initialState: CreateInterviewType = {
  insterviewType: "job-interview",
  basicDetails: {},
  customQuestions: {},
};

const dataReducer = (
  state: CreateInterviewType,
  action: Action,
): CreateInterviewType => {
  switch (action.type) {
    case "UPDATE_BASIC_DETAILS":
      return { ...state, basicDetails: action.payload };
    case "UPDATE_CUSTOM_QUESTIONS":
      return { ...state, customQuestions: action.payload };
    // ... handle other actions as needed
    default:
      return state;
  }
};

const DataContext = createContext<
  { state: CreateInterviewType; dispatch: Dispatch } | undefined
>(undefined);

type DataProviderProps = {
  children: ReactNode;
};

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  return (
    <DataContext.Provider value={{ state, dispatch }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): {
  state: CreateInterviewType;
  dispatch: Dispatch;
} => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
