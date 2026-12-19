import type { FieldTree } from '@angular/forms/signals';

/** Primer mensaje de error de un campo, solo después de que la persona lo tocó o intentó enviar. */
export function fieldError(field: FieldTree<unknown>): string | null {
  const s = field();
  if (!s.touched() || !s.invalid()) return null;
  return s.errors()[0]?.message ?? 'Revisa este campo.';
}
