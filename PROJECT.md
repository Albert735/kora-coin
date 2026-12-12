# KORA COIN: PROJECT CONTEXT NOTE

## 1. Who and what
I'm Albert, a frontend and mobile developer. I'm building "Kora Coin", a demo/MVP multi-asset wallet app for Ghana. I'm making a prototype to show a client or stakeholder what the product would look like. I'm building it from my phone and laptop.

Working preferences:
- Give me complete file outputs, not partial diffs.
- Infer context from my code and keep replies short.
- Stack: React Native with Expo.

## 2. The product
Kora Coin lets Ghanaians hold, convert, send and receive three assets:
- GH₵ (Ghana Cedi)
- USDT (Tether), the main asset for everyday sending
- BTC (Bitcoin)

Core features:
- Instant transfers between Kora Coin users by phone number, username or QR code. These are internal ledger updates, not blockchain transfers, so they are instant and free.
- Convert between assets (GH₵ to USDT, USDT to BTC and so on) with a live rate, fee line and a refresh countdown.
- Markets: rate pairs USDT/GH₵, BTC/USD and BTC/GH₵, with charts (1D, 1W, 1M, 1Y) and price alerts.
- Add money and cash out through Mobile Money (MTN MoMo, Telecel Cash, AT Money), all simulated.
- Simulated KYC with the Ghana Card (ID photo and selfie).
- Activity history and transaction details with receipts.

The client wants users to be able to share virtual assets such as USDT and Bitcoin with someone in Ghana.

## 3. Demo scope (very important)
- Test funds only. No real money and no real blockchain transfers.
- Everything is mocked: balances, rates, KYC, payments, transaction hashes.
- Show a "Demo mode: Test funds only" notice in the app.
- Sending to external wallets and real on-chain withdrawals are OUT of the MVP. Show them as "coming soon" if they come up.
- All crypto rates are labelled "Indicative rates".

## 4. Regulatory context (why the app shows KYC and fees)
- Ghana's Virtual Asset Service Providers Act, 2025 (Act 1154) was signed by President Mahama on December 29, 2025.
- The Bank of Ghana and the SEC share supervision. Wallet providers (custodial and non-custodial) must register or get a licence.
- Individuals cannot provide virtual asset services. A real launch needs a registered company, a licence, AML/KYC under the Anti-Money Laundering Act, 2020 (Act 1044), and Travel Rule compliance.
- Regulators run a sandbox. The BoG and SEC also told providers not to run mass marketing unless authorised.
- Design implications: show KYC verification, full fee transparency before every confirmation, and a note on the Send screen: "Transfers may be subject to identity checks as required by Ghana law."
- This is general information, not legal advice. A real launch needs a Ghanaian fintech lawyer.

## 5. Design direction
Layouts and screen content: `designs/uxpilot-export-2026-12-12.pdf`. Visual style: light, flat, optimistic fintech (white canvas, pale sage surfaces, forest ink, lime actions). Tokens live in `src/theme/`.

Colors:
- Canvas white #FFFFFF; pale sage surfaces #ECEFEB (flat cards, icon discs); hairline dividers #E2E2E2
- Forest #163300: headings on dark cards, the balance card, reversed buttons, links on white
- Lime #9FE870: primary buttons, the Send action, highlights on forest. Never lime text on white
- Text: ink #0E0F0C (headings), charcoal #454745 (body), grey #868685 (hints, inactive)
- Mint #E2F6D5 for soft tints and text on forest
- Status (readable on white): success #2E7D32, warning #B26A00, error #C62828
- Asset colors (icons only): GH₵ gold, USDT #26A17B, BTC #F7931A

Type: Inter for all text (400/500/600/700). Barlow Condensed Black for big numbers (the balance) and short uppercase headline blocks (e.g. Welcome). Tighter tracking on titles.

Shape: pill buttons (52pt), 28pt card radius, 36pt for the balance card, 16pt inputs, round icon discs, 20pt screen margins. Cards are flat: no outlines, no glass, no gradients. The only shadow is on the floating tab bar.

Components: AppButton (primary, reversed, outline, ghost), TextField (default, focused, error), StatusChip, Skeleton, EmptyState, ErrorState, Card (sage, forest), IconButton, Avatar, BottomTabBar.

