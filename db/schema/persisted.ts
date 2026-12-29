import { sql } from "drizzle-orm";
import { integer, text } from "drizzle-orm/sqlite-core";

import { createEntityId, type EntityModel } from "@/lib/entity-ids";

const now = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

/** Columns shared by every table: prefixed ID plus created/updated timestamps. */
export function persisted(model: EntityModel) {
  return {
    id: text()
      .primaryKey()
      .$defaultFn(() => createEntityId(model)),
    createdAt: integer({ mode: "timestamp_ms" }).default(now).notNull(),
    updatedAt: integer({ mode: "timestamp_ms" })
      .default(now)
      .$onUpdate(() => new Date())
      .notNull(),
  };
}
