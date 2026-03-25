import Image from 'next/image';
import { notFound } from 'next/navigation';
import { healthBlogPosts } from '../../../constants/blogPostsData';

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return healthBlogPosts.map((post) => ({
    id: post.id,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  const post = healthBlogPosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-full  ">
      {/* Featured Image */}
      <div className="relative w-full h-64 md:h-96 mb-6 rounded-xl overflow-hidden">
        <Image
          src={post.imageSrc}
          alt={post.imageAlt}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {post.title}
        </h1>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-xs">
                {post.author.charAt(0)}
              </span>
            </div>
            <span className="font-medium">{post.author}</span>
          </div>
          <span>•</span>
          <time>{post.date}</time>
        </div>
      </header>

      {/* Content */}
      <div className="text-gray-700 space-y-4">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
