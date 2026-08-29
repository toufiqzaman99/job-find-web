export default function Logo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 4h15a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4h-9a4 4 0 0 0-4 4"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
