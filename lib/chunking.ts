// src/lib/chunking.ts
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export const textSpliiter = new RecursiveCharacterTextSplitter({
    chunkSize: 150,
    chunkOverlap: 20,
    separators: [" "],
})

export async function chunkContent(content: string) {
    return await textSpliiter.splitText(content.trim())

}