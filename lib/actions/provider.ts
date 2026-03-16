"use server";

import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateProviderProfile(formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "SERVICE_PROVIDER") {
        return { error: "غير مصرح" };
    }

    const description = formData.get("description") as string;
    const packages = formData.get("packages") as string;
    const activityId = formData.get("activityId") as string;

    try {
        const existingProfile = await prisma.serviceProvider.findUnique({
            where: { userId: session.user.id },
        });

        if (existingProfile) {
            await prisma.serviceProvider.update({
                where: { userId: session.user.id },
                data: {
                    description,
                    packages,
                    activityId: activityId || null,
                },
            });
        } else {
            await prisma.serviceProvider.create({
                data: {
                    userId: session.user.id,
                    description,
                    packages,
                    activityId: activityId || null,
                },
            });
        }

        revalidatePath("/provider");
        revalidatePath("/properties/[id]", "page");
        return { success: true };
    } catch (error) {
        console.error(error);
        return { error: "حدث خطأ أثناء حفظ البيانات" };
    }
}

export async function upgradeToFeatured() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "SERVICE_PROVIDER") {
        return { error: "غير مصرح" };
    }

    try {
        const existingProfile = await prisma.serviceProvider.findUnique({
            where: { userId: session.user.id }
        });

        if (!existingProfile) {
            return { error: "يجب إكمال وحفظ إعدادات الملف التجاري أولاً" };
        }

        const nextMonth = new Date();
        nextMonth.setMonth(nextMonth.getMonth() + 1);

        await prisma.serviceProvider.update({
            where: { userId: session.user.id },
            data: {
                isFeatured: true,
                subscriptionEnd: nextMonth,
            }
        });

        revalidatePath("/provider");
        revalidatePath("/properties/[id]", "page");

        return { success: true };
    } catch (error) {
        console.error("Upgrade Error:", error);
        return { error: "حدث خطأ أثناء ترقية الحساب" };
    }
}
