import Profile from "../Profile";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function ProfileExample() {
  return (
    <ThemeProvider>
      <Profile />
    </ThemeProvider>
  );
}
