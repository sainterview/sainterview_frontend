"use client";
import React, { createContext, useReducer, useContext, ReactNode } from "react";
import { CreateInterviewType } from "@/types/interview-modal";

type Action =
  | {
      type: "UPDATE_BASIC_DETAILS";
      payload: CreateInterviewType["basicDetails"];
    }
  | {
      type: "UPDATE_CUSTOM_QUESTIONS";
      payload: {
        questions: { question: string; answer: string }[];
        generated_questions_count: number;
      };
    }
  | {
      type: "UPDATE_AI_QUESTIONS";
      payload: {
        questions: { question: string; answer: string }[];
      };
    }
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
      payload: CreateInterviewType["avatar"];
    }
  | {
      type: "UPDATE_PARTICIPANTS";
      payload: CreateInterviewType["invitationDetails"];
    };

type Dispatch = (action: Action) => void;

const initialInterviewState: CreateInterviewType = {
  insterviewType: "job-interview",
  basicDetails: {
    industry: "technology",
    department: "sales",
    jobRole: "",
    designation: "",
    mode: "Case Study",
    ratingScale: "1-5",
    jobLevel: "entry-level",
    jobType: "full-time",
    location: "",
    parameters: [],
  },
  customQuestions: {
    generated_questions_count: 0,
    customQuestionsList: [],
  },
  customRemarks: {
    jobdescription: "",
    nameOnScreen: "",
    CompanyLogo: null,
    culturalFit: "",
    openingRemarks: "",
    closingRemarks: "",
  },
  avatar: {
    id: 0,
    thumbnailUrl: "",
  },
  invitationDetails: {
    startDate: new Date(),
    endDate: new Date(),
    participants: [],
  },
  generatedQuestions: {
    customGeneratedQuestionsList: [],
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
      return {
        ...state,
        customQuestions: {
          ...state.customQuestions,
          customQuestionsList: [
            ...state.customQuestions.customQuestionsList,
            ...action.payload.questions,
          ],
          generated_questions_count: action.payload.generated_questions_count,
        },
      };
    case "UPDATE_INTERVIEW_TYPE":
      return { ...state, insterviewType: action.payload };
    case "UPDATE_CUSTOM_REMARKS":
      return { ...state, customRemarks: action.payload };
    case "UPDATE_AVATAR":
      return { ...state, avatar: action.payload };
    case "UPDATE_PARTICIPANTS":
      return { ...state, invitationDetails: action.payload };
    case "UPDATE_AI_QUESTIONS":
      return {
        ...state,
        generatedQuestions: {
          ...state.generatedQuestions,
          customGeneratedQuestionsList: [
            ...state.generatedQuestions.customGeneratedQuestionsList,
            ...action.payload.questions,
          ],
        },
      };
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
