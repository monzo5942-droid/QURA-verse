import Navbar from "../Navbar";
import { ThemeProvider } from "@/contexts/ThemeContext";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";

export default function NavbarExample() {
  const mockUser = {
    id: "1",
    username: "sarah_chen",
    avatar: femaleAvatar,
  };

  return (
    <ThemeProvider>
      <Navbar currentUser={mockUser} />
    </ThemeProvider>
  );
}
