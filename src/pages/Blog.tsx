import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Search, Calendar, Tag, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { subscribeToBlogPosts, type BlogPost } from "@/services/blogService";
import { addSubscriber } from "@/services/subscriberService";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";

const categories = ["All", "Fundraising", "Regulatory", "Corporate", "Data Privacy", "FinTech", "Startups"];

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [subEmail, setSubEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = subscribeToBlogPosts((allPosts) => {
      setPosts(allPosts.filter((p) => p.published));
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = posts.filter((a) => {
    const matchCategory = activeCategory === "All" || a.category === activeCategory;
    const matchSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const featured = posts.find((a) => a.featured);
  const rest = filtered;

  const formatDate = (post: BlogPost) =>
    post.createdAt
      ? new Date(post.createdAt.seconds * 1000).toLocaleDateString("en-NG", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "";

  return (
    <>
      <SEO title="Blog" description="Legal insights, analysis, and practical guides for startups, tech companies, and innovation-driven businesses from the Acutus Law team." path="/blog" />
      <Navbar />
      <main className="pt-24 pb-24">
        {/* Hero */}
        <section className="py-16 gradient-navy relative overflow-hidden">
          <AnimatedBackground />
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-sage text-sm font-semibold uppercase tracking-wide">Blog</span>
              <h1 className="text-4xl md:text-5xl font-heading text-primary-foreground mt-3 mb-5">
                The Acutus Briefing
              </h1>
              <p className="text-primary-foreground/60 max-w-2xl mx-auto">
                Sharp analysis on deals, regulation, and growth — written by practitioners, not academics.
              </p>
            </motion.div>
          </div>
        </section>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-sage" />
          </div>
        ) : (
          <>
            {/* Featured article */}
            {featured && activeCategory === "All" && !searchQuery && (
              <section className="py-12">
                <div className="container mx-auto px-4 lg:px-8">
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-2 gap-8 bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
                    onClick={() => navigate(`/blog/${featured.id}`)}
                  >
                    {featured.imageUrl && (
                      <div className="aspect-video lg:aspect-auto overflow-hidden">
                        <img
                          src={featured.imageUrl}
                          alt={featured.title}
                          width={768}
                          height={512}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-sage-light text-sage text-xs font-semibold">
                          {featured.category}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {formatDate(featured)}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-heading text-navy mb-4 group-hover:text-sage transition-colors">
                        {featured.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">{featured.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {featured.author} · {featured.readTime}
                        </span>
                        <span className="text-sage font-semibold text-sm flex items-center gap-1 group-hover:underline">
                          Read article <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </div>
              </section>
            )}

            {/* Filters */}
            <section className="py-8">
              <div className="container mx-auto px-4 lg:px-8">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          activeCategory === cat
                            ? "bg-sage text-accent-foreground"
                            : "bg-card border border-border text-foreground hover:border-sage/40"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                    />
                  </div>
                </div>

                {/* Article grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((article, i) => (
                    <motion.article
                      key={article.id}
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                      whileHover={{ y: -6, transition: { duration: 0.25 } }}
                      className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl hover:shadow-sage/5 hover:border-sage/40 transition-all duration-300 cursor-pointer relative"
                      onClick={() => navigate(`/blog/${article.id}`)}
                    >
                      {article.imageUrl && (
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            loading="lazy"
                            width={768}
                            height={512}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="px-2.5 py-1 rounded-full bg-sage-light text-sage text-xs font-semibold flex items-center gap-1">
                            <Tag className="w-3 h-3" /> {article.category}
                          </span>
                          <span className="text-xs text-muted-foreground">{formatDate(article)}</span>
                        </div>
                        <h3 className="font-heading text-lg text-navy mb-2 group-hover:text-sage transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{article.author}</span>
                          <span className="text-xs text-muted-foreground">{article.readTime}</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>

                {rest.length === 0 && (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground">No articles found matching your criteria.</p>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Newsletter CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="gradient-navy rounded-2xl p-10 md:p-16 text-center">
              <h2 className="text-3xl font-heading text-primary-foreground mb-4">
                Get the Acutus Newsletter
              </h2>
              <p className="text-primary-foreground/60 max-w-lg mx-auto mb-8">
                Regulatory alerts, deal breakdowns, and founder playbooks — straight to your inbox, twice a month.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!subEmail) return;
                  setSubmitting(true);
                  try {
                    await addSubscriber(subEmail);
                    toast({ title: "You're subscribed!" });
                    setSubEmail("");
                  } catch {
                    toast({ title: "Failed to subscribe", variant: "destructive" });
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-opacity whitespace-nowrap disabled:opacity-50"
                >
                  {submitting ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
