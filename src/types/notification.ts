/** What a notification is about. Money, price and news can be switched off in Notifications and display. */
export type NotificationKind = "money" | "price" | "security" | "account" | "news";

/** Where tapping a notification goes. */
export type NotificationLink =
  | { pathname: "/transaction/[id]"; params: { id: string } }
  | { pathname: "/markets/[pair]"; params: { pair: string } }
  | { pathname: "/settings/security" | "/settings/personal-information" | "/markets" | "/send" };

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAt: Date;
  link?: NotificationLink;
};
