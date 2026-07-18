# User Payout Management System

## Overview
This project implements a low-level design for user payout management for affiliate sales using Node.js, Express, Prisma, and SQLite.

## Features
- Create and manage sales
- Advance payout for pending sales
- Final payout for approved sales
- Adjustment payout for rejected sales
- User payout history
- Withdrawal restriction every 24 hours
- Failed payout recovery

## Run
```bash
npm install
npx prisma migrate dev --name init
npm start
```

## API Docs
Swagger UI is available at:
```text
http://localhost:3000/api-docs
```

## Temp Data / Seed
If you want to quickly test the system with sample data, run:
```bash
npm run seed
```
    