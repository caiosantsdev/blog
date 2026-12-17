import Link from 'next/link';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { PostMeta } from '@/lib/posts';

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex gap-2 mb-3">
        {post.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 className="text-xl font-semibold text-slate-900 hover:text-blue-600 transition-colors mb-2">
          {post.title}
        </h2>
      </Link>
      <p className="text-slate-600 mb-4 line-clamp-3">{post.description}</p>
      <time className="text-sm text-slate-400">
        {format(new Date(post.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
      </time>
    </article>
  );
}
