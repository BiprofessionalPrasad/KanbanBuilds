import KanbanBoard from "./components/KanbanBoard";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <main className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-[#032147] mb-6">Kanban Board</h1>
        <KanbanBoard />
      </main>
    </div>
  );
}
