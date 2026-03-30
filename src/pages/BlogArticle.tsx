import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Tag, Loader2, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { subscribeToBlogPosts, type BlogPost } from "@/services/blogService";
import SEO from "@/components/SEO";

const BlogArticle = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToBlogPosts((allPosts) => {
      const found = allPosts.find((p) => p.id === id && p.published);
      setPost(found || null);
      setLoading(false);
    });
    return unsub;
  }, [id]);

  const formatDate = (p: BlogPost) =>
    p.createdAt
      ? new Date(p.createdAt.seconds * 1000).toLocaleDateString("en-NG", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "";

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-sage" />
        </div>
        <Footer />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
          <p className="text-muted-foreground text-lg">Article not found.</p>
          <Link to="/blog" className="text-sage hover:underline flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.id}`}
        type="article"
        image={post.imageUrl || undefined}
      />
      <Navbar />
      <main className="pt-24 pb-24">
        {/* Hero image */}
        {post.imageUrl && (
          <div className="w-full max-h-[480px] overflow-hidden">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <article className="container mx-auto px-4 lg:px-8 max-w-3xl py-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-sage transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-sage-light text-sage text-xs font-semibold flex items-center gap-1">
                <Tag className="w-3 h-3" /> {post.category}
              </span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {formatDate(post)}
              </span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading text-navy mb-4">{post.title}</h1>

            <p className="text-muted-foreground text-sm mb-8">By {post.author}</p>

            <div className="prose prose-lg max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
              {post.content}
            </div>

            {/* Share buttons */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-semibold text-navy flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> Share this article
                </span>
                {(() => {
                  const url = encodeURIComponent(window.location.href);
                  const title = encodeURIComponent(post.title);
                  const shareLinks = [
                    { name: "WhatsApp", href: `https://wa.me/?text=${title}%20${url}`, color: "hover:bg-[#25D366]/10 hover:text-[#25D366]" },
                    { name: "X", href: `https://x.com/intent/tweet?text=${title}&url=${url}`, color: "hover:bg-foreground/10 hover:text-foreground" },
                    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, color: "hover:bg-[#1877F2]/10 hover:text-[#1877F2]" },
                    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`, color: "hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]" },
                  ];
                  return shareLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground transition-all duration-200 ${s.color}`}
                    >
                      {s.name}
                    </a>
                  ));
                })()}
              </div>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default BlogArticle;
