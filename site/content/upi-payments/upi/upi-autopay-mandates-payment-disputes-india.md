---
title: "UPI, AutoPay mandates and payment fraud rules in India"
description: "Current UPI transaction limits, UPI Lite, UPI AutoPay and NACH mandates, NEFT/RTGS/IMPS basics, and RBI's customer liability rules for unauthorised transactions compared with the UK and US."
slug: upi-autopay-mandates-payment-disputes-india
hub: banking
category: upi-payments
subcategory: upi
tags: [upi, upi-lite, upi-autopay, nach, mandates, payment-fraud, rbi-rules, chargeback, npci]
type: supporting
tldr: "Standard UPI payments cap at Rs 1 lakh per transaction, with Rs 5 lakh per transaction for hospitals, education and tax payments, and higher category caps (up to Rs 5 lakh per transaction and Rs 10 lakh in 24 hours, or Rs 6 lakh for card bills) for eligible merchants from 15 September 2025. UPI Lite handles small spends up to Rs 1,000 per transaction and Rs 5,000 wallet balance. UPI AutoPay runs without extra authentication up to Rs 15,000 (Rs 1 lakh for insurance, mutual funds and credit card bills) with at least 24 hours' pre-debit notice. Report unauthorised transactions within 3 working days for zero liability in third-party breaches."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.npci.org.in/product/autopay
  - https://www.npci.org.in/faqs/upi-lite/upi
  - https://www.npci.org.in/uploads/UPI_OC_151_A_Enhancement_of_Limits_for_UPI_Auto_Pay_4ad9596240.pdf
  - https://www.npci.org.in/uploads/UPI_OC_No_185_A_FY_24_25_Implementation_of_Rs_5_Lakh_limit_per_transaction_for_specific_categories_in_UPI_054c82bc8b.pdf
  - https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2302664&lang=2&reg=48
  - https://sansad.in/getFile/loksabhaquestions/annex/187/AU2620_MaK7hV.pdf
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13374
  - https://rbikehtahai.rbi.org.in/limit-your-loss-circular.html
  - https://www.rbi.org.in/commonman/english/scripts/Notification.aspx?Id=2623
  - https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12759
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12891
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13543
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12837
  - https://pib.gov.in/PressReleasePage.aspx?PRID=2191647
  - https://pib.gov.in/PressReleseDetailm.aspx?PRID=2011383
  - https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/
  - https://www.consumerfinance.gov/rules-policy/regulations/1005/6/
  - https://www.hdfc.bank.in/money-transfer/unified-payment-interface/mdr-for-customer
  - https://pay.google.com/intl/en_in/about/
  - https://support.google.com/pay/india/answer/7580493
  - https://www.bhimupi.org.in/
  - https://paytm.com/offer/consumer-loyalty/paytm-pro-tnc
  - https://cashkaro.com/faq
  - https://cashkaro.com/terms-conditions
notAdvice: true
---

## In short

- Most UPI transfers cap at **Rs 1 lakh per transaction**, though your bank or app may set a lower limit.
- Specific merchant categories carry higher caps: **Rs 5 lakh per transaction** for hospitals, educational institutions and tax payments, and from 15 September 2025 up to **Rs 5 lakh per transaction and Rs 10 lakh in 24 hours** for eligible capital-market, insurance and travel payments (**Rs 6 lakh in 24 hours** for credit card bills).
- **UPI Lite** holds up to **Rs 5,000** and pays up to **Rs 1,000** per transaction without entering a UPI PIN, keeping small spends off your bank passbook.
- **UPI AutoPay** debits without additional authentication up to **Rs 15,000** generally, and up to **Rs 1 lakh** for insurance premiums, mutual-fund subscriptions and credit card bill payments. You must receive a pre-debit notice at least **24 hours before** the debit.
- If money leaves your account in a third-party breach you did not cause, reporting within **3 working days** of the bank's alert brings your liability to **zero**.

This post migrates and expands our earlier article on UPI AutoPay and NACH mandates, adding current NPCI transaction limits, UPI Lite, bank transfer rails and fraud liability rules.

## Glossary

| Term | Plain meaning |
| --- | --- |
| P2P / P2M | Person-to-person transfer versus person-to-merchant payment. |
| MCC | Merchant category code. A four-digit code telling payment networks what kind of business a merchant is. |
| AFA | Additional factor of authentication, such as an OTP or UPI PIN. |
| UPI Lite | An on-device small-value wallet linked to your bank account for PIN-free payments up to Rs 1,000. |
| UPI AutoPay | Recurring payments set up and managed inside your UPI app. |
| NACH / e-mandate | Bank-level recurring debit mandate commonly used for loan EMIs and mutual-fund SIPs. |
| APP scam | Authorised push-payment scam, where a fraudster tricks you into sending money yourself. |
| SIM swap | A fraudster gets a new SIM for your number, so your OTPs go to their phone. |
| Shadow reversal | A temporary credit of the disputed amount while the bank investigates. |

