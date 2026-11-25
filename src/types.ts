import { z } from "zod";

export const cvSchema = z.object({
  name: z.string().min(1, "Name is required"),
  careerTitle: z.string().min(1, "Career title is required"),
  email: z.email("Email is required"),
  age: z.number().min(1, "Age is required"),
  linkedin:z
  .string()
  .trim()
  .refine(
    (value) =>
      value === "" ||
      /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[\w%-]+\/?$/.test(value),
    { message: "Enter a valid LinkedIn profile URL" }
  )
  .or(z.literal("")),  
  address: z.string().min(1, "Address is required"),
  careerSummary: z.string().min(100, "Career Summary must be at least 100 characters"),
  experience: z.array(z.object({
    jobTitle: z.string().min(1, "Job title is required"),
    company: z.string().min(1, "Company is required"),
    location: z.string().min(1, "Location is required"),
    timePeriod: z.string().min(1, "Time period is required"),
    description: z.string().min(1, "Describe your responsibilities or achievements"),
  })),
  education: z.array(z.object({
    qualification: z.string().min(1, "Qualification is required"),
    institution: z.string().min(1, "Institution is required"),
    location: z.string().min(1, "Location is required"),
    timePeriod: z.string().min(1, "Time period is required"),
    details: z.string().min(1, "Add details about your studies"),
  })),
  skills: z.array(z.object({
    skill: z.string().min(1, "Skill is required"),
    proficiency: z.string().min(1, "Proficiency level is required"),
  })),
  languages: z.array(z.object({
    language: z.string().min(1, "Language is required"),
    proficiency: z.string().min(1, "Proficiency level is required"),
  })),
});

export type TCvSchema = z.infer<typeof cvSchema>;
