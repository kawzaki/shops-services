import prisma from "@/lib/prisma";
import Link from "next/link";
import "./properties.css";

// Import the wrapper component which handles the dynamic CSR loading
import PropertiesMapWrapper from "../components/PropertiesMapWrapper";

export default async function PropertiesSearchPage({
    searchParams,
}: {
    searchParams: Promise<{
        activityId?: string;
        location?: string;
        minRent?: string;
        maxRent?: string;
        minArea?: string;
        maxArea?: string;
    }>;
}) {
    const params = await searchParams;
    const { activityId, location } = params;

    const minRent = params.minRent ? parseFloat(params.minRent) : undefined;
    const maxRent = params.maxRent ? parseFloat(params.maxRent) : undefined;
    const minArea = params.minArea ? parseFloat(params.minArea) : undefined;
    const maxArea = params.maxArea ? parseFloat(params.maxArea) : undefined;

    const activities = await prisma.activity.findMany();

    const whereClause: any = {};
    if (activityId) whereClause.activityId = activityId;
    if (location) whereClause.location = { contains: location };

    if (minRent !== undefined || maxRent !== undefined) {
        whereClause.annualRent = {};
        if (minRent !== undefined) whereClause.annualRent.gte = minRent;
        if (maxRent !== undefined) whereClause.annualRent.lte = maxRent;
    }

    if (minArea !== undefined || maxArea !== undefined) {
        whereClause.area = {};
        if (minArea !== undefined) whereClause.area.gte = minArea;
        if (maxArea !== undefined) whereClause.area.lte = maxArea;
    }

    const properties = await prisma.property.findMany({
        where: whereClause,
        include: { activity: true }
    });

    return (
        <div className="properties-container" style={{ maxWidth: "1600px" }}>
            <h1 className="page-title">البحث عن العقارات التجارية</h1>

            <form className="search-form" method="GET" action="/properties">
                <input type="text" name="location" placeholder="الموقع (بحث بالاسم)" className="search-input" defaultValue={location || ""} />

                <select name="activityId" className="search-select" defaultValue={activityId || ""}>
                    <option value="">جميع الأنشطة</option>
                    {activities.map((a: any) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                </select>

                <input type="number" name="minRent" placeholder="الحد الأدنى للإيجار" className="search-input" defaultValue={params.minRent || ""} />
                <input type="number" name="maxRent" placeholder="الحد الأعلى للإيجار" className="search-input" defaultValue={params.maxRent || ""} />

                <input type="number" name="minArea" placeholder="أقل مساحة (م٢)" className="search-input" defaultValue={params.minArea || ""} />
                <input type="number" name="maxArea" placeholder="أكبر مساحة (م٢)" className="search-input" defaultValue={params.maxArea || ""} />

                <button type="submit" className="search-button">تطبيق الفلاتر</button>
            </form>

            <div style={{ display: "flex", gap: "2rem", flexDirection: "row-reverse", flexWrap: "wrap" }}>

                <div style={{ flex: "1 1 600px" }}>
                    <h2 style={{ marginBottom: "1rem" }}>الخريطة</h2>
                    <PropertiesMapWrapper properties={properties} />
                </div>

                <div style={{ flex: "1 1 400px" }}>
                    <h2 style={{ marginBottom: "1rem" }}>قائمة العقارات ({properties.length})</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {properties.length === 0 ? (
                            <p>لا توجد عقارات مطابقة لبحثك.</p>
                        ) : (
                            properties.map((p: any) => (
                                <div key={p.id} className="property-card">
                                    <h3>الموقع: {p.location}</h3>
                                    <p>النشاط: {p.activity?.name || "غير محدد"}</p>
                                    <p>المساحة: {p.area} متر مربع</p>
                                    <p>الإيجار: {p.annualRent} ريال/سنوياً</p>
                                    <Link href={`/properties/${p.id}`} className="details-link">
                                        التفاصيل والملف الفني
                                    </Link>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
