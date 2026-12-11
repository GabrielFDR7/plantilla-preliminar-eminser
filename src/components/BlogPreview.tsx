import { SectionHeading } from "@/components/SectionHeading";
import { Link } from "@tanstack/react-router";
import { blogPosts, formatBlogDate } from "@/data/blog";

export function BlogPreview() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section id="blog" aria-labelledby="blog-preview-title" className="py-20 sm:py-28 bg-muted/40">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="mb-12 text-center">
          <SectionHeading id="blog-preview-title" title="Blog / Noticias" subtitle="Ideas e historias para cuidar los espacios y las personas." />
          <Link to="/blog" className="inline-flex mt-6 text-sm font-semibold text-primary hover:underline">Ver todo el blog</Link>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col overflow-hidden rounded-3xl bg-card border border-border/40">
              <div className="relative h-60 sm:h-72 overflow-hidden">
                <img src={post.image} alt={post.imageAlt} loading="lazy" width={1920} height={1088} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/15" />
                <p className="absolute bottom-7 left-8 right-8 text-xl font-semibold text-white">{post.categories.join(" · ")}</p>
              </div>
              <div className="flex flex-1 flex-col items-start p-8 xl:p-10">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">{post.title}</h3>
                <time dateTime={post.date} className="mt-3 text-xs text-muted-foreground">{formatBlogDate(post.date)}</time>
                <p className="mt-5 mb-8 leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <Link to="/blogs/$blogId" params={{ blogId: post.id }} className="mt-auto self-center inline-flex items-center gap-3 rounded-xl bg-muted px-5 py-3 text-sm font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label={`Leer artículo: ${post.title}`}>Ver más</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
