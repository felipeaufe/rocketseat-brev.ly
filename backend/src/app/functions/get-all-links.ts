import { desc } from "drizzle-orm";
import { db } from "@/infra/db";
import { makeSuccess } from "@/shared/either";

export async function getAllLinks () {
  const link = await db.query.links.findMany({
    orderBy: (fields) => desc(fields.createdAt),
  })

  return makeSuccess({ data: link })
}