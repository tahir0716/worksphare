import type { Metadata } from "next";
import JobDetailClient from "./JobDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return {
    title: `${title} | Job Opportunity on WorkSphere`,
    description: `Apply for ${title} on WorkSphere.`,
  };
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <JobDetailClient slug={slug} />;
}