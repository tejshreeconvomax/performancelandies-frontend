import blogPosts from './blogPosts';
import './BlogPage.css';

const media = '/media/';

function BlogCard({ post, featured = false }) {
  return (
    <article className={`blog-card${featured ? ' blog-card-featured' : ''}`}>
      <a className="blog-card-image" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
        <img src={`${media}${post.image}`} alt="" loading="lazy" />
        <span className="blog-card-category">{post.category}</span>
      </a>
      <div className="blog-card-copy">
        <div className="blog-card-meta"><span>{post.date}</span><i /> <span>{post.readTime}</span></div>
        <h2><a href={`/blog/${post.slug}`}>{post.title}</a></h2>
        <p>{post.excerpt}</p>
        <a className="blog-read-link" href={`/blog/${post.slug}`}>Read article <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function BlogIndex() {
  const [featured, ...morePosts] = blogPosts;
  return (
    <main className="blog-page">
      <section className="blog-masthead">
        <div className="container blog-masthead-inner">
          <div className="blog-masthead-copy">
            <p className="eyebrow">Workshop know-how · Outback tested</p>
            <h1>The Performance<br /><span>Landies Blog</span></h1>
            <p>Practical notes for keeping your Land Rover ready for the road, the track, and everything beyond it.</p>
            <a className="blog-scroll-link" href="#latest-articles">Explore the articles <span aria-hidden="true">↓</span></a>
          </div>
          <div className="blog-masthead-image"><img src={`${media}defender.jpeg`} alt="Land Rover prepared for an off-road trip" /><span>Advice for the long way round</span></div>
        </div>
      </section>

      <section className="container blog-index-content" id="latest-articles">
        <div className="blog-section-heading"><div><p className="eyebrow">Start with a stronger setup</p><h2>Featured field note</h2></div><span>01 / 04</span></div>
        <BlogCard post={featured} featured />
        <div className="blog-section-heading blog-latest-heading"><div><p className="eyebrow">More from the workshop</p><h2>Latest articles</h2></div></div>
        <div className="blog-card-grid">{morePosts.map((post) => <BlogCard post={post} key={post.slug} />)}</div>
      </section>
    </main>
  );
}

function BlogArticle({ post }) {
  const related = blogPosts.filter((item) => item.slug !== post.slug);
  return (
    <main className="blog-article-page">
      <section className="blog-article-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(13, 23, 29, .93), rgba(13, 23, 29, .62) 57%, rgba(13, 23, 29, .1)), url('${media}${post.image}')` }}>
        <div className="container blog-article-hero-inner">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span>{post.category}</span></nav>
          <p className="blog-article-category">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="blog-article-deck">{post.excerpt}</p>
          <div className="blog-article-meta"><span>{post.date}</span><i /><span>{post.readTime}</span></div>
        </div>
      </section>
      <div className="container blog-reading-layout">
        <article className="blog-reading-content">
          <p className="blog-article-intro">{post.intro}</p>
          {post.sections.map((section) => <section className="blog-copy-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
          <aside className="blog-advice-note"><strong>Fitment tip</strong><p>Vehicle specifications can vary by model and year. Check the product fitment details or contact our team before ordering if you need help choosing parts.</p><a href="/contact-us">Ask our parts team <span aria-hidden="true">→</span></a></aside>
          <a className="blog-back-link" href="/blog">← Back to all articles</a>
        </article>
        <aside className="blog-sidebar">
          <p className="eyebrow">Keep exploring</p><h2>More field notes</h2>
          {related.map((item) => <a className="blog-sidebar-link" href={`/blog/${item.slug}`} key={item.slug}><span>{item.category}</span><strong>{item.title}</strong><i aria-hidden="true">↗</i></a>)}
        </aside>
      </div>
    </main>
  );
}

export default function BlogPage({ slug }) {
  const post = slug ? blogPosts.find((item) => item.slug === slug) : null;
  if (slug && !post) return <main className="blog-not-found"><div className="container"><p className="eyebrow">This track ends here</p><h1>Article not found</h1><a href="/blog">Back to the blog →</a></div></main>;
  return post ? <BlogArticle post={post} /> : <BlogIndex />;
}
