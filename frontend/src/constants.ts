export const CANDIDATES_PER_PAGE: number = 5;
export const filterKeys: string[] = [
  "application_type",
  "jobs",
  "crm",
  "profile_details",
  "source",
  "responsibility",
  "pipeline_tasks",
  "education",
];

export const filterKeyJobTypeMapping: Record<string, string> = {
  application_type: "application_type",
  jobs: "job_title",
  crm: "crm",
  profile_details: "profile_details",
  source: "source",
  responsibility: "responsibility",
  pipeline_tasks: "action_link",
  education: "education",
};

export const filterTypes: Record<string, { key: string; options: string[] }> = {
  "Application Type": {
    key: "application_type",
    options: ["Active", "Archived"],
  },
  Jobs: {
    key: "jobs",
    options: [
      "Digital Marketing Specialist (O26)",
      "Senior Product Designer",
      "Frontend Engineer (React)",
      "Senior Data Scientist",
      "Other Positions",
    ],
  },
  CRM: {
    key: "crm",
    options: ["Hot Lead", "Warm Lead", "Cold Lead", "Follow Up Required"],
  },
  "Profile Details": {
    key: "profile_details",
    options: [
      "Has Resume",
      "Has Cover Letter",
      "Has Portfolio",
      "Verified Email",
    ],
  },
  Source: {
    key: "source",
    options: [
      "LinkedIn",
      "Referral",
      "Career Page",
      "Indeed",
      "GitHub",
      "Other Sources",
    ],
  },
  Responsibility: {
    key: "responsibility",
    options: ["Hiring Manager", "Recruiter", "Team Lead", "HR Department"],
  },
  "Pipeline Tasks": {
    key: "pipeline_tasks",
    options: [
      "Review Resume",
      "Schedule Interview",
      "Collect Feedback",
      "Send Offer",
      "Request Availability",
    ],
  },
  Education: {
    key: "education",
    options: [
      "High School",
      "Bachelor's Degree",
      "Master's Degree",
      "PhD",
      "Professional Certification",
    ],
  },
};
