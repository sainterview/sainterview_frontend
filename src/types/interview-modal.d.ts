export type CreateInterviewType = {
  insterviewType: "job-interview" | "exit-interview" | "college-admission";
  basicDetails: {
    industry: string;
    department: string;
    jobRole: string;
    designation: string;
    mode: "general" | "case-study";
    ratingScale?: "1-5" | "1-10" | "1-100";
    jobLevel?:
      | "entry-level"
      | "mid-level"
      | "senior-level"
      | "executive-level"
      | string;
    jobType?: "full-time" | "part-time" | "contract" | "internship";
    location?: string;
    parameters: string[];
  };
  customQuestions: {
    generated_questions_count: string;
    customQuestionsList: { question: string; answer: string }[];
  };
  customRemarks: {
    jobdescription: string;
    culturalFit: string;
    nameOnScreen?: string;
    CompanyLogo: File | null;
  };
  avatar: number | string;
  invitationDetails: {
    startDate: Date;
    endDate: Date;
    participants: string[];
  };
};
