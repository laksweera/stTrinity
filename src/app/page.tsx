// import Link from "next/link";

// export default function Home() {
//   return (
//     <main className="flex flex-col min-h-screen bg-gray-50">
//       {/* Hero */}
//       <section className="flex flex-col items-center justify-center px-6 py-20 text-center">
//         <h1 className="mb-4 text-5xl font-bold">💡 The Idea Board</h1>
//         <p className="max-w-2xl text-lg text-gray-600">
//           Share your best ideas with the world. Upvote the most creative ones and inspire innovation together.
//         </p>
//         <Link href="/app">
//           <button className="px-6 py-3 mt-6 text-lg text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
//             Start Sharing
//           </button>
//         </Link>
//       </section>

//       {/* Features */}
//       <section className="grid gap-8 px-8 py-16 bg-white md:grid-cols-3">
//         <div className="p-6 shadow-md rounded-xl">
//           <h2 className="mb-2 text-xl font-semibold">✨ Simple Sharing</h2>
//           <p className="text-gray-600">Post your ideas quickly with just a few clicks.</p>
//         </div>
//         <div className="p-6 shadow-md rounded-xl">
//           <h2 className="mb-2 text-xl font-semibold">🚀 Community Driven</h2>
//           <p className="text-gray-600">Vote on the best ideas and help them rise to the top.</p>
//         </div>
//         <div className="p-6 shadow-md rounded-xl">
//           <h2 className="mb-2 text-xl font-semibold">📱 Fully Responsive</h2>
//           <p className="text-gray-600">Works beautifully on both desktop and mobile devices.</p>
//         </div>
//       </section>
//     </main>
//   );
// }
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="mb-4 text-5xl font-bold">💡 The Idea Board</h1>
      <p className="max-w-2xl mb-6 text-center text-gray-600">
        Share your ideas and upvote the best ones!
      </p>
      <Link href="/app">
        <button className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
          Start Sharing
        </button>
      </Link>
    </main>
  );
}
