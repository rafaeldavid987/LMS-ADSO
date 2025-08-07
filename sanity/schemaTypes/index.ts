import { type SchemaTypeDefinition } from 'sanity'
import { studentType } from './studenType'  

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [ studentType],
}
