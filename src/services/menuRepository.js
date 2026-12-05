import { RESTAURANT_CONFIG } from '../config/restaurant.config';
import { INITIAL_CATEGORIES, INITIAL_MENU_ITEMS } from '../data/initialMenuSeed';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const { storageKeys, defaultSiteContent } = RESTAURANT_CONFIG;

const ESSENTIAL_CATEGORIES = [
  { id: 'pescados-mariscos', name: 'Pescado y Mariscos', order: 7 },
  { id: 'cerveza', name: 'Cerveza', order: 21 },
  { id: 'cafeteria', name: 'Cafetería', order: 22 },
  { id: 'tragos-cocktail', name: 'Tragos y Cocktail', order: 23 },
];

const ESSENTIAL_ITEMS = [
  {
    id: 'pm-camarones-al-ajo',
    categoryId: 'pescados-mariscos',
    name: 'Camarones al Ajo al Wok',
    description: 'Camarones salteados a fuego vivo con ajo dorado, cebollín y toque de salsa de ostras.',
    price: 14900,
    tag: 'Mariscos',
    featured: true,
    available: true,
    imageUrl: '',
  },
  {
    id: 'pm-congrio-agridulce',
    categoryId: 'pescados-mariscos',
    name: 'Congrio Frito en Salsa Agridulce',
    description: 'Trozo de congrio apanado crujiente bañado en salsa agridulce clásica con piña y pimentón.',
    price: 13900,
    tag: 'Pescado',
    featured: false,
    available: true,
    imageUrl: '',
  },
  {
    id: 'cerv-artesanal-330',
    categoryId: 'cerveza',
    name: 'Cerveza Rubia 330 ml',
    description: 'Cerveza bien helada ideal para acompañar platos al wok y frituras.',
    price: 3500,
    tag: 'Fría',
    featured: false,
    available: true,
    imageUrl: '',
  },
  {
    id: 'cerv-negra-330',
    categoryId: 'cerveza',
    name: 'Cerveza Negra 330 ml',
    description: 'Cerveza oscura de cuerpo suave, perfecta para carnes y pato.',
    price: 3800,
    tag: 'Fría',
    featured: false,
    available: true,
    imageUrl: '',
  },
  {
    id: 'caf-cafe-expresso',
    categoryId: 'cafeteria',
    name: 'Café Espresso',
    description: 'Café de grano recién preparado para cerrar la comida.',
    price: 2400,
    tag: 'Caliente',
    featured: false,
    available: true,
    imageUrl: '',
  },
  {
    id: 'caf-te-jazmin',
    categoryId: 'cafeteria',
    name: 'Té Jazmín / Té Verde',
    description: 'Infusión aromática tradicional servida caliente.',
    price: 2500,
    tag: 'Tradicional',
    featured: false,
    available: true,
    imageUrl: '',
  },
  {
    id: 'tc-pisco-sour',
    categoryId: 'tragos-cocktail',
    name: 'Pisco Sour Catedral',
    description: 'Pisco chileno, jugo de limón fresco, goma y amargo de angostura.',
    price: 5900,
    tag: 'Cóctel',
    featured: true,
    available: true,
    imageUrl: '',
  },
  {
    id: 'tc-mojito',
    categoryId: 'tragos-cocktail',
    name: 'Mojito Clásico',
    description: 'Ron, menta fresca, lima, azúcar y toque de soda.',
    price: 5900,
    tag: 'Refrescante',
    featured: false,
    available: true,
    imageUrl: '',
  },
];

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

function deduplicateCategories(list = []) {
  const seenIds = new Set();
  const seenNames = new Set();
  const result = [];

  for (const cat of list) {
    if (!cat || !cat.id || !cat.name) continue;
    const normId = String(cat.id).trim().toLowerCase();
    const normName = String(cat.name).trim().toLowerCase();
    if (seenIds.has(normId) || seenNames.has(normName)) continue;
    seenIds.add(normId);
    seenNames.add(normName);
    result.push({
      id: cat.id,
      name: cat.name,
      order: Number(cat.order) || result.length + 1,
    });
  }

  return result;
}

