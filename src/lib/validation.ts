import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['PROFESSIONAL', 'EMPLOYER', 'ORGANIZATION', 'ACADEMIC']),
});

export const profileUpdateSchema = z.object({
  name: z.string().optional(),
  headline: z.string().optional(),
  bio: z.string().optional(),
  location: z.string().optional(),
});

export const opportunitySchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  type: z.enum(['FREELANCE', 'REMOTE_JOB', 'FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'STARTUP', 'RESEARCH', 'CONSULTING', 'MENTORSHIP']),
  payMin: z.number().optional(),
  payMax: z.number().optional(),
  duration: z.string().optional(),
  location: z.string().optional(),
  isRemote: z.boolean().default(false),
});

export const applicationSchema = z.object({
  opportunityId: z.string(),
  coverLetter: z.string().optional(),
  proposedPrice: z.number().optional(),
});

export const messageSchema = z.object({
  content: z.string().min(1),
  receiverId: z.string(),
  conversationId: z.string().optional(),
});
