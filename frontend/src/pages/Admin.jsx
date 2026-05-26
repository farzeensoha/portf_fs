import { useCallback } from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { api, setToken, clearToken, getToken, fileToDataUri } from "../services/api";
import {
  LogOut, Plus, Pencil, Trash2, Save, X, ChevronDown, Image as ImageIcon, Upload,
} from "lucide-react";

const SECTIONS = [
  { key: "profile", label: "Profile" },
  { key: "hero-images", label: "Hero Images" },
  { key: "experiences", label: "Experience" },
  { key: "education", label: "Education" },
  { key: "events", label: "Events (Beyond the Audience)" },
  { key: "certifications", label: "Certifications" },
  { key: "projects", label: "Projects" },
  { key: "skills", label: "Skills" },
];

const FIELDS = {
  "hero-images": [
    { key: "image", label: "Image", type: "image" },
    { key: "alt", label: "Alt Text" },
    { key: "order", label: "Order", type: "number" },
  ],
  experiences: [
    { key: "company", label: "Company" },
    { key: "role", label: "Role" },
    { key: "year", label: "Year (e.g. 2023 — Present)" },
    { key: "tech_stack", label: "Tech Stack (comma separated)", type: "list" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "order", label: "Order", type: "number" },
  ],
  education: [
    { key: "institution", label: "Institution" },
    { key: "degree", label: "Degree" },
    { key: "year", label: "Year" },
    { key: "grade", label: "Grade" },
    { key: "recognition", label: "Recognition" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "order", label: "Order", type: "number" },
  ],
  events: [
    { key: "title", label: "Title" },
    { key: "photo", label: "Photo", type: "image" },
    { key: "certificate_link", label: "Certificate Link" },
    { key: "description", label: "Description (Markdown)", type: "textarea" },
    { key: "order", label: "Order", type: "number" },
  ],
  certifications: [
    { key: "title", label: "Title" },
    { key: "issuer", label: "Issuer" },
    { key: "year", label: "Year" },
    { key: "image", label: "Certificate Image", type: "image" },
    { key: "link", label: "Link" },
    { key: "order", label: "Order", type: "number" },
  ],
  projects: [
    { key: "title", label: "Title" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "tech_stack", label: "Tech Stack (comma separated)", type: "list" },
    { key: "repo_url", label: "Repository URL" },
    { key: "demo_url", label: "Demo URL" },
    { key: "image", label: "Image", type: "image" },
    { key: "order", label: "Order", type: "number" },
  ],
  skills: [
    { key: "name", label: "Name" },
    { key: "category", label: "Category" },
    { key: "order", label: "Order", type: "number" },
  ],
};

