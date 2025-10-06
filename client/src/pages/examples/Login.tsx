import Login from "../Login";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function LoginExample() {
  return (
    <ThemeProvider>
      <Login />
    </ThemeProvider>
  );
}
