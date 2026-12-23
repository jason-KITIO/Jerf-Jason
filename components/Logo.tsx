/** The final mark (orange dot + J) with the wordmark. `light` for dark grounds. */
export function Logo({
  light = false,
  className = "h-11 w-auto",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={light ? "/brand/logo-light.svg" : "/brand/logo.svg"}
      alt=""
      width={265}
      height={100}
      className={className}
    />
  );
}
