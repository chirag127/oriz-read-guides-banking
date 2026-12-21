---
title: "How the RBI repo rate moves your FD and loan rates in India"
description: "What the Reserve Bank of India does, how the repo rate, Standing Deposit Facility and Marginal Standing Facility form a corridor, why a repo change resets floating loans within three months but reaches FDs slowly, worked EMI numbers after the December 2026 hike, and RBI's record on crypto. Compared with the US Federal Reserve and the Bank of England."
slug: rbi-repo-rate-fd-loan-rates-india
hub: banking
category: accounts-deposits
subcategory: fixed-recurring-deposits
tags: [rbi, repo-rate, monetary-policy, fixed-deposit, home-loan, emi, eblr, interest-rates]
type: supporting
tldr: "The RBI sets the repo rate, the price at which it lends overnight money to banks. On 4 December 2026 its Monetary Policy Committee raised the repo rate by 50 basis points to 6.00%, with the Standing Deposit Facility at 5.75% as the floor and the Marginal Standing Facility and Bank Rate at 6.25% as the ceiling. Floating-rate retail loans linked to an external benchmark must reset at least every three months, so borrowers feel a change quickly: on a Rs 50 lakh, 20-year home loan a move from 8.5% to 9.0% raises the EMI from Rs 43,391 to Rs 44,986, or stretches the loan from 240 to 268 months. FD rates move at each bank's discretion, and an FD you already hold keeps its rate until maturity."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=64116
  - https://rbi.org.in/
  - https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12825
  - https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11243
  - https://www.federalreserve.gov/monetarypolicy.htm
  - https://www.bankofengland.co.uk/monetary-policy
notAdvice: true
---

## In short

- The **RBI** is India's central bank. It runs monetary policy, issues currency, supervises banks and NBFCs, manages foreign exchange and regulates payment systems.
- Its main policy tool is the **repo rate**. On **4 December 2026** the Monetary Policy Committee **raised it by 50 basis points to 6.00%** and kept a stance of "calibrated tightening".
- Around the repo rate sits a **corridor**: the **Standing Deposit Facility (SDF) at 5.75%** is the floor, and the **Marginal Standing Facility (MSF) at 6.25%** is the ceiling. The Bank Rate is also 6.25%.
- Floating-rate retail loans linked to an external benchmark **reset at least every three months**, so a repo change reaches your EMI fast.
- **FD rates** move at each bank's discretion and more slowly. An FD you already hold **keeps its rate until maturity**.

This post rewrites our older explainers on the RBI's role and on the repo corridor, with the rates from the December 2026 policy statement, checked on 11 December 2026.

## Glossary

| Term | Plain meaning |
| --- | --- |
| Repo rate | The rate at which the RBI lends overnight money to banks against government securities. |
| SDF | Standing Deposit Facility. The rate the RBI pays banks that park spare money with it. The floor of the corridor. |
| MSF | Marginal Standing Facility. The penalty rate at which banks can borrow overnight from the RBI in an emergency. The ceiling. |
| MPC | Monetary Policy Committee. Six members, three from the RBI and three appointed by the government, who vote on the repo rate. |
| Basis point | One hundredth of a percentage point. 50 basis points is 0.50%. |
| EBLR | External benchmark lending rate. A loan rate tied to an outside benchmark, usually the repo rate, plus a fixed spread. |
| Transmission | How far and how fast a repo change reaches the rates you pay and earn. |
| CRAR | Capital to risk-weighted assets ratio. How much of its own capital a bank holds against its loans. |

## What the RBI actually does

| Job | What it means for you |
| --- | --- |
| Monetary policy | Sets the repo rate to keep inflation near the target the government sets (4% CPI inflation, with a 2% to 6% band, since 2016) |
| Currency | Issues banknotes; the government issues coins |
| Banker to the government | Manages government borrowing, which sets the yields on government bonds and T-bills |
| Bank and NBFC regulator | Licenses and supervises lenders. Indian banks must hold a CRAR of at least 9%, above the 8% Basel III floor |
| Foreign exchange | Manages reserves and runs FEMA rules such as the Liberalised Remittance Scheme |
| Payments | Regulates payment systems and runs NEFT and RTGS |

The RBI does **not** regulate stock markets (SEBI does), insurance (IRDAI) or pensions (PFRDA). It also does not set your FD rate or your loan spread. Banks do that, inside RBI rules.

## The corridor: floor, policy rate and ceiling

```mermaid
flowchart TD
    A["MSF and Bank Rate 6.25% (ceiling)"] --> B["Policy repo rate 6.00%"]
    B --> C["SDF 5.75% (floor)"]
```

