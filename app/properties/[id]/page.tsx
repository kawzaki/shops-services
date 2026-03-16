import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import "../properties.css";
import InquiryForm from "./InquiryForm";

export default async function PropertyDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const property = await prisma.property.findUnique({
        where: { id },
        include: {
            activity: {
                include: {
                    serviceProviders: {
                        include: { user: true }
                    }
                }
            }
        }
    });

    if (!property) notFound();

    return (
        <div className="property-details-container">
            <h1 className="page-title">تفاصيل العقار والتحليل الفني</h1>

            <div className="details-grid">
                <div className="details-card">
                    <h2>المعلومات الأساسية</h2>
                    <p>الموقع: {property.location}</p>
                    <p>المساحة: {property.area}م٢</p>
                    <p>الإيجار السنوي: {property.annualRent}</p>
                </div>

                <div className="details-card">
                    <h2>التحليل الفني للمنطقة</h2>
                    <p>الكثافة السكانية: {property.populationDensity || "غير متوفر"}</p>
                    <p>القدرة الشرائية: {property.purchasingPower || "غير متوفر"}</p>
                    <p>المنافسين: {property.competitors || "لا يوجد بيانات"}</p>
                </div>
            </div>

            <div className="details-section mt-8">
                <h2>المتطلبات الحكومية لنشاط ({property.activity?.name || "غير محدد"})</h2>
                <p className="reqs-text">{property.activity?.governmentReqs || "لا يوجد تفاصيل إضافية."}</p>
            </div>

            <div className="details-section mt-8">
                <h2>مقدمو الخدمات المقترحين لهذا النشاط</h2>
                <div className="providers-list">
                    {!property.activity || property.activity.serviceProviders.length === 0 ? (
                        <p>لا يوجد مقدمي خدمات مقترحين حالياً لهذا النشاط.</p>
                    ) : (
                        [...property.activity.serviceProviders]
                            .sort((a: any, b: any) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1))
                            .map((sp: any) => (
                                <div key={sp.id} className="provider-card" style={sp.isFeatured ? { border: "2px solid gold", background: "rgba(255,215,0,0.03)" } : {}}>
                                    <h3>{sp.user.name}
                                        {sp.isFeatured && <span style={{ fontSize: "0.8rem", background: "gold", color: "black", padding: "2px 6px", borderRadius: "4px", marginRight: "10px", fontWeight: "bold" }}>🌟 راعٍ مميز</span>}
                                    </h3>
                                    <p>{sp.description}</p>
                                    <p><strong>الباقات:</strong> {sp.packages}</p>

                                    <InquiryForm providerUserId={sp.userId} />
                                </div>
                            ))
                    )}
                </div>
            </div>
        </div>
    );
}
