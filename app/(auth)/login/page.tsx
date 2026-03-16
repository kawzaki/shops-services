import LoginForm from "./form";
import "./auth.css";

export default function LoginPage() {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">تسجيل الدخول</h2>
                <LoginForm />
            </div>
        </div>
    );
}
