import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TechCard from "./components/TechCard";
import YourStack from "./components/YourStack";
import { useTechnologies, type Technology } from "./hooks/useTechnologies";

function App() {
  const { technologies, isLoading, error } = useTechnologies();
  const [stack, setStack] = useState<Technology[]>([]);

  const handleAddToStack = (tech: Technology) => {
    setStack((prev) => {
      if (prev.some((item) => item.id === tech.id)) {
        return prev;
      }
      return [...prev, tech];
    });
  };

  const handleRemoveItem = (id: string) => {
    setStack((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRemoveAll = () => {
    setStack([]);
  };

  return (
    <div id="home" className="min-h-screen bg-white text-slate-900">
      <Nav />
      <main>
        <Hero />

        <section
          id="technologies"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Explore the{" "}
              <span className="devstack-gradient-text">Technologies</span>
            </h2>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Pick technologies across categories to assemble your ideal stack.
            </p>
          </div>

          {isLoading && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 py-16 text-center">
              <span className="loading loading-spinner loading-lg text-pink-600" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                Loading technologies...
              </p>
            </div>
          )}

          {!isLoading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              {error}
            </div>
          )}

          {!isLoading && !error && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                {technologies.map((tech) => (
                  <TechCard
                    key={tech.id}
                    tech={tech}
                    isAdded={stack.some((item) => item.id === tech.id)}
                    onAddToStack={handleAddToStack}
                  />
                ))}
              </div>

              <YourStack
                stack={stack}
                onRemoveItem={handleRemoveItem}
                onRemoveAll={handleRemoveAll}
              />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;