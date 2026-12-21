---
title: "Failed UPI, ATM and card transactions in India: refund deadlines, Rs 100 a day, and the RBI Ombudsman"
description: "RBI's turnaround time rules for failed transactions in India: T+1 for IMPS, UPI P2P and NACH, T+5 for ATMs, UPI merchant payments and card PoS, Rs 100 a day compensation for delays, how to raise a dispute, and how the Reserve Bank Integrated Ombudsman Scheme 2026 works, compared with the US and UK."
slug: failed-transactions-refunds-rbi-ombudsman-india
hub: banking
category: upi-payments
subcategory: fraud-and-disputes
tags: [failed-transactions, upi, atm, imps, refund, turnaround-time, rbi-ombudsman, compensation]
type: supporting
tldr: "When money leaves your account but the payment fails, RBI's 2019 turnaround time framework says it must come back automatically within fixed days: T+1 for IMPS, UPI person-to-person and NACH where the beneficiary was not credited, and T+5 for ATM cash not dispensed, UPI merchant payments and card PoS payments without merchant confirmation. T is the transaction date. If the bank misses the deadline, it owes you Rs 100 a day without you having to ask. If your bank does not resolve a complaint within 30 days or rejects it, complain free to the RBI Integrated Ombudsman at cms.rbi.org.in. The 2026 scheme, in force from 1 July 2026, can award up to Rs 30 lakh for loss plus Rs 3 lakh for time, expenses and harassment."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693
  - https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/CIRCULAR677EC931A7A65E4D99AA957D8E85BC0A2A.PDF
  - https://rbidocs.rbi.org.in/rdocs/content/pdfs/SCHEME16012026_A.pdf
  - https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf
  - https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62052
  - https://cms.rbi.org.in/
  - https://www.consumerfinance.gov/rules-policy/regulations/1005/11/
  - https://www.financial-ombudsman.org.uk/
notAdvice: true
---

## In short

- A **failed transaction** is one where money is debited but the payment does not complete. It is different from **fraud**, where someone else takes your money. For fraud, see our [UPI and payment fraud guide](../upi/upi-autopay-mandates-payment-disputes-india.md).
- RBI's **September 2019 turnaround time (TAT) framework** sets the latest date by which failed money must come back on its own.
- **T + 1 day:** IMPS, UPI person-to-person (P2P) and NACH, where the beneficiary account was not credited.
- **T + 5 days:** ATM cash not dispensed, UPI merchant (P2M) payments and card payments at shops (PoS) where the merchant did not get confirmation.
- If the bank misses the deadline, it must pay you **Rs 100 for every day of delay**, without you asking.
- If your complaint is not resolved, go to the **RBI Integrated Ombudsman** at `cms.rbi.org.in`. It is free.

This post belongs to our UPI and payments category, next to [UPI, AutoPay and payment fraud rules](../upi/upi-autopay-mandates-payment-disputes-india.md).

## Glossary

| Term | Plain meaning |
| --- | --- |
| T | The calendar date of the transaction. |
| TAT | Turnaround time. The latest day a failed transaction must be reversed. |
| Auto-reversal | The bank puts the money back without you filing a claim. |
| P2P / P2M | Person-to-person transfer, or person-to-merchant payment. |
| NACH | National Automated Clearing House. Used for EMIs, SIPs and bill auto-debits. |
| PoS | Point of sale. A card machine at a shop. |
| RB-IOS | Reserve Bank Integrated Ombudsman Scheme. RBI's free complaint scheme. |

## The deadlines, by payment type

RBI's circular of 20 September 2019 (Harmonisation of Turn Around Time and customer compensation for failed transactions using authorised Payment Systems) covers domestic transactions where both sides are in India.

| Payment type | What went wrong | Latest reversal | Compensation after that |
| --- | --- | --- | --- |
| ATM or micro-ATM | Account debited, cash not given | T + 5 days | Rs 100 per day |
| Card to card transfer | Beneficiary card not credited | T + 1 day | Rs 100 per day |
| Card at a shop (PoS) | Debited, merchant got no confirmation | T + 5 days | Rs 100 per day |
| IMPS | Beneficiary not credited | T + 1 day | Rs 100 per day |
| UPI P2P | Beneficiary not credited | T + 1 day | Rs 100 per day |
| UPI P2M | Debited, merchant got no confirmation | T + 5 days | Rs 100 per day |
| NACH (auto-debit) | Beneficiary not credited | T + 1 day | Rs 100 per day |

The circular has more rows (for example, prepaid wallets and Aadhaar-enabled payments). Your bank's website must show the full TAT table.

### A worked example

You withdraw Rs 10,000 at another bank's ATM on 3 March. The machine gives no cash but your account is debited.

- T is 3 March. The money must be back by **8 March** (T + 5).
- It comes back on 12 March. That is 4 days late.
- Your bank owes you **4 x Rs 100 = Rs 400**, credited to your account.

<!-- chart: {"spec":{"type":"bar","title":"Latest auto-reversal under RBI's TAT rules (days after transaction)","x":{"label":"Payment type"},"y":{"label":"Days after T"},"series":"table","note":"From RBI circular of 20 September 2019. Compensation is Rs 100 per day after the TAT."},"$table":{"text":[0],"series":true}} -->
**Latest auto-reversal under RBI's TAT rules (days after transaction)**