## UPI limits in 2026

| Payment type | Per transaction | Daily / 24-hour cap | Notes |
| --- | --- | --- | --- |
| Standard UPI (P2P and general P2M) | Rs 1 lakh | Up to Rs 1 lakh (bank/app may be lower) | New UPI accounts often have a lower limit for the first 24 hours. |
| Hospitals and educational institutions | Rs 5 lakh | Subject to bank/category rules | Raised from Rs 1 lakh in August 2024. |
| Tax payments (MCC 9311) | Rs 5 lakh | Check bank/portal cap | Implemented from September 2024. |
| Capital markets, insurance, travel (eligible P2M) | Rs 5 lakh | Rs 10 lakh | Effective 15 September 2025 for eligible merchant categories. |
| Credit card bill payments (eligible P2M) | Rs 5 lakh | Rs 6 lakh | Effective 15 September 2025. |
| UPI Lite | Rs 1,000 | Wallet balance cap Rs 5,000 | PIN-free small spends; cleans up bank statements. |

Higher P2M caps apply only when the payee is a verified merchant in the eligible category and your bank supports the limit. They do not let you send Rs 10 lakh to a friend.

## UPI AutoPay versus NACH mandates

| Feature | UPI AutoPay | NACH / bank e-mandate |
| --- | --- | --- |
| Typical uses | OTT, apps, cloud storage, insurance, mutual funds, card bills | Loan EMIs, mutual-fund SIPs, utility bills |
| No-AFA limit per debit | Rs 15,000 general; **Rs 1 lakh** for insurance, mutual funds, credit card bills | Mandate ceiling set at creation |
| Pre-debit notice | At least **24 hours** before debit (RBI and NPCI rules) | SMS/email notice before debit |
| Pause or revoke | Instant inside your UPI app | Through the biller, platform or bank; some billers need advance notice |
| Failed debit cost | Usually nil from UPI; biller may charge late fee | Bank bounce charge (often Rs 300 to Rs 600 plus GST) |

### Watch out for "on-demand" mandates

UPI AutoPay allows **on-demand** mandates where the merchant debits a variable amount up to a ceiling whenever its billing rule fires. Never approve a Rs 15,000 ceiling for a Rs 299 subscription. Set the ceiling to what you actually expect to pay.

### Prevent the bounce cascade

A failed NACH debit for a Rs 18,000 EMI can trigger a bank bounce fee, a lender late fee and—after the grace period—a credit report mark. A failed SIP three times in a row can cancel the SIP.

Four habits prevent it:

1. **Audit mandates every quarter.** Open your UPI app's AutoPay screen, your bank's mandate portal and your card subscriptions list. Cancel dead services.
2. **Keep pre-debit alerts turned on.** The 24-hour notice is your brake pedal; muting it defeats the rule.
3. **Sequence debits after salary day.** Place EMIs and SIPs a few days after salary arrives.
4. **Keep a balance floor** above one month of committed debits.

## Choosing the right payment rail

| Rail | Best for | Speed | Cost (online retail) |
| --- | --- | --- | --- |
| UPI | Daily merchant bills, quick transfers up to Rs 1 lakh (higher for eligible P2M) | Instant, 24x7 | Free for consumers |
| UPI Lite | Chai, autos, small groceries up to Rs 1,000 | Instant, no PIN | Free |
| IMPS | Urgent bank-to-bank transfers using account + IFSC | Instant, 24x7 | Free or small bank fee |
| NEFT | Routine bank transfers of any size, no upper limit | Half-hourly batches, 24x7 | Free online for savings accounts |
| RTGS | High-value transfers (Rs 2 lakh and above) | Real-time gross settlement, 24x7 | Free online |

Check your bank's IFSC carefully before an NEFT, RTGS or IMPS transfer; once money settles into the wrong valid account, reversing it needs the recipient's consent or a bank dispute. Since **1 April 2025**, RBI requires banks to offer a **beneficiary name look-up** in internet and mobile banking for NEFT and RTGS, so you can see the account holder's name before you send. Use it every time.

Cheques are faster too. RBI moved the Cheque Truncation System to **continuous clearing**: phase 1 began on 4 October 2025 and phase 2 on 3 January 2026, so a cheque now clears within the same working day instead of the next day or later.

