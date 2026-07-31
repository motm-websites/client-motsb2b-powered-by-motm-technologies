import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/Badge';
import { posts } from '@/data/posts';
import { images } from '@/data/images';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function InsightsPage() {
  return (
    <>
      <Helmet>
        <title>B2B Growth Insights | MOTSB2B Blog</title>
        <meta
          name="description"
          content="B2B growth intelligence for industrial and engineering companies. Insights on lead generation, ABM, and pipeline building."
        />
        <link rel="canonical" href="/insights" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              INSIGHTS
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              B2B Growth Intelligence
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Insights on lead generation, ABM, and pipeline building for engineering and industrial companies.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {posts.map((post) => (
              <motion.div key={post.slug} variants={fadeInUp}>
                <Link href={`/insights/${post.slug}`}>
                  <div className="group cursor-pointer bg-white/[0.04] border border-primary/[0.12] rounded-xl overflow-hidden hover:border-primary/30 transition-colors">
                    {/* Cover image */}
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={images[post.image as keyof typeof images]}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    {/* Card content */}
                    <div className="p-6 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <post.icon className="w-5 h-5 text-primary" />
                        </div>
                        <Badge variant="orange" className="text-xs">
                          {post.category}
                        </Badge>
                      </div>
                      <h2 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4 flex-1">{post.excerpt}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
