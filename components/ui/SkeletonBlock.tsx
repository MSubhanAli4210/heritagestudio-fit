export default function SkeletonBlock({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`loading-skeleton${dark ? " loading-skeleton--dark" : ""} ${className}`}
    />
  );
}
