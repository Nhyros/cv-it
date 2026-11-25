export const schemaFields = {
  personalInfo: ["name", "careerTitle", "age", "email", "linkedin", "address"],
  career: {
    experience: [
      "jobTitle",
      "company",
      "location",
      "timePeriod",
      "description",
    ],
    education: [
      "qualification",
      "institution",
      "location",
      "timePeriod",
      "details",
    ],
    careerSummary: "careerSummary",
  },
  skillsAndLanguages: {
    skills: ["skill", "proficiency"],
    languages: ["language", "proficiency"],
  },
} as const;

export const arrayFieldNames = {
  experience: schemaFields.career.experience,
  education: schemaFields.career.education,
  skills: schemaFields.skillsAndLanguages.skills,
  languages: schemaFields.skillsAndLanguages.languages,
} as const;