import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Post {
  id: string;
  userId: string;
  content: string;
  image?: string;
  createdAt: string;
  author: {
    id: string;
    username: string;
    fullName?: string;
    avatar?: string;
  };
  likes: number;
  comments: number;
  isLiked: boolean;
}

export default function Explore() {
  const { data: posts = [] } = useQuery<Post[]>({
    queryKey: ["/api", "posts"],
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  const trendingPosts = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 10);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl p-4 pb-20">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search posts, users, tags..."
              className="pl-10 h-12"
              data-testid="input-search-explore"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Trending Now
              </h2>
              {trendingPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No posts yet. Start creating content!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {trendingPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={{
                        ...post,
                        timestamp: formatTimestamp(post.createdAt),
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-xl p-4 border">
              <h3 className="font-bold mb-4">Popular Topics</h3>
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground text-center py-4">
                  Topics coming soon
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 border">
              <h3 className="font-bold mb-4">Suggested Users</h3>
              <div className="text-sm text-muted-foreground text-center py-4">
                Suggestions coming soon
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
