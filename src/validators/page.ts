import type { UrlT } from './url';
import z from 'zod';

export interface PageResult {
  title: string;
  content: string;
  url: UrlT;
}

export const PageResultSchema = z.object({
  title: z.string(),
  content: z.string(),
  url: z.url(),
});
export type PageResultT = z.infer<typeof PageResultSchema>;

export const FileResultsSchema = z.array(PageResultSchema);
export type FileResultsT = z.infer<typeof FileResultsSchema>;
