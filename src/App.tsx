import Nav from "./components/Nav";
import Hero from "./components/Hero";

function App() {
  return (
    <div id="home" className="min-h-screen bg-white text-slate-900">
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
  <Hero />
      </main>
    </div>
  );
}

export default App;