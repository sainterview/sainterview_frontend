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
