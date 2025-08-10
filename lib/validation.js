import {z} from 'zod';

export const taskSchema = z.object({
  task: z
    .string()
    .min(1, 'Task name is required')
    .max(100, 'Task name is too long'),
});
