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
