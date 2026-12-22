# Merchant Payment Tracker

## Problem
Many small merchants have no bank credit history, so it is hard to judge
whether they pay reliably. Their bill payments can show this.

## User
A loan or field officer assessing merchants.

## Features
1. Add, view, edit and delete merchants
2. Record a merchant's bill payments
3. View a score based on on-time payments

## Data models
Merchant: name (required), phone (required), businessType, location
Payment: merchantId (required), billType, amount (required),
         dueDate (required), paidDate (empty if unpaid)

## Score
score = on-time payments / counted payments × 100
- Counted: paid bills, plus unpaid bills past their due date
- On time: paid on or before the due date
- No counted payments: "No score yet"

## API routes
GET, POST          /api/merchants
GET, PUT, DELETE   /api/merchants/:id
GET, POST          /api/merchants/:id/payments
PUT, DELETE        /api/payments/:id
GET                /api/merchants/:id/score