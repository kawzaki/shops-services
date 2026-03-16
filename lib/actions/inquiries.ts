"use server";
import prisma from "../prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import { revalidatePath } from "next/cache";

export async function createInquiry(providerUserId: string, message: string) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.id) {
        throw new Error("يجب تسجيل الدخول لإرسال استفسار");
    }

    if (session.user.id === providerUserId) {
        throw new Error("لا يمكنك إرسال استفسار لنفسك");
    }

    await prisma.inquiry.create({
        data: {
            investorId: session.user.id,
            providerId: providerUserId,
            message,
        }
    });

    // Create a notification for the provider
    await prisma.notification.create({
        data: {
            userId: providerUserId,
            message: `لديك طلب/استفسار جديد بشأن خدماتك.`,
            link: "/inbox"
        }
    });

    revalidatePath("/inbox");
    return { success: true };
}
