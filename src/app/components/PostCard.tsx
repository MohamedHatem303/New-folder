import { Heart, MessageCircle, Share } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

interface PostCardProps {
  author: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  avatar?: string;
}

export function PostCard({ 
  author, 
  time, 
  content, 
  image, 
  likes, 
  comments, 
  shares,
  avatar 
}: PostCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 space-y-4">
      <div className="flex items-center gap-3">
        <div 
          className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
          style={avatar ? { backgroundImage: `url(${avatar})`, backgroundSize: 'cover' } : {}}
        />
        <div className="flex-1">
          <p className="font-semibold">{author}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>

      <p className="text-gray-800">{content}</p>

      {image && (
        <ImageWithFallback 
          src={image} 
          alt="Post content"
          className="w-full rounded-lg object-cover max-h-96"
        />
      )}

      <div className="flex items-center justify-between pt-2 border-t">
        <Button variant="ghost" className="flex-1 gap-2 text-gray-600 hover:text-red-500">
          <Heart className="w-5 h-5" />
          <span>{likes}</span>
        </Button>
        <Button variant="ghost" className="flex-1 gap-2 text-gray-600 hover:text-blue-500">
          <MessageCircle className="w-5 h-5" />
          <span>{comments}</span>
        </Button>
        <Button variant="ghost" className="flex-1 gap-2 text-gray-600 hover:text-green-500">
          <Share className="w-5 h-5" />
          <span>{shares}</span>
        </Button>
      </div>
    </div>
  );
}
