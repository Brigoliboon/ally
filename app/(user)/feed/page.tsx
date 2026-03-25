import { FiUser, FiSearch } from "react-icons/fi";
import Post from "../../components/Post";
import { posts } from "../../constants/postsData";

export default function FeedPage() {
  return (
    <div className="max-w-full">
      {/* Create Post Input */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex items-center justify-center">
            <FiUser className="w-6 h-6 text-gray-400" />
          </div>
          <form className="flex-grow">
            <input
              type="text"
              placeholder="What's on your mind?"
              className="w-full px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </form>
        </div>
      </div>

      {/* Feed Section */}
      <section className="space-y-4">
        {posts.map((post) => (
          <Post
            key={post.id}
            id={`${post.id}`}
            profileSrc={post.profileSrc}
            profileAlt={post.profileAlt}
            userName={post.userName}
            timestamp={post.timestamp}
            content={post.content}
            images={post.images}
            likeCount={post.likeCount}
            commentCount={post.commentCount}
            isLiked={post.isLiked}
          />
        ))}
      </section>
    </div>
  );
}