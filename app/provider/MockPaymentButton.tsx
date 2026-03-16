"use client";

import { useState } from "react";
import { upgradeToFeatured } from "@/lib/actions/provider";

export default function MockPaymentButton() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleUpgrade = async () => {
        setStatus("loading");
        try {
            const res = await upgradeToFeatured();
            if (res.error) {
                setErrorMsg(res.error);
                setStatus("error");
            } else {
                setStatus("success");
            }
        } catch (e: any) {
            setErrorMsg(e.message || "حدث خطأ غير متوقع");
            setStatus("error");
        }
    };

    if (status === "success") {
        return <p style={{ color: "green", fontWeight: "bold" }}>✅ تهانينا! حسابك الآن مميز (Featured) لمدة 30 يوماً.</p>;
    }

    return (
        <div>
            <p style={{ marginBottom: "1rem", color: "var(--secondary)" }}>
                احصل على المزيد من الطلبات بترقية حسابك إلى حساب <strong>مميز (Featured)</strong>.
                سيظهر حسابك في صدارة قائمة مقدمي الخدمات. (يُطبق اشتراك تجريبي)
            </p>
            {status === "error" && <p style={{ color: "red", marginBottom: "1rem" }}>{errorMsg}</p>}

            <button
                onClick={handleUpgrade}
                disabled={status === "loading"}
                className="glass-panel"
                style={{
                    background: "linear-gradient(135deg, #fbbf24, #d97706)",
                    color: "white",
                    fontWeight: "bold",
                    padding: "0.75rem 1.5rem",
                    border: "none",
                    cursor: status === "loading" ? "not-allowed" : "pointer"
                }}
            >
                {status === "loading" ? "جاري الترقية الوهمية..." : "ترقية الحساب لـ مميز (بمبلغ 99 ريال / شهرياً)"}
            </button>
        </div>
    );
}
