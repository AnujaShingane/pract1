import { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import MovieGrid from './components/MovieGrid.jsx';
import Footer from './components/Footer.jsx';
import SignInModal from './components/SignInModal.jsx';
import Chatbot from './components/Chatbot.jsx';
import { movies as MOVIES } from './data/movies.js';

export default function App() {
  const [query, setQuery] = useState('');
  const [signOpen, setSignOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!query) return MOVIES;
    const q = query.toLowerCase();
    return MOVIES.filter((m) => m.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-screen app-bg">
      <Navbar onSearch={setQuery} onOpenSignIn={() => setSignOpen(true)} />

      <main className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6">
        <section className="mb-8">
          <h2 className="mb-2 text-2xl font-semibold">
            {query ? `Results for "${query}"` : 'Trending'}
          </h2>
          <p className="mb-6 text-white/70">
            Find your favorites. Type a movie name in the search bar above.
          </p>
          <MovieGrid movies={filtered} />
        </section>
      </main>

      <Footer />

      <SignInModal open={signOpen} onClose={() => setSignOpen(false)} />
      <Chatbot movies={MOVIES} />

    </div>
  );
}
