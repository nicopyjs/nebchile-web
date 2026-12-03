export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })
  } catch {
    return dateStr
  }
}
