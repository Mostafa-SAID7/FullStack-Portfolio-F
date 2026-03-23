export const PROJECT_COMMENTS: Record<number, Array<{
  id: number;
  author: string;
  avatar: string;
  time: string;
  text: string;
  likes: number;
  replies: Array<{ id: number; author: string; avatar: string; time: string; text: string; likes: number }>;
}>> = {
  1: [
    {
      id: 1,
      author: "Alex Johnson",
      avatar: "AJ",
      time: "2 days ago",
      text: "This is an impressive project! The real-time data feeds are incredibly smooth. How did you handle the WebSocket reconnection logic?",
      likes: 12,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "1 day ago", text: "Thanks! I used exponential backoff with a max retry of 5 attempts. If all fail, it falls back to polling every 30 seconds.", likes: 5 },
        { id: 12, author: "Sara Kim", avatar: "SK", time: "1 day ago", text: "That's a solid approach. Did you consider using a library like socket.io for that?", likes: 2 },
      ],
    },
    {
      id: 2,
      author: "David Chen",
      avatar: "DC",
      time: "5 days ago",
      text: "Love the UI! The customizable widget layouts remind me of Grafana but way cleaner. Is the drag-and-drop built from scratch?",
      likes: 8,
      replies: [
        { id: 21, author: "M.Said", avatar: "MS", time: "4 days ago", text: "I used react-grid-layout under the hood. It handles the drag/resize logic perfectly.", likes: 3 },
      ],
    },
    {
      id: 3,
      author: "Priya Sharma",
      avatar: "PS",
      time: "1 week ago",
      text: "Just starred the repo. The query builder is especially impressive — very intuitive for non-technical users.",
      likes: 15,
      replies: [],
    },
  ],
  2: [
    {
      id: 1,
      author: "Tom Baker",
      avatar: "TB",
      time: "3 days ago",
      text: "The multi-provider switching mid-conversation is a killer feature. Have you thought about adding Mistral or Llama support?",
      likes: 20,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "2 days ago", text: "Yes! Mistral is on the roadmap. The abstraction layer makes it easy to add new providers.", likes: 7 },
      ],
    },
    {
      id: 2,
      author: "Emma Wilson",
      avatar: "EW",
      time: "1 week ago",
      text: "The streaming responses feel so natural. I'm curious about your approach to handling partial JSON from the stream.",
      likes: 9,
      replies: [],
    },
  ],
  3: [
    {
      id: 1,
      author: "James Lee",
      avatar: "JL",
      time: "1 day ago",
      text: "60+ components and all accessible? That's incredible work. Are you planning to publish this to npm?",
      likes: 18,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "12 hours ago", text: "Working on it! The npm package is in progress, should be ready next month.", likes: 6 },
      ],
    },
  ],
};

export const BLOG_COMMENTS: Record<number, Array<{
  id: number; author: string; avatar: string; time: string; text: string;
  likes: number;
  replies: Array<{ id: number; author: string; avatar: string; time: string; text: string; likes: number }>;
}>> = {
  1: [
    {
      id: 1, author: "Alex Johnson", avatar: "AJ", time: "3 days ago",
      text: "Really well explained! The cva pattern for variants is something I've been looking for. Do you have a GitHub repo with examples?",
      likes: 11,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "2 days ago", text: "Thanks! The full example is in the open-source UI kit repo — link is in the article footer.", likes: 4 },
      ],
    },
    {
      id: 2, author: "Sara Kim", avatar: "SK", time: "1 week ago",
      text: "The section on Radix UI primitives saved me hours of debugging focus traps. Bookmarked!",
      likes: 8, replies: [],
    },
  ],
  2: [
    {
      id: 1, author: "David Chen", avatar: "DC", time: "2 days ago",
      text: "The WAAPI + Framer Motion hybrid approach is exactly what I needed for our product's onboarding flow. Great insight!",
      likes: 14,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "1 day ago", text: "Glad it helped! The key is to let Framer handle state-driven transitions and WAAPI for scroll-linked stuff.", likes: 6 },
      ],
    },
    {
      id: 2, author: "Priya Sharma", avatar: "PS", time: "4 days ago",
      text: "I never considered the compositor thread distinction before. This completely changed how I think about animation budgets.",
      likes: 9, replies: [],
    },
  ],
  3: [
    {
      id: 1, author: "Tom Baker", avatar: "TB", time: "5 days ago",
      text: "We migrated from Redux to Zustand + TanStack Query last quarter and it cut our bundle by 18kb. Couldn't agree more!",
      likes: 17,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "4 days ago", text: "That's a fantastic result! 18kb is huge for mobile users. Did you notice a perf improvement too?", likes: 5 },
        { id: 12, author: "Tom Baker", avatar: "TB", time: "3 days ago", text: "Yes — TTI dropped by about 200ms on mid-range Android devices.", likes: 3 },
      ],
    },
  ],
  4: [
    {
      id: 1, author: "Emma Wilson", avatar: "EW", time: "1 day ago",
      text: "The Zod + inferred type pattern is exactly the kind of thing I wish I had learned 2 years ago. No more 'as unknown as MyType' hacks!",
      likes: 21,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "20 hours ago", text: "Ha! We've all been there. Zod's z.infer<typeof schema> is genuinely transformative.", likes: 8 },
      ],
    },
  ],
  5: [
    {
      id: 1, author: "James Lee", avatar: "JL", time: "6 days ago",
      text: "The compiled queries tip is gold. I was running the same LINQ expression 500 times per request without knowing.",
      likes: 13, replies: [],
    },
  ],
  6: [
    {
      id: 1, author: "Alex Johnson", avatar: "AJ", time: "2 weeks ago",
      text: "Been following Angular Signals since the RFC stage. Your explanation of the compatibility layer is the clearest I've read.",
      likes: 19,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "12 days ago", text: "Thanks! The migration guide in the Angular docs is also pretty solid now that the API is stable.", likes: 7 },
      ],
    },
  ],
  7: [
    {
      id: 1, author: "David Chen", avatar: "DC", time: "3 days ago",
      text: "The column-order rule for composite indexes tripped me up for months. This explanation finally clicked for me.",
      likes: 16, replies: [],
    },
  ],
  8: [
    {
      id: 1, author: "Priya Sharma", avatar: "PS", time: "1 week ago",
      text: "The blocking script approach in <head> is the only correct solution I've seen documented clearly. Most tutorials skip this detail!",
      likes: 24,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "6 days ago", text: "Exactly — the 'async' attribute on that script breaks everything. It has to block.", likes: 9 },
      ],
    },
  ],
};