| Payment type | Days |
| --- | ---: |
| IMPS | 1 |
| UPI P2P | 1 |
| NACH | 1 |
| Card to card | 1 |
| ATM cash | 5 |
| UPI P2M | 5 |
| Card PoS | 5 |

## What to do when a payment fails

```mermaid
flowchart TD
    A[Money debited, payment failed] --> B[Screenshot app status and save UTR / RRN number]
    B --> C{Has the TAT passed?}
    C -->|No| D[Wait for auto-reversal]
    C -->|Yes| E[Raise complaint in bank or UPI app]
    E --> F{Money back plus Rs 100 per day late?}
    F -->|Yes| G[Done]
    F -->|No, or no reply in 30 days| H[RBI Ombudsman at cms.rbi.org.in]
```

1. **Do not pay again straight away** unless the merchant confirms the first payment failed. Check your account first.
2. **Save the reference number.** For UPI it is the UTR or RRN. For ATMs, keep the slip or note the ATM ID, time and amount.
3. **Wait for the TAT.** Most failed payments reverse in hours.
4. **After the TAT, complain** through your bank's app, website or branch, or the UPI app's help section. Use the complaint form for the failed transaction, not a general query.
5. **Ask for the compensation** if the reversal came late and the Rs 100 a day did not arrive.
6. **Escalate** if the bank does not resolve it.

> [!NOTE]
> **Your bank is the right place to complain**
>
> For a failed ATM withdrawal at another bank's machine, complain to your own bank, the one that holds your account. It works with the other bank. Do not depend on the ATM owner.

## Failed UPI payments to merchants

If a shop or website says the payment failed but your money was debited:

- The merchant may have received it late. Ask the merchant to check using the UTR.
- If the merchant did not receive it, the amount must come back by **T + 5**.
- If the merchant received it but did not deliver, it is no longer a failed transaction. It is a dispute with the merchant. Raise it with the merchant first, then through your UPI app's dispute option.

## The RBI Integrated Ombudsman

### When you can go

You can complain to the Ombudsman about a bank, NBFC, payment system participant or credit information company if:

- you complained to the regulated entity first, and
- it **rejected** the complaint, **did not reply within 30 days**, or you are **not satisfied** with the reply.

The time limits under the 2026 scheme are strict:

| Situation | Deadline to file with the Ombudsman |
| --- | --- |
| The entity replied and you are not satisfied | Within **90 days** of receiving the reply |
| The entity did not reply | Within **1 year and 30 days** of the date you complained to it |
| You disagree with the Ombudsman's award | Appeal within **30 days** of receiving it (the Appellate Authority can allow 30 more days for good reason) |

Your first complaint to the entity must also be made within the normal limitation period under the Limitation Act 1963. Some complaints are outside the scheme, for example those already decided by a court or pending in another forum for the same matter. Either side can appeal an award.

> [!TIP]
> **Keep a deadline diary**
>
> On the day you complain to the bank, write down three dates: the complaint date, the day the 30-day wait ends, and your last day to escalate. Keep every reply, screenshot and reference number in one folder in date order. Confirm phone promises by email. The Ombudsman decides on your written record.

### The 2026 scheme

The **Reserve Bank - Integrated Ombudsman Scheme 2026** replaced the 2021 scheme and came into force on **1 July 2026**.

| Feature | 2026 scheme |
| --- | --- |
| Cost | Free; no lawyer needed |
| Amount in dispute | No upper limit |
| Compensation for consequential loss | Up to **Rs 30 lakh** (Rs 20 lakh under the 2021 scheme) |
| Compensation for time, expenses, harassment and mental anguish | Up to **Rs 3 lakh** (Rs 1 lakh under the 2021 scheme) |
| How to file | `cms.rbi.org.in`, email `crpc@rbi.org.in`, or by post to RBI's Centralised Receipt and Processing Centre |
| Helpline | **14448** gives information only; it cannot register a complaint |
| Who is covered | Banks (co-operative banks with deposits of Rs 50 crore or more), NBFCs with assets of Rs 100 crore or more or that take deposits, non-bank prepaid wallet issuers and credit information companies. Housing finance companies are excluded |

### How to write the complaint

1. Name the bank or app and your account (last 4 digits only).
2. Give the date, amount, reference number and what went wrong.
3. Attach your complaint to the bank and its reply (or say there was no reply).
4. Say what you want: the refund, the Rs 100 a day, and any other loss.
5. Keep it short and factual.

## India compared with the US and UK

| Topic | India | United States | United Kingdom |
| --- | --- | --- | --- |
| Failed transfer reversal | Fixed TATs (T+1 or T+5) | Bank error resolution under Regulation E, with investigation timelines | Payment Services Regulations require refunds of failed or defective payments without undue delay |
| Automatic payout for delay | Rs 100 per day | No automatic daily payout | No automatic daily payout |
| Free ombudsman | RBI Integrated Ombudsman | CFPB complaints (no ombudsman award) | Financial Ombudsman Service |

India's fixed Rs 100-a-day compensation for late reversals is unusual. Most countries rely on complaint processes instead.

## What changed from the old posts

- New post. The old library did not cover failed transactions. Adds RBI's 2019 TAT table and the 2026 Integrated Ombudsman Scheme limits.
- Merged our explainer on the RBI Ombudsman route for banking and payment frauds: coverage and exclusions, the filing deadlines (90 days after a reply, 1 year and 30 days if there is no reply), the 30-day appeal window, the 14448 helpline and the deadline-diary habit.
