import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { blogPosts, blogCategories, formatBlogDate, normalizeBlogSearch } from "@/data/blog";
import hero from "@/assets/hero-cleaning-navy.png";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({ meta: [{ title: "Blog y noticias | Eminser" }] }),
});

function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("recent");
  const posts = useMemo(() => {
    const query = normalizeBlogSearch(search);
    return blogPosts.filter((post) => (!category || post.categories.includes(category)) && (!query || normalizeBlogSearch(`${post.title} ${post.categories.join(" ")}`).includes(query))).sort((a, b) => sort === "title" ? a.title.localeCompare(b.title, "es") : sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  }, [search, category, sort]);
  const reset = () => { setSearch(""); setCategory(""); setSort("recent"); };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main>
        <header className="relative">
          <img src={hero} alt="Profesional cuidando las instalaciones de un espacio de trabajo" width={1920} height={1088} className="h-[420px] sm:h-[520px] w-full object-cover object-right" fetchPriority="high" />
          <div className="absolute inset-0 max-w-7xl mx-auto px-5 sm:px-8 flex items-center">
            <div className="max-w-lg rounded-[2rem] rounded-bl-lg bg-white/95 p-8 sm:p-10 shadow-lg text-[#1c2546]">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand mb-4">Ideas que conectan</p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Blog / Noticias</h1>
              <p className="mt-5 text-lg leading-relaxed text-[#58627a]">Historias, consejos y novedades sobre el cuidado de los espacios y las personas.</p>
            </div>
          </div>
        </header>

        <section aria-label="Buscar y filtrar publicaciones" className="border-b border-border bg-card py-5">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end gap-4">
            <div className="flex-1"><label htmlFor="blog-search" className="block mb-2 text-sm font-semibold">Buscar por nombre o categoría</label><div className="relative"><Search aria-hidden="true" className="absolute left-4 top-3.5 size-5 text-muted-foreground" /><input id="blog-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="¿Qué quieres leer?" className="w-full rounded-xl border border-input bg-background py-3 pl-12 pr-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" /></div></div>
            <div className="sm:flex gap-4 space-y-4 sm:space-y-0">
              <div className="flex-1 lg:w-56"><label htmlFor="blog-category" className="block mb-2 text-sm font-semibold">Categoría</label><div className="relative"><select id="blog-category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full appearance-none rounded-xl border border-input bg-background pl-4 pr-10 py-3 text-base focus-visible:ring-2 focus-visible:ring-primary"><option value="">Todas las categorías</option>{blogCategories.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown aria-hidden="true" className="absolute right-3 top-4 size-4 pointer-events-none" /></div></div>
              <div className="flex-1 lg:w-52"><label htmlFor="blog-sort" className="block mb-2 text-sm font-semibold">Ordenar por</label><div className="relative"><select id="blog-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="w-full appearance-none rounded-xl border border-input bg-background pl-4 pr-10 py-3 text-base focus-visible:ring-2 focus-visible:ring-primary"><option value="recent">Más recientes</option><option value="oldest">Más antiguos</option><option value="title">Nombre: A–Z</option></select><ChevronDown aria-hidden="true" className="absolute right-3 top-4 size-4 pointer-events-none" /></div></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="posts-title" className="py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3"><h2 id="posts-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">Explora nuestras publicaciones</h2><p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">{posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}</p></div>
            {posts.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {posts.map((post) => <article key={post.id} className="overflow-hidden rounded-2xl border border-border/60 bg-card flex flex-col">
                <img src={post.image} alt={post.imageAlt} width={1000} height={640} loading="lazy" className="w-full h-48 object-cover" />
                <div className="p-6 flex flex-col flex-1 items-start"><h3 className="text-xl font-semibold tracking-tight">{post.title}</h3><p className="mt-4 mb-6 text-xs leading-relaxed text-muted-foreground"><time dateTime={post.date}>{formatBlogDate(post.date)}</time><span aria-hidden="true"> · </span>{post.categories.join(" · ")}</p><Link to="/blogs/$blogId" params={{ blogId: post.id }} aria-label={`Ver más: ${post.title}`} className="mt-auto rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90">Ver más</Link></div>
              </article>)}
            </div> : <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center"><h3 className="text-xl font-semibold">No encontramos publicaciones</h3><p className="mt-3 text-muted-foreground">Prueba otro nombre o cambia la categoría.</p><button type="button" onClick={reset} className="mt-6 rounded-xl bg-primary px-5 py-3 text-primary-foreground font-semibold">Limpiar filtros</button></div>}
            <p className="mt-8 text-xs text-muted-foreground">Publicaciones y fechas de ejemplo para revisar el diseño.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
