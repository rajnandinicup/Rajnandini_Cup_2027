import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="section admin-page">
      <div className="wrap">
        <AdminPanel />
      </div>
    </section>
  );
}
