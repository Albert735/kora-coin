# Kora Coin

A mobile wallet for Ghana. Hold, convert, send and receive **Ghana cedis (GH₵)**, **Tether (USDT)** and **Bitcoin (BTC)**. Money comes in and goes out through Mobile Money (MTN MoMo, Telecel Cash, AT Money).

> **Demo / MVP.** Everything uses test funds. Balances, rates, KYC, Mobile Money and transaction hashes are mocked. No real money moves and nothing touches a blockchain.

<p>
  <img src="docs/screenshots/welcome.jpg" width="200" alt="Welcome screen" />
  <img src="docs/screenshots/home.jpg" width="200" alt="Home with balance card and quick actions" />
  <img src="docs/screenshots/markets.jpg" width="200" alt="Markets with USDT and BTC rates" />
  <img src="docs/screenshots/bitcoin.jpg" width="200" alt="Bitcoin details with price chart" />
</p>

## Try it on your phone

You don't need to install any developer tools, only the free **Expo Go** app.

1. Install **Expo Go**:
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iPhone: [App Store](https://apps.apple.com/app/expo-go/id982107779)
2. Open the demo link Albert shared, or scan its QR code:
   - **Android:** scan with the scanner inside Expo Go.
   - **iPhone:** scan with the normal Camera app, then tap the banner to open the link in Expo Go.
3. Wait for the app to load. The first time can take a minute.
4. Log in: tap **I already have an account**, enter any number (for example `24 123 4567`), then the code **111111**.

If the link doesn't open, make sure Expo Go is up to date and ask Albert for a fresh link.

## What it does

| Area | What you can do |
|---|---|
| **Onboarding** | Welcome, phone number + OTP, create PIN, Face ID, Ghana Card KYC (ID photo and selfie), KYC status |
| **Home** | Total balance in USDT or GH₵, holdings for each asset, today's change, quick actions, recent activity |
| **Assets** | A details page for each asset, with balance, today's change, price chart, fees and its own activity |
| **Send** | To a Kora Coin user (instant, free) or to a Mobile Money wallet (1% fee). The recipient's verified name is shown before you pay, and every send is confirmed with your PIN |
| **Receive** | QR code, phone number and @username |
| **Scan** | Scan a Kora Coin QR to pay |
| **Convert** | GH₵ ⇄ USDT ⇄ BTC, with an indicative rate, the fee and a refresh countdown |
| **Add money / Cash out** | From and to a Mobile Money wallet in your own name |
| **Markets** | USDT/GH₵, BTC/USD and BTC/GH₵ with 1D, 1W, 1M and 1Y charts, plus price alerts |
| **Activity** | Filter by type and asset; transaction details and receipts |
| **Profile** | Personal info, security (app lock, change PIN, biometrics), limits, notifications, appearance (system, light, dark), help and FAQs |
| **System states** | Loading skeletons, offline banner, error states |

### Why there's a cedi wallet

MoMo is where people keep their cedis. The cedi wallet is the stop between MoMo and USDT/BTC:

- you can convert whenever you want, without approving each payment in MoMo
- cedi transfers to any Kora user are free, whatever their network
- cedis from selling USDT have somewhere to land
- you can cash out to your own MoMo at any time

The app explains this on Home (a one-time tip), on the Ghana Cedi page, on the Add money screen and in the FAQ.

## Rates

Rates are **indicative** and stored in one place: `MOCK_RATES` in `src/data/mock/wallet.ts`. They're a snapshot of real market levels on **15 December 2026**:

| Pair | Price | 24h |
|---|---|---|
| USDT / GH₵ | GH₵ 12.10 | +1.13% |
| BTC / USD | ≈ $45,700 | −5.5% |
| BTC / GH₵ | GH₵ 553,000 | −5.5% |

USDT is set a little above the Bank of Ghana dollar midrate (GH₵ 11.97), roughly where banks were selling dollars (GH₵ 12.05–12.35). BTC/USD comes from BTC/GH₵ divided by the USDT rate. Change those two numbers and every screen follows: balances, markets, charts, convert and notifications.

Live prices aren't wired up yet. The plan is the CoinGecko free API with these values as the fallback.

## Tech stack

- **Expo SDK 58**, React Native 0.88, React 19, TypeScript
- **Expo Router** for file-based navigation (`src/app/`) with typed routes
- **NativeWind v4** (Tailwind 3.4), with design tokens in `src/theme/`
- **Reanimated 4** for motion, **react-native-svg** for charts and icons
- **expo-blur** and masked-view for the blur behind the tab bar and headers
- **AsyncStorage** for wallet state, settings, alerts and notifications, so a send or conversion really changes your balance and history
- **expo-camera** (QR scanning), **react-native-qrcode-svg**, **expo-local-authentication**, **expo-image-picker**
- **Inter** font family

## Run it on your laptop

This works on Windows, macOS and Linux. You'll install the code on your laptop, then open the app in your browser or on your phone.

### 1. Install the tools (one time)

- **Node.js 22 or newer:** download the LTS version from [nodejs.org](https://nodejs.org) and install it.
- **Git:** download from [git-scm.com](https://git-scm.com/downloads). On a Mac, running `git --version` in Terminal offers to install it.
- **Expo Go** on your phone (optional): see [Try it on your phone](#try-it-on-your-phone).

To check they installed, open a terminal (Terminal on Mac, PowerShell on Windows) and run:

```bash
node -v    # should print v22 or higher
git --version
```

### 2. Download the project

```bash
git clone https://github.com/Albert735/kora-coin.git
cd kora-coin
```

No Git? On the [GitHub page](https://github.com/Albert735/kora-coin), click **Code → Download ZIP**, unzip it, and open a terminal in that folder.

### 3. Install and start

```bash
npm install     # first time only, takes a few minutes
npm start
```

A QR code and a menu appear in the terminal. Then:

- press **w** to open the app in your **browser**, or
- scan the QR code with **Expo Go** (Android) or the **Camera** app (iPhone). Your phone and laptop must be on the same Wi-Fi.

To stop it, press **Ctrl + C** in the terminal. To run it again later, `cd kora-coin` and then `npm start`.

### If something goes wrong

| Problem | Fix |
|---|---|
| `npm: command not found` / `node is not recognized` | Node isn't installed, or you need to close and reopen the terminal after installing |
| Errors during `npm install` | Check `node -v` shows 22+, then delete the `node_modules` folder and run `npm install` again |
| `Missing script: "dev"` | Use `npm start`; there's no `dev` script |
| Phone can't connect | Put both on the same Wi-Fi, or run `npx expo start --tunnel` |
| Permission errors from npm (Mac) | `sudo chown -R $(whoami) ~/.npm` |

### Native builds (developers)

Biometrics, the camera and the blur work best in a native build:

```bash
npm run ios        # expo run:ios (needs Xcode)
npm run android    # expo run:android (needs Android Studio)
```

After the first build, `npm start` is enough. Rebuild only after adding a native package or changing `app.json`.

### Demo login

On the Welcome screen, tap **I already have an account**. Enter any Ghanaian number (for example `24 123 4567`), then the code **111111**.

To test failures: a Mobile Money number ending in **0000** shows "No wallet found".

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server |
| `npm run ios` / `npm run android` | Build and run the native app |
| `npm run web` | Run in the browser |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run lint` | ESLint |

## Project structure

```
src/
├── app/           Screens and routes (Expo Router). Thin; they arrange components
│   ├── (tabs)/    Home, Markets, Scan, Activity, Profile
│   └── …          send/, convert/, add-money/, cash-out/, asset/, markets/, settings/ …
├── components/    Shared UI: ui/, wallet/, charts/, motion/, layout/, navigation/, feedback/
├── features/      UI for one area: home, asset, cedi, send, convert, markets, money …
├── data/mock/     Test data: balances, rates, contacts, Mobile Money, markets
├── store/         Providers: wallet, session, settings, alerts, notifications
├── hooks/         useWallet and friends
├── services/      Avatars, biometrics, secure storage
├── theme/         Colors and design tokens
├── types/         Shared types
└── utils/         Formatting and calculations
```

For the full map and naming rules, see [`STRUCTURE.md`](STRUCTURE.md).

## Design

The look is "objects emerging from darkness": a black stage (porcelain in light mode), off-black cards with hairline borders, Inter Light for big numbers, and one accent, **signal orange `#FF5102`**, used only for main buttons, links and small markers. The UX Pilot screen designs are in `designs/`. See `PROJECT.md` for the full design direction.

App icons are generated from `assets/brand/kora-mark.svg` with `scripts/make-icons.py`.

## Roadmap

- [ ] Live prices (CoinGecko) with the mock as fallback
- [ ] EAS builds for testers
- [ ] Testnet wallets (ethers.js / viem)
- [ ] Backend for accounts and the transaction log (Supabase or Firebase)
- [ ] Real Mobile Money, custody and KYC partners, only after licensing

## Regulation

A real launch in Ghana needs a registered company licensed under the **Virtual Asset Service Providers Act, 2025 (Act 1154)**, supervised by the Bank of Ghana and the SEC. It also needs AML/KYC under Act 1044 and Travel Rule compliance. The demo already shows KYC, fees before every confirmation and identity-check notices for that reason. This is general information, not legal advice.

## Docs

- [`PROJECT.md`](PROJECT.md): product brief, scope, safety rules, design direction
- [`STRUCTURE.md`](STRUCTURE.md): folders and conventions
- [`CREDITS.md`](CREDITS.md): third-party logos and avatars, and their licences

## Author

Built by **Albert Quaye** ([@Albert735](https://github.com/Albert735)) for a client demo.
