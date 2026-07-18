const prisma = require('../config/prisma');

const processWithdrawal = async (req, res) => {
    const { userId, amount } = req.body;
    try {
        const user = await prisma.user.findUnique({
            where: { id: Number(userId) }
        });
        if (!user) return res.status(404).json({
            error: 'User not found'
        });
        if (Number(amount) > user.withdrawableBalance) return res.status(400).json({
            error: 'Insufficient balance'
        });

        const now = new Date();
        if (user.lastWithdrawalAt) {
            const hoursSince = (now - user.lastWithdrawalAt) / (1000 * 60 * 60);
            if (hoursSince < 24) return res.status(400).json({
                error: 'Only one withdrawal every 24 hours is allowed'
            });
        }

        const result = await prisma.$transaction(async (tx) => {
            const updatedUser = await tx.user.update({
                where: { id: Number(userId) },
                data: {
                    withdrawableBalance: { decrement: Number(amount) },
                    lastWithdrawalAt: now
                }
            });
            const withdrawal = await tx.withdrawal.create({
                data: {
                    userId: Number(userId),
                    amount: Number(amount),
                    status: 'PENDING'
                }
            });
            return { updatedUser, withdrawal };
        });

        return res.status(201).json(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            error: 'Failed to process withdrawal'
        });
    }
}

module.exports = {
    processWithdrawal
}
