import { useRoute } from "wouter";
import { Settings, Grid, Bookmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import femaleAvatar from "@assets/generated_images/Female_user_avatar_profile_267cb720.png";
import landscapeImage from "@assets/generated_images/Sample_post_landscape_image_9c283072.png";

export default function Profile() {
  const [, params] = useRoute("/profile/:id");
  const profileId = params?.id;

  const currentUser = {
    id: "1",
    username: "sarah_chen",
    avatar: femaleAvatar,
  };

  const profileUser = {
    id: profileId || "1",
    username: "sarah_chen",
    fullName: "Sarah Chen",
    bio: "Photography enthusiast | Travel lover | Tech geek\n📍 San Francisco, CA",
    avatar: femaleAvatar,
    posts: 42,
    followers: 1234,
    following: 567,
  };

  const isOwnProfile = currentUser.id === profileUser.id;

  const userPosts = [
    {
      id: "1",
      author: profileUser,
      content: "Just captured this stunning sunset during my hike today. Nature never fails to amaze me! 🌄",
      image: landscapeImage,
      likes: 234,
      comments: 18,
      timestamp: "2 hours ago",
      isLiked: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentUser={currentUser} />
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
                    {profileUser.posts}
                  </p>
                  <p className="text-sm text-muted-foreground">posts</p>
                </div>
                <button className="text-center hover-elevate rounded-md px-2">
                  <p className="font-bold" data-testid="text-followers-count">
                    {profileUser.followers}
                  </p>
                  <p className="text-sm text-muted-foreground">followers</p>
                </button>
                <button className="text-center hover-elevate rounded-md px-2">
                  <p className="font-bold" data-testid="text-following-count">
                    {profileUser.following}
                  </p>
                  <p className="text-sm text-muted-foreground">following</p>
                </button>
              </div>

              <div>
                <p className="font-semibold mb-1">{profileUser.fullName}</p>
                <p className="text-sm whitespace-pre-line" data-testid="text-bio">
                  {profileUser.bio}
                </p>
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
            <div className="space-y-6">
              {userPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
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
