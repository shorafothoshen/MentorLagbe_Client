export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: string;
}) {
  if (!children) return null;

  return (
    <p
      role="alert"
      id={id}
      className="mt-1.5 text-xs font-medium text-destructive"
    >
      {children}
    </p>
  );
}
