"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/actions/auth";

export default function RegisterForm() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const result = await registerUser(formData);

        if (result?.error) {
            setError(result.error);
            setLoading(false);
        } else {
            router.push("/login");
        }
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-error">{error}</p>}
            <input
                type="text"
                name="name"
                placeholder="الاسم كامل"
                className="auth-input"
                required
            />
            <input
                type="email"
                name="email"
                placeholder="البريد الإلكتروني"
                className="auth-input"
                required
            />
            <input
                type="password"
                name="password"
                placeholder="كلمة المرور"
                className="auth-input"
                required
            />
            <select name="role" className="auth-input" required>
                <option value="INVESTOR">مستثمر</option>
                <option value="SERVICE_PROVIDER">مقدم خدمة</option>
            </select>
            <button type="submit" className="auth-button" disabled={loading}>
                {loading ? "جاري التسجيل..." : "تسجيل"}
            </button>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <a href="/login" style={{ color: "var(--primary)", textDecoration: "none" }}>لدي حساب بالفعل؟ سجل دخول</a>
            </div>
        </form>
    );
}
