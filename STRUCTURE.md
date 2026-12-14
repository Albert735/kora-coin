# Kora Coin: folder structure and naming rules

Read this before adding a file. If you're not sure where something goes, the answer is in the table at the bottom.

## The folders

```
kora-coin/
├── scripts/            make-icons.py (app icon, Android icons, splash, favicon from the wallet mark)
├── assets/                 Images, icons and fonts bundled into the app
│   ├── images/
│   ├── icons/
│   └── fonts/
├── designs/                UX Pilot exports (screen images). Reference only, not used by the app
├── src/
│   ├── app/                SCREENS. Every file here is a page you can navigate to
│   │   ├── _layout.tsx     Root layout (wraps every screen)
│   │   ├── index.tsx       First screen the app opens
│   │   ├── (onboarding)/   welcome → phone → verify-code → create-pin → confirm-pin → face-id →
│   │   │                   your-details → ghana-card → selfie → verification-status
│   │   ├── (tabs)/         Bottom tabs: Home, Markets, Scan, Activity, Profile
│   │   ├── send/           index (pick recipient) → amount → review (+ PIN sheet) → success
│   │   ├── receive.tsx     Receive: your QR code, details, request an amount
│   │   ├── convert/        index (pick assets, amount, live rate) → preview (rate held 15s) → done
│   │   ├── asset/          [code].tsx: asset details (balance, actions, chart, about, history)
│   │   ├── markets/        [pair].tsx: rate details with chart, high/low, price alert
│   │   ├── notifications.tsx  Notifications inbox (from the Home bell)
│   │   ├── settings/       Profile pages: personal-information, limits, security, change-pin, preferences, help
│   │   ├── add-money/      index (your MoMo wallet) → amount → approve (MoMo prompt, receipt)
│   │   ├── cash-out/       index (your MoMo wallet) → amount → review (+ PIN) → done
│   │   └── transaction/    [id].tsx: transaction details and receipt (screen 44)
│   │
│   ├── components/         REUSABLE pieces used on many screens
│   │   ├── ui/             Basic building blocks: AppText, AppButton, Card, Chip, TextField, TicketDivider, IconButton...
│   │   ├── layout/         Page structure: ScreenContainer, ScreenHeader, TopBar, SectionHeader, StepTitle,
│   │                       EdgeBlur (blur + fade where scrolling content leaves the screen, top and bottom)
│   │   ├── feedback/       Messages and states: OfflineBanner (on every screen), NoticeBox, EmptyState, ErrorState, ComingSoon...
│   │   ├── navigation/     BottomTabBar, TabButton (animated pill)
│   │   ├── motion/         Animations: Appear, PopIn, PopDigits (number pop-ins), RevealText, Shake/useShake,
│   │   │                   useCountUp, haptic. All respect the phone's Reduce Motion setting
│   │   ├── charts/         Sparkline (small trend line), LineChart (big chart you can scrub)
│   │   └── wallet/         Money pieces used in many places: AssetIcon, TransactionRow, TransactionReceipt, PhoneNumberField,
│   │                       ConfirmPinSheet
│   │
│   ├── features/           Pieces that belong to ONE part of the app
│   │   ├── home/           HomeHeader, BalanceCard, ActionTiles, AssetList, RecentTransactions
│   │   ├── markets/        PairRow, PairRowSkeleton, RangeChips, AlertRow, AddAlertSheet, useRatesStatus
│   │   ├── send/           KoraRecipientPicker, MomoRecipientForm, AmountDisplay,
│   │   │                   FirstTimeWarning, searchKoraUsers (search rules), sendRecipient (route params)...
│   │   ├── receive/        QrCard, CopyRow, RequestAmount
│   │   ├── scan/           ScanFrame, CameraPermissionCard, resolveScan (what a scanned code means)
│   │   ├── convert/        ConvertCard, AssetPickerSheet, SwapButton, RateLine, useLiveRate (30s refresh)
│   │   ├── money/          WalletPill, QuickAmounts, MomoPrompt, OwnWalletNotice (own-name rule)
│   │   ├── activity/       ActivityFilterChips, TransactionGroupCard, activityFilters (filter + group by day)
│   │   ├── profile/        ProfileSummaryCard, SettingsGroup, SettingsRow, LimitMeter, FaqItem, limits, faqs
│   │   ├── cedi/           CediFlow (MoMo ⇄ cedi wallet ⇄ USDT/BTC), CediExplainerSheet, CediTipCard
│   │   ├── asset/          AssetBalance, AssetActions, AssetPriceCard, AboutAsset
│   │   ├── notifications/  NotificationRow, groupNotifications (filters + Today/Yesterday)
│   │   ├── lock/           AppLock (when to lock), LockScreen (PIN / Face ID unlock)
│   │   └── onboarding/     OnboardingHeader, StepTitle, PhoneNumberField, SelfieCapture...
│   │
│   ├── theme/              Colors (light + dark), fonts, spacing, ThemeProvider / useTheme
│   ├── data/mock/          Fake data: balances, contacts, transactions (test funds only)
│   ├── services/           Talking to the outside world: secureStorage (PIN), biometrics (Face ID / fingerprint), avatar (generated faces, photo picking), later the rates API
│   ├── store/              App-wide state: SessionProvider (onboarding, name, phone, PIN),
│   │                       WalletProvider (balances, transactions, send, convert),
│   │                       AlertsProvider (price alerts), SettingsProvider (security, notifications, display),
│   │                       NotificationsProvider (security/price/account messages + what's been read)
│   ├── hooks/              Reusable logic: useWallet, useNotifications, useIsOnline, useBiometricLabel...
│   ├── utils/              Small helper functions: formatCurrency, formatRate, formatPrice, fees, payLink (QR contents), receipt (share text), cn...
│   └── types/              TypeScript types shared across the app
│
├── PROJECT.md              The product brief
├── STRUCTURE.md            This file
└── tailwind.config.js      NativeWind setup (reads colors from src/theme)
```

