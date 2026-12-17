import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 flex flex-col items-center px-6 py-20">
      <header className="text-center mb-16 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Blog do Caio</h1>
        <p className="text-lg md:text-xl text-slate-600">
          Artigos sobre desenvolvimento web, TypeScript, React, Node.js e carreira dev.
        </p>
      </header>

      <section className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Últimos Artigos</h2>
          <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium">
            Ver todos →
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="mb-2">Nenhum artigo ainda 📝</p>
            <p className="text-sm">
              Crie arquivos .mdx em{' '}
              <code className="bg-slate-100 px-2 py-1 rounded">content/posts/</code>
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(0, 6).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 text-center text-slate-400 text-sm">
        <p>© 2024 Caio Santos. Construído com Next.js + MDX + Tailwind.</p>
      </footer>
    </main>
  );
}