Design fixes applied in code: the UX Pilot export says "Sika", "USDC", "SK-" references and "AirtelTigo". The app uses "Kora Coin", "USDT", "KC-" references and "AT Money".

Performance: many users have low-end Android phones and weak connections. Include loading, offline and error states.

## 6. Navigation
Bottom tabs: Home, Markets, Scan (center, forest button with lime icon), Activity, Profile, in a floating white pill bar. Native-style stacks, bottom sheets and modals.

## 7. The 51 screens
Onboarding and auth (1-12): 1 Splash; 2 Welcome ("Your money. Your way."); 3 Phone number (+233); 4 OTP; 5 Create PIN; 6 Confirm PIN; 7 Face ID; 8 KYC personal details; 9 KYC Ghana Card number and photo; 10 KYC selfie; 11 KYC review and submit; 12 KYC status (pending, approved, rejected).

Home and assets (13-16): 13 Home (dark); 14 Home (light); 15 Asset details BTC (same template for USDT); 16 Asset details GH₵.

Markets (17-21): 17 Markets (dark); 18 Markets (light); 19 Rate details; 20 Rate alerts; 21 Add alert sheet.

Send (22-28): 22 Select asset sheet; 23 Select recipient; 24 Enter amount (dark); 25 Enter amount (light); 26 Confirm send; 27 Face ID/PIN confirmation; 28 Send success.

Receive and scan (29-31): 29 Receive (QR); 30 Scan QR; 31 Camera permission and invalid QR states.

Convert (32-35): 32 Convert; 33 Asset selector sheet; 34 Conversion preview; 35 Conversion success.

Money in and out (36-41): 36 Add money provider; 37 Add money amount and number; 38 Add money confirm and pending; 39 Cash out provider and amount; 40 Cash out confirm; 41 Cash out status (completed, failed).

Activity (42-44): 42 Activity list (filters: All, Sent, Received, Converted, Deposits; asset chips); 43 Empty state; 44 Transaction details.

Profile (45-49): 45 Profile; 46 Personal information; 47 Security; 48 Notifications and preferences (currency, appearance); 49 Help and support.

System states (50-51): 50 Offline and error; 51 Loading skeleton.

Home screen content (the style anchor, screen 13), top to bottom: greeting "Good morning, Albert." with avatar and notification icon; total balance GH₵ 24,850.00 with "+ GH₵ 1,250.00 (+5.3%) today" and a GH₵/USD toggle; quick actions (Send, Receive, Convert, Add Money); asset list (Ghana Cedi GH₵ 12,500.00; Tether 250 USDT ≈ GH₵ 3,750.00; Bitcoin 0.002 BTC ≈ GH₵ 8,600.00); 3 recent transactions; demo-mode note.

## 8. Planned technical build
- Expo with React Native and Expo Router (file-based navigation).
- Shared design tokens and a theme (dark, light, system), with reusable components: Button, Input, OTPInput, AmountInput, NumberPad, AssetRow, TransactionRow, StatusChip, SegmentedControl, BottomSheet, LineChart, Sparkline, QRContainer, empty/loading/error states.
- Mock data layer plus AsyncStorage, so a send or conversion actually changes balances and adds to the history.
- Live prices from the CoinGecko free API (with a mock fallback). USDT/GH₵ may need a computed rate, so mark all rates "Indicative".
- expo-camera for QR scanning and react-native-qrcode-svg for the receive QR.
- Charts via react-native-svg or Victory Native.
- Later (not now): testnet wallets with ethers.js/viem, Supabase or Firebase for accounts and a transaction log, real payment and custody partners after licensing.

## 9. Current status
- Decided: concept, scope, regulatory framing, design style, the 51-screen list.
- Done: Expo project (SDK 58, Expo Router, NativeWind), folder structure (`STRUCTURE.md`), design tokens, base components, mock data, tab bar, Home screen.
- Next: the other screens from the UX Pilot export, then a wallet store so sends and conversions change balances.

## 10. What I want from you next
1. Set up this project folder with this note as `PROJECT.md`.
2. Scaffold the Expo project (Expo Router, TypeScript) with the design tokens, theme and a mock data layer.
3. Create a `/designs` folder where I'll put the UX Pilot exports. Build screens from them in the order above, starting with Home.
4. Always give complete files, not diffs.
