import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowLeft, ArrowRight, Tag } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import ShareButtons from "@/components/ShareButtons";
import BookingForm from "@/components/BookingForm";
import { Button } from "@/components/ui/button";
import { getPostBySlug, getRelatedPosts, blogPosts } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : null;

  if (!post) return <Navigate to="/blog" replace />;

  const related = getRelatedPosts(post.slug, 3);
  const url = `/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "Premier Roofing Solutions",
      logo: { "@type": "ImageObject", url: "https://premierroofingsolutions.com/logo.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <Layout>
      <SEO
        title={`${post.title} | Premier Roofing Blog`}
        description={post.excerpt}
        canonical={url}
        image={post.image}
        type="article"
        jsonLd={articleSchema}
      />

      {/* Hero */}
      <section className="relative bg-secondary text-secondary-foreground pt-16 pb-20">
        <div className="container max-w-4xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-heading font-bold text-sm hover:gap-3 transition-all mb-6">
            <ArrowLeft className="w-4 h-4" /> BACK TO BLOG
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
              <Tag className="w-3 h-3" /> {post.category}
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-6">{post.title}</h1>
            <p className="text-xl opacity-85 mb-6 max-w-3xl">{post.excerpt}</p>
            <div className="flex flex-wrap gap-5 text-sm opacity-80">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured image */}
      <section className="container max-w-5xl -mt-10 relative z-10">
        <img
          src={post.image}
          alt={post.title}
          className="w-full aspect-[16/9] object-cover rounded-2xl shadow-2xl"
        />
      </section>

      {/* Content */}
      <article className="py-20">
        <div className="container max-w-3xl">
          <div className="prose prose-lg max-w-none">
            {post.content.map((section, i) => (
              <div key={i} className="mb-8">
                {section.heading && (
                  <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 mt-10">{section.heading}</h2>
                )}
                <p className="text-foreground/85 text-lg leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          {/* Share */}
          <div className="border-t border-b border-border py-8 my-12">
            <ShareButtons url={url} title={post.title} />
          </div>

          {/* Author card */}
          <div className="bg-muted rounded-2xl p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-10 h-10" />
            </div>
            <div>
              <p className="text-xs font-heading font-bold text-primary uppercase tracking-wider mb-1">Written by</p>
              <h3 className="font-heading text-2xl font-bold mb-2">{post.author}</h3>
              <p className="text-muted-foreground">
                The Premier Roofing Solutions team has decades of combined experience installing, repairing, and inspecting roofs across Southern California. GAF Master Elite certified.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-20 bg-muted">
          <div className="container">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-10 text-center">
              RELATED <span className="text-primary">ARTICLES</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="group block bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{r.category}</span>
                    <h3 className="font-heading text-lg font-bold mt-2 mb-2 line-clamp-2 group-hover:text-primary transition-colors">{r.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{r.excerpt}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-primary font-heading text-sm font-bold group-hover:gap-2 transition-all">
                      READ MORE <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center max-w-2xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">NEED A ROOFER YOU CAN TRUST?</h2>
          <p className="text-lg opacity-90 mb-6">Get a free, no-obligation inspection from California's top-rated roofing team.</p>
          <Link to="/contact">
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-heading text-lg px-8 py-6">
              GET FREE QUOTE <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <BookingForm />
    </Layout>
  );
};

export default BlogPost;

// Re-export to silence unused warning if needed
export { blogPosts };
