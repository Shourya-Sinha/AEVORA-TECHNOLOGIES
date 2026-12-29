import React from "react";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { getEnquiries, getSiteContent } from "@/lib/db";
import { isAdminEnabled } from "@/lib/auth";
import { isAdminSession } from "@/lib/adminSession";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Defense in depth: middleware already gates /admin, but we verify the
  // session server-side as well before rendering any protected data.
  if (!(await isAdminSession())) {
    redirect("/admin/login?next=/admin");
  }
  if (!isAdminEnabled()) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080303] p-6 text-center">
        <div>
          <h1 className="text-xl font-bold text-white">Admin access not configured</h1>
          <p className="mt-2 text-sm text-[#B9B0B0]">
            Set the <code className="font-mono-code text-[#FF3048]">ADMIN_PASSWORD</code> environment
            variable to enable the admin panel.
          </p>
        </div>
      </main>
    );
  }

  const [{ content, source }, enquiries] = await Promise.all([getSiteContent(), getEnquiries()]);
  return (
    <AdminDashboard
      initialContent={content}
      initialSource={source}
      initialEnquiries={enquiries}
    />
  );
}
