import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Todos os Artigos',
  description: 'Lista completa de artigos do blog',
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 flex flex-col items-center px-6 py-20">
      <header className="text-center mb-16 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Todos os Artigos</h1>
        <p className="text-lg text-slate-600">
          {posts.length} artigo{posts.length !== 1 ? 's' : ''} publicado
          {posts.length !== 1 ? 's' : ''}
        </p>
      </header>

      <section className="w-full max-w-4xl">
        {posts.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="mb-2">Nenhum artigo ainda 📝</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
