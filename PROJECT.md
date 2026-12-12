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
- No "Demo mode" badges on screens (removed at the client's request). `DemoModeBanner` is still in `src/components/feedback` if it's needed again.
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
Screen content and flows: `designs/uxpilot-export-2026-12-12.pdf`. Visual style: the reference video (dark wallet with electric lime). Tokens live in `src/theme/`.

Modes: light and dark. The app follows the phone's setting; Profile → Appearance lets the user pick System, Light or Dark (saved on the device). Light mode uses an off-white background (#F4F5F0), white cards, a pale lime glow and deep green (#4E7A00) for lime-coloured text.

Dark look: near-black screens with a soft olive glow at the top, dark rounded cards with thin outlines, electric lime for actions, selection and positive amounts. Calm, premium, easy to read.

Colors:
- Background #0D0E0A, cards #181A14, tiles and chips #22251C, icon circles #1F211B, outlines white at 7–14%
- Lime #C8FF2E: active chip, links ("See all"), positive amounts, selected row outline, active tab outline
- Olive #2C3612: active tab pill, centre of the glowing button
- Text #F5F6F0, secondary #9A9D92, faint #62655C
- Status: Completed #3DDC97, Pending #F5A524, Failed #FF5A5F; warning notice box #2A2119
- Asset colors (icons only): GH₵ gold, USDT #26A17B, BTC #F7931A

Type: Inter for text. Barlow Condensed ExtraBold for the big uppercase screen word ("MONEY", "ACTIVITY") under a small grey line ("Akwaaba Kofi, here's your"). Barlow Condensed SemiBold for amounts and the number pad.

Patterns:
- Screen header: small grey line + huge condensed uppercase word, round icon button on the right
- 2 × 2 action tiles (icon circle, title, hint)
- Ticket cards: dashed divider with half-circle notches (balance card, review, receipt)
- Primary button: solid lime pill with dark text (no gradient); secondary is a dark outlined pill
- Filter chips: lime when selected
- Selected list row: lime outline and lime radio
- Floating tab bar: icons in dark circles; the active tab becomes an olive pill with a lime outline and its label
- Success: check in a glowing ring, then a receipt ticket

Design fixes applied in code: the UX Pilot export says "Sika", "USDC", "SK-" references and "AirtelTigo". The app uses "Kora Coin", "USDT", "KC-" references and "AT Money".

Performance: many users have low-end Android phones and weak connections. Gradients are light (one per screen plus the button). Include loading, offline and error states.

## 5b. Sending safely (built into the Send flow)
Two destinations on the Send screen:
- **Kora Coin user**: instant and free; USDT, GH₵ or BTC.
- **Mobile Money** (MTN MoMo, Telecel Cash, AT Money): the wallet receives cedis. USDT is converted at the indicative rate; a 1% fee (min GH₵ 1) is added on top. BTC can't be sent to MoMo.

Anti-impersonation and privacy rules:
- The phone number (OTP-checked) and Ghana Card are the identity; the @username is only a shortcut.
- Before sending, the app always shows the **verified legal name** with a ✓ and a masked number (+233 20 ••• 0142), never a nickname.
- Partial search ("ama") only looks in your own contacts. Anyone else needs their **full** phone number or **exact** @username, so users can't be browsed.
- Usernames can't contain reserved words (kora, support, admin, official, help, staff, security). Searching one shows a "staff never ask for money" warning.
- Mobile Money: the network is detected from the number prefix (editable), and you can only continue after the network's **name check** shows the registered name. Numbers ending 0000 show "No wallet found" in the demo.
- First time sending to someone: a warning to confirm the name and number with them, plus a scam prompt.
- Every send is confirmed with the PIN.

## 6. Navigation
Bottom tabs: Home, Markets, Scan, Activity, Profile, in a floating dark pill bar (active tab shows its label). Native-style stacks, bottom sheets and modals.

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
- Done: Expo project (SDK 58, Expo Router, NativeWind), folder structure (`STRUCTURE.md`), light and dark themes, base components, mock data, tab bar, Home screen, onboarding (Welcome, phone, OTP, PIN, name, Ghana Card, selfie, verification status, Log In path, Reset demo), wallet store (balances and history saved on the phone), Send flow (Kora Coin or Mobile Money, safe recipient search, MoMo network detection and name check, amount with asset switch and fee, review with first-time warning and note, PIN sheet, success receipt with share).
- Next: Receive (QR and number), then Activity list and transaction details.

## 10. What I want from you next
1. Set up this project folder with this note as `PROJECT.md`.
2. Scaffold the Expo project (Expo Router, TypeScript) with the design tokens, theme and a mock data layer.
3. Create a `/designs` folder where I'll put the UX Pilot exports. Build screens from them in the order above, starting with Home.
4. Always give complete files, not diffs.
