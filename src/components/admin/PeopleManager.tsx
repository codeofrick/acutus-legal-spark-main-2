import { useState, useRef, useEffect } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Loader2,
  GripVertical,
} from "lucide-react";
import {
  subscribeToTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  uploadTeamImage,
  type TeamMember,
  type TeamMemberInput,
} from "@/services/peopleService";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const ROLES = ["partner", "associate", "consulting counsel"] as const;

const emptyMember: TeamMemberInput = {
  name: "",
  title: "",
  role: "associate",
  bio: "",
  areas: [],
  imageUrl: "",
  linkedin: "",
  email: "",
  order: 0,
};

const PeopleManager = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [editing, setEditing] = useState<TeamMemberInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [areasInput, setAreasInput] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsub = subscribeToTeamMembers(setMembers);
    return unsub;
  }, []);

  const openNew = () => {
    setEditing({ ...emptyMember, order: members.length });
    setEditingId(null);
    setAreasInput("");
  };

  const openEdit = (member: TeamMember) => {
    const { id, createdAt, updatedAt, ...rest } = member;
    setEditing(rest);
    setEditingId(id);
    setAreasInput(rest.areas.join(", "));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const url = await uploadTeamImage(file);
      setEditing({ ...editing, imageUrl: url });
    } catch {
      toast({ title: "Image upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.name || !editing.title || !editing.email) {
      toast({ title: "Please fill in name, title, and email", variant: "destructive" });
      return;
    }

    const areas = areasInput
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      const payload = { ...editing, areas };
      if (editingId) {
        await updateTeamMember(editingId, payload);
        toast({ title: "Team member updated" });
      } else {
        await createTeamMember(payload);
        toast({ title: "Team member added" });
      }
      setEditing(null);
      setEditingId(null);
    } catch {
      toast({ title: "Failed to save", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this team member permanently?")) return;
    try {
      await deleteTeamMember(id);
      toast({ title: "Team member removed" });
    } catch {
      toast({ title: "Failed to delete", variant: "destructive" });
    }
  };

  // Editor form
  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading text-navy">
            {editingId ? "Edit Team Member" : "Add Team Member"}
          </h2>
          <button
            onClick={() => { setEditing(null); setEditingId(null); }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid gap-4">
          {/* Photo */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Photo</label>
            <div className="flex items-center gap-4">
              {editing.imageUrl ? (
                <img
                  src={editing.imageUrl}
                  alt="Preview"
                  className="w-20 h-20 rounded-xl object-cover border border-border"
                />
              ) : (
                <div className="w-20 h-20 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground text-xs">
                  No photo
                </div>
              )}
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:border-sage/40 transition-colors"
              >
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                {uploading ? "Uploading…" : "Upload Photo"}
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Name *</label>
              <input
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="Full name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Title *</label>
              <input
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="e.g. Managing Partner"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Role</label>
              <select
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value as "partner" | "associate" })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Email *</label>
              <input
                value={editing.email}
                onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="email@acutuslaw.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">LinkedIn URL</label>
              <input
                value={editing.linkedin}
                onChange={(e) => setEditing({ ...editing, linkedin: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Bio</label>
            <textarea
              value={editing.bio}
              onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 resize-none"
              placeholder="Short biography..."
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Practice Areas</label>
            <input
              value={areasInput}
              onChange={(e) => setAreasInput(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
              placeholder="Comma-separated, e.g. Venture Capital, M&A"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Display Order</label>
            <input
              type="number"
              value={editing.order}
              onChange={(e) => setEditing({ ...editing, order: parseInt(e.target.value) || 0 })}
              className="w-24 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-sage text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingId ? "Update Member" : "Add Member"}
          </button>
          <button
            onClick={() => { setEditing(null); setEditingId(null); }}
            className="px-5 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-muted/50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // List view
  const partners = members.filter((m) => m.role === "partner");
  const associates = members.filter((m) => m.role === "associate");
  const consultingCounsel = members.filter((m) => m.role === "consulting counsel");

  const renderList = (label: string, list: TeamMember[]) => (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{label}</h3>
      {list.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">No {label.toLowerCase()} added yet.</p>
      ) : (
        list.map((member) => (
          <div
            key={member.id}
            className="border border-border rounded-xl bg-card p-4 flex items-center gap-4"
          >
            {member.imageUrl ? (
              <img
                src={member.imageUrl}
                alt={member.name}
                className="w-12 h-12 rounded-lg object-cover border border-border shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-muted border border-border shrink-0 flex items-center justify-center text-muted-foreground text-xs">
                —
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy text-sm truncate">{member.name}</p>
              <p className="text-xs text-muted-foreground truncate">{member.title} · {member.email}</p>
            </div>
            <Badge variant="outline" className="text-xs shrink-0">
              {member.role}
            </Badge>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => openEdit(member)}
                className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(member.id)}
                className="p-2 rounded-lg hover:bg-muted/50 text-destructive/60 hover:text-destructive transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-heading text-navy">
          Team Members ({members.length})
        </h2>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sage text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-sm">No team members yet. Add your first one!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {renderList("Partners", partners)}
          {renderList("Associates", associates)}
          {renderList("Consulting Counsel", consultingCounsel)}
        </div>
      )}
    </div>
  );
};

export default PeopleManager;
