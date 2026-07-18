const prisma = require('../config/prisma');

const createSale = async (req, res) => {
    const { userId, brand, earning } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { id: Number(userId) } });
        if (!user) return res.status(400).json({ error: 'User not found' });

        const sale = await prisma.sale.create({
            data: {
                userId: Number(userId),
                brand: brand,
                earning: Number(earning)
            }
        });
        return res.status(201).json(sale);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to create sale' });
    }
}

const getAllSales = async (req, res) => {
    try {
        const sales = await prisma.sale.findMany();
        return res.status(200).json(sales);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch sales' });
    }
}

const getSalesByStatus = async (req, res) => {
    const { status } = req.params;
    try {
        const sales = await prisma.sale.findMany({ where: { status: status.toUpperCase() } });
        return res.status(200).json(sales);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch sales by status' });
    }
}

const updateSaleStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const sale = await prisma.sale.update({
            where: { id: Number(id) },
            data: { status: status.toUpperCase() }
        });
        return res.status(200).json(sale);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to update sale status' });
    }
}

const getSaleById = async (req, res) => {
    const { id } = req.params;
    try {
        const sale = await prisma.sale.findUnique({ where: { id: Number(id) } });
        return res.status(200).json(sale);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch sale by id' });
    }
}

const getSalesByUserId = async (req, res) => {
    const { userId } = req.params;
    try {
        const sales = await prisma.sale.findMany({ where: { userId: Number(userId) } });
        return res.status(200).json(sales);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch sales by user id' });
    }
}

module.exports = {
    createSale,
    getAllSales,
    getSalesByStatus,
    updateSaleStatus,
    getSaleById,
    getSalesByUserId
}