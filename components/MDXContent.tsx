import { MDXRemote } from 'next-mdx-remote/rsc';
import React from 'react';

const components = {
  h1: (props: React.ComponentPropsWithoutRef<'h1'>) => (
    <h1 className="text-3xl font-bold text-slate-900 mb-4 mt-8" {...props} />
  ),
  h2: (props: React.ComponentPropsWithoutRef<'h2'>) => (
    <h2 className="text-2xl font-semibold text-slate-900 mb-3 mt-8" {...props} />
  ),
  h3: (props: React.ComponentPropsWithoutRef<'h3'>) => (
    <h3 className="text-xl font-medium text-slate-900 mb-2 mt-6" {...props} />
  ),
  p: (props: React.ComponentPropsWithoutRef<'p'>) => (
    <p className="mb-4 leading-relaxed" {...props} />
  ),
  a: (props: React.ComponentPropsWithoutRef<'a'>) => (
    <a className="text-blue-600 hover:text-blue-700 underline" {...props} />
  ),
  code: (props: React.ComponentPropsWithoutRef<'code'>) => (
    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
  ),
  pre: (props: React.ComponentPropsWithoutRef<'pre'>) => (
    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto mb-4">
      <code {...props} />
    </pre>
  ),
  ul: (props: React.ComponentPropsWithoutRef<'ul'>) => (
    <ul className="list-disc list-inside mb-4 space-y-1" {...props} />
  ),
  ol: (props: React.ComponentPropsWithoutRef<'ol'>) => (
    <ol className="list-decimal list-inside mb-4 space-y-1" {...props} />
  ),
  blockquote: (props: React.ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote className="border-l-4 border-blue-500 pl-4 italic text-slate-600 my-4" {...props} />
  ),
  img: (props: React.ComponentPropsWithoutRef<'img'>) => (
    <img className="rounded-lg my-4" {...props} />
  ),
};

export default function MDXContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
