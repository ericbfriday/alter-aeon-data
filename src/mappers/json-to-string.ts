import type { JsonT } from '../validators/json';
import { JsonSchema } from '../validators/json';
import { FileResultsSchema, type FileResultsT } from '../validators/page';

/**
 * 
 * @param json The JSON body of a scraped webpage. Assumed to match with FileResultsT
 * @returns string
 */
export default async function mapJsonToString(json: JsonT): Promise<string[]> {
  const jsonString = JsonSchema.parse(json);
  const fileContents = FileResultsSchema.parse(jsonString);
    return (fileContents satisfies FileResultsT).map((pageData) => (`${pageData.title}  ${pageData.content}`));
}
