"use client";

import { useState } from "react";
import { updateProviderProfile } from "@/lib/actions/provider";

export default function ProviderProfileForm({
    profile,
    activities
}: {
    profile: any;
    activities: any[]
}) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: "", type: "" });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: "", type: "" });

        const formData = new FormData(e.currentTarget);
        const res = await updateProviderProfile(formData);

        if (res?.success) {
            setMessage({ text: "تم تحديث الملف الشخصي بنجاح", type: "success" });
        } else {
            setMessage({ text: res?.error || "حدث خطأ", type: "error" });
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {message.text && (
                <div style={{ padding: "1rem", borderRadius: "4px", backgroundColor: message.type === "success" ? "#dcfce7" : "#fee2e2", color: message.type === "success" ? "#166534" : "#991b1b" }}>
                    {message.text}
                </div>
            )}

            <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>النشاط التجاري المرتبط (تخصصك)</label>
                <select
                    name="activityId"
                    defaultValue={profile?.activityId || ""}
                    style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }}
                >
                    <option value="">لا يوجد / غير محدد</option>
                    {activities.map(a => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>وصف الخدمات المقدمة</label>
                <textarea
                    name="description"
                    rows={4}
                    defaultValue={profile?.description || ""}
                    placeholder="مثال: نقوم بتوريد معدات المطاعم وتجهيزها بالكامل..."
                    style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }}
                ></textarea>
            </div>

            <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>الباقات والأسعار المبدئية</label>
                <textarea
                    name="packages"
                    rows={3}
                    defaultValue={profile?.packages || ""}
                    placeholder="مثال: باقة التأسيس الأساسية بسعر 50,000 ريال..."
                    style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }}
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={loading}
                style={{ padding: "1rem", backgroundColor: "var(--primary)", color: "white", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
            >
                {loading ? "جاري الحفظ..." : "حفظ التحديثات"}
            </button>
        </form>
    );
}
