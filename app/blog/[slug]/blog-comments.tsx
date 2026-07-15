"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

const initialComments: Comment[] = [
  {
    id: "1",
    author: "Alex Rivera",
    content: "This resonates deeply. Restraint is the hardest design skill to develop — and the most valuable.",
    date: "Nov 14, 2025",
  },
  {
    id: "2",
    author: "Jordan Kim",
    content: "We applied similar principles to our onboarding flow and saw a 40% drop in drop-off. Less really is more.",
    date: "Nov 15, 2025",
  },
];

export function BlogComments() {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const newComment: Comment = {
      id: String(Date.now()),
      author: name.trim(),
      content: content.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setComments((prev) => [...prev, newComment]);
    setName("");
    setContent("");
    toast.success("Comment posted — thank you for sharing.");
  };

  return (
    <section className="mt-16 pt-12 border-t border-border-subtle">
      <h2 className="text-display-md mb-8">
        Comments ({comments.length})
      </h2>

      <ul className="space-y-6 mb-10">
        {comments.map((comment) => (
          <li key={comment.id} className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">{comment.author}</p>
              <time className="text-caption text-muted-foreground">{comment.date}</time>
            </div>
            <p className="text-body text-muted-foreground">{comment.content}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <p className="text-overline">Leave a comment</p>
        <Input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          aria-label="Your name"
        />
        <textarea
          placeholder="Share your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          aria-label="Comment"
          rows={4}
          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        />
        <Button type="submit" magnetic>
          Post comment
        </Button>
        <p className="text-xs text-muted-foreground">
          Comments are displayed locally for demonstration — no data is sent to a server.
        </p>
      </form>
    </section>
  );
}
