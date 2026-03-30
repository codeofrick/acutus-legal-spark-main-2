import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { subscribeToBlogPosts, type BlogPost } from "@/services/blogService";
import { format } from "date-fns";

const InsightsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const unsub = subscribeToBlogPosts((all) => {
      const published = all.filter((p) => p.published).slice(0, 4);
      setPosts(published);
    });
    return unsub;
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [30, -25]);
  const gridY = useTransform(scrollYProgress, [0, 1], [50, -15]);

  if (posts.length === 0) return null;

  return (
    <section ref={ref} id="insights" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12"
        >
          <div>
            <span className="text-sage text-sm font-semibold uppercase tracking-wide">From Our Desk</span>
            <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3">
              Legal Intelligence
            </h2>
          </div>
          <Link to="/blog" className="text-sage font-semibold text-sm flex items-center gap-1 mt-4 sm:mt-0 hover:underline">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <motion.div style={{ y: gridY }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <Link to={`/blog/${post.id}`} key={post.id}>
              <motion.article
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group p-6 rounded-xl bg-card border border-border
                  hover:border-sage/40 hover:shadow-xl hover:shadow-sage/5 transition-all duration-300
                  cursor-pointer relative overflow-hidden h-full"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sage/5 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <span className="inline-block text-xs font-semibold text-sage uppercase px-2 py-0.5 rounded-full bg-sage-light group-hover:bg-sage/20 transition-colors duration-300">
                    {post.category}
                  </span>
                  <h3 className="font-heading text-lg text-navy mt-3 mb-3 group-hover:text-sage transition-colors duration-300">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {post.createdAt ? format(post.createdAt.toDate(), "MMM yyyy") : ""}
                    </p>
                    <ArrowRight className="w-4 h-4 text-sage opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default InsightsSection;
