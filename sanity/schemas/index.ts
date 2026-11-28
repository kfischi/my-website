import type { SchemaTypeDefinition } from "sanity";

import { client } from "./client";
import { project } from "./project";
import { testimonial } from "./testimonial";

export const schemaTypes: SchemaTypeDefinition[] = [project, testimonial, client];

export { project, testimonial, client };
