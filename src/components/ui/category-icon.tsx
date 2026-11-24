import {
  BedDouble,
  BookOpen,
  Compass,
  Heart,
  HeartHandshake,
  Home,
  MoonStar,
  Shield,
  Sparkles,
  Sunrise,
  Bookmark,
  Star,
  Sun,
} from "lucide-react";

const ICON_MAP = {
  Sunrise,
  MoonStar,
  Shield,
  HeartHandshake,
  Sparkles,
  BedDouble,
  BookOpen,
  Compass,
  Home,
  Heart,
  Bookmark,
  Star,
  Sun,
} as const;

export const AVAILABLE_CATEGORY_ICONS = Object.keys(ICON_MAP);

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? BookOpen;
  return <Icon className={className} />;
}
