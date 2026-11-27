import { renderNoorIconImage } from "@/lib/pwa/icon-image";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return renderNoorIconImage(180, { borderRadius: 40 });
}
