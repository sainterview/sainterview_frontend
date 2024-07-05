interface InterviewApiResponse {
  data: InterviewData[];
}
interface InterviewData {
  id: string;
  industry: string;
  job_role: string;
  job_level: string;
  designation: string;
  start_time: string;
  created_at?: string;
  end_time: string;
  status: string;
  parameters: string[];
  questions: {
    question: string;
    answer?: string;
    index: number;
  }[];
  attendees: any[];
}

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
  id: string;
  email: string;
  culture_fit_score: number;
  jd_cv_score: number;
  question_score: number;
  parameter_scores: ParameterScore[];
  strength: string;
  areas_of_improvement: string;
  video_urls: string[];
}

export interface ParameterScore {
  parameter: string;
  score: number;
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
  extra_questions?: { question: string; answer: string }[];
  generated_questions?: { question: string; answer: string }[];
  participants: string[];
  start_date: Date;
  end_date: Date;
};

export interface PreviewResponseType {
  data: {
    industry: string;
    job_role: string;
    job_description: string;
    designation: string;
    job_level: string;
    cultural_fit: string;
    opening_remarks: string;
    closing_remarks: string;
    interviewer_name: string;
    avatar_id: number;
    generated_questions_count: number;
    extra_questions: { question: string; answer: string }[];
    generated_questions: { question: string; answer: string }[];
    participants: string[];
    start_date: Date;
    end_date: Date;
    id: string;
  };
}
