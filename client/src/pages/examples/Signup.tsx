import Signup from "../Signup";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function SignupExample() {
  return (
    <ThemeProvider>
      <Signup />
    </ThemeProvider>
  );
}
