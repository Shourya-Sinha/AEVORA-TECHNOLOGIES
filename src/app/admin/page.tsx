import React from "react";
import AdminDashboard from "@/components/AdminDashboard";
import { getEnquiries, getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [{ content, source }, enquiries] = await Promise.all([getSiteContent(), getEnquiries()]);
  return (
    <AdminDashboard
      initialContent={content}
      initialSource={source}
      initialEnquiries={enquiries}
    />
  );
}
