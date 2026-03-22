import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PlaceholderImageProps {
  className?: string;
  text?: string;
}

export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({ className = '', text = 'Image Pending' }) => {
  return (
    <div className={`bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 p-8 ${className}`}>
      <ImageIcon size={48} className="mb-2 opacity-20" />
      <span className="text-sm font-medium uppercase tracking-wider opacity-40">{text}</span>
    </div>
  );
};
