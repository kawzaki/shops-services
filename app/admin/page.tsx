import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import AdminForms from "./AdminForms";

export default async function AdminDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
        redirect("/login");
    }

    const activities = await prisma.activity.findMany();
    const properties = await prisma.property.findMany({
        include: { activity: true }
    });

    return (
        <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--primary)" }}>لوحة الإدارة (Admin Panel)</h1>
            <p className="mb-8" style={{ fontSize: "1.1rem" }}>مرحباً {session.user.name}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>

                <AdminForms activities={activities} />

                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    <div style={{ padding: "1.5rem", border: "1px solid #e2e8f0", borderRadius: "8px", background: "white" }}>
                        <h2 className="text-xl font-bold mb-4">الأنشطة الحالية ({activities.length})</h2>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {activities.map((act: any) => (
                                <li key={act.id} style={{ padding: "0.5rem 0", borderBottom: "1px solid #f1f5f9" }}>
                                    <strong>{act.name}</strong>
                                    <span style={{ fontSize: "0.85rem", color: "#64748b", display: "block" }}>{act.governmentReqs}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={{ padding: "1.5rem", border: "1px solid #e2e8f0", borderRadius: "8px", background: "white" }}>
                        <h2 className="text-xl font-bold mb-4">العقارات المشتركة ({properties.length})</h2>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {properties.map((p: any) => (
                                <li key={p.id} style={{ padding: "0.5rem 0", borderBottom: "1px solid #f1f5f9" }}>
                                    <strong>{p.location}</strong> - {p.activity?.name || "بدون نشاط"}
                                    <span style={{ fontSize: "0.85rem", color: "#64748b", display: "block" }}>
                                        المساحة: {p.area}م٢ | الإيجار: {p.annualRent}ريال
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
}
