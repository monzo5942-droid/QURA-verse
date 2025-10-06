import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useUser } from "@/contexts/UserContext";
import { useToast } from "@/hooks/use-toast";

interface PostCardProps {
  post: {
    id: string;
    author: {
      id: string;
      username: string;
      avatar?: string;
    };
    content: string;
    image?: string;
    likes: number;
    comments: number;
    timestamp: string;
    isLiked?: boolean;
    isSaved?: boolean;
  };
}

export default function PostCard({ post }: PostCardProps) {
  const { user } = useUser();
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [likes, setLikes] = useState(post.likes);

  const likeMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/posts/${post.id}/like`);
      return await res.json();
    },
    onSuccess: (data) => {
      setIsLiked(data.isLiked);
      setLikes(data.likes);
    },
    onError: () => {
      toast({
        title: "Failed to update like",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleLike = () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to like posts.",
        variant: "destructive",
      });
      return;
    }
    
    likeMutation.mutate();
  };

  const handleSave = () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to save posts.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSaved(!isSaved);
  };

  return (
    <Card className="overflow-hidden" data-testid={`card-post-${post.id}`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.author.avatar} />
              <AvatarFallback>{post.author.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm" data-testid={`text-username-${post.id}`}>
                {post.author.username}
              </p>
              <p className="text-xs text-muted-foreground" data-testid={`text-timestamp-${post.id}`}>
                {post.timestamp}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" data-testid={`button-menu-${post.id}`}>
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>

        {post.content && (
          <p className="mb-4 text-sm" data-testid={`text-content-${post.id}`}>
            {post.content}
          </p>
        )}
      </div>

      {post.image && (
        <img
          src={post.image}
          alt="Post content"
          className="w-full object-cover max-h-96"
          data-testid={`img-post-${post.id}`}
        />
      )}

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLike}
              className={isLiked ? "text-destructive" : ""}
              data-testid={`button-like-${post.id}`}
              disabled={likeMutation.isPending}
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
            </Button>
            <Button variant="ghost" size="icon" data-testid={`button-comment-${post.id}`}>
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid={`button-share-${post.id}`}>
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            data-testid={`button-save-${post.id}`}
          >
            <Bookmark className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} />
          </Button>
        </div>

        <p className="font-semibold text-sm mb-2" data-testid={`text-likes-${post.id}`}>
          {likes} {likes === 1 ? "like" : "likes"}
        </p>

        {post.comments > 0 && (
          <button
            className="text-sm text-muted-foreground hover:text-foreground"
            data-testid={`button-view-comments-${post.id}`}
          >
            View all {post.comments} comments
          </button>
        )}
      </div>
    </Card>
  );
}