## How a UPI payment actually moves

A tap in your app sets off four layers, each run by someone different:

| Layer | What it is | Who runs it |
| --- | --- | --- |
| Account | Your bank account, credit line or wallet balance | Your bank or wallet issuer |
| Rail | The system that carries the instruction | NPCI for UPI and IMPS; RBI for NEFT and RTGS |
| Settlement | Banks squaring up with each other | Settled through RBI accounts |
| Interface | The app, QR code or card | Your UPI app or payment company |

UPI is an instruction layer: the app holds no money of its own. Because value moves the moment you authorise it, there is **no grace period to recall a payment**. That is why the most common fraud is not hacking but persuading you to authorise a genuine payment. Card payments are different: the card network rules give a chargeback window, which UPI does not have in the same form.

## Unauthorised transactions: RBI liability rules

RBI's July 2017 circular on limiting customer liability sets clear rules for unauthorised electronic banking transactions (UPI, net banking, debit and credit cards):

1. **Bank fault or contributory fraud:** your liability is **zero**, whether or not you report it.
2. **Third-party breach** (neither bank nor customer is at fault), measured from when you receive the bank's alert:

| When you report | Your maximum liability |
| --- | --- |
| Within **3 working days** | **Zero** |
| Within **4 to 7 working days** | Transaction value or the RBI cap below, whichever is lower |
| Beyond **7 working days** | Decided by the bank's board-approved policy |

RBI caps for reports within 4 to 7 working days:

| Account or card type | Cap per transaction |
| --- | --- |
| Basic Savings Bank Deposit (BSBD) account | Rs 5,000 |
| Regular savings account, prepaid wallets/PPIs, credit cards with limit up to Rs 5 lakh, eligible MSME/individual current/OD accounts up to Rs 25 lakh | Rs 10,000 |
| Credit cards with limit above Rs 5 lakh; other current/OD accounts | Rs 25,000 |

3. **Customer negligence** (for example, sharing your UPI PIN, OTP or screen-sharing app): you bear the loss **until you report it** to the bank. Any loss occurring **after** you report it is borne by the bank.

```mermaid
flowchart TD
    A[Unauthorised debit alert] --> B[Block card / UPI / netbanking immediately via official app or helpline]
    B --> C[File written dispute with bank and save ticket number]
    C --> D[Call 1930 and file on cybercrime.gov.in]
    D --> E{Resolved within 30 days?}
    E -->|Yes| F[Verify credit to account]
    E -->|No| G[Escalate to RBI Integrated Ombudsman at cms.rbi.org.in]
```

> [!WARNING]
> **Report first, investigate later**
>
> Never search Google for a bank's customer-care number. Fraudsters buy search ads with fake numbers. Use the number printed on your card or on the bank's official website.

### The new rules from 1 January 2027

RBI issued revised liability directions on 24 June 2026. They apply to electronic banking transactions made on or after **1 January 2027**:

| Rule | From 1 January 2027 |
| --- | --- |
| Window for zero liability in a third-party breach | **5 calendar days** from the date of the transaction (was 3 working days from the alert) |
| SMS alerts | Compulsory for every electronic transaction above **Rs 500** |
| Bank's answer to a fraud complaint | Within **45 calendar days** (domestic) or **60 calendar days** (cross-border) |
| Small-value fraud compensation | For a gross loss up to **Rs 50,000**: **85% of the net loss or Rs 25,000, whichever is less**, once in a lifetime, paid within 5 calendar days of applying |
| Condition for that compensation | Report to the bank **and** on 1930 or cybercrime.gov.in within 5 calendar days |

Transactions up to 31 December 2026 stay under the 2017 rules above.

## The frauds that work, and the defence

Most losses come from you being persuaded to act, not from a system being hacked.

| The script | The defence |
| --- | --- |
| "Your KYC has expired; read out the code we sent" | No bank asks for an OTP, PIN, CVV or password. Hang up and call the number on your card. |
| "Install this app so we can help you" | Screen-sharing and remote-access apps let them see your OTPs. Never install one at a caller's request. |
| Your phone suddenly shows no network | Possible SIM swap. Call your operator at once, then your bank to block your accounts. |
| A "customer care" number from a search result or social media | Use only the number on the bank's own website. Indian bank websites now end in **.bank.in** (RBI deadline 31 October 2025). |
| "You are selected for a free credit card; pay a small fee" | Banks cannot issue a card without your consent, and do not charge activation fees by phone. |
| "Enter your PIN to receive money" | You never need a UPI PIN to receive money. A PIN only sends it. |

