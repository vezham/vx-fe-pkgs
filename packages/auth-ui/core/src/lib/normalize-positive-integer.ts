export const normalizePositiveInteger = (
  value: number | undefined,
  fallback: number,
  maximum = Infinity
) => {
  const resolved = value ?? fallback
  return Number.isFinite(resolved)
    ? Math.min(maximum, Math.max(1, Math.floor(resolved)))
    : fallback
}
