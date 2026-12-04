import { RESTAURANT_CONFIG } from '../config/restaurant.config';
import { INITIAL_CATEGORIES, INITIAL_MENU_ITEMS } from '../data/initialMenuSeed';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const { storageKeys, defaultSiteContent } = RESTAURANT_CONFIG;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Evita fallos si localStorage está bloqueado o lleno
  }
}

function normalizeCategoryName(name = '') {
  return String(name).trim().toLowerCase();
}

function deduplicateCategories(list = []) {
  const seenIds = new Set();
  const seenNames = new Set();
  const result = [];

  for (const cat of list) {
    const id = String(cat.id || '').trim();
    const normName = normalizeCategoryName(cat.name);
    if (!id || !normName) continue;
    if (seenIds.has(id) || seenNames.has(normName)) continue;

    seenIds.add(id);
    seenNames.add(normName);
    result.push({
      id,
      name: String(cat.name).trim(),
      order: Number(cat.order) || result.length + 1,
    });
  }

  return result;
}

function mapCategoryRow(row) {
  return {
    id: row.id,
    name: row.name,
    order: Number(row.display_order) || 0,
  };
}

function mapMenuItemRow(row) {
  return {
    id: row.id,
    categoryId: row.category_id,
    name: row.name,
    description: row.description || '',
    price: Number(row.price) || 0,
    tag: row.tag || '',
    featured: Boolean(row.featured),
    available: Boolean(row.available),
    imageUrl: row.image_url || '',
  };
}

function toMenuItemPayload(item) {
  return {
    id: String(item.id),
    category_id: String(item.categoryId),
    name: String(item.name || '').trim(),
    description: String(item.description || '').trim(),
    price: Math.max(0, Number(item.price) || 0),
    tag: String(item.tag || '').trim(),
    featured: Boolean(item.featured),
    available: item.available !== false,
    image_url: String(item.imageUrl || ''),
    updated_at: new Date().toISOString(),
  };
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo de imagen.'));
    reader.readAsDataURL(file);
  });
}

export const menuRepository = {
  async getCategories() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error) {
        if (!data || data.length === 0) {
          const seeded = deduplicateCategories(INITIAL_CATEGORIES);
          const rows = seeded.map((cat, idx) => ({
            id: cat.id,
            name: cat.name,
            display_order: Number(cat.order) || idx + 1,
          }));
          await supabase.from('categories').upsert(rows, { onConflict: 'id' });
          writeStorage(storageKeys.categories, seeded);
          return seeded;
        }

        const mapped = deduplicateCategories(data.map(mapCategoryRow));
        writeStorage(storageKeys.categories, mapped);
        return mapped;
      }
    }

    const cached = deduplicateCategories(
      readStorage(storageKeys.categories, INITIAL_CATEGORIES)
    );
    return cached.length > 0 ? cached : deduplicateCategories(INITIAL_CATEGORIES);
  },

  async getMenuItems() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('name', { ascending: true });

      if (!error) {
        if (!data || data.length === 0) {
          const catRows = deduplicateCategories(INITIAL_CATEGORIES).map((cat, idx) => ({
            id: cat.id,
            name: cat.name,
            display_order: Number(cat.order) || idx + 1,
          }));
          await supabase.from('categories').upsert(catRows, { onConflict: 'id' });

          const itemRows = INITIAL_MENU_ITEMS.map((item) => toMenuItemPayload(item));
          await supabase.from('menu_items').upsert(itemRows, { onConflict: 'id' });

          writeStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
          return INITIAL_MENU_ITEMS;
        }

        const mapped = data.map(mapMenuItemRow);
        writeStorage(storageKeys.menuItems, mapped);
        return mapped;
      }
    }

    const cached = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    return Array.isArray(cached) && cached.length > 0 ? cached : INITIAL_MENU_ITEMS;
  },

  async saveMenuItem(item) {
    const normalized = {
      ...item,
      id: item.id || `dish-${Date.now()}`,
      price: Math.max(0, Number(item.price) || 0),
      available: item.available !== false,
    };

    const current = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    const exists = current.some((entry) => entry.id === normalized.id);
    const updatedLocal = exists
      ? current.map((entry) => (entry.id === normalized.id ? normalized : entry))
      : [normalized, ...current];
    writeStorage(storageKeys.menuItems, updatedLocal);

    if (isSupabaseConfigured && supabase) {
      const catRows = deduplicateCategories(INITIAL_CATEGORIES).map((cat, idx) => ({
        id: cat.id,
        name: cat.name,
        display_order: Number(cat.order) || idx + 1,
      }));
      await supabase.from('categories').upsert(catRows, { onConflict: 'id' });

      const { error } = await supabase
        .from('menu_items')
        .upsert(toMenuItemPayload(normalized), { onConflict: 'id' });

      if (error) {
        throw new Error(`Supabase (${error.code || 'error'}): ${error.message}`);
      }
    }

    return normalized;
  },

  async deleteMenuItem(itemId) {
    const current = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    writeStorage(
      storageKeys.menuItems,
      current.filter((entry) => entry.id !== itemId)
    );

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('menu_items').delete().eq('id', itemId);
      if (error) {
        throw new Error(`Supabase (${error.code || 'error'}): ${error.message}`);
      }
    }
  },

  async getSiteContent() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .eq('id', 'main')
        .maybeSingle();

      if (!error && data?.content) {
        const merged = { ...defaultSiteContent, ...data.content };
        writeStorage(storageKeys.siteContent, merged);
        return merged;
      }
    }

    return readStorage(storageKeys.siteContent, defaultSiteContent);
  },

  async saveSiteContent(content) {
    writeStorage(storageKeys.siteContent, content);

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('site_content').upsert(
        {
          id: 'main',
          content,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );

      if (error) {
        throw new Error(`Supabase (${error.code || 'error'}): ${error.message}`);
      }
    }

    return content;
  },

  async uploadDishImage(file) {
    if (isSupabaseConfigured && supabase) {
      const rawExt = (file.name.split('.').pop() || 'webp')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
      const fileExt = rawExt || 'webp';
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
      const filePath = `dishes/${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from('fung-hua-media')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
          contentType: file.type || undefined,
        });

      if (!uploadError) {
        const { data } = supabase.storage.from('fung-hua-media').getPublicUrl(filePath);
        if (data?.publicUrl) return data.publicUrl;
      } else {
        console.warn('Fallo subida en Supabase Storage:', uploadError.message);
      }
    }

    return fileToDataUrl(file);
  },
};