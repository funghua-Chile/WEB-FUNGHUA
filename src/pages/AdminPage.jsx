import { useEffect, useMemo, useState } from 'react';
import logoFungHuaImg from '../assets/logofunghua.png';
import wokImg from '../assets/wok.webp';
import nidosImg from '../assets/nidos.webp';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const webpModules = import.meta.glob('../assets/*.webp', { eager: true });

function getLocalWebp(fileName) {
  const mod = webpModules[`../assets/${fileName}`];
  return mod?.default || null;
}

const GALLERY_PLATES_META = [
  { file: '1.webp', title: 'Siu Mai / Dim Sum al Vapor', caption: 'Bocados rellenos al estilo tradicional de la casa.' },
  { file: '2.webp', title: 'Salteado de Camarones y Verduras', caption: 'Camarones salteados al wok con vegetales frescos.' },
  { file: '3.webp', title: 'Wantán Frito Crujiente', caption: 'Dorados al punto exacto para acompañar a la mesa.' },
  { file: '4.webp', title: 'Te Pan Sau a la Plancha', caption: 'Preparación caliente en plancha de hierro.' },
  { file: '5.webp', title: 'Especialidad Asada con Vegetales', caption: 'Presentación tradicional con vegetales y salsa de la casa.' },
  { file: '6.webp', title: 'Nido Crocante con Carne y Brócoli', caption: 'Canasta crujiente con salteado al wok.' },
  { file: '7.webp', title: 'Arrollados Primavera', caption: 'Masa dorada y crujiente rellena al estilo clásico.' },
  { file: '8.webp', title: 'Arroz Chaufán y Carne Salteada', caption: 'Arroz salteado al wok acompañado de carne y salsas.' },
  { file: '9.webp', title: 'Pollo Glaseado Tradicional', caption: 'Preparación salteada al wok servida recién hecha.' },
];

