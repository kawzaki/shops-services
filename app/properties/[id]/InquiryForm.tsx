"use client";
import { useState } from "react";
import { createInquiry } from "@/lib/actions/inquiries";

export default function InquiryForm({ providerUserId }: { providerUserId: string }) {
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        try {
            await createInquiry(providerUserId, message);
            setStatus("success");
            setMessage("");
        } catch (err: any) {
            setErrorMsg(err.message || "حدث خطأ غير متوقع");
            setStatus("error");
        }
    };

    if (status === "success") {
        return <div style={{ color: "green", marginTop: "1rem", fontWeight: "bold" }}>✅ تم إرسال طلبك بنجاح!</div>;
    }

    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1rem" }}>
            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب استفسارك هنا لمقدم الخدمة..."
                required
                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", minHeight: "80px", fontFamily: "inherit", background: "var(--background)", color: "var(--foreground)" }}
            />
            {status === "error" && <div style={{ color: "red", fontSize: "0.9rem" }}>{errorMsg}</div>}
            <button type="submit" className="contact-btn" disabled={status === "loading"}>
                {status === "loading" ? "جاري الإرسال..." : "إرسال رسالة"}
            </button>
        </form>
    );
}
