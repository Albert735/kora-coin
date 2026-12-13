import { useSession } from "@/store/SessionProvider";

import { Avatar } from "../ui/Avatar";

/** The signed-in person's avatar (their photo or generated face), wherever it's shown. */
export function MyAvatar({ size = 44, className }: { size?: number; className?: string }) {
  const { firstName, lastName, avatar } = useSession();
  return <Avatar name={`${firstName} ${lastName}`.trim() || "Kora Coin"} image={avatar} size={size} className={className} />;
}
