import { useState, useRef } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Eye,
  EyeOff,
  Star,
  Loader2,
} from "lucide-react";
import {
  subscribeToBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  uploadBlogImage,
  type BlogPost,
  type BlogPostInput,
} from "@/services/blogService";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = [
  "Fundraising",
  "Regulatory",
  "Corporate",
  "Data Privacy",
  "FinTech",
  "Startups",
  "Marital Causes",
];

const emptyPost: BlogPostInput = {
  title: "",
  excerpt: "",
  content: "",
  category: CATEGORIES[0],
  author: "",
  readTime: "",
  imageUrl: "",
  featured: false,
  published: false,
};

const BlogManager = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<BlogPostInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsub = subscribeToBlogPosts(setPosts);
    return unsub;
  }, []);

  const openNew = () => {
    setEditing({ ...emptyPost });
    setEditingId(null);
  };

  const openEdit = (post: BlogPost) => {
    const { id, createdAt, updatedAt, ...rest } = post;
    setEditing(rest);
    setEditingId(id);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const url = await uploadBlogImage(file);
      setEditing({ ...editing, imageUrl: url });
    } catch {
      toast({ title: "Image upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title || !editing.excerpt || !editing.content || !editing.author) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await updateBlogPost(editingId, editing);
        toast({ title: "Post updated" });
      } else {
        await createBlogPost(editing);
        toast({ title: "Post created" });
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
    if (!window.confirm("Delete this blog post permanently?")) return;
    try {
      await deleteBlogPost(id);
      toast({ title: "Post deleted" });
    } catch {
      toast({ title: "Failed to delete", variant: "destructive" });
    }
  };

  const togglePublish = async (post: BlogPost) => {
    try {
      await updateBlogPost(post.id, { published: !post.published });
      toast({ title: post.published ? "Post unpublished" : "Post published" });
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  };

  const toggleFeatured = async (post: BlogPost) => {
    try {
      await updateBlogPost(post.id, { featured: !post.featured });
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  };

  // Editor form
  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading text-navy">
            {editingId ? "Edit Post" : "New Post"}
          </h2>
          <button
            onClick={() => {
              setEditing(null);
              setEditingId(null);
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Title *</label>
            <input
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
              placeholder="Article title"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Author *</label>
              <input
                value={editing.author}
                onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="Author name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Read Time</label>
              <input
                value={editing.readTime}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="e.g. 5 min read"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Excerpt *</label>
            <textarea
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 resize-none"
              placeholder="Short summary"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Content *</label>
            <textarea
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              rows={10}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 resize-y"
              placeholder="Full article content..."
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Cover Image</label>
            <div className="flex items-center gap-3">
              {editing.imageUrl && (
                <img
                  src={editing.imageUrl}
                  alt="Cover"
                  className="w-20 h-14 rounded-lg object-cover border border-border"
                />
              )}
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:border-sage/40 transition-colors"
              >
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                {uploading ? "Uploading…" : "Upload Image"}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="rounded border-border"
              />
              Featured article
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="rounded border-border"
              />
              Published
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-sage text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingId ? "Update Post" : "Create Post"}
          </button>
          <button
            onClick={() => {
              setEditing(null);
              setEditingId(null);
            }}
            className="px-5 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-muted/50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-heading text-navy">
          Blog Posts ({posts.length})
        </h2>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sage text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-sm">No blog posts yet. Create your first one!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => {
            const date = post.createdAt
              ? new Date(post.createdAt.seconds * 1000).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "—";
            return (
              <div
                key={post.id}
                className="border border-border rounded-xl bg-card p-4 flex items-center gap-4"
              >
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-16 h-12 rounded-lg object-cover border border-border shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy text-sm truncate">{post.title}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {post.author} · {post.category} · {date}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {post.featured && (
                    <Badge variant="outline" className="bg-amber-500/15 text-amber-600 border-amber-500/30 text-xs">
                      <Star className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                  )}
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      post.published
                        ? "bg-sage/15 text-sage border-sage/30"
                        : "bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    {post.published ? "Live" : "Draft"}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => togglePublish(post)}
                    className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
                    title={post.published ? "Unpublish" : "Publish"}
                  >
                    {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => toggleFeatured(post)}
                    className={`p-2 rounded-lg hover:bg-muted/50 transition-colors ${
                      post.featured ? "text-amber-500" : "text-muted-foreground hover:text-foreground"
                    }`}
                    title="Toggle featured"
                  >
                    <Star className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openEdit(post)}
                    className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="p-2 rounded-lg hover:bg-muted/50 text-destructive/60 hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BlogManager;
