import z from 'zod';

export const JsonSchema = z.json();
export type JsonT = z.infer<typeof JsonSchema>;
