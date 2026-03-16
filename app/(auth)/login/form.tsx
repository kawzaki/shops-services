"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
        });

        if (res?.error) {
            setError("بيانات الدخول غير صحيحة");
        } else {
            router.push("/");
            router.refresh();
        }
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-error">{error}</p>}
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
            <button type="submit" className="auth-button">
                دخول
            </button>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <a href="/register" style={{ color: "var(--primary)", textDecoration: "none" }}>إنشاء حساب جديد</a>
            </div>
        </form>
    );
}
