import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { DEFAULT_AREAS, ghostArea, resolveArea, slugify } from "@/lib/areas";

const AreasContext = createContext(null);

const items = (page) => (Array.isArray(page) ? page : page?.items ?? []);

export function AreasProvider({ children }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const seeding = useRef(false);

  const load = useCallback(async () => {
    const list = items(await base44.entities.Area.list("-created_date", 100));
    return list.sort(
      (a, b) =>
        (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) ||
        String(a.name).localeCompare(String(b.name))
    );
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      let list = await load();
      if (list.length === 0 && !seeding.current) {
        seeding.current = true;
        await base44.entities.Area.bulkCreate(DEFAULT_AREAS);
        list = await load();
      }
      if (!alive) return;
      setRecords(list);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [load]);

  const areas = useMemo(() => records.map(resolveArea), [records]);

  const value = useMemo(() => {
    const byKey = new Map(areas.map((area) => [area.key, area]));
    return {
      areas,
      loading,
      get: (key) => byKey.get(key) || ghostArea(key),
      reload: async () => {
        setRecords(await load());
      },
      addArea: async ({ name, icon, color, hours = 1, blurb = "" }) => {
        const taken = new Set(records.map((r) => r.slug));
        const base = slugify(name);
        let slug = base;
        let n = 2;
        while (taken.has(slug)) {
          slug = `${base}-${n}`;
          n += 1;
        }
        await base44.entities.Area.create({
          name: name.trim(),
          slug,
          icon,
          color,
          blurb,
          hours: Number(hours) || 0,
          sort_order: records.length,
        });
        setRecords(await load());
        return slug;
      },
      setHours: async (area, hours) => {
        const next = Math.max(0, Math.min(24, Math.round(Number(hours) * 2) / 2));
        setRecords((prev) => prev.map((r) => (r.id === area.id ? { ...r, hours: next } : r)));
        await base44.entities.Area.update(area.id, { hours: next });
      },
      // Drag-to-reorder: paint the new order right away, then store sort_order.
      reorderAreas: async (ordered) => {
        const ids = ordered.map((area) => area.id).filter(Boolean);
        setRecords((prev) => {
          const byId = new Map(prev.map((record) => [record.id, record]));
          const moved = ids.map((id) => byId.get(id)).filter(Boolean);
          const rest = prev.filter((record) => !ids.includes(record.id));
          return [...moved, ...rest].map((record, index) => ({ ...record, sort_order: index }));
        });
        await base44.entities.Area.bulkUpdate(ids.map((id, index) => ({ id, sort_order: index })));
      },
    };
  }, [areas, loading, load, records]);

  return <AreasContext.Provider value={value}>{children}</AreasContext.Provider>;
}

export function useAreas() {
  const context = useContext(AreasContext);
  if (!context) throw new Error("useAreas must be used inside AreasProvider");
  return context;
}