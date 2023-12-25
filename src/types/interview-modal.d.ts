export type CreateInterviewType = {
  insterviewType: "job-interview" | "exit-interview" | "college-admission";
  basicDetails: {
    industry: string;
    department: string;
    jobRole: string;
    description: string;
    mode:
      | "general"
      | "case-study"
      | "group-discussion"
      | "technical"
      | "hr"
      | "coding"
      | "design"
      | "video"
      | "audio"
      | "essay"
      | "presentation"
      | "whiteboard"
      | "file-upload"
      | "code-pairing"
      | "quiz"
      | "survey"
      | "questionnaire"
      | "other";
    ratingScale?: "1-5" | "1-10" | "1-100";
    jobLevel?: "entry-level" | "mid-level" | "senior-level" | "executive-level";
    jobType?: "full-time" | "part-time" | "contract" | "internship";
    location?: string;
    parameters: string[];
  };
  customQuestions: {
    culturalFit?: Blob;
    jobDescription?: Blob;
    customQuestionsList?: [string, string][];
  };
  customRemarks: {
    openingRemarks?: string;
    closingRemarks?: string;
    nameOnScreen?: string;
    CompanyLogo?: Blob;
  };
  avatar: number;
  invitationDetails: {
    startDate: Date;
    endDate: Date;
    participants: string[];
  };
};
