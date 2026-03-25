import Image from "next/image";
import ImageCarousel from "../components/ImageCarousel";
import { FiSend, FiPhoneCall } from "react-icons/fi";
import HorizontalGallery from "../components/HorizontalGallery";
import QuickActionButton from "../components/QuickActionButton";
import { GiPoliceBadge } from "react-icons/gi";
import { FaHand } from "react-icons/fa6";
import { BsHospital } from "react-icons/bs";
import BlogPreviewCard from "../components/BlogPreviewCard";
import { healthBlogPosts } from "../constants/blogPostsData";

export default function Home() {
  return (
    <>
    <ImageCarousel images={['/banner/banner1.jpg','/banner/banner2.jpg', '/banner/banner3.png']}/>

    {/* Quick Chat Section   */}
      <form className='w-full max-w-full flex justify-content align-items pt-2' action="/quick-chat" method="GET">
        <div className="w-full">
          <input
            className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-15"
            type="text"
            name="message"
            id="q"
            placeholder="Care to have a chat?"
          />
        </div>
        <div className="m-1 flex justify-content">
          <button type="submit" className="w-full bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
            <FiSend size={25} />
          </button>
        </div>
      </form>

      {/* Quick buttons */}
      <HorizontalGallery>
        <QuickActionButton
        icon={<FiPhoneCall className="h-6 w-6" />}
        name="One-tap Call"
        src="/team"
        variant="green"
        />
        <QuickActionButton
        icon={<GiPoliceBadge className="h-6 w-6" />}
        name="Nearest Police"
        src="/police"
        variant="blue"
        />
        <QuickActionButton
        icon={<FaHand className="h-6 w-6" />}
        name="DSWD"
        src="/team"
        variant="orange"
        />
        <QuickActionButton
        icon={<BsHospital className="h-6 w-6" />}
        name="Nearest Hospital"
        src="/hospital"
        variant="red"
        />
      </HorizontalGallery>
      {/* Health and Wellness */}
      <h2>Health & Wellness</h2>
      <HorizontalGallery>
        {healthBlogPosts.map((post) => (
          <BlogPreviewCard
            key={post.href}
            imageSrc={post.imageSrc}
            imageAlt={post.imageAlt}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            author={post.author}
            href={post.href}
          />
        ))}
      </HorizontalGallery>
    </>
  );
}
