# Magetsi React Native App Requirements

## Overview

**Website:** [https://magetsi.co.zw/](https://magetsi.co.zw/)

**Tagline:** Pay Your Bills Online - Fast, Easy, and Secure

**Company:** Qwiktech Solutions Private Limited (trading as Magetsi)

**Parent Company:** Solvaxion (Canadian and Zimbabwean-based technology start-up)

---

## Company Mission

> To be the largest and most secure digital payment platform in Zimbabwe, serving both local customers and those in the diaspora.

---

## Products & Services

The app should support the following core services:

| Service | Description |
|---------|-------------|
| **ZESA Tokens** | Prepaid electricity token purchases |
| **NetOne Airtime** | Mobile airtime top-ups |
| **Econet Airtime & Bundles** | Airtime and data bundles |
| **TelOne Bill Payments** | Internet subscription payments |
| **Auto Insurance & Licensing** | Vehicle-related payments |
| **Event Tickets** | Purchase tickets for events |

---

## Payment Methods

The app should integrate the following payment methods:

- **EcoCash** (Primary mobile money)
- **Mastercard**
- **Visa**
- **Local Bank Transfers**

---

## App Screens Required

### 1. Authentication
- [ ] Splash Screen
- [ ] Login Screen
- [ ] Registration Screen
- [ ] Forgot Password Screen

### 2. Main Features
- [ ] Home/Dashboard
- [ ] Buy ZESA Tokens
- [ ] Buy Airtime (NetOne, Econet)
- [ ] Buy Data Bundles
- [ ] TelOne Payments
- [ ] Insurance & Licensing
- [ ] Event Tickets

### 3. User Account
- [ ] Profile Screen
- [ ] Transaction History
- [ ] Saved Meters/Numbers
- [ ] Payment Methods Management
- [ ] Notifications

### 4. Support
- [ ] Contact Us
- [ ] FAQ/Help Center
- [ ] WhatsApp Support Integration

### 5. Legal
- [ ] Terms and Conditions
- [ ] Privacy Policy

---

## Contact Information

| Type | Details |
|------|---------|
| **Address** | 5th Floor Eastgate Mall, Cnr 2nd Ave/R.G Mugabe St, Harare |
| **Support Phone** | +263 8612 001813 |
| **WhatsApp** | +263 785 832 033 |
| **Email** | info@magetsi.co.zw |

---

## Brand Guidelines

### Name Meaning
- **Magetsi** = "Electricity" in Shona
- Colloquially means "quick" or "lightning fast"

### Brand Identity
- **Logo:** Features a lightning bolt (symbolizing speed and electricity)
- **Colors:** Should reflect convenience, accessibility, and speed
- **Typography:** Modern, clean fonts for readability

### Core Values
1. **Customer-Centric** - Putting customers' needs first
2. **Innovation** - Constantly improving services
3. **Honesty & Integrity** - Always doing the right thing
4. **Teamwork** - Stronger together

---

## Key Features to Implement

### Must-Have Features
1. **Quick Purchase Flow** - Minimal steps to complete transactions
2. **Multi-channel Support** - Web, WhatsApp, Facebook integration
3. **Transaction Receipts** - Provide reference numbers for all transactions
4. **Saved Favorites** - Remember frequently used meter numbers/phone numbers
5. **Real-time Notifications** - Push notifications for transaction status

### Security Requirements
- Secure payment processing
- Account confidentiality
- Transaction reference tracking
- User authentication

---

## Technical Considerations

### API Integrations Required
- ZESA prepaid system
- Mobile network operators (NetOne, Econet)
- TelOne billing system
- Payment gateways (EcoCash, Visa, Mastercard)
- WhatsApp Business API
- Push notification service

### Platform Support
- iOS
- Android

---

## Business Rules

### Refund Policy
- No refunds for completed transactions
- Refunds only for failed recharges where payment was successful but service not received
- Customers must contact support with transaction details

### Dispute Resolution
- Contact customer support first before initiating bank disputes
- Arbitration in Zimbabwe per Arbitration Act (Chapter 7:15)

---

## Existing Channels

The current Magetsi platform operates through:
- **Website:** https://magetsi.co.zw/
- **WhatsApp:** Direct messaging for purchases
- **Facebook:** Social media integration

---

## Next Steps

1. Design UI/UX mockups based on requirements
2. Set up React Native project structure
3. Implement authentication flow
4. Build core service screens
5. Integrate payment gateways
6. Add push notifications
7. Test on both iOS and Android
8. Deploy to app stores

---

*Document created: January 6, 2026*
*Source: https://magetsi.co.zw/*
