import { useState } from 'react';
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, ChevronRight, FolderOpen } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface FormState {
  name: string;
  slug: string;
  icon: string;
}

export default function CategorySection() {
  const utils = trpc.useUtils();
  const { data: dbCategories = [], isLoading } = trpc.categories.listAll.useQuery();

  const [expanded, setExpanded] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>({ name: '', slug: '', icon: '📁' });
  const [subForm, setSubForm] = useState<{ parentId: number; name: string } | null>(null);

  const createMutation = trpc.categories.create.useMutation({
    onSuccess: () => { utils.categories.listAll.invalidate(); toast.success('Kategori eklendi'); resetForm(); },
    onError: (e) => toast.error(e.message),
  });

  const updateMutation = trpc.categories.update.useMutation({
    onSuccess: () => { utils.categories.listAll.invalidate(); toast.success('Kategori güncellendi'); resetForm(); },
    onError: (e) => toast.error(e.message),
  });

  const deleteMutation = trpc.categories.delete.useMutation({
    onSuccess: () => { utils.categories.listAll.invalidate(); toast.success('Kategori silindi'); },
    onError: (e) => toast.error(e.message),
  });

  const toggleMutation = trpc.categories.toggle.useMutation({
    onSuccess: () => utils.categories.listAll.invalidate(),
    onError: (e) => toast.error(e.message),
  });

  const addSubMutation = trpc.categories.addSub.useMutation({
    onSuccess: () => { utils.categories.listAll.invalidate(); toast.success('Alt kategori eklendi'); setSubForm(null); },
    onError: (e) => toast.error(e.message),
  });

  const deleteSubMutation = trpc.categories.deleteSub.useMutation({
    onSuccess: () => { utils.categories.listAll.invalidate(); toast.success('Alt kategori silindi'); },
    onError: (e) => toast.error(e.message),
  });

  const toggleSubMutation = trpc.categories.toggleSub.useMutation({
    onSuccess: () => utils.categories.listAll.invalidate(),
    onError: (e) => toast.error(e.message),
  });

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ name: '', slug: '', icon: '📁' });
  };

  const startEdit = (cat: typeof dbCategories[0]) => {
    setEditingId(cat.id);
    setForm({ name: cat.name, slug: cat.slug, icon: cat.icon });
    setShowForm(true);
  };

  const saveCategory = () => {
    if (!form.name.trim()) return;
    if (editingId !== null) {
      updateMutation.mutate({ id: editingId, name: form.name, slug: form.slug, icon: form.icon });
    } else {
      createMutation.mutate({ name: form.name, slug: form.slug, icon: form.icon });
    }
  };

  const deleteCategory = (id: number) => {
    if (confirm('Bu kategoriyi silmek istediğinizden emin misiniz?'))
      deleteMutation.mutate({ id });
  };

  const addSubCategory = (parentId: number) => {
    if (!subForm?.name.trim()) return;
    const slug = subForm.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    addSubMutation.mutate({ categoryId: parentId, name: subForm.name, slug });
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">
          <FolderOpen size={20} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'hsl(var(--accent))' }} />
          Kategori Yönetimi
        </h2>
        <div className="admin-section-actions">
          <button className="admin-btn-primary" onClick={() => { resetForm(); setShowForm(true); }}>
            <Plus size={14} /> Yeni Kategori
          </button>
        </div>
      </div>

      {showForm && (
        <div className="admin-card" style={{ marginBottom: '1.25rem' }}>
          <div className="admin-card-header">
            <span className="admin-card-title">{editingId ? 'Kategori Düzenle' : 'Yeni Kategori Ekle'}</span>
          </div>
          <div className="cat-form-grid">
            <div className="cat-form-field">
              <label className="cat-form-label">İkon (emoji)</label>
              <input className="cat-form-input" value={form.icon} maxLength={4} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} placeholder="📁" />
            </div>
            <div className="cat-form-field" style={{ flex: 2 }}>
              <label className="cat-form-label">Kategori Adı *</label>
              <input className="cat-form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') }))} placeholder="Örn: Oyun Para" />
            </div>
            <div className="cat-form-field" style={{ flex: 2 }}>
              <label className="cat-form-label">Slug</label>
              <input className="cat-form-input" value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="oyun-para" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.85rem' }}>
            <button className="admin-btn-primary" onClick={saveCategory} disabled={createMutation.isPending || updateMutation.isPending}>
              {(createMutation.isPending || updateMutation.isPending) ? 'Kaydediliyor…' : 'Kaydet'}
            </button>
            <button className="admin-btn-outline" onClick={resetForm}>İptal</button>
          </div>
        </div>
      )}

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {isLoading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}>Yükleniyor…</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: 36 }}></th>
                <th>Kategori</th>
                <th>Slug</th>
                <th>Alt Kategori</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {dbCategories.map(cat => (
                <>
                  <tr key={cat.id}>
                    <td>
                      <button
                        className="admin-action-btn"
                        style={{ background: 'transparent', border: 'none' }}
                        onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
                      >
                        <ChevronRight size={14} style={{ transform: expanded === cat.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }} />
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>{cat.icon}</span>
                        <span style={{ fontWeight: 600 }}>{cat.name}</span>
                      </div>
                    </td>
                    <td><code className="mono text-muted" style={{ fontSize: '0.75rem' }}>{cat.slug}</code></td>
                    <td className="text-muted">{cat.subCategories.length} alt kategori</td>
                    <td>
                      <button
                        className={`toggle-btn ${cat.isActive ? 'toggle-on' : 'toggle-off'}`}
                        onClick={() => toggleMutation.mutate({ id: cat.id })}
                        disabled={toggleMutation.isPending}
                      >
                        {cat.isActive ? <ToggleRight size={12} style={{ marginRight: 3 }} /> : <ToggleLeft size={12} style={{ marginRight: 3 }} />}
                        {cat.isActive ? 'Aktif' : 'Pasif'}
                      </button>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button className="admin-action-btn" title="Alt Kategori Ekle" onClick={() => setSubForm({ parentId: cat.id, name: '' })}>
                          <Plus size={13} />
                        </button>
                        <button className="admin-action-btn" title="Düzenle" onClick={() => startEdit(cat)}>
                          <Edit size={13} />
                        </button>
                        <button className="admin-action-btn admin-action-danger" title="Sil" onClick={() => deleteCategory(cat.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {subForm?.parentId === cat.id && (
                    <tr key={`${cat.id}-subform`}>
                      <td></td>
                      <td colSpan={5}>
                        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', padding: '0.4rem 0' }}>
                          <input
                            className="admin-word-input"
                            style={{ maxWidth: 260 }}
                            placeholder="Alt kategori adı…"
                            value={subForm.name}
                            onChange={e => setSubForm({ ...subForm, name: e.target.value })}
                            onKeyDown={e => e.key === 'Enter' && addSubCategory(cat.id)}
                            autoFocus
                          />
                          <button className="admin-btn-primary" style={{ padding: '0.4rem 0.85rem' }} onClick={() => addSubCategory(cat.id)} disabled={addSubMutation.isPending}>Ekle</button>
                          <button className="admin-btn-outline" style={{ padding: '0.4rem 0.85rem' }} onClick={() => setSubForm(null)}>İptal</button>
                        </div>
                      </td>
                    </tr>
                  )}

                  {expanded === cat.id && cat.subCategories.map(sub => (
                    <tr key={sub.id} style={{ background: 'hsl(var(--muted) / 0.3)' }}>
                      <td></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '1rem' }}>
                          <span style={{ color: 'hsl(var(--muted-foreground))' }}>└</span>
                          <span style={{ fontSize: '0.82rem' }}>{sub.name}</span>
                        </div>
                      </td>
                      <td className="text-muted" style={{ fontSize: '0.75rem' }}>{sub.slug}</td>
                      <td></td>
                      <td>
                        <button
                          className={`toggle-btn ${sub.isActive ? 'toggle-on' : 'toggle-off'}`}
                          onClick={() => toggleSubMutation.mutate({ id: sub.id })}
                          disabled={toggleSubMutation.isPending}
                        >
                          {sub.isActive ? 'Aktif' : 'Pasif'}
                        </button>
                      </td>
                      <td>
                        <div className="admin-actions">
                          <button className="admin-action-btn admin-action-danger" title="Sil"
                            onClick={() => deleteSubMutation.mutate({ id: sub.id })}
                            disabled={deleteSubMutation.isPending}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
