import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";
import { useUser } from "@/contexts/UserContext";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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

export default function Home() {
  const { user } = useUser();
  const { toast } = useToast();

  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api", "posts"],
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: { content: string; image?: string }) => {
      const res = await apiRequest("POST", "/api/posts", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api", "posts"] });
      toast({
        title: "Post created!",
        description: "Your post has been shared successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to create post",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handlePost = async (content: string) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to create a post.",
        variant: "destructive",
      });
      return;
    }
    
    await createPostMutation.mutateAsync({ content });
  };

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-2xl p-4 pb-20">
        {user && (
          <div className="mb-6">
            <CreatePost
              currentUser={user}
              onPost={handlePost}
            />
          </div>
        )}
        
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-xl p-4 border animate-pulse">
                <div className="h-20 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts yet. Be the first to share something!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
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
      </main>
    </div>
  );
}
