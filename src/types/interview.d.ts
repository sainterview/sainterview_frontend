export type InterviewCard = {
  id: string;
  industry: string;
  job_role: string;
  designation: string;
  job_level: string;
  avatar_id: number;
  parameters: string[];
  question_count: number;
  start_time: string;
  end_time: string;
  created_at: string;
  status: string;
  questions: any[] | null;
  attendees: any[] | null;
  reports: any[] | null;
  organization_id: string;
};

export interface ListItemWithColor {
  name: TabList;
  color: string;
}

export interface AllAttendeeDetails {
  attendee_id: string;
  email: string;
  id: string;
  interview_id: string;
  jdcv_match: number;
  parameter_score: number;
  overall_score: number;
  questions: number;
}

export interface Tag {
  name: string;
  value: number;
}

export interface SpecificAttendeeDetails {
  attendee_id: string;
  email: string;
  color: string;
  overall_score: number;
  tags: Tag[];
}

export type PreviewDataType = {
  industry: string;
  department: string;
  job_role: string;
  designation: string;
  mode: string;
  rating_scale?: string;
  job_level: string;
  parameters: string[];
  job_description: string;
  cultural_fit: string;
  opening_remarks: string;
  closing_remarks: string;
  interviewer_name: string;
  avatar_url: string;
  avatar_id: number;
  generated_questions_count: number;
  extra_questions: { question: string; answer: string }[];
  ai_questions?: string[];
  participants: string[];
  start_date: Date;
  end_date: Date;
};
