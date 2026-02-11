import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-02-10",
  useCdn: false, // Set to true for production if needed
});

export async function getProjects() {
  return await client.fetch(`*[_type == "project"] | order(featured desc, _createdAt desc)`);
}

export async function getServices() {
  return await client.fetch(`*[_type == "service"]`);
}
