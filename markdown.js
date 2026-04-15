import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEO from '../components/SEO'
import { getPostBySlug, getAllPosts } from '../hooks/usePosts'
import { parseMarkdown } from '../utils/markdown'
import site from '../content/site.json'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  const allPosts = getAllPosts()
  const idx = allPosts.findIndex(p => p.slug === slug)
  const prev = allPosts[idx + 1] || null
  const next = allPosts[idx - 1] || null

  const dateFormatted = new Date(post.date).toLocaleDateString('he-IL', {
    year: 'numeric', month: 'long', day: 'numeric'
  })

  // JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author || site.author },
    publisher: { '@type': 'Organization', name: site.siteName },
    url: `${site.siteUrl}/blog/${post.slug}`,
    ...(post.image && { image: `${site.siteUrl}${post.image}` })
  }

  return (
    <>
      <SEO
        title={post.seo?.title || `${post.title} | ${site.siteName}`}
        description={post.seo?.description || post.excerpt}
        image={post.image}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article className="post-page">
        <div className="container container-narrow">
          {/* Header */}
          <header className="post-header">
            <div className="post-meta-top">
              {post.category && (
                <Link to="/blog" className="post-category">{post.category}</Link>
              )}
              <time dateTime={post.date}>{dateFormatted}</time>
            </div>
            <h1 className="post-title">{post.title}</h1>
            {post.excerpt && <p className="post-lead">{post.excerpt}</p>}
            {post.author && <p className="post-author">מאת {post.author}</p>}
          </header>

          {/* Featured image */}
          {post.image && (
            <div className="post-hero-img">
              <img src={post.image} alt={post.imageAlt || post.title} />
            </div>
          )}

          {/* Content */}
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
          />

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="post-tags">
              {post.tags.map(tag => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>

        {/* Prev / Next */}
        <div className="post-nav container">
          {prev && (
            <Link to={`/blog/${prev.slug}`} className="post-nav-link prev">
              <span>← הקודם</span>
              <strong>{prev.title}</strong>
            </Link>
          )}
          {next && (
            <Link to={`/blog/${next.slug}`} className="post-nav-link next">
              <span>הבא →</span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </div>

        <div className="container container-narrow">
          <Link to="/blog" className="btn btn-ghost back-btn">← חזרה לבלוג</Link>
        </div>
      </article>
    </>
  )
}
