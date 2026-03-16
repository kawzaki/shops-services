"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createActivity(formData: FormData) {
    const name = formData.get("name") as string;
    const governmentReqs = formData.get("governmentReqs") as string;

    if (!name) return { error: "اسم النشاط مطلوب" };

    try {
        await prisma.activity.create({
            data: {
                name,
                governmentReqs,
            },
        });
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        return { error: "فشل إضافة النشاط" };
    }
}

export async function createProperty(formData: FormData) {
    const location = formData.get("location") as string;
    const latStr = formData.get("lat") as string;
    const lngStr = formData.get("lng") as string;
    const areaStr = formData.get("area") as string;
    const annualRentStr = formData.get("annualRent") as string;
    const activityId = formData.get("activityId") as string;
    const populationDensity = formData.get("populationDensity") as string;
    const purchasingPower = formData.get("purchasingPower") as string;
    const competitors = formData.get("competitors") as string;

    if (!location || !areaStr || !annualRentStr) {
        return { error: "البيانات الأساسية مطلوبة (الموقع، المساحة، الإيجار)" };
    }

    const area = parseFloat(areaStr);
    const annualRent = parseFloat(annualRentStr);
    const lat = latStr ? parseFloat(latStr) : null;
    const lng = lngStr ? parseFloat(lngStr) : null;

    try {
        await prisma.property.create({
            data: {
                location,
                lat,
                lng,
                area,
                annualRent,
                activityId: activityId || null,
                populationDensity,
                purchasingPower,
                competitors,
                images: "[]",
            },
        });
        revalidatePath("/admin");
        revalidatePath("/properties");
        return { success: true };
    } catch (error) {
        return { error: "فشل إضافة العقار" };
    }
}
