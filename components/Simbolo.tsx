import { CENTRO, LATERALES, VISTA_SIMBOLO } from '@/lib/logo-trazos';

// Símbolo de TEGGNAR (serie maestra): los extremos en rojo #91111C y el centro en el color del texto,
// así sirve sobre fondo oscuro (blanco) y claro (negro).
export default function Simbolo({ alto = 28, className = '' }: { alto?: number; className?: string }) {
  const [, , ancho, altoVista] = VISTA_SIMBOLO.split(' ').map(Number);
  return (
    <svg
      viewBox={VISTA_SIMBOLO}
      height={alto}
      width={Math.round((alto * ancho) / altoVista)}
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
    >
      <path fill="#91111C" d={LATERALES} />
      <path fill="currentColor" d={CENTRO} />
    </svg>
  );
}
