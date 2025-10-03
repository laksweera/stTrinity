"use client";

import { useEffect, useState } from "react";
import IdeaForm from "../components/ideaForm";
import IdeaCard from "../components/ideaCard";

interface Idea {
  id: number;
  content: string;
  upvotes: number;
  createdAt: string;
}

export default function IdeaBoardPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);

  const fetchIdeas = async () => {
    const res = await fetch("/api/ideas");
    const data = await res.json();
    setIdeas(data);
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const handleUpvote = async (id: number) => {
    await fetch(`/api/ideas/${id}`, {
      method: "POST",
    });
    fetchIdeas();
  };

  const handleNewIdea = (newIdea: Idea) => {
    setIdeas([newIdea, ...ideas]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-center mb-6">💡 Idea Board</h1>

      {/* Idea Input Form */}
      <div className="max-w-2xl mx-auto mb-8">
        <IdeaForm onNewIdea={handleNewIdea} />
      </div>

      {/* Ideas Grid */}
      <div className="grid gap-4 max-w-3xl mx-auto">
        {ideas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} onUpvote={() => handleUpvote(idea.id)} />
        ))}
      </div>
    </div>
  );
}
