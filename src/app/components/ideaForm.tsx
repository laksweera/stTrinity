"use client";

import { useState } from "react";

interface IdeaFormProps {
  onNewIdea: (idea: { id: number; content: string; upvotes: number; createdAt: string }) => void;
}

export default function IdeaForm({ onNewIdea }: IdeaFormProps) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const res = await fetch("/api/ideas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    const data = await res.json();
    onNewIdea(data);
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        maxLength={280}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your idea here..."
        className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows={3}
      />
      <button
        type="submit"
        className="self-end px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Submit
      </button>
    </form>
  );
}
