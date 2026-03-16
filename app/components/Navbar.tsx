'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import './navbar.css';

export default function Navbar() {
    const { data: session, status } = useSession();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isActive = (path: string) => pathname === path ? 'active' : '';

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="main-header">
            <div className="navbar-container">
                <Link href="/" className="logo">
                    عقارات المنى
                </Link>

                {/* Desktop Menu */}
                <nav className="desktop-nav">
                    <Link href="/" className={`nav-link ${isActive('/')}`}>
                        الرئيسية
                    </Link>
                    <Link href="/properties" className={`nav-link ${isActive('/properties')}`}>
                        العقارات
                    </Link>

                    {status === 'authenticated' && session.user && (
                        <>
                            <Link href="/inbox" className={`nav-link ${isActive('/inbox')}`}>
                                صندوق الوارد
                            </Link>

                            {session.user.role === 'ADMIN' && (
                                <Link href="/admin" className={`nav-link ${isActive('/admin')}`}>
                                    لوحة الإدارة
                                </Link>
                            )}
                            {session.user.role === 'INVESTOR' && (
                                <Link href="/investor" className={`nav-link ${isActive('/investor')}`}>
                                    لوحة المستثمر
                                </Link>
                            )}
                            {session.user.role === 'SERVICE_PROVIDER' && (
                                <Link href="/provider" className={`nav-link ${isActive('/provider')}`}>
                                    لوحة مقدم الخدمة
                                </Link>
                            )}
                        </>
                    )}
                </nav>

                <div className="auth-actions">
                    {status === 'loading' ? (
                        <div className="spinner-small"></div>
                    ) : status === 'authenticated' ? (
                        <div className="user-menu">
                            <span className="welcome-text">أهلاً، {session.user?.name}</span>
                            <button onClick={() => signOut()} className="btn-logout">
                                تسجيل الخروج
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link href="/login" className="btn-login">تسجيل الدخول</Link>
                            <Link href="/register" className="btn-register">حساب جديد</Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? '✖' : '☰'}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="mobile-nav">
                    <Link href="/" className={`nav-link ${isActive('/')}`} onClick={toggleMobileMenu}>
                        الرئيسية
                    </Link>
                    <Link href="/properties" className={`nav-link ${isActive('/properties')}`} onClick={toggleMobileMenu}>
                        العقارات
                    </Link>

                    {status === 'authenticated' && session?.user && (
                        <>
                            <Link href="/inbox" className={`nav-link ${isActive('/inbox')}`} onClick={toggleMobileMenu}>
                                صندوق الوارد
                            </Link>

                            {session.user.role === 'ADMIN' && (
                                <Link href="/admin" className={`nav-link ${isActive('/admin')}`} onClick={toggleMobileMenu}>
                                    لوحة الإدارة
                                </Link>
                            )}
                            {session.user.role === 'INVESTOR' && (
                                <Link href="/investor" className={`nav-link ${isActive('/investor')}`} onClick={toggleMobileMenu}>
                                    لوحة المستثمر
                                </Link>
                            )}
                            {session.user.role === 'SERVICE_PROVIDER' && (
                                <Link href="/provider" className={`nav-link ${isActive('/provider')}`} onClick={toggleMobileMenu}>
                                    لوحة مقدم الخدمة
                                </Link>
                            )}
                            <button
                                onClick={() => { signOut(); toggleMobileMenu(); }}
                                className="btn-logout mobile-logout"
                            >
                                تسجيل الخروج
                            </button>
                        </>
                    )}

                    {status === 'unauthenticated' && (
                        <div className="mobile-auth-actions">
                            <Link href="/login" className="btn-login" onClick={toggleMobileMenu}>تسجيل الدخول</Link>
                            <Link href="/register" className="btn-register" onClick={toggleMobileMenu}>حساب جديد</Link>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
