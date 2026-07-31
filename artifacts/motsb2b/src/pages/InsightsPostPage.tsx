import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { posts } from '@/data/posts';
import { fadeInUp } from '@/lib/animations';

// Full article content for each post
const articleContent: Record<string, any> = {
  'b2b-lead-generation-manufacturing-india': {
    standfirst: `Most manufacturing businesses in India have excellent products and strong technical capabilities. Yet their sales pipeline remains thin, lumpy, and almost entirely referral-dependent. The gap isn't product quality — it's structured outreach.`,
    sections: [
      {
        title: 'The Referral Trap: Why Most Manufacturing Businesses Are Stuck',
        content: `Referrals work — until they don't. For decades, Indian manufacturing companies have built businesses on personal networks, trade show contacts, and word-of-mouth recommendations. This worked when competition was limited and margins were healthy. But markets have changed. Buyers are more sophisticated. Competition is global. And relying entirely on who you know is no longer a viable growth strategy. The referral trap is comfortable but constraining. It creates lumpy, unpredictable revenue. It makes scaling impossible. And it leaves you vulnerable when key relationships shift.`,
      },
      {
        title: 'The Five Root Causes of Inconsistent Lead Generation',
        content: `1. No systematic prospecting process — outreach happens sporadically, if at all. 2. Wrong targeting — spray-and-pray approaches that waste time on unqualified prospects. 3. Weak follow-up discipline — opportunities fall through cracks because there's no structured nurture process. 4. Limited channel execution — relying on email alone when buyers engage across multiple touchpoints. 5. No accountability or metrics — you can't improve what you don't measure. These gaps compound. Even great products struggle to gain traction without a repeatable system to generate demand.`,
      },
      {
        title: 'What Structured B2B Outreach Actually Looks Like',
        content: `Structured outreach isn't about sending mass emails. It's about building a repeatable system to identify, engage, and convert your ideal customers. Start with a clear ICP (Ideal Customer Profile). Who are your best-fit buyers? What industries, company sizes, and roles should you target? Build a curated list of target accounts. Execute multi-channel sequences — email, LinkedIn, cold calling — with personalized messaging aligned to their pain points. Track engagement. Measure what works. Iterate based on data. This isn't theory. It's what the companies winning in B2B manufacturing are already doing.`,
      },
      {
        title: `Multi-Channel vs. Single-Channel: Why Email Alone Doesn't Work`,
        content: `Email is essential — but insufficient. Buyers don't live in their inboxes anymore. Decision-makers in manufacturing and engineering respond to persistence across touchpoints. A well-executed multi-channel strategy combines email, LinkedIn outreach, cold calling, and even direct visits. Each channel reinforces the others. Email warms them up. LinkedIn builds credibility. A well-timed call converts interest into a meeting. Single-channel approaches get ignored. Multi-channel strategies get results.`,
      },
      {
        title: 'Getting Started: The First 90 Days of Structured Outreach',
        content: `Week 1-2: Define your ICP and build a target account list. Week 3-4: Develop messaging and outreach sequences. Week 5-8: Launch outreach across email, LinkedIn, and calling. Week 9-12: Track results, optimize based on engagement data, and scale what works. The first 90 days are about testing, learning, and refining. Companies that commit to this process see measurable pipeline growth within the first quarter. Those that don't remain stuck in the referral trap.`,
      },
    ],
    faqs: [
      {
        q: 'What is the best channel for manufacturing B2B outreach in India?',
        a: 'There is no single best channel — effective B2B outreach is multi-channel. Email, LinkedIn, cold calling, and direct visits each play a role. The key is persistence across touchpoints, personalized messaging, and targeting the right decision-makers.',
      },
      {
        q: 'How long does it take to see results from structured lead generation?',
        a: 'Most companies see initial meeting pipeline within 4-6 weeks of launching structured outreach. Meaningful revenue impact typically appears within 90-120 days, depending on your sales cycle length and deal size.',
      },
      {
        q: 'Should we build an in-house team or outsource?',
        a: `It depends on your stage and bandwidth. Building in-house takes 6-12 months and requires significant management overhead. Outsourcing delivers pipeline faster and lets you test the model before committing internal resources. Many companies start outsourced and bring it in-house once the process is proven.`,
      },
    ],
  },
  'abm-strategy-industrial-b2b': {
    standfirst: 'Account-Based Marketing is often dismissed as a SaaS concept. For engineering and industrial companies, it may actually be the most natural sales motion — because in industrial B2B, you already know which 50 companies you want to work with.',
    sections: [
      {
        title: 'Why ABM Makes Sense for Industrial B2B (More Than You Think)',
        content: `Industrial B2B sales are relationship-driven, high-touch, and account-specific. You're not selling to thousands of small customers — you're targeting a defined set of high-value accounts. This is exactly what ABM was designed for. Instead of casting a wide net, ABM focuses all resources on penetrating specific target accounts. You map stakeholders. Personalize outreach. Build relationships over time. For companies selling complex, high-ticket products to a narrow set of buyers, ABM isn't a nice-to-have — it's the most efficient path to revenue.`,
      },
      {
        title: 'Step 1: Building Your Target Account List',
        content: `Start with 20-50 accounts. Who are your dream customers? Which companies would transform your business if you won them? Consider: company size, industry vertical, geography, buying maturity, and strategic fit. Don't aim for hundreds of accounts. ABM is about depth, not breadth. A focused list of 30 well-chosen accounts will outperform a spray-and-pray list of 500.`,
      },
      {
        title: 'Step 2: Mapping Stakeholders and Decision-Makers',
        content: `Complex B2B deals involve multiple stakeholders. For each target account, map: the economic buyer (who controls budget), the technical buyer (who evaluates solutions), the end user (who will use your product), and influencers (consultants, advisors). Use LinkedIn, company websites, and industry networks to identify these roles. ABM succeeds when you engage the full buying committee — not just one contact.`,
      },
      {
        title: 'Step 3: Personalized Multi-Touch Outreach',
        content: `Generic outreach fails in ABM. Every message must be account-specific. Reference their recent projects, industry challenges, or strategic initiatives. Use a sequenced approach: email to introduce, LinkedIn to build credibility, calls to deepen engagement. Touch each stakeholder multiple times across multiple channels. ABM is a marathon, not a sprint. The goal is to build relationships that lead to meetings, not one-off transactional interactions.`,
      },
      {
        title: 'Measuring ABM Success: What Metrics Actually Matter',
        content: `Forget vanity metrics like email open rates. ABM success is measured by: account engagement (how many stakeholders at each target account are engaging?), meeting conversion (are you booking meetings with target accounts?), pipeline created (how much qualified pipeline is coming from ABM accounts?), and deal velocity (are ABM deals moving faster than non-ABM deals?). ABM is a long-term strategy. Track progress account-by-account, not in aggregate.`,
      },
    ],
    faqs: [
      {
        q: 'How many target accounts should we start with in an ABM program?',
        a: '20-50 accounts is the sweet spot for most industrial B2B companies starting ABM. This allows you to execute deeply personalized outreach without spreading resources too thin. You can expand the list once the process is proven.',
      },
      {
        q: `What's the difference between ABM and traditional lead generation?`,
        a: 'Traditional lead generation casts a wide net to generate volume. ABM flips the funnel — you choose specific high-value accounts upfront and focus all resources on penetrating those accounts. ABM is about depth and personalization, not volume.',
      },
      {
        q: 'How do we find the right contacts within a target account?',
        a: 'Use LinkedIn Sales Navigator, company websites, industry directories, and mutual connections. Look for titles like procurement head, plant manager, operations director, and technical lead. Map the full buying committee — not just one contact.',
      },
    ],
  },
  'sdr-outsourcing-vs-inhouse-b2b': {
    standfirst: `Every B2B industrial company reaches the same inflection point: the founders can't keep doing all the business development themselves, but hiring and building a full in-house SDR function is expensive and slow. Outsourcing looks attractive — but the decision needs more than cost math.`,
    sections: [
      {
        title: 'What an SDR Actually Does (and Why It Matters for Industrial B2B)',
        content: `A Sales Development Representative (SDR) is responsible for outbound prospecting — identifying target accounts, executing multi-channel outreach, qualifying leads, and booking meetings for your sales team. For industrial B2B companies, this means reaching procurement heads, plant managers, and technical decision-makers across manufacturing, engineering, and automation sectors. SDRs bridge the gap between marketing and sales. They turn cold prospects into warm, qualified opportunities.`,
      },
      {
        title: 'The Real Cost of Building In-House SDR Capacity',
        content: `Building an in-house SDR function isn't just salary. You need: recruitment (3-6 months to find the right people), training (2-3 months to ramp them up on your product, ICP, and messaging), management overhead (SDR teams need constant coaching and performance management), tools and infrastructure (CRM, sales engagement platforms, data providers), and churn risk (SDR turnover is high — expect 30-40% annually). All-in, building a 2-person SDR team in-house takes 6-12 months and costs significantly more than base salary alone.`,
      },
      {
        title: `What Outsourced SDR Gets You — and What It Doesn't`,
        content: `Outsourcing gets you: speed to market (launch in weeks, not months), proven process (experienced teams know what works), lower upfront cost (no hiring, training, or infrastructure investment), and scalability (ramp up or down based on results). What it doesn't get you: complete control over messaging, deep product expertise (outsourced SDRs will never know your product as well as internal hires), and cultural alignment. Outsourcing works best when you want to test a market, prove the model, or scale quickly. It's less effective for highly technical, deeply consultative sales.`,
      },
      {
        title: 'The Five Questions to Ask Any Outsourced SDR Partner',
        content: `1. Do you have experience in our industry? Industrial B2B is different from SaaS — you need partners who understand manufacturing, engineering, and complex buying cycles. 2. What does your team structure look like? Are SDRs dedicated to your account, or shared across multiple clients? 3. How do you measure success? Demand clarity on KPIs — meetings booked, qualified opportunities, and pipeline created matter more than calls made. 4. What level of customization do you offer? Cookie-cutter messaging doesn't work in industrial B2B. You need account-specific personalization. 5. What's your ramp time and contract flexibility? Can you start small and scale, or are you locked into long-term commitments?`,
      },
      {
        title: 'Making the Decision: A Simple Framework',
        content: `Choose in-house if: you have 6-12 months to build, you need deep product expertise in outreach, you have strong internal sales leadership to manage and coach SDRs. Choose outsourced if: you need pipeline now, you want to test a new market or ICP before committing resources, you lack internal bandwidth to recruit and manage SDRs. Many companies start outsourced, prove the model, and transition in-house once the process is repeatable. There's no one-size-fits-all answer. The right choice depends on your timeline, budget, and internal capability.`,
      },
    ],
    faqs: [
      {
        q: 'How long does it take an outsourced SDR team to ramp up?',
        a: 'Most outsourced SDR teams start outreach within 2-3 weeks and deliver initial meetings within 4-6 weeks. Full ramp (consistent pipeline delivery) typically happens within 60-90 days.',
      },
      {
        q: 'What should we look for in an outsourced SDR partner for manufacturing?',
        a: 'Industry experience is critical. Look for partners who have worked with engineering, manufacturing, or industrial companies. Ask for case studies, client references, and proof of pipeline outcomes — not just activity metrics.',
      },
      {
        q: 'Can we transition from outsourced SDR to in-house later?',
        a: `Yes. Many companies start outsourced to prove the model and build pipeline quickly, then transition in-house once the process is documented and repeatable. A good outsourced partner will support this transition, not resist it.`,
      },
    ],
  },
};

export function InsightsPostPage() {
  const params = useParams();
  const slug = params.slug;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Post not found</h1>
          <Link href="/insights" className="text-primary hover:underline">
            Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  const content = articleContent[slug || ''];

  return (
    <>
      <Helmet>
        <title>{post.title} | MOTSB2B Insights</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`/insights/${post.slug}`} />
      </Helmet>

      {/* Article Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <Link href="/insights" className="inline-flex items-center text-primary mb-6 hover:gap-2 transition-all group">
              <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              Back to Insights
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <Badge variant="orange">{post.category}</Badge>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">{post.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">{content.standfirst}</p>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
            {content.sections.map((section: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-display font-bold mb-4">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>

          {/* FAQ Block */}
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {content.faqs.map((faq: any, index: number) => (
                <Card key={index} className="p-6">
                  <h3 className="font-display font-semibold mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-20 bg-gradient-to-b from-background to-[#0A1628]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts
              .filter((p) => p.slug !== slug)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/insights/${relatedPost.slug}`}>
                  <Card className="h-full flex flex-col group cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <relatedPost.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="orange" className="text-xs">
                        {relatedPost.category}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-display font-bold mb-2 group-hover:text-primary transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{relatedPost.excerpt}</p>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