The corridor works by simple choice:

- A bank with spare cash will not lend it to another bank overnight for less than **5.75%**, because the RBI pays that at the SDF.
- A bank short of cash will not pay much more than **6.25%**, because it can borrow from the RBI at the MSF against securities.

So the overnight market rate, the **weighted average call rate**, stays near the repo rate. Within the band the RBI adds or removes money through repo and reverse repo auctions. If the system is short of money, rates sit near the ceiling; if it has too much, they sit near the floor.

## How a repo change reaches your loan

Since 1 October 2019 new floating-rate retail loans from banks must use an external benchmark, which in practice is usually the repo rate. Your rate is the benchmark plus a spread fixed at sanction, and it must **reset at least once every three months**. Older loans linked to MCLR or base rate move more slowly.

### Worked example: the December 2026 hike

A Rs 50 lakh home loan for 20 years at 8.50%, repo-linked. After a 50-basis-point repo increase the rate becomes 9.00%.

| What changes | At 8.50% | At 9.00% |
| --- | --- | --- |
| EMI if the tenure stays 240 months | Rs 43,391 | Rs 44,986 (Rs 1,595 more a month) |
| Tenure if the EMI stays Rs 43,391 | 240 months | 268 months (28 months longer) |

Banks often stretch the tenure by default because the EMI looks unchanged. Over the life of the loan that costs far more than the small EMI rise. Ask your lender to raise the EMI instead, or prepay. See our [home loan EMI and prepayment guide](../../loans/home-loans/home-loan-emi-prepayment-india.md) and the [loans pillar](../../loans/repayment-recovery/loans-india-complete-guide.md).

## How a repo change reaches your FD

Deposit rates move more slowly and less fully:

- Each bank sets its own FD card rates, based on how much it needs deposits and what rivals pay.
- An FD you already hold **keeps its rate until it matures**. Only new FDs and renewals get the new rate.
- Savings account rates often do not move at all.

So when the repo rate starts to rise, short FDs let you re-price sooner. When it starts to fall, locking a longer FD keeps today's rate. Nobody knows the next move, so a **ladder** of FDs maturing at spaced dates is the honest answer. See our [FD and DICGC guide](../savings-accounts/bank-accounts-fixed-deposits-dicgc-india.md).

> [!NOTE]
> **Read the policy statement, not the headline**
>
> The RBI posts each MPC resolution on rbi.org.in with the exact rates and the date they take effect. News headlines often quote expected moves before the meeting ends.

## The RBI and crypto: what the record says

The RBI regulates banks and payments, not crypto tokens. Its record, in order:

1. **6 April 2018:** a circular told regulated entities such as banks not to deal in or provide services for virtual currencies.
2. **4 March 2020:** the Supreme Court set that circular aside in *Internet and Mobile Association of India v. RBI*.
3. **31 May 2021:** the RBI told banks not to cite the 2018 circular, but to keep doing customer due diligence under KYC and anti-money-laundering rules.

Holding crypto is not banned, but it is not a regulated deposit or a protected product either. A bank may still ask where money for an exchange comes from. Tax on crypto belongs to our Tax hub.

## India compared with the US and UK

| Topic | India (RBI) | United States (Federal Reserve) | United Kingdom (Bank of England) |
| --- | --- | --- | --- |
| Who decides | Six-member MPC | Federal Open Market Committee | Nine-member Monetary Policy Committee |
| Main rate | Repo rate with an SDF floor and MSF ceiling | A target range for the federal funds rate | Bank Rate, paid on reserves |
| Retail loan link | Repo-linked loans reset at least every 3 months | Many mortgages are fixed for 30 years | Tracker mortgages move with Bank Rate; many fix for 2 to 5 years |
| Deposit rates | Set by banks; existing FDs fixed until maturity | Set by banks; CDs fixed until maturity | Set by banks; fixed-rate bonds fixed until maturity |

Indian floating-rate borrowers feel policy changes faster than most US homeowners, who often hold long fixed-rate mortgages.

## What changed from the old posts

- Rewrote our explainers on the RBI's role and on the repo corridor into one post. The old articles left out current rates; this post uses the 4 December 2026 MPC decision (repo 6.00%, SDF 5.75%, MSF and Bank Rate 6.25%).
- Added a worked EMI and tenure example and the three-month reset rule for external benchmark loans.
- Merged the facts from our older article on the RBI's stance on crypto (2018 circular, 2020 Supreme Court judgment, 2021 clarification). The tax side stays with the Tax hub.
