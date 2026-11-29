// Este layout no declara metadatos: el `metadata` de page.tsx tiene prioridad
// sobre el de un layout, así que el título y la descripción que vivían aquí
// nunca llegaron al HTML. Se eliminaron para que no haya un snippet viejo
// esperando a que alguien lo edite por error. Los metadatos de /empresa/areas
// están en src/app/empresa/areas/page.tsx.

// El WebSite y la Organization que se declaraban aquí viven ahora en el @graph
// global de src/lib/schema.ts, inyectado desde el layout raíz; mantenerlos
// duplicaba nodos con otro @id (o sin él) para la misma entidad.
export default function AreasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