function mergeCategoriesWithEssentials(cats = []) {
  const base = deduplicateCategories(cats);
  const existingIds = new Set(base.map((c) => c.id));
  const existingNames = new Set(base.map((c) => c.name.trim().toLowerCase()));

  const merged = [...base];
  for (const ess of ESSENTIAL_CATEGORIES) {
    if (!existingIds.has(ess.id) && !existingNames.has(ess.name.toLowerCase())) {
      merged.push(ess);
    }
  }

  return merged.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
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
        const mapped = (data || []).map(mapCategoryRow);
        const merged = mergeCategoriesWithEssentials(mapped.length > 0 ? mapped : INITIAL_CATEGORIES);

        const missingEssentials = ESSENTIAL_CATEGORIES.filter(
          (ess) => !mapped.some((m) => m.id === ess.id)
        );
        if (missingEssentials.length > 0 || mapped.length === 0) {
          const rowsToUpsert = (mapped.length === 0 ? merged : missingEssentials).map(
            (cat, idx) => ({
              id: cat.id,
              name: cat.name,
              display_order: Number(cat.order) || idx + 1,
            })
          );
          await supabase.from('categories').upsert(rowsToUpsert, { onConflict: 'id' });
        }

        writeStorage(storageKeys.categories, merged);
        return merged;
      }
    }

    const cached = readStorage(storageKeys.categories, INITIAL_CATEGORIES);
    return mergeCategoriesWithEssentials(cached);
  },

  async getMenuItems() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('name', { ascending: true });

      if (!error) {
        if (!data || data.length === 0) {
          const catRows = mergeCategoriesWithEssentials(INITIAL_CATEGORIES).map((cat, idx) => ({
            id: cat.id,
            name: cat.name,
            display_order: Number(cat.order) || idx + 1,
          }));
          await supabase.from('categories').upsert(catRows, { onConflict: 'id' });

          const combinedSeed = [...INITIAL_MENU_ITEMS, ...ESSENTIAL_ITEMS].filter(
            (item, index, arr) => arr.findIndex((x) => x.id === item.id) === index
          );
          const itemRows = combinedSeed.map((item) => toMenuItemPayload(item));
          await supabase.from('menu_items').upsert(itemRows, { onConflict: 'id' });

          writeStorage(storageKeys.menuItems, combinedSeed);
          return combinedSeed;
        }

        const mapped = data.map(mapMenuItemRow);
        const targetCats = ['pescados-mariscos', 'cerveza', 'cafeteria', 'tragos-cocktail'];
        const missingItems = ESSENTIAL_ITEMS.filter(
          (ess) =>
            !mapped.some(
              (m) =>
                m.id === ess.id ||
                (targetCats.includes(ess.categoryId) && m.categoryId === ess.categoryId)
            )
        );

        let finalItems = mapped;
        if (missingItems.length > 0) {
          await supabase
            .from('menu_items')
            .upsert(
              missingItems.map((item) => toMenuItemPayload(item)),
              { onConflict: 'id' }
            );
          finalItems = [...mapped, ...missingItems];
        }

        writeStorage(storageKeys.menuItems, finalItems);
        return finalItems;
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
      const { error } = await supabase
        .from('menu_items')
        .upsert(toMenuItemPayload(normalized), { onConflict: 'id' });
      if (error) {
        throw new Error(`No se pudo guardar el plato en Supabase: ${error.message}`);
      }
    }

    return normalized;
  },

  async deleteMenuItem(itemId) {
    const current = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    const updatedLocal = current.filter((entry) => entry.id !== itemId);
    writeStorage(storageKeys.menuItems, updatedLocal);

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('menu_items').delete().eq('id', itemId);
      if (error) {
        throw new Error(`No se pudo eliminar el plato en Supabase: ${error.message}`);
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

      if (!error && data) {
        const merged = {
          ...defaultSiteContent,
          heroEyebrow: data.hero_eyebrow ?? defaultSiteContent.heroEyebrow,
          heroTitle: data.hero_title ?? defaultSiteContent.heroTitle,
          heroSubtitle: data.hero_subtitle ?? defaultSiteContent.heroSubtitle,
          promoBannerActive:
            data.promo_banner_active ?? defaultSiteContent.promoBannerActive,
          promoBannerBadge:
            data.promo_banner_badge ?? defaultSiteContent.promoBannerBadge,
          promoBannerTitle:
            data.promo_banner_title ?? defaultSiteContent.promoBannerTitle,
          promoBannerText:
            data.promo_banner_text ?? defaultSiteContent.promoBannerText,
          aboutTitle: data.about_title ?? defaultSiteContent.aboutTitle,
          aboutText: data.about_text ?? defaultSiteContent.aboutText,
        };
        writeStorage(storageKeys.siteContent, merged);
        return merged;
      }
    }

    return readStorage(storageKeys.siteContent, defaultSiteContent);
  },

  async saveSiteContent(content) {
    const merged = {
      ...defaultSiteContent,
      ...content,
    };
    writeStorage(storageKeys.siteContent, merged);

    if (isSupabaseConfigured && supabase) {
      const payload = {
        id: 'main',
        hero_eyebrow: merged.heroEyebrow,
        hero_title: merged.heroTitle,
        hero_subtitle: merged.heroSubtitle,
        promo_banner_active: merged.promoBannerActive,
        promo_banner_badge: merged.promoBannerBadge,
        promo_banner_title: merged.promoBannerTitle,
        promo_banner_text: merged.promoBannerText,
        about_title: merged.aboutTitle,
        about_text: merged.aboutText,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('site_content')
        .upsert(payload, { onConflict: 'id' });
      if (error) {
        throw new Error(`No se pudo guardar el contenido en Supabase: ${error.message}`);
      }
    }

    return merged;
  },

  async uploadDishImage(file) {
    if (!file) return '';

    if (isSupabaseConfigured && supabase) {
      const ext = (file.name.split('.').pop() || 'jpg')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
      const filePath = `dishes/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('dish-images')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (!uploadError) {
        const { data } = supabase.storage.from('dish-images').getPublicUrl(filePath);
        if (data?.publicUrl) {
          return data.publicUrl;
        }
      }
    }

    return fileToDataUrl(file);
  },
};