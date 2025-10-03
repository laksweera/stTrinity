"use client";

interface IdeaCardProps {
  idea: {
    id: number;
    content: string;
    upvotes: number;
    createdAt: string;
  };
  onUpvote: () => void;
}

export default function IdeaCard({ idea, onUpvote }: IdeaCardProps) {
  return (
    <div className="p-4 bg-white shadow-md rounded-lg flex justify-between items-center">
      <div>
        <p className="text-gray-800">{idea.content}</p>
        <span className="text-gray-500 text-sm">{new Date(idea.createdAt).toLocaleString()}</span>
      </div>
      <button
        onClick={onUpvote}
        className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        👍 {idea.upvotes}
      </button>
    </div>
  );
}