const GALLERY_SALON_META = {
  '14.webp': {
    title: 'Salón Principal y Mesas',
    caption: 'Comedor acogedor para almuerzos familiares, celebraciones y encuentros en Antofagasta.',
    featuredSpan: 'md:col-span-8 min-h-[340px] md:min-h-[420px]',
  },
  '10.webp': {
    title: 'Fachada y Salón Tradicional',
    caption: 'Arquitectura y calidez de Restaurant Fung Hua en Antofagasta.',
    featuredSpan: 'md:col-span-4 min-h-[340px] md:min-h-[420px]',
  },
  '11.webp': {
    title: 'Ambiente Tradicional de la Casa',
    caption: 'Decoración y calidez pensada para compartir a la mesa.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  '12.webp': {
    title: 'Espacio para Grupos y Familias',
    caption: 'Distribución cómoda para reuniones y banquetes.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  '13.webp': {
    title: 'Detalles de Nuestro Salón',
    caption: 'Hospitalidad y tradición en Av. Bernardo O’Higgins 1308.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
};

function buildDefaultEditableGalleryPhotos() {
  const salonPhotos = ['14.webp', '10.webp', '11.webp', '12.webp', '13.webp']
    .map((file, idx) => {
      const src = getLocalWebp(file);
      if (!src) return null;
      const meta = GALLERY_SALON_META[file];
      return {
        id: `salon-${file.replace('.webp', '')}-${idx}`,
        category: 'salon',
        badge: 'Salón y Ambiente',
        title: meta.title,
        caption: meta.caption,
        src,
        alt: `${meta.title} — Restaurant Fung Hua Antofagasta`,
        featuredSpan: meta.featuredSpan,
      };
    })
    .filter(Boolean);

  const platePhotos = GALLERY_PLATES_META.map(({ file, title, caption }, idx) => {
    const src = getLocalWebp(file);
    if (!src) return null;
    return {
      id: `plato-${idx + 1}`,
      category: 'platos',
      badge: 'Platos',
      title,
      caption,
      src,
      alt: `${title} — Restaurant Fung Hua Antofagasta`,
      featuredSpan: 'md:col-span-4 min-h-[290px]',
    };
  }).filter(Boolean);

  const specialtyPhotos = [
    {
      id: 'nidos-de-la-casa',
      category: 'especialidades',
      badge: 'Especialidades',
      title: 'Nidos de la Casa',
      caption: 'Porciones generosas y crocantes preparadas para compartir al centro.',
      src: nidosImg,
      alt: 'Nidos de la Casa servido con carnes y vegetales salteados',
      featuredSpan: 'md:col-span-6 min-h-[290px]',
    },
    {
      id: 'wok-especialidad',
      category: 'especialidades',
      badge: 'Especialidades',
      title: 'Fuego Vivo · Te Pan Sau',
      caption: 'Preparaciones salteadas al instante para sellar sabores y texturas.',
      src: wokImg,
      alt: 'Preparación al wok a fuego vivo en la cocina de Restaurant Fung Hua',
      featuredSpan: 'md:col-span-6 min-h-[290px]',
    },
  ];

  return [...salonPhotos, ...platePhotos, ...specialtyPhotos];
}

const PRESET_DISH_IMAGES = [
  {
    label: 'Te Pan Sau (Plancha)',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDR8YFYNWUZjwy_uwglGhEXm9ZqVDYRfIbw9r4XC_pBUPkN4DHROiMvlV7NPWcFdU2-Xy_oTS8YWgw7jELly8nXE-OhcZBuht8oHT4tQx7zYprc1uVdSBmk49Z-UADNbApmF711fSQozfSz99ObTRCqvSe5QFEIDtcP9VcO9S9ydy2VPZMXbeTJQjEdXKmt04hjcTZIiFBbv_kcKaLx654DGOYBKl6YEzzA3tLJRRWvOOUuG17yqhvu5Q',
  },
  {
    label: 'Nido de Mariscos',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDrcTDMJdpJbfWIgiU1jl919OXZBSuCZRRJToS9XjlaEDKjq_crqLqRoJ1nHVVYKx0MiAgnFqiaxc_ozCLWueKwKn8iy2juq75YuvUOfB8QoqFZPcZ2w23jFbIoPz__P1JDYfBcPc6VVE0phh4eyNT3W2gqOUmyNyaTYQFp9i9xctyoimdl7GBLqWnqaqy5_R0nmoQQkSHL8xz7Fv0XrkhbDTZKtYfievApOeZqKL3AQjKUu2-lB-wUz0skTUE8',
  },
  {
    label: 'Pato Asado',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAT0y0uyyTDz59Jc0YqZHotWoD_DOTnJsc55lVuDg87vhLybkOEKmtFLgfpimFiiW9AKLMLJq2OtL_-63PevFgot_SI4XYvflcnKqTFR1FaVGy8OEGc5UZ3-VAr2E7Fj0R5cZn7IEDgj_J2-LzlGgIJ3OR5QfvxMOOaJbshrohVCKIXE--Bg5IQ8NkHAPSuSfUKn8vfwITDOR79mkW9h-s53KlicENTANtWGZ1XVNw5oeu_d1umTSQcqA',
  },
  {
    label: 'Pollo Kum Pao',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAti3sG9nr02KlKWfqp_9ByOXoiVSlQzRvjK1zRZlTA-5p4FsrhauUPQdUrfpa0L69ZElbPtbobLQEY_z81G1xQzRnqfke3kyEhgogll7W5Vxm3PZn-lrI9ejOqq27WHDLKvmfHqo6REe-ZgaWYFntbYGg60pFse1DwH7kpFy8v1XVID51pyPgjvrUARxgS-rySYxZ7BPWVdiQAWEC5x2D_RNEiz_t_b7S5yCgVT2mqT7qAQ0bd',
  },
  {
    label: 'Chaumin / Chaufán',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrA9L2dMi2uv-nbuOp1wJoXdxTItmmlXd1q_728wTAOfdwEQvtnFYB2qLPZt5zGa-sV50tWz-a7mnuy2zzZHVmMs8JkfJnQ4aVK88FmRlJfld8KxArllrqV4jSZe_8Hqiy5zMuv5xmVwdC_TRF2Xqtc5wIN5nUn0KlxALL4443L-k8nTNk-y4TwlACjbzHWu1TS5qTVqFXOYnUIY7NqecQ9K7ROraaQX7UxhyXmDYG5gw9OobalybxHteicC',
  },
  {
    label: 'Wantán y Arrollados',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrD7a1A-K54rTJrDnu958PSfaO4KBHURDKSO-i7QmswsOoE9VW7_DwREcWkiJYVVlJcOw4Ph3oWAPLeN38SIctE3-G4dEEkrWwptWDF3GNUx4psTTUF6jaNI8dMQte42zoL2PuCr1Z-FSBGKwMATFHp14xK68ZtQSJP-o6-jVAM-4VHDt3IeXMF7ZtGgNmRzrCEzlCV169d2ARi85XLXXmUEyTr3AOfW2Xlpcpq6n098ZLj0Pw9DdOQ0utGXO2bKHQ',
  },
  {
    label: 'Salón / Banquetes',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDXDa5fLGGFZapdoJ-31pAHiSGnqEtLhVWLP0Ki9yGYAUVOyV5b7BckwAvUtSmAqz6eZZK728FLTq7Z8mSOO2Vx6MsVE9Ybdb4_lREknVjEr_s9ItGwWoX2mA6hnhaDugCKHm1PvvIXpy-pPBKMtrbOsEUPm0me3JzBR_-A8nDETiYqAFgnGUG2d3U2jWnRdls7qjovSyZJKm6WF346Hr83CPD_fbEUD3eLRVCUP06WA5xz1bOfCvyLqhGl47-m8PE',
  },
];

const EMPTY_FORM = {
  id: '',
  name: '',
  categoryId: '',
  price: '',
  tag: '',
  description: '',
  imageUrl: '',
  featured: false,
  available: true,
};

function formatCLP(value) {
  return `$${Number(value || 0).toLocaleString('es-CL')} CLP`;
}

function slugifyDishId(name = '') {
  const base = String(name)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  return `${base || 'plato'}-${Date.now()}`;
}

export function AdminPage({
  onBackToSite,
  categories = [],
  items = [],
  siteContent,
  onSaveItem,
  onDeleteItem,
  onSaveSiteContent,
  onUploadImage,
}) {
  const expectedPasscode = RESTAURANT_CONFIG.adminAccess?.passcode || 'funghua2026';

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(RESTAURANT_CONFIG.storageKeys.adminSession) === '1';
    } catch {
      return false;
    }
  });

  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('menu');

  const [form, setForm] = useState({
    ...EMPTY_FORM,
    categoryId: categories[0]?.id || '',
  });
  const [editingId, setEditingId] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todas');

  const [contentForm, setContentForm] = useState(() => {
    const merged = {
      ...RESTAURANT_CONFIG.defaultSiteContent,
      ...siteContent,
    };
    const hasCustomPhotos = Array.isArray(merged.galleryPhotos) && merged.galleryPhotos.length > 0;
    return {
      ...merged,
      galleryPhotos: hasCustomPhotos
        ? merged.galleryPhotos
        : buildDefaultEditableGalleryPhotos(),
    };
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingGalleryIndex, setUploadingGalleryIndex] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setContentForm((prev) => {
      const merged = {
        ...RESTAURANT_CONFIG.defaultSiteContent,
        ...siteContent,
      };
      const hasIncomingPhotos =
        Array.isArray(siteContent?.galleryPhotos) && siteContent.galleryPhotos.length > 0;
      const hasPrevPhotos =
        Array.isArray(prev.galleryPhotos) && prev.galleryPhotos.length > 0;

      return {
        ...merged,
        galleryPhotos: hasIncomingPhotos
          ? siteContent.galleryPhotos
          : hasPrevPhotos
            ? prev.galleryPhotos
            : buildDefaultEditableGalleryPhotos(),
      };
    });
    setForm((prev) => ({
      ...prev,
      categoryId: prev.categoryId || categories[0]?.id || '',
    }));
  }, [siteContent, categories]);

  function triggerToast(message, isError = false) {
    setToast({ message, isError });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3000);
  }

  function updateContentField(field, value) {
    setContentForm((prev) => ({ ...prev, [field]: value }));
  }

  const galleryPhotos = useMemo(
    () => (Array.isArray(contentForm.galleryPhotos) ? contentForm.galleryPhotos : []),
    [contentForm.galleryPhotos]
  );

  function handleAddGalleryPhoto() {
    const newPhoto = {
      id: `photo-${Date.now()}`,
      category: 'especialidades',
      badge: 'Especialidades',
      title: 'Nueva fotografía',
      caption: '',
      src: PRESET_DISH_IMAGES[0]?.url || '',
      alt: 'Fotografía de Restaurant Fung Hua',
    };
    updateContentField('galleryPhotos', [...galleryPhotos, newPhoto]);
  }

  function handleResetDefaultGalleryPhotos() {
    updateContentField('galleryPhotos', buildDefaultEditableGalleryPhotos());
    triggerToast('Fotos base restauradas. Guarda para aplicar en /galeria');
  }

  function handleUpdateGalleryPhoto(index, field, value) {
    const next = galleryPhotos.map((photo, idx) => {
      if (idx !== index) return photo;
      const updated = { ...photo, [field]: value };
      if (field === 'title') {
        updated.alt = `${value || 'Fotografía'} — Restaurant Fung Hua Antofagasta`;
      }
      if (field === 'category') {
        updated.badge =
          value === 'salon'
            ? 'Salón y Ambiente'
            : value === 'platos'
              ? 'Platos'
              : 'Especialidades';
      }
      return updated;
    });
    updateContentField('galleryPhotos', next);
  }

  function handleMoveGalleryPhoto(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= galleryPhotos.length) return;
    const next = [...galleryPhotos];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    updateContentField('galleryPhotos', next);
  }

  function handleRemoveGalleryPhoto(index) {
    const next = galleryPhotos.filter((_, idx) => idx !== index);
    updateContentField('galleryPhotos', next);
  }

  async function handleGalleryFileChange(index, e) {
    const file = e.target.files?.[0];
    if (!file || !onUploadImage) return;

    setUploadingGalleryIndex(index);
    try {
      const uploadedUrl = await onUploadImage(file);
      if (uploadedUrl) {
        handleUpdateGalleryPhoto(index, 'src', uploadedUrl);
        triggerToast('Foto de galería subida correctamente');
      }
    } catch (err) {
      triggerToast(err?.message || 'No se pudo subir la foto de galería.', true);
    } finally {
      setUploadingGalleryIndex(null);
      e.target.value = '';
    }
  }

  const categoryMap = useMemo(() => {
    const map = new Map();
    categories.forEach((cat) => map.set(cat.id, cat.name));
    return map;
  }, [categories]);

  const availableCount = useMemo(
    () => items.filter((item) => item.available !== false).length,
    [items]
  );

  const filteredItems = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return items.filter((item) => {
      const catName = categoryMap.get(item.categoryId) || '';
      const matchCat = categoryFilter === 'todas' || item.categoryId === categoryFilter;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        catName.toLowerCase().includes(q) ||
        (item.tag || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [items, searchFilter, categoryFilter, categoryMap]);

  function handleUnlock(e) {
    e.preventDefault();
    if (passcodeInput.trim() === expectedPasscode) {
      setUnlocked(true);
      setAuthError('');
      setPasscodeInput('');
      try {
        sessionStorage.setItem(RESTAURANT_CONFIG.storageKeys.adminSession, '1');
      } catch {
        // Ignora restricciones de storage
      }
    } else {
      setAuthError('Clave incorrecta. Verifica la clave configurada para el panel.');
    }
  }

  function handleLock() {
    setUnlocked(false);
    try {
      sessionStorage.removeItem(RESTAURANT_CONFIG.storageKeys.adminSession);
    } catch {
      // Ignora restricciones de storage
    }
  }

  function resetForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || '',
    });
  }

  function handleStartEdit(dish) {
    setEditingId(dish.id);
    setForm({
      id: dish.id,
      name: dish.name || '',
      categoryId: dish.categoryId || categories[0]?.id || '',
      price: String(dish.price ?? ''),
      tag: dish.tag || '',
      description: dish.description || '',
      imageUrl: dish.imageUrl || '',
      featured: Boolean(dish.featured),
      available: dish.available !== false,
    });
  }

  function handleRemoveImage() {
    setForm((prev) => ({ ...prev, imageUrl: '' }));
    triggerToast('Imagen eliminada. Guarda los cambios para actualizar la carta.');
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file || !onUploadImage) return;

    setUploadingImage(true);
    try {
      const uploadedUrl = await onUploadImage(file);
      if (uploadedUrl) {
        setForm((prev) => ({ ...prev, imageUrl: uploadedUrl }));
        triggerToast('Fotografía subida correctamente');
      }
    } catch (err) {
      triggerToast(err?.message || 'No se pudo subir la imagen.', true);
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  }

  async function handleDishSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    setSaving(true);
    try {
      const payload = {
        id: editingId || slugifyDishId(form.name),
        name: form.name.trim(),
        categoryId: form.categoryId || categories[0]?.id || 'ofertas',
        price: Math.max(0, Number(form.price) || 0),
        tag: form.tag.trim() || (editingId ? '' : 'Nuevo'),
        description: form.description.trim(),
        imageUrl: form.imageUrl.trim(),
        featured: Boolean(form.featured),
        available: form.available !== false,
      };

      await onSaveItem(payload);
      triggerToast(editingId ? 'Plato actualizado en CLP' : 'Nuevo plato agregado');
      resetForm();
    } catch (err) {
      triggerToast(err?.message || 'Error al guardar el plato.', true);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleAvailability(dish) {
    setSaving(true);
    try {
      await onSaveItem({
        ...dish,
        available: dish.available === false ? true : false,
      });
      triggerToast('Disponibilidad actualizada');
    } catch (err) {
      triggerToast(err?.message || 'No se pudo cambiar disponibilidad.', true);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(dish) {
    setSaving(true);
    try {
      await onDeleteItem(dish.id);
      if (editingId === dish.id) resetForm();
      triggerToast('Ítem eliminado');
    } catch (err) {
      triggerToast(err?.message || 'No se pudo eliminar el ítem.', true);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSingleGalleryPhoto(index) {
    setSaving(true);
    try {
      await onSaveSiteContent(contentForm);
      triggerToast(`Foto #${index + 1} guardada`);
    } catch (err) {
      triggerToast(err?.message || 'No se pudo guardar la foto de galería.', true);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveTexts(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSiteContent(contentForm);
      triggerToast('Todos los textos, galería y promoción guardados');
    } catch (err) {
      triggerToast(err?.message || 'No se pudieron guardar los textos.', true);
    } finally {
      setSaving(false);
    }
  }

  const matchingPreset = PRESET_DISH_IMAGES.some((p) => p.url === form.imageUrl);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Encabezado superior de la página /admin */}
      <header className="bg-lacquer-deep text-on-lacquer-deep border-b border-aged-gold/30">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={logoFungHuaImg}
              alt={RESTAURANT_CONFIG.brand.fullName}
              className="hidden sm:block sm:h-16 w-auto max-w-[140px] object-contain shrink-0"
            />
            <div>
              <h1 className="font-headline text-2xl sm:text-3xl font-semibold text-on-lacquer-deep leading-tight">
                Panel de Administración
              </h1>
              <p className="text-xs text-aged-gold mt-0.5">
                Ruta privada /admin · Carta, precios en CLP, fotografías y promociones
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unlocked && (
              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-aged-gold/50 text-aged-gold hover:bg-aged-gold hover:text-on-aged-gold transition-colors text-xs font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  lock
                </span>
                <span>Bloquear vista</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-aged-gold text-on-aged-gold hover:bg-aged-gold-soft transition-colors text-xs font-semibold"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_back
              </span>
              <span>Ir al sitio público</span>
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal de la página */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-5 md:px-8 py-8">
        {!unlocked ? (
          <form
            onSubmit={handleUnlock}
            className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-4 max-w-md mx-auto mt-6 shadow-sm"
          >
            <div className="flex items-center gap-2 text-vermilion">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                verified_user
              </span>
              <h2 className="font-headline text-2xl font-semibold text-on-surface">
                Acceso Protegido
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant">
              Ingresa la clave de administración para editar platos, precios CLP y promociones.
            </p>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Clave de acceso
              </span>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Ingresa tu clave"
                required
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
              />
            </label>
            {authError && <p className="text-xs text-error font-medium">{authError}</p>}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors text-sm font-semibold"
            >
              Ingresar al Panel
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Pestañas + Toast */}
            <div
              role="tablist"
              aria-label="Secciones de administración"
              className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant"
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'menu'}
                  onClick={() => setActiveTab('menu')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 border-b-2 text-sm font-semibold transition-colors ${
                    activeTab === 'menu'
                      ? 'border-vermilion text-vermilion'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    restaurant_menu
                  </span>
                  <span>Carta, Precios y Fotos</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'content'}
                  onClick={() => setActiveTab('content')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 border-b-2 text-sm font-semibold transition-colors ${
                    activeTab === 'content'
                      ? 'border-vermilion text-vermilion'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    campaign
                  </span>
                  <span>Textos, Galería y Promoción</span>
                </button>
              </div>

              {toast && (
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded mb-1 text-xs font-semibold ${
                    toast.isError ? 'bg-error text-on-error' : 'bg-jade text-on-jade'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {toast.isError ? 'error' : 'check_circle'}
                  </span>
                  <span>{toast.message}</span>
                </div>
              )}
            </div>

            {activeTab === 'menu' ? (
              <div className="flex flex-col gap-6">
                {/* Métricas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-on-surface-variant">
                        Ítems en Carta
                      </p>
                      <p className="font-headline text-3xl font-semibold text-on-surface tabular-nums">
                        {items.length}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-3xl text-vermilion"
                      aria-hidden="true"
                    >
                      menu_book
                    </span>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-on-surface-variant">
                        Disponibles
                      </p>
                      <p className="font-headline text-3xl font-semibold text-jade tabular-nums">
                        {availableCount}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-3xl text-jade"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-on-surface-variant">
                        Categorías Activas
                      </p>
                      <p className="font-headline text-3xl font-semibold text-on-surface tabular-nums">
                        {categories.length}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-3xl text-aged-gold"
                      aria-hidden="true"
                    >
                      category
                    </span>
                  </div>
                </div>

                {/* Formulario Agregar / Editar compacto y estructurado */}
                <form
                  onSubmit={handleDishSubmit}
                  className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3.5">
                    <div>
                      <h2 className="font-headline text-xl font-semibold text-on-surface">
                        {editingId
                          ? 'Editar Plato / Bebida'
                          : 'Agregar o Editar Plato / Bebida'}
                      </h2>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Completa los datos del ítem, ajusta su precio en CLP y define su fotografía.
                      </p>
                    </div>
                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-3.5 py-1.5 rounded-lg border border-outline bg-surface text-on-surface hover:bg-surface-container transition-colors text-xs font-semibold"
                      >
                        Cancelar edición
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Columna izquierda: Datos del plato en filas limpias */}
                    <div className="lg:col-span-7 flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-on-surface">
                            Nombre del ítem
                          </span>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Ej. Te Pan Sau"
                            className="px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                          />
                        </label>

                        <label className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-on-surface">
                            Categoría
                          </span>
                          <select
                            value={form.categoryId}
                            onChange={(e) =>
                              setForm((p) => ({ ...p, categoryId: e.target.value }))
                            }
                            className="px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                          >
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-on-surface">
                            Precio (CLP)
                          </span>
                          <input
                            type="number"
                            required
                            min="0"
                            step="100"
                            value={form.price}
                            onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                            placeholder="22900"
                            className="px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface tabular-nums focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                          />
                        </label>

                        <label className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-on-surface">
                            Etiqueta editorial
                          </span>
                          <input
                            type="text"
                            value={form.tag}
                            onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
                            placeholder="Ej. Parrilla China, Nidos, Clásico"
                            className="px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                          />
                        </label>
                      </div>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold text-on-surface">
                          Descripción
                        </span>
                        <textarea
                          rows={3}
                          value={form.description}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, description: e.target.value }))
                          }
                          placeholder="Ingredientes, porciones y preparación al wok..."
                          className="px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface leading-relaxed focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none resize-none"
                        />
                      </label>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant">
                        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={form.available !== false}
                            onChange={(e) =>
                              setForm((p) => ({ ...p, available: e.target.checked }))
                            }
                            className="h-4 w-4 rounded border-outline-variant text-vermilion focus:ring-vermilion"
                          />
                          <span className="text-xs font-semibold text-on-surface">
                            Disponible en la carta pública
                          </span>
                        </label>

                        <button
                          type="submit"
                          disabled={saving || uploadingImage}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors text-sm font-semibold disabled:opacity-60 shadow-sm"
                        >
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            save
                          </span>
                          <span>
                            {saving
                              ? 'Guardando...'
                              : editingId
                                ? 'Guardar cambios'
                                : 'Agregar a la carta'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Columna derecha: Módulo compacto de Fotografía 4:3 */}
                    <div className="lg:col-span-5 p-4 rounded-xl bg-surface border border-outline-variant flex flex-col gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold text-on-surface">
                          Fotografía (4:3)
                        </span>
                        <select
                          value={
                            !form.imageUrl
                              ? '__none__'
                              : matchingPreset
                                ? form.imageUrl
                                : '__custom__'
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val === '__none__') {
                              setForm((p) => ({ ...p, imageUrl: '' }));
                            } else if (val !== '__custom__') {
                              setForm((p) => ({ ...p, imageUrl: val }));
                            }
                          }}
                          className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                        >
                          <option value="__none__">Sin fotografía</option>
                          {PRESET_DISH_IMAGES.map((preset) => (
                            <option key={preset.label} value={preset.url}>
                              {preset.label}
                            </option>
                          ))}
                          {!matchingPreset && form.imageUrl && (
                            <option value="__custom__">Imagen subida / personalizada</option>
                          )}
                        </select>
                      </label>

                      <div className="aspect-[4/3] w-full max-h-52 rounded-lg overflow-hidden border border-outline-variant bg-lacquer-charcoal flex items-center justify-center">
                        {form.imageUrl ? (
                          <img
                            src={form.imageUrl}
                            alt="Vista previa del plato"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs text-on-lacquer-deep/70 px-3 text-center">
                            Sin fotografía asignada
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold cursor-pointer transition-colors">
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            upload
                          </span>
                          <span>
                            {uploadingImage
                              ? 'Subiendo foto...'
                              : form.imageUrl
                                ? 'Cambiar foto'
                                : 'Subir foto desde dispositivo'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImage || saving}
                            onChange={handleFileChange}
                            className="hidden"
                          />
                        </label>

                        {form.imageUrl && (
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            disabled={saving || uploadingImage}
                            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-error/50 bg-error/10 hover:bg-error hover:text-on-error text-error transition-colors text-xs font-semibold"
                          >
                            <span className="material-symbols-outlined text-base" aria-hidden="true">
                              delete
                            </span>
                            <span>Quitar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </form>

                {/* Filtros del listado */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="relative flex-1">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-base"
                    >
                      search
                    </span>
                    <input
                      type="search"
                      value={searchFilter}
                      onChange={(e) => setSearchFilter(e.target.value)}
                      placeholder="Filtrar ítems de la carta..."
                      className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface placeholder:text-outline focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                    />
                  </div>

                  <select
                    aria-label="Filtrar por categoría"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                  >
                    <option value="todas">Todas las categorías</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Listado de ítems */}
                <div className="flex flex-col gap-2">
                  {filteredItems.map((dish) => {
                    const catName = categoryMap.get(dish.categoryId) || 'Especialidad';
                    const isAvailable = dish.available !== false;

                    return (
                      <div
                        key={dish.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant"
                      >
                        <div className="flex items-center gap-4 min-w-0 flex-1">
                          {dish.imageUrl ? (
                            <img
                              src={dish.imageUrl}
                              alt={dish.name}
                              className="w-16 aspect-[4/3] object-cover rounded shrink-0 bg-lacquer-charcoal"
                            />
                          ) : (
                            <div className="w-16 aspect-[4/3] rounded shrink-0 bg-lacquer-charcoal flex items-center justify-center text-[10px] text-on-lacquer-deep/70">
                              Sin foto
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-base font-semibold text-on-surface truncate">
                              {dish.name}
                            </p>
                            <p className="text-xs text-on-surface-variant truncate">
                              {catName}
                              {dish.tag ? ` · ${dish.tag}` : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="text-base font-bold text-vermilion tabular-nums">
                            {formatCLP(dish.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(dish)}
                            className="px-3 py-1 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-vermilion text-xs font-semibold"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(dish)}
                            className={`px-3 py-1 rounded text-xs font-semibold ${
                              isAvailable
                                ? 'bg-jade text-on-jade'
                                : 'bg-outline text-on-primary'
                            }`}
                          >
                            {isAvailable ? 'Disponible' : 'Agotado'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(dish)}
                            aria-label={`Eliminar ${dish.name}`}
                            className="w-8 h-8 rounded bg-error text-on-error flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-base" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSaveTexts}
                className="p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-6"
              >
                {/* 1. Navbar */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Navbar (Barra Superior y Menú Móvil)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Marca</span>
                      <input
                        type="text"
                        value={contentForm.navBrandLabel || ''}
                        onChange={(e) => updateContentField('navBrandLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Subtítulo</span>
                      <input
                        type="text"
                        value={contentForm.navSubLabel || ''}
                        onChange={(e) => updateContentField('navSubLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Menú Móvil</span>
                      <input
                        type="text"
                        value={contentForm.navMobileMenuTitle || ''}
                        onChange={(e) => updateContentField('navMobileMenuTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Enlace Carta</span>
                      <input
                        type="text"
                        value={contentForm.navLinkMenu || ''}
                        onChange={(e) => updateContentField('navLinkMenu', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Enlace Nosotros</span>
                      <input
                        type="text"
                        value={contentForm.navLinkAbout || ''}
                        onChange={(e) => updateContentField('navLinkAbout', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Enlace Galería</span>
                      <input
                        type="text"
                        value={contentForm.navLinkGallery || ''}
                        onChange={(e) => updateContentField('navLinkGallery', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Enlace Ubicación</span>
                      <input
                        type="text"
                        value={contentForm.navLinkLocation || ''}
                        onChange={(e) => updateContentField('navLinkLocation', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Móvil · Carta</span>
                      <input
                        type="text"
                        value={contentForm.navMobileLinkMenu || ''}
                        onChange={(e) => updateContentField('navMobileLinkMenu', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Móvil · Nosotros</span>
                      <input
                        type="text"
                        value={contentForm.navMobileLinkAbout || ''}
                        onChange={(e) => updateContentField('navMobileLinkAbout', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Móvil · Galería</span>
                      <input
                        type="text"
                        value={contentForm.navMobileLinkGallery || ''}
                        onChange={(e) => updateContentField('navMobileLinkGallery', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Móvil · Ubicación</span>
                      <input
                        type="text"
                        value={contentForm.navMobileLinkLocation || ''}
                        onChange={(e) => updateContentField('navMobileLinkLocation', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Dirección al pie del Menú Móvil</span>
                      <input
                        type="text"
                        value={contentForm.navMobileAddress || ''}
                        onChange={(e) => updateContentField('navMobileAddress', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                {/* 2. Hero y Parallax */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Hero y Capa Parallax
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-vermilion">
                      <input
                        type="checkbox"
                        checked={contentForm.promoBannerActive !== false}
                        onChange={(e) => updateContentField('promoBannerActive', e.target.checked)}
                        className="h-4 w-4 rounded border-outline-variant"
                      />
                      <span>Mostrar badge / bloque promocional</span>
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Badge Promocional</span>
                      <input
                        type="text"
                        value={contentForm.promoBannerBadge || ''}
                        onChange={(e) => updateContentField('promoBannerBadge', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Eyebrow del Hero</span>
                      <input
                        type="text"
                        value={contentForm.heroEyebrow || ''}
                        onChange={(e) => updateContentField('heroEyebrow', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Titular Principal (H1)</span>
                      <input
                        type="text"
                        value={contentForm.heroTitle || ''}
                        onChange={(e) => updateContentField('heroTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Bajada del Hero</span>
                      <textarea
                        rows={2}
                        value={contentForm.heroSubtitle || ''}
                        onChange={(e) => updateContentField('heroSubtitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Principal</span>
                      <input
                        type="text"
                        value={contentForm.heroPrimaryCta || ''}
                        onChange={(e) => updateContentField('heroPrimaryCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Secundario</span>
                      <input
                        type="text"
                        value={contentForm.heroSecondaryCta || ''}
                        onChange={(e) => updateContentField('heroSecondaryCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Aviso Deslizar</span>
                      <input
                        type="text"
                        value={contentForm.heroScrollHint || ''}
                        onChange={(e) => updateContentField('heroScrollHint', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Estado Activo</span>
                        <input
                          type="text"
                          value={contentForm.heroPlayingLabel || ''}
                          onChange={(e) => updateContentField('heroPlayingLabel', e.target.value)}
                          className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Estado Pausado</span>
                        <input
                          type="text"
                          value={contentForm.heroPausedLabel || ''}
                          onChange={(e) => updateContentField('heroPausedLabel', e.target.value)}
                          className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Capa Parallax</span>
                      <input
                        type="text"
                        value={contentForm.heroParallaxTitle || ''}
                        onChange={(e) => updateContentField('heroParallaxTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Subtítulo Capa Parallax</span>
                      <input
                        type="text"
                        value={contentForm.heroParallaxSubtitle || ''}
                        onChange={(e) => updateContentField('heroParallaxSubtitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                {/* 3. Carta */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Carta Digital
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Eyebrow Carta</span>
                      <input
                        type="text"
                        value={contentForm.menuEyebrow || ''}
                        onChange={(e) => updateContentField('menuEyebrow', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Placeholder Buscador</span>
                      <input
                        type="text"
                        value={contentForm.menuSearchPlaceholder || ''}
                        onChange={(e) => updateContentField('menuSearchPlaceholder', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Búsqueda</span>
                      <input
                        type="text"
                        value={contentForm.menuSearchResultsTitle || ''}
                        onChange={(e) => updateContentField('menuSearchResultsTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Móvil Categoría</span>
                      <input
                        type="text"
                        value={contentForm.menuMobileCategoryLabel || ''}
                        onChange={(e) => updateContentField('menuMobileCategoryLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Abrir Móvil</span>
                      <input
                        type="text"
                        value={contentForm.menuMobileExpandLabel || ''}
                        onChange={(e) => updateContentField('menuMobileExpandLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Ocultar Móvil</span>
                      <input
                        type="text"
                        value={contentForm.menuMobileCollapseLabel || ''}
                        onChange={(e) => updateContentField('menuMobileCollapseLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Mensaje Sin Resultados</span>
                      <input
                        type="text"
                        value={contentForm.menuEmptyMessage || ''}
                        onChange={(e) => updateContentField('menuEmptyMessage', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Limpiar Búsqueda</span>
                      <input
                        type="text"
                        value={contentForm.menuClearSearchLabel || ''}
                        onChange={(e) => updateContentField('menuClearSearchLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Estado Disponible</span>
                      <input
                        type="text"
                        value={contentForm.menuAvailableLabel || ''}
                        onChange={(e) => updateContentField('menuAvailableLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Estado Agotado</span>
                      <input
                        type="text"
                        value={contentForm.menuSoldOutLabel || ''}
                        onChange={(e) => updateContentField('menuSoldOutLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                {/* 4. Nosotros y Promoción */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Nosotros, Métricas y Promoción
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Eyebrow Nosotros</span>
                      <input
                        type="text"
                        value={contentForm.aboutEyebrow || ''}
                        onChange={(e) => updateContentField('aboutEyebrow', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Nosotros</span>
                      <input
                        type="text"
                        value={contentForm.aboutTitle || ''}
                        onChange={(e) => updateContentField('aboutTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Descripción Nosotros</span>
                      <textarea
                        rows={2}
                        value={contentForm.aboutDescription || ''}
                        onChange={(e) => updateContentField('aboutDescription', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 1 Valor</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat1Value || ''}
                          onChange={(e) => updateContentField('aboutStat1Value', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 1 Texto</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat1Label || ''}
                          onChange={(e) => updateContentField('aboutStat1Label', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 2 Valor</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat2Value || ''}
                          onChange={(e) => updateContentField('aboutStat2Value', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 2 Texto</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat2Label || ''}
                          onChange={(e) => updateContentField('aboutStat2Label', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 3 Valor</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat3Value || ''}
                          onChange={(e) => updateContentField('aboutStat3Value', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-on-surface">Métrica 3 Texto</span>
                        <input
                          type="text"
                          value={contentForm.aboutStat3Label || ''}
                          onChange={(e) => updateContentField('aboutStat3Label', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Bloque Promocional</span>
                      <input
                        type="text"
                        value={contentForm.promoBannerTitle || ''}
                        onChange={(e) => updateContentField('promoBannerTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Texto Bloque Promocional</span>
                      <textarea
                        rows={2}
                        value={contentForm.promoBannerText || ''}
                        onChange={(e) => updateContentField('promoBannerText', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Ofertas</span>
                      <input
                        type="text"
                        value={contentForm.promoOffersCta || ''}
                        onChange={(e) => updateContentField('promoOffersCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón WhatsApp Promo</span>
                      <input
                        type="text"
                        value={contentForm.promoWhatsappCta || ''}
                        onChange={(e) => updateContentField('promoWhatsappCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Mensaje WhatsApp Promos</span>
                      <input
                        type="text"
                        value={contentForm.aboutWhatsappMessage || ''}
                        onChange={(e) => updateContentField('aboutWhatsappMessage', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                {/* 5. Página /galeria */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                      Página de Galería (/galeria)
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleResetDefaultGalleryPhotos}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-xs font-semibold hover:bg-surface-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-base" aria-hidden="true">
                          restart_alt
                        </span>
                        <span>Restaurar fotos base</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAddGalleryPhoto}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-vermilion text-on-vermilion text-xs font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-base" aria-hidden="true">
                          add_photo_alternate
                        </span>
                        <span>Agregar foto a galería</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Antetítulo Galería</span>
                      <input
                        type="text"
                        value={contentForm.galleryEyebrow || ''}
                        onChange={(e) => updateContentField('galleryEyebrow', e.target.value)}
                        placeholder="Galería Fotográfica"
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Galería (H1)</span>
                      <input
                        type="text"
                        value={contentForm.galleryPageTitle || ''}
                        onChange={(e) => updateContentField('galleryPageTitle', e.target.value)}
                        placeholder="Galería de Nuestra Casa"
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Subtítulo Galería</span>
                      <textarea
                        rows={2}
                        value={contentForm.galleryPageSubtitle || ''}
                        onChange={(e) => updateContentField('galleryPageSubtitle', e.target.value)}
                        placeholder="Un recorrido visual por nuestro salón, nuestros platos y las preparaciones tradicionales..."
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>

                  {galleryPhotos.length === 0 ? (
                    <p className="text-xs text-on-surface-variant rounded-lg bg-surface-container-low border border-outline-variant p-4">
                      No hay fotos en la lista actual. Usa “Agregar foto a galería” o “Restaurar fotos base” y guarda los cambios.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {galleryPhotos.map((photo, idx) => (
                        <div
                          key={photo.id || idx}
                          className="relative p-4 pb-14 md:pb-12 rounded-lg bg-surface-container-low border border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                        >
                          <div className="md:col-span-3 flex flex-col gap-2">
                            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-outline-variant bg-lacquer-charcoal flex items-center justify-center">
                              {photo.src ? (
                                <img
                                  src={photo.src}
                                  alt={photo.alt || photo.title || `Foto ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-xs text-on-lacquer-deep/70">Sin imagen</span>
                              )}
                            </div>

                            {onUploadImage && (
                              <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface hover:bg-surface-container text-on-surface text-xs font-semibold cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                  upload
                                </span>
                                <span>
                                  {uploadingGalleryIndex === idx ? 'Subiendo...' : 'Cambiar / Subir foto'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  disabled={uploadingGalleryIndex === idx || saving}
                                  onChange={(e) => handleGalleryFileChange(idx, e)}
                                  className="hidden"
                                />
                              </label>
                            )}
                          </div>

                          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <label className="flex flex-col gap-1">
                              <span className="text-xs font-semibold text-on-surface">Título</span>
                              <input
                                type="text"
                                value={photo.title || ''}
                                onChange={(e) =>
                                  handleUpdateGalleryPhoto(idx, 'title', e.target.value)
                                }
                                className="px-3 py-2 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface"
                              />
                            </label>

                            <label className="flex flex-col gap-1">
                              <span className="text-xs font-semibold text-on-surface">Categoría</span>
                              <select
                                value={photo.category === 'wok' ? 'platos' : photo.category || 'especialidades'}
                                onChange={(e) =>
                                  handleUpdateGalleryPhoto(idx, 'category', e.target.value)
                                }
                                className="px-3 py-2 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface"
                              >
                                <option value="salon">Salón y Ambiente</option>
                                <option value="platos">Platos</option>
                                <option value="especialidades">Especialidades</option>
                              </select>
                            </label>

                            <label className="sm:col-span-2 flex flex-col gap-1">
                              <span className="text-xs font-semibold text-on-surface">URL de imagen</span>
                              <input
                                type="text"
                                value={photo.src || ''}
                                onChange={(e) =>
                                  handleUpdateGalleryPhoto(idx, 'src', e.target.value)
                                }
                                placeholder="https://..."
                                className="px-3 py-2 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface"
                              />
                            </label>

                            <label className="sm:col-span-2 flex flex-col gap-1">
                              <span className="text-xs font-semibold text-on-surface">Descripción</span>
                              <input
                                type="text"
                                value={photo.caption || ''}
                                onChange={(e) =>
                                  handleUpdateGalleryPhoto(idx, 'caption', e.target.value)
                                }
                                className="px-3 py-2 rounded-lg bg-surface border border-outline-variant text-sm text-on-surface"
                              />
                            </label>
                          </div>

                          <div className="md:col-span-2 flex md:flex-col items-center justify-end gap-2">
                            <button
                              type="button"
                              aria-label={`Subir foto ${idx + 1}`}
                              disabled={idx === 0}
                              onClick={() => handleMoveGalleryPhoto(idx, -1)}
                              className="w-8 h-8 rounded border border-outline-variant bg-surface text-on-surface disabled:opacity-40 flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-base" aria-hidden="true">
                                arrow_upward
                              </span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Bajar foto ${idx + 1}`}
                              disabled={idx === galleryPhotos.length - 1}
                              onClick={() => handleMoveGalleryPhoto(idx, 1)}
                              className="w-8 h-8 rounded border border-outline-variant bg-surface text-on-surface disabled:opacity-40 flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-base" aria-hidden="true">
                                arrow_downward
                              </span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Eliminar foto ${idx + 1}`}
                              onClick={() => handleRemoveGalleryPhoto(idx)}
                              className="w-8 h-8 rounded bg-error text-on-error flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-base" aria-hidden="true">
                                delete
                              </span>
                            </button>
                          </div>

                          <button
                            type="button"
                            disabled={saving || uploadingGalleryIndex === idx}
                            onClick={() => handleSaveSingleGalleryPhoto(idx)}
                            aria-label={`Guardar cambios de foto ${idx + 1}`}
                            title="Guardar cambios de esta foto"
                            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors text-xs font-semibold disabled:opacity-60 shadow-sm"
                          >
                            <span className="material-symbols-outlined text-sm" aria-hidden="true">
                              save
                            </span>
                            <span>{saving ? 'Guardando...' : 'Guardar'}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 6. Ubicación y Horarios */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Ubicación y Horarios
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Eyebrow Ubicación</span>
                      <input
                        type="text"
                        value={contentForm.locationEyebrow || ''}
                        onChange={(e) => updateContentField('locationEyebrow', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Ubicación</span>
                      <input
                        type="text"
                        value={contentForm.locationTitle || ''}
                        onChange={(e) => updateContentField('locationTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Bajada Ubicación</span>
                      <textarea
                        rows={2}
                        value={contentForm.locationSubtitle || ''}
                        onChange={(e) => updateContentField('locationSubtitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Dirección</span>
                      <input
                        type="text"
                        value={contentForm.locationAddressLabel || ''}
                        onChange={(e) => updateContentField('locationAddressLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Horarios</span>
                      <input
                        type="text"
                        value={contentForm.locationHoursLabel || ''}
                        onChange={(e) => updateContentField('locationHoursLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Teléfonos</span>
                      <input
                        type="text"
                        value={contentForm.locationPhonesLabel || ''}
                        onChange={(e) => updateContentField('locationPhonesLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Instagram</span>
                      <input
                        type="text"
                        value={contentForm.locationInstagramLabel || ''}
                        onChange={(e) => updateContentField('locationInstagramLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón WhatsApp</span>
                      <input
                        type="text"
                        value={contentForm.locationWhatsappCta || ''}
                        onChange={(e) => updateContentField('locationWhatsappCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón Google Maps</span>
                      <input
                        type="text"
                        value={contentForm.locationMapsCta || ''}
                        onChange={(e) => updateContentField('locationMapsCta', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                {/* 7. Footer y Carga / Flotante */}
                <div className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-vermilion">
                    Footer, Carga y Botón Flotante
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Descripción Footer</span>
                      <textarea
                        rows={2}
                        value={contentForm.footerDescription || ''}
                        onChange={(e) => updateContentField('footerDescription', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Columna Footer</span>
                      <input
                        type="text"
                        value={contentForm.footerAddressHeading || ''}
                        onChange={(e) => updateContentField('footerAddressHeading', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Dirección Footer</span>
                      <input
                        type="text"
                        value={contentForm.footerAddressText || ''}
                        onChange={(e) => updateContentField('footerAddressText', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Botón WhatsApp Footer</span>
                      <input
                        type="text"
                        value={contentForm.footerWhatsappLabel || ''}
                        onChange={(e) => updateContentField('footerWhatsappLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Mensaje WhatsApp Footer</span>
                      <input
                        type="text"
                        value={contentForm.footerWhatsappMessage || ''}
                        onChange={(e) => updateContentField('footerWhatsappMessage', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="md:col-span-2 flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Copyright Footer</span>
                      <input
                        type="text"
                        value={contentForm.footerCopyright || ''}
                        onChange={(e) => updateContentField('footerCopyright', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Título Pantalla de Carga</span>
                      <input
                        type="text"
                        value={contentForm.loadingBrandTitle || ''}
                        onChange={(e) => updateContentField('loadingBrandTitle', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Mensaje Pantalla de Carga</span>
                      <input
                        type="text"
                        value={contentForm.loadingMessage || ''}
                        onChange={(e) => updateContentField('loadingMessage', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Etiqueta Botón Flotante</span>
                      <input
                        type="text"
                        value={contentForm.whatsappFloatLabel || ''}
                        onChange={(e) => updateContentField('whatsappFloatLabel', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-on-surface">Mensaje Botón Flotante</span>
                      <input
                        type="text"
                        value={contentForm.whatsappFloatMessage || ''}
                        onChange={(e) => updateContentField('whatsappFloatMessage', e.target.value)}
                        className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-sm text-on-surface"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-4 border-t border-outline-variant">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors text-sm font-semibold disabled:opacity-60"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      check
                    </span>
                    <span>
                      {saving ? 'Guardando...' : 'Guardar textos, galería y promoción'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </main>

      {/* Pie inferior de la página /admin */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-on-surface-variant">
            {RESTAURANT_CONFIG.brand.fullName} · {RESTAURANT_CONFIG.contact.address}
          </span>
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-outline text-on-surface hover:bg-surface-container transition-colors text-xs font-semibold"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              open_in_new
            </span>
            <span>Ver Carta Pública</span>
          </button>
        </div>
      </footer>
    </div>
  );
}