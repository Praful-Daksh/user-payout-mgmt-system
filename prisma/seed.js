const prisma = require('../config/prisma');

async function main() {
    const user = await prisma.user.create({
        data: {
            name: 'Temp User',
            withdrawableBalance: 0
        }
    });

    await prisma.sale.createMany({
        data: [
            { userId: user.id, brand: 'brand_1', earning: 40, status: 'PENDING' },
            { userId: user.id, brand: 'brand_1', earning: 40, status: 'PENDING' },
            { userId: user.id, brand: 'brand_2', earning: 50, status: 'PENDING' }
        ]
    });

    console.log('Seed data inserted successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
