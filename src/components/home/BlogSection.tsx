import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

const BlogSection = () => {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="py-24 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-1 bg-primary" />
          <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Latest Posts</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-6xl font-bold"
          >
            ROOFING <span className="text-primary">TIPS & NEWS</span>
          </motion.h2>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary font-heading font-bold hover:gap-3 transition-all"
          >
            VIEW ALL ARTICLES <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-xl overflow-hidden hover:border-primary/40 hover:-translate-y-2 transition-all duration-300 group"
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-heading font-bold px-3 py-1 rounded-full">{post.category.toUpperCase()}</div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-secondary-foreground/50 text-xs mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-secondary-foreground/60 text-sm mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <span className="inline-flex items-center text-primary text-sm font-semibold group-hover:gap-2 gap-1 transition-all">
                    READ MORE <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
