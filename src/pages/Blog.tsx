import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, User, Clock, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <Layout>
      <SEO
        title="Roofing Blog | Tips, Guides & Industry News | Premier Roofing"
        description="Expert roofing advice from Premier Roofing Solutions. Read guides on inspections, replacements, materials, energy efficiency, and emergency tips for Southern California homeowners."
        canonical="/blog"
      />
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-24">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block bg-primary/20 border border-primary/40 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              ROOFING INSIGHTS
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold">
              ROOFING <span className="text-primary">BLOG & TIPS</span>
            </h1>
            <p className="text-xl opacity-80 mt-4 max-w-2xl mx-auto">
              Expert advice, industry insights, and practical tips to help you protect your biggest investment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20">
        <div className="container">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-10 items-center bg-muted rounded-3xl overflow-hidden shadow-xl mb-16"
          >
            <Link to={`/blog/${featured.slug}`} className="block overflow-hidden h-full">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700" loading="lazy" />
            </Link>
            <div className="p-8 lg:p-12">
              <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
                <Tag className="w-3 h-3" /> FEATURED · {featured.category.toUpperCase()}
              </span>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{featured.date}</span>
                <span className="flex items-center gap-1"><User className="w-4 h-4" />{featured.author}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{featured.readTime}</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{featured.title}</h2>
              <p className="text-muted-foreground text-lg mb-6">{featured.excerpt}</p>
              <Link to={`/blog/${featured.slug}`}>
                <Button className="bg-primary text-primary-foreground hover:bg-accent font-heading">
                  READ ARTICLE <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.article>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all border group"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                    <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <span className="font-heading text-primary text-sm font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      READ MORE <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container max-w-2xl text-center">
          <h2 className="font-heading text-4xl font-bold mb-4">STAY IN THE KNOW</h2>
          <p className="text-lg opacity-90 mb-6">Get monthly roofing tips and seasonal maintenance reminders delivered to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-md text-foreground bg-background"
              required
            />
            <Button type="submit" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-heading">
              SUBSCRIBE
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
