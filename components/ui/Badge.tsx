interface BadgeProps {
  children: React.ReactNode;
}

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span className="inline-flex rounded-full bg-yellow-500/15 px-4 py-2 text-sm font-medium text-yellow-400">
      {children}
    </span>
  );
}