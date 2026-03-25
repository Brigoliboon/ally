import { ReactNode } from 'react';

interface HorizontalGalleryProps {
  children: ReactNode;
  className?: string;
}

const HorizontalGallery: React.FC<HorizontalGalleryProps> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`w-full overflow-x-auto py-6 flex gap-4 snap-x snap-mandatory ${className}`}>
      {children}
    </div>
  );
};

export default HorizontalGallery;