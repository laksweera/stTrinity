// "use client";

// import { useEffect, useState } from "react";
// import IdeaForm from "../components/ideaForm";
// import IdeaCard from "../components/ideaCard";

// interface Idea {
//   id: number;
//   content: string;
//   upvotes: number;
//   createdAt: string;
// }

// export default function IdeaBoardPage() {
//   const [ideas, setIdeas] = useState<Idea[]>([]);

//   const fetchIdeas = async () => {
//     const res = await fetch("/api/ideas");
//     const data = await res.json();
//     setIdeas(data);
//   };

//   useEffect(() => {
//     fetchIdeas();
//   }, []);

//   const handleUpvote = async (id: number) => {
//     await fetch(`/api/ideas/${id}`, { method: "POST" });
//     fetchIdeas();
//   };

//   const handleNewIdea = (newIdea: Idea) => {
//     setIdeas([newIdea, ...ideas]);
//   };

//   return (
//     <div className="min-h-screen p-6 bg-gray-50">
//       <h1 className="mb-6 text-4xl font-bold text-center">💡 Idea Board</h1>

//       {/* Idea Form */}
//       <div className="max-w-2xl mx-auto mb-8">
//         <IdeaForm onNewIdea={handleNewIdea} />
//       </div>

//       {/* Idea Cards */}
//       <div className="grid max-w-3xl gap-4 mx-auto">
//         {ideas.map((idea) => (
//           <IdeaCard key={idea.id} idea={idea} onUpvote={() => handleUpvote(idea.id)} />
//         ))}
//       </div>
//     </div>
//   );
// }
// "use client";

// import { useEffect, useState } from "react";

// type Idea = {
//   id: string;
//   content: string;
//   votes: number;
// };

// export default function IdeaBoard() {
//   const [ideas, setIdeas] = useState<Idea[]>([]);
//   const [newIdea, setNewIdea] = useState("");

//   async function fetchIdeas() {
//     const res = await fetch("/api/ideas");
//     const data = await res.json();
//     setIdeas(data);
//   }

//   useEffect(() => {
//     fetchIdeas();
//   }, []);

//   async function addIdea() {
//     if (!newIdea) return;
//     const res = await fetch("/api/ideas", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ content: newIdea }),
//     });
//     const data = await res.json();
//     setIdeas([data, ...ideas]);
//     setNewIdea("");
//   }

//   async function upvote(id: string) {
//     const res = await fetch(`/api/ideas/${id}`, { method: "POST" });
//     const updated = await res.json();
//     setIdeas(ideas.map(i => (i.id === id ? updated : i)));
//   }

//   return (
//     <div className="flex flex-col items-center min-h-screen p-6 bg-gray-50">
//       <h1 className="mb-6 text-4xl font-bold">💡 Idea Board</h1>
//       <div className="flex gap-2 mb-4">
//         <input
//           type="text"
//           value={newIdea}
//           onChange={(e) => setNewIdea(e.target.value)}
//           maxLength={280}
//           placeholder="Type your idea..."
//           className="p-2 border rounded w-80"
//         />
//         <button
//           onClick={addIdea}
//           className="px-4 text-white bg-blue-600 rounded hover:bg-blue-700"
//         >
//           Submit
//         </button>
//       </div>

//       <div className="grid w-full max-w-md gap-4">
//         {ideas.map((idea) => (
//           <div
//             key={idea.id}
//             className="flex items-center justify-between p-4 bg-white rounded shadow"
//           >
//             <span>{idea.content}</span>
//             <button
//               onClick={() => upvote(idea.id)}
//               className="px-3 py-1 ml-2 text-white bg-green-600 rounded hover:bg-green-700"
//             >
//               👍 {idea.votes}
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";

interface Idea {
  id: string;
  content: string;
  votes: number;
}

export default function IdeaBoard() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [newContent, setNewContent] = useState("");

  const fetchIdeas = async () => {
    const res = await fetch("/api/ideas");
    const data = await res.json();
    setIdeas(data);
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const handleAddIdea = async () => {
    if (!newContent) return;
    const res = await fetch("/api/ideas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: newContent }),
    });
    const data = await res.json();
    setIdeas((prev) => [data, ...prev]);
    setNewContent("");
  };

  const handleUpvote = async (id: string, currentVotes: number) => {
    const res = await fetch(`/api/ideas/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ votes: currentVotes + 1 }),
    });
    const updated = await res.json();
    setIdeas((prev) => prev.map((idea) => (idea.id === id ? updated : idea)));
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="mb-4 text-4xl font-bold">💡 Idea Board</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="Add new idea"
          className="flex-1 p-2 border rounded"
        />
        <button onClick={handleAddIdea} className="px-4 py-2 text-white bg-blue-600 rounded">
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {ideas.map((idea) => (
          <li key={idea.id} className="flex items-center justify-between p-4 bg-white rounded shadow">
            <span>{idea.content}</span>
            <button
              onClick={() => handleUpvote(idea.id, idea.votes)}
              className="px-3 py-1 text-white bg-green-500 rounded"
            >
              👍 {idea.votes}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

