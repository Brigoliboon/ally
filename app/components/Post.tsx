'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';

interface PostProps {
  id: string;
  profileSrc: string;
  profileAlt: string;
  userName: string;
  timestamp: string;
  content: string;
  images?: string[];
  likeCount: number;
  commentCount: number;
  isLiked?: boolean;
  onLike?: () => void;
  onShare?: () => void;
}

const Post: React.FC<PostProps> = ({
  id,
  profileSrc,
  profileAlt,
  userName,
  timestamp,
  content,
  images = [],
  likeCount,
  commentCount,
  isLiked = false,
  onLike,
  onShare,
}) => {
  const router = useRouter();
  const [liked, setLiked] = useState(isLiked);
  const [count, setCount] = useState(likeCount);

  const handleLike = () => {
    setLiked(!liked);
    setCount(liked ? count - 1 : count + 1);
    onLike?.();
  };

  const handleComment = () => {
    router.push(`/feed/${id}`);
  };

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Header: User Profile & Name */}
      <div className="flex items-center gap-3 p-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
          <Image
            src={profileSrc}
            alt={profileAlt}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-grow">
          <h3 className="text-sm font-semibold text-gray-900">{userName}</h3>
          <p className="text-xs text-gray-500">{timestamp}</p>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-800 whitespace-pre-wrap">{content}</p>
      </div>

      {/* Post Images */}
      {images.length > 0 && (
        <div className="px-4 pb-3">
          <div className={`grid gap-2 ${
            images.length === 1 ? 'grid-cols-1' :
            images.length === 2 ? 'grid-cols-2' :
            images.length === 3 ? 'grid-cols-3' :
            'grid-cols-4'
          }`}>
            {images.map((img, index) => (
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

      {/* Action Buttons: Like, Comment, Share */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
        {/* Like */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
            liked
              ? 'text-red-500 bg-red-50 hover:bg-red-100'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FiHeart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
          <span className="text-sm font-medium">{count}</span>
        </button>

        {/* Comment */}
        <button
          onClick={handleComment}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <FiMessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">{commentCount}</span>
        </button>

        {/* Share */}
        <button
          onClick={onShare}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <FiShare2 className="w-5 h-5" />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
    </article>
  );
};

export default Post;
