import { useState } from 'react';
import { House, User, MessageCircle, Users, Settings, Search, Bell, Plus, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { PostCard } from './PostCard';
import { CreatePostModal } from './CreatePostModal';
import { Avatar } from './ui/avatar';

const posts = [
  {
    id: 1,
    author: 'Sarah Johnson',
    time: '2 hours ago',
    content: 'Just finished an amazing hike in the mountains! The views were absolutely breathtaking. Nature never fails to inspire me. 🏔️',
    image: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=600',
    likes: 324,
    comments: 48,
    shares: 12
  },
  {
    id: 2,
    author: 'Michael Chen',
    time: '5 hours ago',
    content: 'Excited to share that I just launched my new project! It\'s been months of hard work and dedication. Check it out and let me know what you think! 🚀',
    image: 'https://images.unsplash.com/photo-1700451761308-ec56f93c82be?w=600',
    likes: 892,
    comments: 156,
    shares: 89
  },
  {
    id: 3,
    author: 'Emma Williams',
    time: '8 hours ago',
    content: 'Foodie adventures continue! Tried this amazing new restaurant downtown. The flavors were incredible! 🍜',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600',
    likes: 567,
    comments: 92,
    shares: 34
  },
  {
    id: 4,
    author: 'David Martinez',
    time: '1 day ago',
    content: 'City lights and urban vibes. There\'s something magical about the city at night. 🌃',
    image: 'https://images.unsplash.com/photo-1757730979491-9bf86e48cba7?w=600',
    likes: 1234,
    comments: 203,
    shares: 67
  }
];

const suggestedFriends = [
  { id: 1, name: 'Jessica Lee', mutualFriends: 12 },
  { id: 2, name: 'Ryan Cooper', mutualFriends: 8 },
  { id: 3, name: 'Olivia Brown', mutualFriends: 15 },
  { id: 4, name: 'James Wilson', mutualFriends: 5 }
];

const trending = [
  { id: 1, topic: '#TechNews', posts: '45.2K' },
  { id: 2, topic: '#Photography', posts: '32.8K' },
  { id: 3, topic: '#TravelTuesday', posts: '28.5K' },
  { id: 4, topic: '#FitnessGoals', posts: '19.3K' }
];

export function HomeScreen() {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl text-blue-600">ConnectHub</h1>
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-64 bg-gray-100 border-0"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <Link to="/profile">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 cursor-pointer" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <aside className="hidden lg:block col-span-3">
            <div className="bg-white rounded-xl shadow-sm border p-4 sticky top-24">
              <nav className="space-y-2">
                <Button 
                  variant={activeNav === 'home' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start gap-3"
                  onClick={() => setActiveNav('home')}
                >
                  <House className="w-5 h-5" />
                  Home
                </Button>
                <Link to="/profile" className="block">
                  <Button 
                    variant={activeNav === 'profile' ? 'secondary' : 'ghost'} 
                    className="w-full justify-start gap-3"
                  >
                    <User className="w-5 h-5" />
                    Profile
                  </Button>
                </Link>
                <Button 
                  variant={activeNav === 'messages' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start gap-3"
                  onClick={() => setActiveNav('messages')}
                >
                  <MessageCircle className="w-5 h-5" />
                  Messages
                </Button>
                <Button 
                  variant={activeNav === 'friends' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start gap-3"
                  onClick={() => setActiveNav('friends')}
                >
                  <Users className="w-5 h-5" />
                  Friends
                </Button>
                <Button 
                  variant={activeNav === 'settings' ? 'secondary' : 'ghost'} 
                  className="w-full justify-start gap-3"
                  onClick={() => setActiveNav('settings')}
                >
                  <Settings className="w-5 h-5" />
                  Settings
                </Button>
              </nav>
            </div>
          </aside>

          {/* Main Feed */}
          <main className="col-span-12 lg:col-span-6">
            {/* Create Post */}
            <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
                <Button 
                  variant="outline" 
                  className="flex-1 justify-start text-gray-500 bg-gray-50"
                  onClick={() => setIsCreatePostOpen(true)}
                >
                  What's on your mind?
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                <Button 
                  variant="ghost" 
                  className="flex-1 gap-2 text-blue-600"
                  onClick={() => setIsCreatePostOpen(true)}
                >
                  <Plus className="w-5 h-5" />
                  Create Post
                </Button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-4">
              {posts.map(post => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="hidden xl:block col-span-3">
            <div className="space-y-4 sticky top-24">
              {/* Suggested Friends */}
              <div className="bg-white rounded-xl shadow-sm border p-4">
                <h3 className="font-semibold mb-4">Suggested Friends</h3>
                <div className="space-y-3">
                  {suggestedFriends.map(friend => (
                    <div key={friend.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-500" />
                        <div>
                          <p className="text-sm">{friend.name}</p>
                          <p className="text-xs text-gray-500">{friend.mutualFriends} mutual</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="text-blue-600">
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending Topics */}
              <div className="bg-white rounded-xl shadow-sm border p-4">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold">Trending</h3>
                </div>
                <div className="space-y-3">
                  {trending.map(item => (
                    <div key={item.id} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg cursor-pointer">
                      <div>
                        <p className="font-medium text-sm">{item.topic}</p>
                        <p className="text-xs text-gray-500">{item.posts} posts</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <CreatePostModal 
        open={isCreatePostOpen} 
        onOpenChange={setIsCreatePostOpen}
      />
    </div>
  );
}
