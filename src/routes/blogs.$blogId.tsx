import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { blogPosts, formatBlogDate } from "@/data/blog";

export const Route = createFileRoute("/blogs/$blogId")({
  loader: ({ params }) => {
    const post = blogPosts.find((item) => item.id === params.blogId);
    if (!post) throw notFound();
    return post;
  },
  component: BlogArticlePage,
  head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} | Eminser` : "Publicación no encontrada | Eminser" }, ...(loaderData ? [{ name: "description", content: loaderData.excerpt }] : [])] }),
  notFoundComponent: () => <div className="min-h-screen bg-background text-foreground"><SiteNavigation /><main className="max-w-3xl mx-auto px-5 py-24 text-center"><h1 className="text-3xl font-bold">Publicación no encontrada</h1><p className="mt-4 text-muted-foreground">El artículo no existe o ya no está disponible.</p><Link to="/blog" className="inline-block mt-8 rounded-xl bg-primary px-6 py-3 text-primary-foreground font-semibold">Volver al blog</Link></main><SiteFooter /></div>,
});

function BlogArticlePage() {
  const post = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main>
        <article className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20">
          <header className="max-w-4xl mx-auto">
            <Link to="/blog" className="text-sm font-semibold text-primary hover:underline">Blog / Noticias</Link>
            <p className="mt-8 text-sm text-muted-foreground"><time dateTime={post.date}>{formatBlogDate(post.date)}</time></p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">{post.title}</h1>
            <ul aria-label="Categorías" className="mt-6 flex flex-wrap gap-2">{post.categories.map((category) => <li key={category} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">{category}</li>)}</ul>
            <dl className="mt-8 grid sm:grid-cols-2 gap-6 border-y border-border py-6"><div><dt className="text-sm text-muted-foreground">Sector</dt><dd className="mt-1 font-semibold">{post.sector}</dd></div><div><dt className="text-sm text-muted-foreground">Servicio</dt><dd className="mt-1 font-semibold">{post.service}</dd></div></dl>
          </header>
          <img src={post.image} alt={post.imageAlt} width={1920} height={1088} className="mt-10 w-full max-h-[560px] aspect-[16/9] rounded-3xl object-cover" fetchPriority="high" />
          <div className="max-w-3xl mx-auto mt-12 sm:mt-16">
            <p className="text-xl leading-relaxed text-foreground">{post.excerpt}</p>
            {post.body.map((section) => <section key={section.heading} className="mt-10"><h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-lg leading-relaxed text-muted-foreground">{paragraph}</p>)}</section>)}
            <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">Artículo de ejemplo. El contenido y la fecha son provisionales.</p>
            <Link to="/blog" className="inline-block mt-8 rounded-xl bg-primary px-6 py-3 text-primary-foreground font-semibold hover:bg-primary/90">Ver más publicaciones</Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
