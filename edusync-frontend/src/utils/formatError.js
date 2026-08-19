export default function formatError(error) {
  // Try to extract meaningful messages from common error shapes
  const data = error?.response?.data;

  // If backend returns a plain string
  if (typeof data === "string") return data;

  // If `detail` is present
  const detail = data?.detail ?? data?.errors ?? null;

  if (detail) {
    // If it's an array of errors (e.g. Pydantic validation)
    if (Array.isArray(detail)) {
      const parts = detail.map((d) => {
        if (typeof d === "string") return d;
        if (d?.msg) return d.msg;
        if (d?.message) return d.message;
        // fall back to JSON
        try { return JSON.stringify(d); } catch { return String(d); }
      });
      return parts.join(" \n");
    }

    // If detail is object or string
    if (typeof detail === "string") return detail;
    try { return JSON.stringify(detail); } catch { return String(detail); }
  }

  // Fallbacks
  if (error?.message) return error.message;
  return "Error en el servidor";
}
