const prisma = require('../config/prisma');


const createUser = async (req, res) => {
    const name = req.body.name;
    try {
        const user = await prisma.user.create({
            data: {
                name: name
            }
        });
        return res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create user' });
    }
}

const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        return res.status(200).json(users);
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: 'Failed to fetch users' });
    }
}

module.exports = {
    createUser,
    getAllUsers
}