Two checks help. Banks and other RBI-regulated entities must make service and transaction calls from the **1600** number series (commercial banks from 1 January 2026); promotional calls use **140**. A "bank" call from an ordinary mobile number is a warning sign. Report suspected fraud calls and messages on **Chakshu**, on the government's Sanchar Saathi portal. If money has already left, call **1930** first, because the bank receiving it can sometimes freeze it.

## Is UPI free? Separate the transfer from the extra service

HDFC Bank's customer page says UPI person-to-person and person-to-merchant payments stay free for bank-account customers, and Google Pay advertises bank-account UPI payments with zero fees. That covers ordinary transfers from a linked bank account. It does not cover every service inside a payments app.

| Question | Why it matters |
| --- | --- |
| Is the money coming from your bank account? | A wallet, prepaid instrument or credit line can have different rules |
| Is there a service or convenience charge? | A recharge, booking or bill payment can add a platform fee to the price; read the final total |
| Who pays the merchant charge? | Merchant-side charges are not automatically a surcharge on you |
| Are there limits? | Free does not mean unlimited; bank, app and category limits still apply |

Choose an app for your bank's support, language and accessibility, clear history, and a working route for failed payments. A cashback banner should come last. If a checkout adds a fee, compare the final amount with another method before you pay.

### App rewards and cashback are not cash

A reward of Rs 100 on screen may be pending, usable only as a gift card, or tied to conditions. Terms read on 30 November 2026:

- **Google Pay:** rewards have claim and linking conditions, including a 45-day forfeiture window in stated cases. A payment can be free and earn nothing.
- **Paytm Cashback Points:** cannot be redeemed for cash, and are valid for one year from the month of issue. Expired points are not reinstated.
- **CashKaro:** pending cashback cannot be withdrawn during the return period; confirmed cashback needs at least Rs 250 to withdraw, and a missing-cashback ticket must be raised within 30 days. Its "rewards" go only to gift cards or a wallet.

Work out what you really saved on a purchase you planned anyway:

- **Realised saving** = normal price minus what you actually paid, plus rewards you have actually redeemed.

Paying Rs 1,050 through a reward route instead of Rs 1,000 elsewhere, for Rs 100 of pending cashback, costs Rs 50 more today. It saves Rs 50 only if the full cashback confirms and you can use it. Never make extra transfers to chase a scratch card.

## India compared with the UK and US

| Protection | India (RBI 2017 circular) | United Kingdom (PSR APP rules) | United States (Regulation E) |
| --- | --- | --- | --- |
| Unauthorised electronic transfer | Zero within 3 working days (third-party breach); capped Rs 5k-25k in 4-7 working days | Refunded promptly unless gross negligence | Up to USD 50 if reported within 2 business days; up to USD 500 if later (60-day statement rule) |
| Authorised scam (you were tricked into sending) | No automatic reimbursement cap; report on 1930 to freeze mule accounts | Mandatory reimbursement up to **GBP 85,000** per claim on Faster Payments (from 7 Oct 2024) | Generally not covered by Reg E if you authorised the transfer |

India's unauthorised-transaction protection is strong when you report fast. Where India lags the UK is **authorised scams**, where a caller tricks you into entering your own UPI PIN. In those cases, speed on helpline **1930** is your best chance to freeze funds before they leave the banking system.

## What changed from the old post

- Updated UPI AutoPay no-AFA limits to include the Rs 1 lakh threshold for insurance, mutual funds and credit card bills, and clarified the 24-hour pre-debit notification rule.
- Added 2024-2025 NPCI higher-value P2M UPI limits (hospitals, education, tax, capital markets, insurance, travel, card bills) and current UPI Lite caps (Rs 1,000 / Rs 5,000).
- Added the full RBI 2017 unauthorised-transaction liability table and UK/US comparison.
- Merged our explainer on payment systems and the UPI rails: the four layers of a payment, why instant settlement removes the recall window, and card chargebacks versus UPI. Added the NEFT/RTGS beneficiary name look-up (from 1 April 2025) and continuous cheque clearing (October 2025 and January 2026).
- Merged the digital banking safety part of our handbook chapter on digital banking and FEMA: common fraud scripts and defences, the 1600 call series, .bank.in domains, Chakshu, and RBI's revised liability directions for transactions from 1 January 2027 (5 calendar days, Rs 500 alerts, 85% or Rs 25,000 small-value compensation), checked against the RBI notification. The FEMA and LRS part went to our LRS post.
- Merged two unpublished blog-oriz-in drafts: "Free UPI apps in India" (the transfer versus extra service section) and "Cashback apps in India" (rewards are not cash, with the realised-saving formula).
