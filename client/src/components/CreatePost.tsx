import { useState } from "react";
import { Image, Smile, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CreatePostProps {
  currentUser: {
    username: string;
    avatar?: string;
  };
  onPost?: (content: string) => void;
}

export default function CreatePost({ currentUser, onPost }: CreatePostProps) {
  const [content, setContent] = useState("");

  const handlePost = () => {
    if (content.trim()) {
      onPost?.(content);
      setContent("");
    }
  };

  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={currentUser.avatar} />
          <AvatarFallback>{currentUser.username[0].toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-20 resize-none border-0 text-base focus-visible:ring-0"
            data-testid="input-post-content"
          />
          <div className="flex items-center justify-between mt-3 pt-3 border-t">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-add-image">
                <Image className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-add-emoji">
                <Smile className="h-5 w-5" />
              </Button>
            </div>
            <Button
              onClick={handlePost}
              disabled={!content.trim()}
              data-testid="button-submit-post"
            >
              <Send className="h-4 w-4 mr-2" />
              Post
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
