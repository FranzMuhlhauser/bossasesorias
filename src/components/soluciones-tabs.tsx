"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, Files, Cpu, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pestañas de /soluciones.
 *
 * Cada botón muestra la sección de su servicio dentro de la misma página y
 * deja en el URL un ancla clara (#bienestar-seguridad, #gestion-legal,
 * #tecnologia, #cultura-desarrollo) para poder enlazarla, compartirla y
 * volver atrás con el navegador. Al abrir la página con esa ancla se
 * selecciona la pestaña y se lleva la vista a la sección.
 *
 * Por qué este componente y no el `<Tabs>` de la página: Radix decide si
 * oculta un panel con `hidden: !present`, y `present` es
 * `forceMount || isSelected`. Con `forceMount` (que hace falta para que el
 * contenido siga en el HTML) `present` siempre es true, así que `hidden` nunca
 * se aplicaba: los cuatro paneles se renderizaban apilados y pulsar un botón
 * solo cambiaba el color del botón, sin mover ni mostrar nada. Aquí el
 * atributo `hidden` se pasa a mano (más la clase `hidden` de Tailwind como
 * red de seguridad) y `forceMount` se conserva, de modo que el texto de las
 * cuatro secciones sigue estando en el HTML aunque no esté seleccionada.
 */

type Tab = {
  /** Valor interno de la pestaña (Radix). */
  value: string;
  /** Ancla del URL: solo minúsculas, números y guiones. */
  anchor: string;
  label: string;
  Icon: LucideIcon;
  iconClassName?: string;
};

const TABS: Tab[] = [
  {
    value: "bienestar",
    anchor: "bienestar-seguridad",
    label: "Bienestar & Seguridad",
    Icon: ShieldCheck,
    iconClassName: "data-[state=active]:text-white",
  },
  { value: "gestion", anchor: "gestion-legal", label: "Gestión Legal & Admin.", Icon: Files },
  { value: "tecnologia", anchor: "tecnologia", label: "Soluciones Tecnológicas", Icon: Cpu },
  { value: "cultura", anchor: "cultura-desarrollo", label: "Cultura & Desarrollo", Icon: TrendingUp },
];

const TRIGGER_CLASS =
  "flex items-center justify-center gap-2 rounded-lg p-4 border bg-card text-foreground transition-all duration-300 hover:shadow-md hover:-translate-y-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary";

export function SolucionesTabs({ panels }: { panels: Record<string, ReactNode> }) {
  const [value, setValue] = useState(TABS[0].value);
  const listRef = useRef<HTMLDivElement>(null);

  /**
   * Lleva la vista a los botones: quedan justo encima de la sección activa,
   * así que se ven a la vez el botón seleccionado (con su foco, si vino del
   * teclado) y el inicio del contenido. `scroll-mt-24` en el propio listado
   * deja libre la cabecera fija de 80 px.
   */
  const reveal = useCallback((smooth: boolean) => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollIntoView({ behavior: smooth && !reduced ? "smooth" : "auto", block: "start" });
  }, []);

  /** Pestaña que corresponde al ancla del URL, o null si no es una nuestra. */
  const tabFromHash = useCallback(() => {
    const anchor = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    return TABS.find((tab) => tab.anchor === anchor) ?? null;
  }, []);

  // Carga directa con ancla (p. ej. /soluciones#tecnologia) y atrás/adelante
  // del navegador: la selección sale del URL, nunca de un valor fijo.
  useEffect(() => {
    const syncFromUrl = (smooth: boolean) => {
      const tab = tabFromHash();
      if (!tab) return;
      setValue(tab.value);
      reveal(smooth);
    };

    syncFromUrl(false);

    const onPopState = () => syncFromUrl(true);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [reveal, tabFromHash]);

  const handleValueChange = (next: string) => {
    const tab = TABS.find((item) => item.value === next);
    setValue(next);
    if (tab && window.location.hash !== `#${tab.anchor}`) {
      // Misma página, solo cambia el ancla: history.pushState no navega.
      window.history.pushState(null, "", `#${tab.anchor}`);
    }
    reveal(true);
  };

  return (
    <Tabs value={value} onValueChange={handleValueChange} className="w-full">
      <TabsList
        ref={listRef}
        className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 h-auto bg-transparent p-0 mb-12 scroll-mt-24"
      >
        {TABS.map((tab) => (
          // `tabIndex={0}` explícito: Radix deja los cuatro disparadores en -1
          // (su tab stop móvil nunca se resuelve), así que sin esto el teclado
          // no podía entrar a la lista de pestañas con Tab.
          <TabsTrigger key={tab.value} value={tab.value} tabIndex={0} className={TRIGGER_CLASS}>
            <tab.Icon className={cn("h-5 w-5 text-accent", tab.iconClassName)} />
            <span className="font-semibold">{tab.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {TABS.map((tab) => {
        const isActive = value === tab.value;
        return (
          <TabsContent
            key={tab.value}
            forceMount
            value={tab.value}
            hidden={!isActive}
            className={cn("mt-12", !isActive && "hidden")}
          >
            {/* El ancla va dentro del panel para no pisar el `id` que Radix usa
                en `aria-controls`: el vínculo botón-panel sigue intacto. */}
            <div id={tab.anchor} className="scroll-mt-24">
              {panels[tab.value]}
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
