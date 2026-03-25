'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiArrowLeft, FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';
import { posts, postComments } from '../../../constants/postsData';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const post = posts.find((p) => p.id === id);
  const comments = postComments[id] || [];

  if (!post) {
    return (
      <div className="p-4">
        <p className="text-gray-500">Post not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-full">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
      >
        <FiArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back to Feed</span>
      </button>

      {/* Extended Post */}
      <article className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
        {/* Header */}
        <div className="flex items-center gap-3 p-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
            <Image
              src={post.profileSrc}
              alt={post.profileAlt}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900">{post.userName}</h3>
            <p className="text-sm text-gray-500">{post.timestamp}</p>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 pb-3">
          <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
        </div>

        {/* Images */}
        {post.images && post.images.length > 0 && (
          <div className="px-4 pb-3">
            <div className={`grid gap-2 ${
              post.images.length === 1 ? 'grid-cols-1' :
              post.images.length === 2 ? 'grid-cols-2' :
              post.images.length === 3 ? 'grid-cols-3' :
              'grid-cols-4'
            }`}>
              {post.images.map((img, index) => (
                <div key={index} className="relative aspect-video">
                  <Image
                    src={img}
                    alt={`Post image ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <FiHeart className="w-5 h-5" />
            <span className="text-sm font-medium">{post.likeCount}</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <FiMessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.commentCount}</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <FiShare2 className="w-5 h-5" />
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>
      </article>

      {/* Comments Section */}
      <section className="bg-white rounded-xl shadow-md p-4">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">
          Comments ({comments.length})
        </h4>

        {/* Comment List */}
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
                <Image
                  src={comment.profileSrc}
                  alt={comment.profileAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow">
                <div className="bg-gray-100 rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-900">{comment.userName}</span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-800">{comment.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comment Input */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <form className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              className="flex-grow px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              disabled
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-300"
              disabled
            >
              Post
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
