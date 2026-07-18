const express = require('express');
const prisma = require('./config/prisma');

const swaggerUi = require('swagger-ui-express');
const specs = require('./config/swagger');

const userRoutes = require('./routes/user.route');
const saleRoutes = require('./routes/sale.route');
const payoutRoutes = require('./routes/payout.route');
const withdrawalRoutes = require('./routes/withdrawl.route');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

async function testConnection() {
    try {
        await prisma.$connect();
        console.log("Database connected successfully.");
    } catch (error) {
        console.log(error);
    }
}

testConnection();

app.use('/users', userRoutes);
app.use('/sale', saleRoutes);
app.use('/payout', payoutRoutes);
app.use('/withdrawal', withdrawalRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

module.exports = app;
