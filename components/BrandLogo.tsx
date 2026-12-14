import Image from "next/image";

// The ">gv▌" prompt mark plus the "guruvishal.com" wordmark, drawn for dark
// backgrounds. Source: public/logo-lockup-dark.svg (viewBox 602.4 × 100).
const ASPECT = 602.4 / 100;

export default function BrandLogo({
  height = 32,
  priority = false,
}: {
  height?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo-lockup-dark.svg"
      alt="guruvishal.com"
      width={Math.round(height * ASPECT)}
      height={height}
      priority={priority}
    />
  );
}
