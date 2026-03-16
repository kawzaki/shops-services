import RegisterForm from "./form";
import "../login/auth.css";

export default function RegisterPage() {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">إنشاء حساب جديد</h2>
                <RegisterForm />
            </div>
        </div>
    );
}
