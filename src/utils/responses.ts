export const successResponse = (results: any = null, others: object = {}) => {
  return {
    ok: true,
    results,
    ...others
  }
}