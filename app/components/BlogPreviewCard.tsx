import Image from 'next/image';

interface BlogPreviewCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  excerpt: string;
  date?: string;
  author?: string;
  href: string;
}

const BlogPreviewCard: React.FC<BlogPreviewCardProps> = ({
  imageSrc,
  imageAlt,
  title,
  excerpt,
  date,
  author,
  href,
}) => {
  return (
    <article className="flex flex-shrink-0 flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Preview */}
      <div className="relative w-full h-48">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
        />
      </div>

      {/* Detail Preview */}
      <div className="flex flex-col flex-grow p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        
        {(date || author) && (
          <div className="text-xs text-gray-500 mb-2">
            {date && <span>{date}</span>}
            {date && author && <span> • </span>}
            {author && <span>By {author}</span>}
          </div>
        )}
        
        <p className="text-gray-600 text-sm line-clamp-3 flex-grow">{excerpt}</p>
      </div>

      {/* Hyperlink at Bottom */}
      <div className="px-4 pb-4">
        <a
          href={href}
          className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-200 inline-flex items-center gap-1"
        >
          Read more
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </article>
  );
};

export default BlogPreviewCard;
