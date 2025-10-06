import Explore from "../Explore";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function ExploreExample() {
  return (
    <ThemeProvider>
      <Explore />
    </ThemeProvider>
  );
}
