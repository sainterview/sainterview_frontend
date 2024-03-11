"use client";
import React, { createContext, useReducer, useContext, ReactNode } from "react";
import { CreateInterviewType } from "@/types/interview-modal";

type Action =
  | {
      type: "UPDATE_BASIC_DETAILS";
      payload: CreateInterviewType["basicDetails"];
    }
  | { type: "UPDATE_CUSTOM_QUESTIONS"; payload: Record<string, any> }
  | {
      type: "UPDATE_INTERVIEW_TYPE";
      payload: CreateInterviewType["insterviewType"];
    }
  | {
      type: "UPDATE_CUSTOM_REMARKS";
      payload: CreateInterviewType["customRemarks"];
    }
  | {
      type: "UPDATE_AVATAR";
      payload: string;
    }
  | {
      type: "UPDATE_PARTICIPANTS";
      payload: CreateInterviewType["invitationDetails"];
    };

type Dispatch = (action: Action) => void;

const initialInterviewState: CreateInterviewType = {
  insterviewType: "job-interview",
  basicDetails: {
    industry: "Technology",
    department: "Software Development",
    jobRole: "Software Engineer",
    designation: "Junior Software Engineer",
    mode: "case-study",
    ratingScale: "1-5",
    jobLevel: "entry-level",
    jobType: "full-time",
    location: "City Name",
    parameters: ["Communication", "Problem Solving", "Technical Skills"],
  },
  customQuestions: {},
  customRemarks: {
    jobdescription: "Thank you for your time.",
    nameOnScreen: "Interviewer",
    CompanyLogo: "",
  },
  avatar: 0,
  invitationDetails: {
    startDate: new Date(),
    endDate: new Date(),
    participants: ["Candidate1", "Candidate2"],
  },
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
    case "UPDATE_INTERVIEW_TYPE":
      return { ...state, insterviewType: action.payload };
    case "UPDATE_CUSTOM_REMARKS":
      return { ...state, customRemarks: action.payload };
    case "UPDATE_AVATAR":
      return { ...state, avatar: action.payload };
    case "UPDATE_PARTICIPANTS":
      return { ...state, invitationDetails: action.payload };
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
  const [state, dispatch] = useReducer(dataReducer, initialInterviewState);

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
