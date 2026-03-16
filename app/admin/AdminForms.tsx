"use client";

import { useState } from "react";
import { createActivity, createProperty } from "@/lib/actions/admin";

export default function AdminForms({ activities }: { activities: any[] }) {
    const [actLoading, setActLoading] = useState(false);
    const [propLoading, setPropLoading] = useState(false);

    const handleEntitySubmit = async (e: React.FormEvent<HTMLFormElement>, action: Function, setLoading: Function) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const res = await action(formData);
        if (res?.success) {
            alert("تمت الإضافة بنجاح");
            (e.target as HTMLFormElement).reset();
        } else {
            alert(res?.error || "حدث خطأ");
        }
        setLoading(false);
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

            {/* Activity Form */}
            <div style={{ padding: "1.5rem", border: "1px solid #e2e8f0", borderRadius: "8px", background: "white" }}>
                <h2 className="text-xl font-bold mb-4">إضافة نشاط تجاري جديد</h2>
                <form onSubmit={(e) => handleEntitySubmit(e, createActivity, setActLoading)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>اسم النشاط</label>
                        <input name="name" type="text" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} required />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>المتطلبات الحكومية</label>
                        <textarea name="governmentReqs" rows={3} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}></textarea>
                    </div>
                    <button type="submit" disabled={actLoading} style={{ padding: "0.75rem", background: "var(--primary)", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                        {actLoading ? "جاري الإضافة..." : "حفظ النشاط"}
                    </button>
                </form>
            </div>

            {/* Property Form */}
            <div style={{ padding: "1.5rem", border: "1px solid #e2e8f0", borderRadius: "8px", background: "white" }}>
                <h2 className="text-xl font-bold mb-4">إضافة عقار مقترح</h2>
                <form onSubmit={(e) => handleEntitySubmit(e, createProperty, setPropLoading)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>الموقع التعريفي</label>
                            <input name="location" type="text" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} required />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>النشاط المناسب</label>
                            <select name="activityId" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}>
                                <option value="">غير محدد / عام</option>
                                {activities.map(a => (
                                    <option key={a.id} value={a.id}>{a.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>الإحداثيات - خط العرض (Lat)</label>
                            <input name="lat" type="number" step="any" placeholder="مثال: 24.7136" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>الإحداثيات - خط الطول (Lng)</label>
                            <input name="lng" type="number" step="any" placeholder="مثال: 46.6753" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>المساحة (م٢)</label>
                            <input name="area" type="number" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} required />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>الإيجار السنوي المتوقع</label>
                            <input name="annualRent" type="number" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} required />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>الكثافة السكانية</label>
                        <input name="populationDensity" type="text" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>القدرة الشرائية للحي</label>
                        <input name="purchasingPower" type="text" style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
                    </div>

                    <button type="submit" disabled={propLoading} style={{ padding: "0.75rem", background: "var(--primary)", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "1rem" }}>
                        {propLoading ? "جاري الإضافة..." : "تسجيل العقار المتاح"}
                    </button>
                </form>
            </div>

        </div>
    );
}
