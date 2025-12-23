import { useState } from 'react';
import { ArrowLeft, LayoutGrid, List, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { PostCard } from './PostCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

const userPosts = [
  {
    id: 1,
    author: 'John Doe',
    time: '1 day ago',
    content: 'Working on some exciting new projects! Can\'t wait to share more soon. 💻',
    image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?w=600',
    likes: 456,
    comments: 67,
    shares: 23
  },
  {
    id: 2,
    author: 'John Doe',
    time: '3 days ago',
    content: 'Beautiful sunset from my evening walk. Nature is the best artist. 🌅',
    image: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=600',
    likes: 789,
    comments: 92,
    shares: 45
  },
  {
    id: 3,
    author: 'John Doe',
    time: '1 week ago',
    content: 'Just wrapped up an amazing workshop on web development. So grateful for the opportunity to learn and grow! 🚀',
    image: 'https://images.unsplash.com/photo-1757730979491-9bf86e48cba7?w=600',
    likes: 1024,
    comments: 156,
    shares: 89
  }
];

export function ProfilePage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/home">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h2 className="font-semibold">John Doe</h2>
                <p className="text-sm text-gray-500">124 posts</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto">
        {/* Cover Photo */}
        <div className="relative">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=1200&h=400&fit=crop"
            alt="Cover"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        {/* Profile Info */}
        <div className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4">
            <div className="relative pb-6">
              <div className="absolute -top-20 left-0">
                <div className="w-40 h-40 rounded-full border-4 border-white bg-gradient-to-r from-blue-400 to-purple-500 shadow-lg" />
              </div>
              
              <div className="pt-24">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h1 className="text-3xl mb-2">John Doe</h1>
                    <p className="text-gray-600 mb-3">
                      Creative developer & designer passionate about building amazing experiences. 
                      Coffee lover ☕ | Tech enthusiast 💻 | Travel addict ✈️
                    </p>
                    
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="font-semibold">1,234</span>
                        <span className="text-gray-600 ml-1">Following</span>
                      </div>
                      <div>
                        <span className="font-semibold">5,678</span>
                        <span className="text-gray-600 ml-1">Followers</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Section */}
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Tabs defaultValue="posts" className="w-full">
            <div className="flex items-center justify-between mb-6">
              <TabsList>
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="friends">Friends</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid className="w-5 h-5" />
                </Button>
                <Button 
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <TabsContent value="posts" className="mt-0">
              {viewMode === 'list' ? (
                <div className="space-y-4">
                  {userPosts.map(post => (
                    <PostCard key={post.id} {...post} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {userPosts.map(post => (
                    <div key={post.id} className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                      <ImageWithFallback 
                        src={post.image!}
                        alt="Post"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="about">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="font-semibold mb-4">About</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p>San Francisco, CA</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Joined</p>
                    <p>January 2023</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Website</p>
                    <p className="text-blue-600">johndoe.com</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="friends">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="font-semibold mb-4">Friends (487)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className="text-center">
                      <div className="w-full aspect-square rounded-lg bg-gradient-to-r from-pink-400 to-purple-500 mb-2" />
                      <p className="text-sm">Friend {i}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="photos">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[...userPosts, ...userPosts].map((post, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                    <ImageWithFallback 
                      src={post.image!}
                      alt="Photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
