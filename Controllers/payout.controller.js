const prisma = require('../config/prisma');

const processAdvancePayout = async (req, res) => {
    const { userId } = req.body;
    try {
        const sales = await prisma.sale.findMany({ where: { userId: Number(userId), status: 'PENDING' } });
        if (sales.length === 0)
            return res.status(400).json({ error: 'No pending sales found for this user' });
        if (sales.some(sale => sale.advancePaid))
            return res.status(400).json({ error: 'Advance payout already done for this user' });

        const totalAdvance = Number(sales.reduce((acc, sale) => acc + sale.earning * 0.1, 0).toFixed(2));

        const result = await prisma.$transaction(async (tx) => {
            const updatedSales = await Promise.all(sales.map(sale => tx.sale.update({
                where: { id: sale.id },
                data: { advancePaid: true, advanceAmount: Number((sale.earning * 0.1).toFixed(2)) }
            })));
            const updatedUser = await tx.user.update({
                where: { id: Number(userId) },
                data: { withdrawableBalance: { increment: totalAdvance } }
            });
            const payouts = await Promise.all(sales.map(sale => tx.payout.create({
                data: {
                    userId: Number(userId),
                    saleId: sale.id,
                    amount: Number((sale.earning * 0.1).toFixed(2)),
                    type: 'ADVANCE',
                    status: 'SUCCESS'
                }
            })));
            return { updatedSales, updatedUser, payouts };
        });

        return res.status(201).json(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            error: 'Failed to process payout'
        });
    }

}

const processApprovedSalePayout = async (req, res) => {
    const { userId, saleId } = req.body;
    try {
        const sale = await prisma.sale.findUnique({
            where: { id: Number(saleId) }
        });
        if (!sale) return res.status(404).json({ error: 'Sale not found' });
        if (sale.status !== 'APPROVED') return res.status(400).json({ error: 'Sale status must be APPROVED' });

        const remainingAmount = Number((sale.earning - (sale.advanceAmount || 0)).toFixed(2));
        if (remainingAmount <= 0) return res.status(400).json({ error: 'No remaining payout amount' });

        const result = await prisma.$transaction(async (tx) => {
            const updatedUser = await tx.user.update({
                where: { id: Number(userId) },
                data: { withdrawableBalance: { increment: remainingAmount } }
            });
            const payout = await tx.payout.create({
                data: {
                    userId: Number(userId),
                    saleId: Number(saleId),
                    amount: remainingAmount,
                    type: 'FINAL',
                    status: 'SUCCESS'
                }
            });
            return { updatedUser, payout };
        });

        return res.status(201).json(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            error: 'Failed to process approved sale payout'
        });
    }
}

const processRejectedSaleAdjustment = async (req, res) => {
    const { userId, saleId } = req.body;
    try {
        const sale = await prisma.sale.findUnique({
            where: { id: Number(saleId) }
        });
        if (!sale)
            return res.status(404).json({ error: 'Sale not found' });
        if (sale.status !== 'REJECTED')
            return res.status(400).json({ error: 'Sale status isn\'t REJECTED' });
        if (!sale.advancePaid)
            return res.status(400).json({ error: 'No advance payout was given for this sale' });

        const adjustmentAmount = Number((sale.advanceAmount || 0).toFixed(2));
        if (adjustmentAmount <= 0)
            return res.status(400).json({ error: 'No adjustment amount available' });

        const result = await prisma.$transaction(async (tx) => {
            const updatedUser = await tx.user.update({
                where: { id: Number(userId) },
                data: { withdrawableBalance: { decrement: adjustmentAmount } }
            });
            const payout = await tx.payout.create({
                data: {
                    userId: Number(userId),
                    saleId: Number(saleId),
                    amount: adjustmentAmount,
                    type: 'ADJUSTMENT',
                    status: 'SUCCESS'
                }
            });
            return { updatedUser, payout };
        });

        return res.status(201).json(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to process rejected sale adjustment' });
    }
}

const getUserPayoutHistory = async (req, res) => {
    const { userId } = req.params;
    try {
        const payouts = await prisma.payout.findMany({ where: { userId: Number(userId) } });
        return res.status(200).json(payouts);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch payout history' });
    }
}

const processFailedPayoutRecovery = async (req, res) => {
    const { payoutId } = req.body;
    try {
        const payout = await prisma.payout.findUnique({ where: { id: Number(payoutId) } });
        if (!payout) return res.status(404).json({ error: 'Payout not found' });
        if (payout.recovered) return res.status(400).json({ error: 'Payout already recovered' });
        if (payout.status !== 'FAILED' && payout.status !== 'CANCELLED' && payout.status !== 'REJECTED') return res.status(400).json({ error: 'Only failed, cancelled, or rejected payouts can be recovered' });

        const result = await prisma.$transaction(async (tx) => {
            const updatedUser = await tx.user.update({
                where: { id: payout.userId },
                data: { withdrawableBalance: { increment: payout.amount } }
            });
            const updatedPayout = await tx.payout.update({
                where: { id: payout.id },
                data: { status: 'SUCCESS', recovered: true, recoveredAt: new Date() }
            });
            return { updatedUser, updatedPayout };
        });

        return res.status(201).json(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to recover payout' });
    }
}

module.exports = {
    processAdvancePayout,
    processApprovedSalePayout,
    processRejectedSaleAdjustment,
    getUserPayoutHistory,
    processFailedPayoutRecovery
}