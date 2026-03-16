import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

import Link from "next/link";

export default async function InvestorDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "INVESTOR") {
        if (session?.user?.role === "ADMIN") redirect("/admin");
        if (session?.user?.role === "SERVICE_PROVIDER") redirect("/provider");
        redirect("/login");
    }

    return (
        <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2rem", color: "var(--primary)", marginBottom: "1rem" }}>لوحة المستثمر</h1>
            <p>أهلاً بك يا {session.user.name}</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginTop: "2rem" }}>
                <div style={{ padding: "2rem", border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "var(--surface)" }}>
                    <h3>البحث عن العقارات والفرص</h3>
                    <p style={{ color: "var(--secondary)", margin: "1rem 0" }}>تصفح العقارات المتاحة وابحث عبر الخريطة.</p>
                    <Link href="/properties" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--primary)", color: "white", borderRadius: "8px", textDecoration: "none" }}>الذهاب للبحث</Link>
                </div>

                <div style={{ padding: "2rem", border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "var(--surface)" }}>
                    <h3>صندوق الوارد (Inbox)</h3>
                    <p style={{ color: "var(--secondary)", margin: "1rem 0" }}>متابعة استفساراتك والتواصل مع البائعين.</p>
                    <Link href="/inbox" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--accent)", color: "white", borderRadius: "8px", textDecoration: "none" }}>صندوق الوارد</Link>
                </div>
            </div>
        </div>
    );
}
