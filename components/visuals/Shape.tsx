/** The mark's own geometry: dot of radius 7.3 at (7.3, 7.3) and the J, in a 35.5 x 35 box. */
const J_PATH =
  "M35.5 9.2006C35.4999 16.043 32.7817 22.6054 27.9434 27.4438C23.105 32.2821 16.5427 35.0003 9.7002 35.0004H2.5C1.3954 35.0004 0.5 34.105 0.5 33.0004V23.8002C0.5 22.6956 1.3954 21.8002 2.5 21.8002H9.7002C13.0418 21.8001 16.2465 20.4726 18.6094 18.1098C20.9722 15.7469 22.2997 12.5421 22.2998 9.2006V1.9994C22.2998 0.8948 23.1952 -0.0006 24.2998 -0.0006H33.5C34.6046 -0.0006 35.5 0.8948 35.5 1.9994V9.2006Z";

export function Mark({
  j = "#0F0F0F",
  dot = "#F26B21",
  className = "",
}: {
  j?: string;
  dot?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 35.5 35" aria-hidden="true" className={className}>
      <circle cx="7.3" cy="7.3" r="7.3" fill={dot} />
      <path d={J_PATH} fill={j} />
    </svg>
  );
}
