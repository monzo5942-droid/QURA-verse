import PostCard from "../PostCard";
import { ThemeProvider } from "@/contexts/ThemeContext";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";
import landscapeImage from "@assets/generated_images/Sample_post_landscape_image_9c283072.png";

export default function PostCardExample() {
  const mockPost = {
    id: "1",
    author: {
      id: "1",
      username: "sarah_chen",
      avatar: femaleAvatar,
    },
    content: "Just captured this stunning sunset during my hike today. Nature never fails to amaze me! 🌄",
    image: landscapeImage,
    likes: 234,
    comments: 18,
    timestamp: "2 hours ago",
    isLiked: false,
    isSaved: false,
  };

  return (
    <ThemeProvider>
      <div className="max-w-2xl p-4">
        <PostCard post={mockPost} />
      </div>
    </ThemeProvider>
  );
}
