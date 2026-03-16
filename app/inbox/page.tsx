import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import "./inbox.css";

export default async function InboxPage() {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.id) {
        redirect("/login");
    }

    const userId = session.user.id;

    // Fetch Inquiries based on role
    const inquiries = await prisma.inquiry.findMany({
        where: {
            OR: [
                { investorId: userId },
                { providerId: userId }
            ]
        },
        include: {
            investor: true,
            provider: true
        },
        orderBy: { createdAt: "desc" }
    });

    const notifications = await prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="inbox-container">
            <h1 className="page-title">صندوق الوارد (Inbox)</h1>

            <div className="inbox-grid">
                <div className="notifications-panel glass-panel">
                    <h2>الإشعارات ({notifications.length})</h2>
                    {notifications.length === 0 ? <p>لا توجد إشعارات جديدة.</p> : (
                        <ul className="notification-list">
                            {notifications.map((n: any) => (
                                <li key={n.id} className={n.isRead ? "read" : "unread"}>
                                    <p>{n.message}</p>
                                    <small>{new Date(n.createdAt).toLocaleDateString("ar-SA")}</small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="inquiries-panel glass-panel">
                    <h2>طلبات التواصل ({inquiries.length})</h2>
                    {inquiries.length === 0 ? <p>لا يوجد طلبات تواصل حالياً.</p> : (
                        <div className="inquiries-list">
                            {inquiries.map((inq: any) => {
                                const isSentByMe = inq.investorId === userId;
                                const otherUser = isSentByMe ? inq.provider : inq.investor;

                                return (
                                    <div key={inq.id} className="inquiry-card">
                                        <div className="inquiry-header">
                                            <span className={`status-badge ${inq.status.toLowerCase()}`}>
                                                {inq.status === 'PENDING' ? 'قيد الانتظار' : inq.status === 'REPLIED' ? 'تم الرد' : 'مغلق'}
                                            </span>
                                            <strong>{isSentByMe ? 'إلى' : 'من'}: {otherUser.name || "مستخدم"}</strong>
                                        </div>
                                        <p className="inquiry-message">"{inq.message}"</p>
                                        <small className="inquiry-date">{new Date(inq.createdAt).toLocaleDateString("ar-SA")}</small>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
