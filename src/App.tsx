/**
 * Step 1: This file is the "front door" of your app.
 * Later steps will replace this placeholder with real sections
 * (Hero, About, Skills, …) — same layout as your HTML CV.
 */
function App() {
  return (
    <div className="min-h-dvh bg-bg text-ink font-body antialiased">
      <main className="container flex min-h-dvh flex-col items-center justify-center gap-6 px-4 py-16 text-center">
        <p className="rounded-full bg-primary-soft px-4 py-1.5 text-sm font-medium text-primary">
          Step 1 · React + Vite + Tailwind
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          lotfar<em className="text-accent not-italic">.</em>kaes
        </h1>
        <p className="max-w-md text-ink-soft">
          Your portfolio engine is running. Next we add folder structure, design
          tokens, and the first real component.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="chip">React 19</span>
          <span className="chip">TypeScript</span>
          <span className="chip">Tailwind CSS 4</span>
          <span className="chip">Vite</span>
        </div>
      </main>
    </div>
  );
}

export default App;