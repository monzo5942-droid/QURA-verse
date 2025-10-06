import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Settings, Grid, Bookmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/contexts/UserContext";

interface ProfileUser {
  id: string;
  username: string;
  fullName?: string;
  bio?: string;
  avatar?: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
}

interface Post {
  id: string;
  userId: string;
  content: string;
  image?: string;
  createdAt: string;
  author: {
    id: string;
    username: string;
    fullName?: string;
    avatar?: string;
  };
  likes: number;
  comments: number;
  isLiked: boolean;
}

export default function Profile() {
  const [, params] = useRoute("/profile/:id");
  const profileId = params?.id;
  const { user: currentUser } = useUser();

  const { data: profileUser } = useQuery<ProfileUser>({
    queryKey: ["/api", "users", profileId],
    enabled: !!profileId,
  });

  const { data: userPosts = [] } = useQuery<Post[]>({
    queryKey: ["/api", "users", profileId, "posts"],
    enabled: !!profileId,
  });

  const isOwnProfile = currentUser?.id === profileId;

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl">
        <div className="p-6 border-b">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <Avatar className="h-32 w-32">
              <AvatarImage src={profileUser.avatar} />
              <AvatarFallback className="text-3xl">
                {profileUser.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-2xl font-bold" data-testid="text-username">
                  {profileUser.username}
                </h2>
                {isOwnProfile ? (
                  <Button variant="outline" data-testid="button-edit-profile">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <Button data-testid="button-follow">Follow</Button>
                )}
              </div>

              <div className="flex gap-6 mb-4">
                <div className="text-center">
                  <p className="font-bold" data-testid="text-posts-count">
                    {profileUser.postCount}
                  </p>
                  <p className="text-sm text-muted-foreground">posts</p>
                </div>
                <button className="text-center hover-elevate rounded-md px-2">
                  <p className="font-bold" data-testid="text-followers-count">
                    {profileUser.followerCount}
                  </p>
                  <p className="text-sm text-muted-foreground">followers</p>
                </button>
                <button className="text-center hover-elevate rounded-md px-2">
                  <p className="font-bold" data-testid="text-following-count">
                    {profileUser.followingCount}
                  </p>
                  <p className="text-sm text-muted-foreground">following</p>
                </button>
              </div>

              <div>
                {profileUser.fullName && (
                  <p className="font-semibold mb-1">{profileUser.fullName}</p>
                )}
                {profileUser.bio && (
                  <p className="text-sm whitespace-pre-line" data-testid="text-bio">
                    {profileUser.bio}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-center border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="posts"
              className="flex-1 gap-2 data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none"
              data-testid="tab-posts"
            >
              <Grid className="h-4 w-4" />
              Posts
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="flex-1 gap-2 data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none"
              data-testid="tab-saved"
            >
              <Bookmark className="h-4 w-4" />
              Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="p-6">
            {userPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No posts yet</p>
              </div>
            ) : (
              <div className="space-y-6">
                {userPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={{
                      ...post,
                      timestamp: formatTimestamp(post.createdAt),
                    }}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="p-6">
            <div className="text-center py-12">
              <Bookmark className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No saved posts yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
