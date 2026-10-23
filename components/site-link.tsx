import type { ComponentProps } from "react";

/**
 * Use document navigation: Vinext beta's production next/link interceptor
 * throws before routing. Native anchors also work before hydration, preserve
 * browser history and modifier clicks, and send auth cookies on every request.
 */
export default function SiteLink(props: ComponentProps<"a">) {
  return <a {...props} />;
}
