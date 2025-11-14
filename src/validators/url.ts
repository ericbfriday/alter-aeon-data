import z from 'zod';

export const UrlSchema = z.url();
export type UrlT = z.infer<typeof UrlSchema>;
