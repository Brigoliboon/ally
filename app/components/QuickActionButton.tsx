import { ReactNode } from 'react';

interface QuickActionButtonProps {
  icon: ReactNode;
  name: string;
  src: string; // URL for link/button action
  variant: 'orange' | 'red' | 'blue' | 'green';
  className?: string;
}

const QuickActionButton: React.FC<QuickActionButtonProps> = ({ 
  icon, 
  name, 
  src, 
  variant = 'orange',
  className = '' 
}) => {
  // Define gradient classes for each variant
  const getGradientClass = (variant: 'orange' | 'red' | 'blue' | 'green') => {
    switch (variant) {
      case 'orange':
        return 'bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500';
      case 'red':
        return 'bg-gradient-to-br from-red-400 via-red-500 to-rose-500';
      case 'blue':
        return 'bg-gradient-to-br from-blue-400 via-blue-500 to-cyan-500';
      case 'green':
        return 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500';
      default:
        return 'bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500';
    }
  };

  return (
    <a
      href={src}
      className={`group flex-shrink-0 snap-start flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-center text-white shadow-lg shadow-black/10 transform transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:shadow-black/20 ${getGradientClass(variant)} ${className}`}
    >
      <div className="transition-transform duration-300 group-hover:scale-110 p-1">
        {icon}
      </div>
      <span className="text-sm font-semibold tracking-wide whitespace-nowrap">{name}</span>
    </a>
  );
};

export default QuickActionButton;