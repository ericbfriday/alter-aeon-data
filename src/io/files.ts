import { JsonSchema } from '../validators/json';
import { FileResultsSchema, PageResultSchema, type FileResultsT, type PageResult } from '../validators/page';

export async function readFileAsJson(filePath: string): Promise<FileResultsT> {
  const fileContents = await Bun.file(filePath).json();
  console.assert(fileContents !== null, `File at path ${filePath} is empty or could not be read as JSON.`);

  const anyJson = JsonSchema.parse(fileContents);
  const pageResultsData = FileResultsSchema.parse(anyJson);

  return (pageResultsData satisfies FileResultsT);

}
