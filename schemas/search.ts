import { z } from 'zod';

export const searchSchema = z.object({
  searchTerm: z.string().min(1, 'Search term is required'),
});

export type SearchSchema = z.infer<typeof searchSchema>;
