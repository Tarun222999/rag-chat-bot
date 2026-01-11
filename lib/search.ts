import { sql, cosineDistance, gt, desc } from "drizzle-orm";
import { generateEmbedding } from "./embedding";
import { documents } from "./db-schema";
import { db } from "./db-config";



export async function searchDocuments(
    query: string,
    limit: number = 5,
    threshold: number = 0.5
) {
    const embedding = await generateEmbedding(query)

    // Calculate similarity using Drizzle's cosineDistance function
    // This creates a SQL expression for similarity calculation
    const similarity = sql<number>`1 - (${cosineDistance(
        documents.embedding,
        embedding
    )})`;

    // Use Drizzle's query builder for the search

    const similarDocuments = await db.
        select({
            id: documents.id,
            content: documents.content,
            similarity
        })
        .from(documents)
        .where(gt(similarity, threshold))
        .orderBy(desc(similarity))
        .limit(limit)

    return similarDocuments
}