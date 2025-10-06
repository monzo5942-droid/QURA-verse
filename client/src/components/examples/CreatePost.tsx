import CreatePost from "../CreatePost";
import { ThemeProvider } from "@/contexts/ThemeContext";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";

export default function CreatePostExample() {
  const mockUser = {
    username: "sarah_chen",
    avatar: femaleAvatar,
  };

  return (
    <ThemeProvider>
      <div className="max-w-2xl p-4">
        <CreatePost
          currentUser={mockUser}
          onPost={(content) => console.log("Post created:", content)}
        />
      </div>
    </ThemeProvider>
  );
}
