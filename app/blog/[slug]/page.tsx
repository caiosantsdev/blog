import { getPostBySlug, getPostSlugs } from '@/lib/posts';
import MDXContent from '@/components/MDXContent';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Link from 'next/link';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { meta } = getPostBySlug(params.slug);
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const { meta, content } = getPostBySlug(params.slug);

  return (
    <article className="flex-1 flex flex-col items-center px-6 py-20">
      <header className="w-full max-w-3xl mb-10">
        <div className="flex gap-2 mb-4">
          {meta.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{meta.title}</h1>
        <time className="text-slate-500">
          {format(new Date(meta.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
        </time>
      </header>

      <div className="w-full max-w-3xl prose">
        <MDXContent source={content} />
      </div>

      <nav className="w-full max-w-3xl mt-12 pt-8 border-t border-slate-200">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Voltar para o blog
        </Link>
      </nav>
    </article>
  );
}
