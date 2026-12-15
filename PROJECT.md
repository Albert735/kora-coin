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
Screen content and flows: `designs/uxpilot-export-2026-12-12.pdf`. Visual style: "objects emerging from darkness" (cinematic, calm, scientific). Tokens live in `src/theme/`.

Modes: light and dark. The app follows the phone's setting; Profile → Appearance lets the user pick System, Light or Dark (saved on the device).

Colors:
- Dark: stage black #000000 background, off-black #0F1012 cards, #1A1A1A pills and chips, white hairlines at 8–18%
- Light: porcelain #F2F2F4 background, white cards, ink #0F1012 text
- Signal orange #FF5102, used sparingly: the main button, links (with a small arrow capsule), PIN dots, focus outlines and tiny square markers. Not for amounts or large areas
- Selected chips and tabs are porcelain on black (inverted), not orange
- Text: porcelain #F2F2F4, secondary #8A8A8C, faint #5A5A5C (dark mode)
- Status: success #30C77B, warning #F5A524, error #FF453A
- Asset logos: real Bitcoin and Tether logos (CC0, cryptocurrency-icons) and the Ghana flag for GH₵ (flag-icons, MIT), round. Credits in `CREDITS.md`. Brand colors still used for charts: USDT #26A17B, BTC #F7931A

Type: Inter only. Large titles and amounts in Light (300) with tight tracking; text in Regular; Medium only for names and labels. Hierarchy comes from size and color, not bold.

Patterns:
- Flat backgrounds, cards separated by hairlines. The one exception is the balance card: a dark graphite gradient with a silver glow in the bottom-right corner, white text, the same in light and dark mode. A second look (copper → grey → steel-blue "mesh") is kept; switch with `BALANCE_CARD_STYLE` in `src/theme/colors.js`
- Tab screen header: tiny orange square + small grey line, then a large light title
- Arrow link: outlined arrow capsule + orange text ("→ See all")
- Ticket cards with dashed divider and notches (balance, review, receipt)
- Primary button: solid orange pill, white text; secondary: quiet grey pill with hairline
- Floating pill tab bar: each tab is an icon in a circle; the active tab grows into a pill with a soft orange wash, orange outline and its label
- Welcome: two tilted plates floating on black with an orange mark, then "Kora Coin" low on the screen in orange with a short promise

Design fixes applied in code: the UX Pilot export says "Sika", "USDC", "SK-" references and "AirtelTigo". The app uses "Kora Coin", "USDT", "KC-" references and "AT Money".

Performance: many users have low-end Android phones and weak connections. Flat colors. The one blur is the zone behind the tab bar (content blurs and fades before going under it): real blur on iOS and web, a colour fade only on Android. Include loading, offline and error states.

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
- Add money and Cash out only work with a Mobile Money wallet registered in your own name (checked against your verified name). To pay someone else's wallet, use Send → Mobile Money.

## 6. Navigation
Bottom tabs: Home, Markets, Scan, Activity, Profile, in a floating pill bar (the active tab becomes an orange-outlined pill with its label). Native-style stacks, bottom sheets and modals.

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
- Done: Expo project (SDK 58, Expo Router, NativeWind), folder structure (`STRUCTURE.md`), light and dark themes, base components, mock data, tab bar, Home screen, onboarding (Welcome, phone, OTP, PIN, name, Ghana Card, selfie, verification status, Log In path, Reset demo), wallet store (balances and history saved on the phone), Send flow (Kora Coin or Mobile Money, safe recipient search, MoMo network detection and name check, amount with asset switch and fee, review with first-time warning and note, PIN sheet, success receipt with share), Receive (QR code, copy username/number, request an amount, share), Activity tab (filters, grouped by day) with transaction details (receipt, share, send again), Scan tab (camera permission states, reads Kora Coin pay codes and opens Send with the amount filled in; demo sample code), Add money (own MoMo wallet with name check, keep as cedis free or turn into USDT with 1% fee, quick amounts, GH₵ 5–10,000 limits, approve-on-phone prompt with countdown, cancel, receipt), Cash out (own MoMo wallet only, from cedis or USDT, 1% fee, review, PIN, receipt), Convert (any pair of GH₵/USDT/BTC, live indicative rate refreshing every 30s, swap, Max, 0.5% fee, preview with rate held 15s, receipt), Markets tab (USDT/GH₵, BTC/USD, BTC/GH₵ with 24h sparklines; details with 1D/1W/1M/1Y chart you can scrub, high/low, price alerts saved on the phone, Convert shortcut).
Profile and settings (personal information with editable email and copyable username, limits with today/month usage, security with app lock + Face ID/fingerprint + PIN needed to turn the lock off, change PIN, notification and display choices incl. hide balances, help with FAQs, contact and report a scam), app lock screen (on open and after a minute away; 5 wrong PINs → 30s wait).
Notifications inbox from the Home bell (money from the transaction history, price, security and account messages; filters; grouped by day; unread dots; mark all read; respects the notification switches; PIN/email/app-lock/alert changes post a notice), offline handling (banner on every screen, money actions disabled while offline, Markets shows last saved rates), loading skeletons on Markets with Refresh, error state for a missing rate.
Asset details for GH₵, USDT and BTC (tap an asset on Home: balance counting up, round actions, price chart with ranges and scrubbing, about card with facts and a Bitcoin caution, the asset's own history), motion everywhere (number pop-ins when typing amounts and codes, shake + error buzz on wrong PIN/code/amount, titles revealed letter by letter or word by word, staggered cards, charts drawing in, balance count-up, springy success badge with ripples, button squish, keypad taps; all off when Reduce Motion is on).
Face ID / fingerprint offer after the PIN in sign-up (skipped on phones without it), balance card switch between USDT and GH₵ totals (saved), "Good morning/afternoon/evening" greeting, app icon + Android adaptive/monochrome icons + splash + favicon (orange wallet on black: two cards sticking out of the top, stitched body, side strap with a white button; source `assets/brand/kora-mark.svg`, regenerate with `scripts/make-icons.py`), screens cross-fade between tabs, smooth tab-bar pill animation, blur/fade where content scrolls under the status bar, tab bar and footer buttons. App follows the phone's light/dark setting (`userInterfaceStyle: automatic`).
- Avatars: every new account gets a random generated face (Notionists style, drawn on the phone, warm backgrounds); Personal information → Change picture to pick another face, shuffle, or use a photo (saved in the app's documents folder). Shown on Home, Profile, the lock screen.
- Cedi wallet kept on purpose and explained in the app: it is the stop between Mobile Money and USDT/BTC (convert without a MoMo approval each time, free cedi transfers to any Kora user on any network, somewhere for cedis from selling USDT to land, cash out to own MoMo). Shown as a one-time Home tip, a "Why a cedi wallet?" sheet, a "How your cedi wallet works" card on the Ghana Cedi page, a hint on Add money, and an FAQ.
- Rates updated to real market levels of 15 Dec 2026 (USDT GH₵ 12.10, BTC ≈ $45,700 / GH₵ 553,000); single source is MOCK_RATES in src/data/mock/wallet.ts. README rewritten with screenshots in docs/screenshots.
- Next: EAS build for the client (TestFlight + Android APK) and a short demo script.

## 10. What I want from you next
1. Set up this project folder with this note as `PROJECT.md`.
2. Scaffold the Expo project (Expo Router, TypeScript) with the design tokens, theme and a mock data layer.
3. Create a `/designs` folder where I'll put the UX Pilot exports. Build screens from them in the order above, starting with Home.
4. Always give complete files, not diffs.
