import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";
import maleAvatar from "@assets/generated_images/Male_user_avatar_profile_215412a4.png";
import landscapeImage from "@assets/generated_images/Sample_post_landscape_image_9c283072.png";
import workspaceImage from "@assets/generated_images/Sample_post_workspace_image_bd30c965.png";

export default function Explore() {
  const currentUser = {
    id: "1",
    username: "sarah_chen",
    avatar: femaleAvatar,
  };

  const trendingTopics = [
    { tag: "technology", posts: "12.5k" },
    { tag: "photography", posts: "8.3k" },
    { tag: "travel", posts: "6.7k" },
    { tag: "fitness", posts: "5.2k" },
    { tag: "food", posts: "4.8k" },
  ];

  const trendingPosts = [
    {
      id: "1",
      author: {
        id: "2",
        username: "alex_rivera",
        avatar: maleAvatar,
      },
      content: "Finally finished setting up my new workspace! Clean desk, clear mind. What does your productive space look like?",
      image: workspaceImage,
      likes: 1563,
      comments: 124,
      timestamp: "3 hours ago",
    },
    {
      id: "2",
      author: {
        id: "3",
        username: "mountain_explorer",
        avatar: femaleAvatar,
      },
      content: "The view from the summit was absolutely breathtaking! 5 hours of hiking totally worth it. #adventure",
      image: landscapeImage,
      likes: 2341,
      comments: 189,
      timestamp: "5 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentUser={currentUser} />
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
              <div className="space-y-6">
                {trendingPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-xl p-4 border">
              <h3 className="font-bold mb-4">Trending Topics</h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <button
                    key={topic.tag}
                    className="w-full text-left hover-elevate rounded-md p-3 flex items-start justify-between"
                    data-testid={`button-topic-${topic.tag}`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-muted-foreground">#{index + 1}</span>
                        <Badge variant="secondary">#{topic.tag}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{topic.posts} posts</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 border">
              <h3 className="font-bold mb-4">Suggested Users</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-muted" />
                      <div>
                        <p className="font-semibold text-sm">user_{i}</p>
                        <p className="text-xs text-muted-foreground">Suggested for you</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" data-testid={`button-follow-${i}`}>
                      Follow
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
