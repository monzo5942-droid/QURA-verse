import Navbar from "@/components/Navbar";
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";
import maleAvatar from "@assets/generated_images/Male_user_avatar_profile_215412a4.png";
import landscapeImage from "@assets/generated_images/Sample_post_landscape_image_9c283072.png";
import workspaceImage from "@assets/generated_images/Sample_post_workspace_image_bd30c965.png";

export default function Home() {
  const currentUser = {
    id: "1",
    username: "sarah_chen",
    avatar: femaleAvatar,
  };

  const posts = [
    {
      id: "1",
      author: {
        id: "2",
        username: "alex_rivera",
        avatar: maleAvatar,
      },
      content: "Finally finished setting up my new workspace! Clean desk, clear mind. What does your productive space look like?",
      image: workspaceImage,
      likes: 156,
      comments: 12,
      timestamp: "1 hour ago",
    },
    {
      id: "2",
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
      isLiked: true,
    },
    {
      id: "3",
      author: {
        id: "3",
        username: "tech_explorer",
        avatar: undefined,
      },
      content: "Excited to announce that I'll be speaking at the upcoming Tech Summit! Looking forward to sharing insights on modern web development. See you there!",
      likes: 89,
      comments: 7,
      timestamp: "4 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentUser={currentUser} />
      <main className="mx-auto max-w-2xl p-4 pb-20">
        <div className="mb-6">
          <CreatePost
            currentUser={currentUser}
            onPost={(content) => console.log("New post:", content)}
          />
        </div>
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}
