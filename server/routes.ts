import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertPostSchema } from "@shared/schema";
import { hash, compare } from "bcrypt";

declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

interface AuthRequest extends Request {
  userId?: string;
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  req.userId = req.session.userId;
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/auth/signup", async (req: Request, res: Response) => {
    try {
      const validationResult = insertUserSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: "Invalid input", details: validationResult.error });
      }

      const { username, password, fullName, bio, avatar } = validationResult.data;
      
      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(400).json({ error: "Username already exists" });
      }

      const hashedPassword = await hash(password, 10);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        fullName,
        bio,
        avatar,
      });

      req.session.userId = user.id;
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ error: "Failed to create account" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const validationResult = insertUserSchema.pick({ username: true, password: true }).safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: "Invalid input", details: validationResult.error });
      }

      const { username, password } = validationResult.data;
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = await compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get current user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/users/:id", async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const [followerCount, followingCount, postCount] = await Promise.all([
        storage.getFollowerCount(user.id),
        storage.getFollowingCount(user.id),
        storage.getUserPosts(user.id).then(posts => posts.length),
      ]);
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ 
        ...userWithoutPassword, 
        followerCount, 
        followingCount,
        postCount,
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/posts", async (req: Request, res: Response) => {
    try {
      const posts = await storage.getAllPosts();
      
      const postsWithDetails = await Promise.all(
        posts.map(async (post) => {
          const [author, likeCount, isLiked] = await Promise.all([
            storage.getUser(post.userId),
            storage.getPostLikeCount(post.id),
            req.session?.userId 
              ? storage.isPostLiked(req.session.userId, post.id)
              : Promise.resolve(false),
          ]);
          
          const { password: _, ...authorWithoutPassword } = author || {};
          
          return {
            ...post,
            author: authorWithoutPassword,
            likes: likeCount,
            isLiked,
            comments: 0,
          };
        })
      );
      
      res.json(postsWithDetails);
    } catch (error) {
      console.error("Get posts error:", error);
      res.status(500).json({ error: "Failed to get posts" });
    }
  });

  app.get("/api/users/:id/posts", async (req: Request, res: Response) => {
    try {
      const posts = await storage.getUserPosts(req.params.id);
      
      const postsWithDetails = await Promise.all(
        posts.map(async (post) => {
          const [author, likeCount, isLiked] = await Promise.all([
            storage.getUser(post.userId),
            storage.getPostLikeCount(post.id),
            req.session?.userId 
              ? storage.isPostLiked(req.session.userId, post.id)
              : Promise.resolve(false),
          ]);
          
          const { password: _, ...authorWithoutPassword } = author || {};
          
          return {
            ...post,
            author: authorWithoutPassword,
            likes: likeCount,
            isLiked,
            comments: 0,
          };
        })
      );
      
      res.json(postsWithDetails);
    } catch (error) {
      console.error("Get user posts error:", error);
      res.status(500).json({ error: "Failed to get user posts" });
    }
  });

  app.post("/api/posts", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { content, image } = req.body;
      
      const post = await storage.createPost({
        userId: req.userId!,
        content,
        image,
      });

      const author = await storage.getUser(req.userId!);
      const { password: _, ...authorWithoutPassword } = author || {};
      
      res.json({
        ...post,
        author: authorWithoutPassword,
        likes: 0,
        isLiked: false,
        comments: 0,
      });
    } catch (error) {
      console.error("Create post error:", error);
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  app.delete("/api/posts/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      
      if (post.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }
      
      await storage.deletePost(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete post error:", error);
      res.status(500).json({ error: "Failed to delete post" });
    }
  });

  app.post("/api/posts/:id/like", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const isLiked = await storage.isPostLiked(req.userId!, req.params.id);
      
      if (isLiked) {
        await storage.unlikePost(req.userId!, req.params.id);
      } else {
        await storage.likePost({
          userId: req.userId!,
          postId: req.params.id,
        });
      }
      
      const likeCount = await storage.getPostLikeCount(req.params.id);
      
      res.json({ 
        isLiked: !isLiked,
        likes: likeCount,
      });
    } catch (error) {
      console.error("Toggle like error:", error);
      res.status(500).json({ error: "Failed to toggle like" });
    }
  });

  app.post("/api/users/:id/follow", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const targetId = req.params.id;
      
      if (targetId === req.userId) {
        return res.status(400).json({ error: "Cannot follow yourself" });
      }
      
      const isFollowing = await storage.isFollowing(req.userId!, targetId);
      
      if (isFollowing) {
        await storage.unfollowUser(req.userId!, targetId);
      } else {
        await storage.followUser({
          followerId: req.userId!,
          followingId: targetId,
        });
      }
      
      const followerCount = await storage.getFollowerCount(targetId);
      
      res.json({ 
        isFollowing: !isFollowing,
        followerCount,
      });
    } catch (error) {
      console.error("Toggle follow error:", error);
      res.status(500).json({ error: "Failed to toggle follow" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
