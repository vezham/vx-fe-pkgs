export const getRequestErrorMessage = (error: Error | null) => {
  const details: unknown = error && 'error' in error ? error.error : undefined
  const message =
    details && typeof details === 'object' && 'message' in details
      ? details.message
      : undefined
  return typeof message === 'string' ? message : error?.message
}
