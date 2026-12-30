'use client';

import { useEffect, useState } from 'react';
import { api } from './api';

const cache = new Map(); // one request per content set

// Shows the bundled data first, then the database copy. Keeps the same shape.
export function useContent(set, fallback) {
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    let active = true;
    if (!cache.has(set)) cache.set(set, api(`/content/${set}`));
    cache
      .get(set)
      .then(({ items }) => {
        if (!active || !items.length) return; // not seeded yet: keep bundled data
        const bundled = new Map(Array.isArray(fallback) ? fallback.map((x) => [x.id, x]) : []);
        const entries = items.map(({ key, ...data }) => {
          const images = Object.entries(bundled.get(data.id) || {}).filter(([k]) => /image|img/i.test(k));
          return [key, { ...data, ...Object.fromEntries(images) }];
        });
        setValue(
          Array.isArray(fallback)
            ? entries.map(([, data]) => data)
            : Object.fromEntries(entries.map(([key, data]) => [key, data.items ?? data])),
        );
      })
      .catch(() => cache.delete(set)); // server offline: keep bundled data
    return () => {
      active = false;
    };
  }, [set, fallback]);

  return value;
}
