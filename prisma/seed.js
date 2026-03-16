const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('Clearing existing data...');
    // Note: with sqlite and cascade deletes, deleting users and activities should clear mostly everything.
    await prisma.inquiry.deleteMany();
    await prisma.property.deleteMany();
    await prisma.serviceProvider.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
    await prisma.activity.deleteMany();

    console.log('Seeding Activities...');
    const activities = [
        { name: 'مطاعم وكافيهات', governmentReqs: 'رخصة بلدية، موافقة دفاع مدني' },
        { name: 'مكاتب إدارية', governmentReqs: 'رخصة مزاولة مهنة' },
        { name: 'مستودعات وتخزين', governmentReqs: 'تصريح تخزين بضائع، أنظمة سلامة متقدمة' },
        { name: 'عيادات ومجمعات طبية', governmentReqs: 'ترخيص وزارة الصحة' },
        { name: 'مراكز رياضية (جيم)', governmentReqs: 'رخصة وزارة الرياضة، موافقة دفاع مدني' }
    ];

    const createdActivities = [];
    for (const act of activities) {
        const created = await prisma.activity.create({ data: act });
        createdActivities.push(created);
    }

    const actRestaurantId = createdActivities.find(a => a.name === 'مطاعم وكافيهات').id;
    const actOfficeId = createdActivities.find(a => a.name === 'مكاتب إدارية').id;
    const actWarehouseId = createdActivities.find(a => a.name === 'مستودعات وتخزين').id;

    console.log('Seeding Properties...');
    // Riyadh bounds (approx): Lat 24.6 to 24.8, Lng 46.5 to 46.8
    const properties = [
        {
            location: 'الرياض - حي الملقا',
            lat: 24.795, lng: 46.613,
            area: 250, annualRent: 150000,
            images: JSON.stringify(['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80']),
            populationDensity: 'عالية', purchasingPower: 'مرتفعة', competitors: 'منافسة متوسطة',
            activityId: actRestaurantId
        },
        {
            location: 'الرياض - حي العليا',
            lat: 24.695, lng: 46.683,
            area: 400, annualRent: 350000,
            images: JSON.stringify(['https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80']),
            populationDensity: 'عالية جداً (أوقات الدوام)', purchasingPower: 'مرتفعة جداً', competitors: 'منافسة عالية',
            activityId: actOfficeId
        },
        {
            location: 'الرياض - حي السلي',
            lat: 24.642, lng: 46.811,
            area: 1200, annualRent: 200000,
            images: JSON.stringify(['https://images.unsplash.com/photo-1586528116311-ad8ed7fc51f7?w=500&q=80']),
            populationDensity: 'منخفضة', purchasingPower: 'متوسطة', competitors: 'منافسة منخفضة',
            activityId: actWarehouseId
        },
        {
            location: 'جدة - أبحر الشمالية',
            lat: 21.751, lng: 39.096,
            area: 300, annualRent: 120000,
            images: JSON.stringify(['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80']),
            populationDensity: 'متوسطة إلى عالية', purchasingPower: 'مرتفعة', competitors: 'قليلة',
            activityId: actRestaurantId
        }
    ];

    for (const prop of properties) {
        await prisma.property.create({ data: prop });
    }

    console.log('Seeding Users...');
    const passwordHash = await bcrypt.hash('password', 10);

    // 1. Admin
    await prisma.user.create({
        data: {
            name: 'مدير النظام',
            email: 'admin@example.com',
            password: passwordHash,
            role: 'ADMIN'
        }
    });

    // 2. Investor
    const investor = await prisma.user.create({
        data: {
            name: 'مستثمر تجريبي',
            email: 'investor@example.com',
            password: passwordHash,
            role: 'INVESTOR'
        }
    });

    // 3. Service Provider (Featured)
    const provider1 = await prisma.user.create({
        data: {
            name: 'شركة الاستشارات الهندسية',
            email: 'provider1@example.com',
            password: passwordHash,
            role: 'SERVICE_PROVIDER'
        }
    });
    await prisma.serviceProvider.create({
        data: {
            description: 'نقدم استشارات هندسية متكاملة للمطاعم والكافيهات وتجهيز المخططات لاعتمادها من البلدية والدفاع المدني.',
            packages: 'الباقة الأساسية: 5000 ريال (مخططات معمارية)\nالباقة الشاملة: 12000 ريال (مخططات معمارية، سلامة، وإشراف)',
            isFeatured: true,
            subscriptionEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 days
            userId: provider1.id,
            activityId: actRestaurantId
        }
    });

    // 4. Service Provider (Regular)
    const provider2 = await prisma.user.create({
        data: {
            name: 'مكتب الإنجاز للرخص',
            email: 'provider2@example.com',
            password: passwordHash,
            role: 'SERVICE_PROVIDER'
        }
    });
    await prisma.serviceProvider.create({
        data: {
            description: 'مكتب متخصص في استخراج رخص وتصاريح المستودعات والمصانع بأنواعها.',
            packages: 'تبدأ الأسعار من 2000 ريال للرخصة الواحدة المتوافقة مع اشتراطات التخزين.',
            isFeatured: false,
            userId: provider2.id,
            activityId: actWarehouseId
        }
    });

    console.log('Seeding Inquiries...');
    await prisma.inquiry.create({
        data: {
            investorId: investor.id,
            providerId: provider1.id,
            message: 'السلام عليكم، لدي فيلا سكنية أود تحويلها لكافيه، هل يمكنكم مساعدتي في التراخيص الهندسية؟',
            status: 'PENDING'
        }
    });

    console.log('Database seeded successfully! 🌱');
    console.log('-------------------------------------------');
    console.log('Test Accounts:');
    console.log('Admin: admin@example.com / password');
    console.log('Investor: investor@example.com / password');
    console.log('Provider: provider1@example.com / password');
    console.log('-------------------------------------------');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
