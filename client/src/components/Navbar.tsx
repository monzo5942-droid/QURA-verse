import { Link, useLocation } from "wouter";
import { Home, Compass, User, Moon, Sun, Search, PlusSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/contexts/ThemeContext";

interface NavbarProps {
  currentUser?: {
    id: string;
    username: string;
    avatar?: string;
  };
}

export default function Navbar({ currentUser }: NavbarProps) {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <h1 className="text-2xl font-bold text-primary">Qura</h1>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className={location === "/" ? "bg-accent" : ""}
              data-testid="button-nav-home"
            >
              <Link href="/">
                <Home className="h-5 w-5" />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              asChild
              className={location === "/explore" ? "bg-accent" : ""}
              data-testid="button-nav-explore"
            >
              <Link href="/explore">
                <Compass className="h-5 w-5" />
              </Link>
            </Button>

            {currentUser && (
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-create-post"
              >
                <PlusSquare className="h-5 w-5" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {currentUser ? (
              <Button
                variant="ghost"
                size="icon"
                asChild
                className={location === `/profile/${currentUser.id}` ? "bg-accent" : ""}
                data-testid="button-nav-profile"
              >
                <Link href={`/profile/${currentUser.id}`}>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback>{currentUser.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Link>
              </Button>
            ) : (
              <Button variant="default" asChild data-testid="button-login">
                <Link href="/login">Login</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
