export const NAME = "Riham";

export const LOVE_MESSAGE = `From the moment you came into my life, everything felt softer, brighter, and a little more like a story worth telling. Every message from you feels like sunlight through a window. I don't know exactly when it happened, but somewhere between all our conversations, you became the best part of my day. This little page is my way of saying it properly — you matter to me more than words can really hold.`;

export type GalleryMoment = {
  id: string;
  title: string;
  caption: string;
  gradient: string;
  emoji: string;
};

/**
 * Replace the `image` field with a real photo path (e.g. "/images/gallery/1.jpg")
 * once you drop your photos into /public/images/gallery. Until then, each
 * card renders an elegant gradient placeholder so nothing ever looks broken.
 */
export const GALLERY: GalleryMoment[] = [
  {
    id: "moment-1",
    title: "The First Hello",
    caption: "Where it all quietly began.",
    gradient: "from-rose via-orchid to-plum",
    emoji: "🌹",
  },
  {
    id: "moment-2",
    title: "That One Conversation",
    caption: "The one that lasted until 3am.",
    gradient: "from-gold via-rose to-orchid",
    emoji: "✨",
  },
  {
    id: "moment-3",
    title: "A Random Tuesday",
    caption: "Somehow it became one of my favorite days.",
    gradient: "from-orchid via-blush to-rose",
    emoji: "🌙",
  },
  {
    id: "moment-4",
    title: "Still Here",
    caption: "Choosing you, again and again.",
    gradient: "from-plum via-rose to-gold",
    emoji: "💫",
  },
];

export const NEAR_NO_MESSAGES = [
  "Are you sure about that? 👀",
  "My heart says otherwise…",
  "Try again, cutie 😅",
  "Nice try 💫",
  "Not today, this button is shy!",
  "Come on, you know you want to 💖",
];