## The three rules

1. **Screens are thin.** A file in `src/app/` only arranges components. Buttons, cards and lists live in `components/` or `features/` so they can be reused or swapped out.
2. **Used on many screens → `components/`. Used in one area → `features/<area>/`.** If a feature component starts being used elsewhere, move it to `components/`.
3. **One component per file.** The file name is the component name.

## Naming

| What | Style | Example |
|---|---|---|
| Component files | PascalCase | `BalanceCard.tsx`, `AppButton.tsx` |
| Screen (route) files and folders | kebab-case (they become URLs) | `add-money/`, `enter-amount.tsx` |
| Route groups (don't appear in URLs) | (lowercase) | `(tabs)/`, `(onboarding)/` |
| Other folders | lowercase, kebab-case | `data/mock/`, `features/home/` |
| Hooks | camelCase starting with `use` | `useWallet.ts` |
| Utils and services | camelCase verb or noun | `formatCurrency.ts`, `ratesService.ts` |
| Types | PascalCase names in a camelCase file | `type AssetCode` in `types/wallet.ts` |
| Constants | UPPER_SNAKE_CASE | `DEMO_MODE`, `QUOTE_REFRESH_SECONDS` |

Names say what the thing is, in plain words: `RecentTransactions`, not `RTList`; `formatCedis`, not `fmt`.

## Imports

Use the `@/` shortcut for anything in `src/`, and import from a folder's `index.ts`:

```tsx
import { AppButton, AppText, Card } from "@/components/ui";
import { ScreenContainer } from "@/components/layout";
import { colors } from "@/theme";
```

Every components folder has an `index.ts` that lists what it exports. Add new components to it.

## Styling

- Style with NativeWind classes (`className="bg-surface rounded-card p-4"`), not `StyleSheet`.
- Use the named colors from `src/theme/colors.js` (`bg-background`, `bg-card`, `bg-card-raised`, `bg-signal`, `bg-inverse`, `text-text-secondary`, `border-border`), never raw hex codes in screens.
- Use `<AppText variant tone weight>` for all text. Weights are `light`, `regular`, `medium` (no bold). Don't put `font-*` in className: each Inter weight is its own font file, so AppText picks it with the `weight` prop.
- Use `<AppButton variant>` for buttons: `primary` (solid orange), `secondary` (dark outline), `ghost`.
- Tab screens start with `<ScreenHeader eyebrow title>` ("All your" / "Activity"). Text links use `<ArrowLink>`.
- Fonts are loaded in `src/app/_layout.tsx` from `src/theme/fonts.ts`.
- Light and dark mode: every color class reads a CSS variable that `ThemeProvider` switches, so the same `bg-card` works in both. Never hardcode a hex color.
- Where a class can't reach (icon colors, gradients), use `const { colors, gradients } = useTheme()`. Don't import palette colors directly.
- Anything in a `Modal` renders outside the themed tree: put `style={themeStyle}` (from `useTheme()`) on its root View, as `BottomSheet` does.
- Animations: use the pieces in `components/motion` (Appear, PopIn, Shake…). Never put `className` on a Reanimated `Animated.View`: on iOS/Android the animated style wipes the classes (margins vanish). Put the classes on a plain `View` around it.
- Orange is a signal, not a theme: `tone="accent"` / `bg-signal` only for links, the main button, markers, PIN dots and focus. Selected chips use `bg-inverse`.

## Where does it go?

| I'm adding... | Put it in |
|---|---|
| A new page | `src/app/<flow>/<page-name>.tsx` |
| A button style, input or card used everywhere | `src/components/ui/` |
| The Home balance card | `src/features/home/BalanceCard.tsx` |
| An empty, loading or error state | `src/components/feedback/` |
| A new color or font size | `src/theme/` and `tailwind.config.js` |
| Fake transactions | `src/data/mock/` |
| A function that calls CoinGecko | `src/services/` |
| A function that formats a number | `src/utils/` |
| A UX Pilot screen export | `designs/` |

## How the app decides what to show

`src/app/_layout.tsx` wraps the app in `ThemeProvider` and `SessionProvider`, then uses `Stack.Protected`:
- not onboarded → the `(onboarding)` screens, starting at `welcome`
- onboarded → the `(tabs)` screens

Finishing onboarding (or Log In) sets `isOnboarded`, and the app switches to Home by itself. Profile → Reset demo clears it and goes back to Welcome.

Screens that act automatically (for example when the last code digit is typed) must clear their input afterwards, so the action can't fire again when the screen re-renders.