const PROFILE_FIELDS = [
  { key: "name", label: "Name" },
  { key: "headline", label: "Headline" },
  { key: "bio", label: "Bio", type: "textarea" },
  { key: "email", label: "Email" },
  { key: "linkedin", label: "LinkedIn URL" },
  { key: "location", label: "Location" },
  { key: "resume_url", label: "Resume URL" },
];

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [section, setSection] = useState("profile");

  useEffect(() => {
    if (!getToken()) return;
    api
      .verify()
      .then(() => setAuthed(true))
      .catch(() => clearToken());
  }, []);

  const login = async (e) => {
    e.preventDefault();
    try {
      const { token } = await api.login(password);
      setToken(token);
      setAuthed(true);
      toast.success("Welcome back.");
    } catch {
      toast.error("Invalid password.");
    }
  };

  const logout = () => {
    clearToken();
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center px-6">
        <form
          onSubmit={login}
          className="glass rounded-2xl p-10 w-full max-w-md"
          data-testid="admin-login-form"
        >
          <p className="label-eyebrow mb-3">— Restricted</p>
          <h1 className="font-serif-display text-4xl font-light mb-2">Admin Access</h1>
          <p className="text-sm text-[#A1A1AA] mb-8">
            Enter your password to manage portfolio content.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            data-testid="admin-password-input"
            className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-3 text-sm text-white mb-6"
          />
          <button
            type="submit"
            data-testid="admin-login-btn"
            className="w-full bg-[#7A907C] hover:bg-white hover:text-black text-white px-6 py-3 text-xs tracking-[0.25em] uppercase transition"
          >
            Enter
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white">
      <header className="border-b border-white/8 px-6 sm:px-10 py-5 flex justify-between items-center">
        <div>
          <p className="label-eyebrow">— Dashboard</p>
          <h1 className="font-serif-display text-2xl">Content Manager</h1>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-xs uppercase tracking-[0.22em] text-[#A1A1AA] hover:text-white">
            View site
          </a>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A1A1AA] hover:text-white"
            data-testid="admin-logout-btn"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      <div className="px-6 sm:px-10 py-10 max-w-6xl mx-auto">
        <label className="label-eyebrow block mb-3">Select Section</label>
        <div className="relative inline-block mb-10">
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            data-testid="admin-section-select"
            className="appearance-none bg-[#121216] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-5 py-3 pr-12 text-sm text-white min-w-[260px]"
          >
            {SECTIONS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-[#7A907C]" />
        </div>

        {section === "profile" ? (
          <ProfileEditor />
        ) : (
          <SectionEditor key={section} section={section} />
        )}
      </div>
    </div>
  );
}

function ProfileEditor() {
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getProfile().then(setData);
  }, []);

  if (!data) return <p className="text-[#A1A1AA]">Loading…</p>;

  const save = async () => {
    setSaving(true);
    try {
      await api.updateProfile(data);
      toast.success("Profile updated.");
    } catch {
      toast.error("Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5 max-w-2xl" data-testid="profile-editor">
      {PROFILE_FIELDS.map((f) => (
        <FieldInput
          key={f.key}
          field={f}
          value={data[f.key]}
          onChange={(v) => setData({ ...data, [f.key]: v })}
        />
      ))}
      <button
        onClick={save}
        disabled={saving}
        data-testid="profile-save-btn"
        className="inline-flex items-center gap-2 bg-[#7A907C] hover:bg-white hover:text-black text-white px-6 py-3 text-xs tracking-[0.25em] uppercase disabled:opacity-50"
      >
        <Save className="h-4 w-4" /> {saving ? "Saving…" : "Save Profile"}
      </button>
    </div>
  );
}

function SectionEditor({ section }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(() => {
    api.list(section).then(setItems);
  }, [section]);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await api.remove(section, id);
      toast.success("Deleted.");
      load();
    } catch { toast.error("Delete failed."); }
  };

  return (
    <div data-testid={`section-editor-${section}`}>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-[#A1A1AA]">
          {items.length} item{items.length !== 1 && "s"}
        </p>
        <button
          onClick={() => { setAdding(true); setEditing(null); }}
          data-testid="admin-add-btn"
          className="inline-flex items-center gap-2 border border-[#7A907C] text-[#9EB2A2] hover:bg-[#7A907C] hover:text-black px-5 py-2.5 text-xs tracking-[0.22em] uppercase transition"
        >
          <Plus className="h-4 w-4" /> Add new
        </button>
      </div>

      {(adding || editing) && (
        <ItemForm
          section={section}
          item={editing}
          onCancel={() => { setAdding(false); setEditing(null); }}
          onSaved={() => { setAdding(false); setEditing(null); load(); }}
        />
      )}

      <div className="space-y-3 mt-6">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex justify-between items-start gap-4 p-5 bg-[#121216] border border-white/8 rounded-lg"
            data-testid={`admin-item-${it.id}`}
          >
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">
                {it.title || it.name || it.company || it.institution || it.alt || "Item"}
              </p>
              <p className="text-xs text-[#A1A1AA] mt-1 truncate">
                {it.role || it.degree || it.issuer || it.category || it.description?.slice(0, 80) || ""}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => { setEditing(it); setAdding(false); }}
                className="h-8 w-8 border border-white/15 hover:border-[#7A907C] hover:text-[#7A907C] flex items-center justify-center"
                data-testid={`admin-edit-${it.id}`}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => remove(it.id)}
                className="h-8 w-8 border border-white/15 hover:border-red-400 hover:text-red-400 flex items-center justify-center"
                data-testid={`admin-delete-${it.id}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ItemForm({ section, item, onCancel, onSaved }) {
  const fields = FIELDS[section];
  const blank = fields.reduce((a, f) => {
    a[f.key] = f.type === "list" ? [] : f.type === "number" ? 0 : "";
    return a;
  }, {});
  const [data, setData] = useState(item ? { ...blank, ...item } : blank);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      if (item) await api.update(section, item.id, data);
      else await api.create(section, data);
      toast.success("Saved.");
      onSaved();
    } catch (e) {
      toast.error("Save failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-7 bg-[#121216] border border-[#7A907C]/40 rounded-lg space-y-4" data-testid="item-form">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-serif-display text-xl">{item ? "Edit" : "Add"} item</h3>
        <button onClick={onCancel} className="text-[#A1A1AA] hover:text-white">
          <X className="h-5 w-5" />
        </button>
      </div>
      {fields.map((f) => (
        <FieldInput
          key={f.key}
          field={f}
          value={data[f.key]}
          onChange={(v) => setData({ ...data, [f.key]: v })}
        />
      ))}
      <div className="flex gap-3 pt-2">
        <button
          onClick={save}
          disabled={saving}
          data-testid="item-save-btn"
          className="inline-flex items-center gap-2 bg-[#7A907C] hover:bg-white hover:text-black text-white px-6 py-2.5 text-xs tracking-[0.25em] uppercase disabled:opacity-50"
        >
          <Save className="h-4 w-4" /> {saving ? "Saving…" : "Save"}
        </button>
        <button
          onClick={onCancel}
          className="border border-white/15 hover:border-white px-6 py-2.5 text-xs tracking-[0.25em] uppercase"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function FieldInput({ field, value, onChange }) {
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      toast.error("Image too large. Keep under 1.5 MB.");
      return;
    }
    const data = await fileToDataUri(file);
    onChange(data);
  };

  return (
    <div>
      <label className="label-eyebrow block mb-2">{field.label}</label>
      {field.type === "textarea" ? (
        <textarea
          value={value || ""}
          rows={4}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-2.5 text-sm resize-y"
        />
      ) : field.type === "list" ? (
        <input
          value={(value || []).join(", ")}
          onChange={(e) =>
            onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
          }
          className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-2.5 text-sm"
        />
      ) : field.type === "image" ? (
        <div className="space-y-3">
          {value && (
            <div className="relative">
              <img
                src={value}
                alt=""
                className="max-h-40 rounded-md border border-white/10"
              />
              <button
                onClick={() => onChange("")}
                className="absolute top-2 right-2 h-7 w-7 bg-black/70 rounded-full flex items-center justify-center text-white hover:bg-red-500"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <div className="flex gap-3 items-center">
            <label className="inline-flex items-center gap-2 cursor-pointer border border-white/15 hover:border-[#7A907C] px-4 py-2 text-xs uppercase tracking-[0.22em]">
              <Upload className="h-3.5 w-3.5" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={onFile} />
            </label>
            <span className="text-xs text-[#71717A]">or paste URL below</span>
          </div>
          <input
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://… or data:image/…"
            className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-2.5 text-sm"
          />
        </div>
      ) : field.type === "number" ? (
        <input
          type="number"
          value={value ?? 0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-2.5 text-sm"
        />
      ) : (
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#0A0A0C] border border-white/10 focus:border-[#7A907C] outline-none rounded-md px-4 py-2.5 text-sm"
        />
      )}
    </div>
  );
}
