# Low-Level Design: User Payout Management System

## 1. Overview
This system manages affiliate sales payouts with the following flows:
- advance payout for pending sales
- final payout for approved sales
- adjustment payout for rejected sales
- withdrawal restriction of one payout withdrawal every 24 hours
- recovery for failed/cancelled/rejected payouts

## 2. Entities
### User
- id
- name
- withdrawableBalance
- lastWithdrawalAt

### Sale
- id
- userId
- brand
- earning
- status
- advancePaid
- advanceAmount

### Payout
- id
- userId
- saleId
- amount
- type
- status
- recovered
- recoveredAt

### withdrawal
- id
- userId
- amount
- status

## 3. Business Rules
- Pending sales are eligible for advance payout of 10% of earning.
- Each sale can receive advance payout only once.
- Approved sales create a final payout of earning - advanceAmount.
- Rejected sales create an adjustment payout of -advanceAmount.
- Users can only withdraw once every 24 hours.
- Failed, cancelled, or rejected payouts can be recovered back into the user's balance.

## 4. API Endpoints
- POST /sale/create
- GET /sale
- GET /sale/status/:status
- GET /sale/user/:userId
- GET /sale/:id
- PATCH /sale/:id/status
- POST /payout/advance
- POST /payout/approved
- POST /payout/rejected
- GET /payout/history/:userId
- POST /payout/recover
- POST /withdrawal

## 5. Database Schema and Relationships
- User has many Sales, Payouts, and withdrawals.
- Sale belongs to one User and can have many Payouts.
- Payout belongs to one User and optionally one Sale.
- withdrawal belongs to one User.

## 6. Edge Cases and Failure Scenarios
- User does not exist while creating a sale.
- No pending sales are available for advance payout.
- Advance payout already processed for a sale.
- Sale status is not approved/rejected when the corresponding payout function is called.
- Insufficient balance for withdrawal.
- Withdrawal attempted within 24 hours of previous withdrawal.
- Payout is failed, cancelled, or rejected and needs recovery.

## 7. Key Design Decisions and Trade-offs
- Prisma ORM is used for fast development and clear schema modeling.
- Transactions are used for payout operations to keep balance and payout records consistent.
- A single withdrawable balance field is used for simplicity instead of separate ledger tables.
- The system uses simple REST endpoints and controller-based logic for ease of implementation and readability.
