/**
 * The person's picture. Everyone starts with a generated drawing (picked at random when the
 * account is made); they can shuffle to another one or use their own photo.
 */
export type AvatarImage =
  | { kind: "generated"; seed: string }
  | { kind: "photo"; uri: string };
