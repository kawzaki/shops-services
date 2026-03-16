import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import ProviderProfileForm from "./ProviderProfileForm";
import Link from "next/link";
import MockPaymentButton from "./MockPaymentButton";

export default async function ProviderDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "SERVICE_PROVIDER") {
        if (session?.user?.role === "ADMIN") redirect("/admin");
        if (session?.user?.role === "INVESTOR") redirect("/investor");
        redirect("/login");
    }

    const activities = await prisma.activity.findMany();
    const profile = await prisma.serviceProvider.findUnique({
        where: { userId: session.user.id }
    });

    return (
        <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <div>
                    <h1 className="text-3xl font-bold" style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>لوحة مقدم الخدمة</h1>
                    <p className="text-lg">أهلاً بك يا {session.user.name}</p>
                </div>
                <Link href="/inbox" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--accent)", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: "bold" }}>📥 صندوق الوارد</Link>
            </div>

            <div style={{ padding: "2rem", border: "1px solid #e2e8f0", borderRadius: "12px", background: "white", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
                <h2 className="text-2xl font-bold mb-6">إعدادات ملفك التجاري</h2>
                <p className="mb-6" style={{ color: "#64748b" }}>قم بتحديث بياناتك ليتمكن المستثمرون من التواصل معك عند استعراضهم للعقارات المتعلقة بنشاطك.</p>

                <ProviderProfileForm profile={profile} activities={activities} />
            </div>

            <div style={{ padding: "2rem", border: "1px solid #e2e8f0", borderRadius: "12px", background: "white", boxShadow: "0 4px 6px rgba(0,0,0,0.05)", marginTop: "2rem" }}>
                <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--primary)" }}>ترقيات الحساب 🌟</h2>
                {profile?.isFeatured ? (
                    <div style={{ background: "rgba(251, 191, 36, 0.1)", border: "1px solid #fbbf24", padding: "1.5rem", borderRadius: "8px" }}>
                        <h3 style={{ color: "#d97706", marginBottom: "0.5rem", fontWeight: "bold" }}>حسابك مميز (Featured)</h3>
                        <p>ينتهي الاشتراك في: {profile.subscriptionEnd ? new Date(profile.subscriptionEnd).toLocaleDateString("ar-SA") : "غير محدد"}</p>
                    </div>
                ) : (
                    <MockPaymentButton />
                )}
            </div>
        </div>
    );
}
