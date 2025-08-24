import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, LogIn } from 'lucide-react';

export default function Navbar({ onOpenSignIn, submit }) {
  const [q, setQ] = useState('');

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center gap-3">
          <a href="#" className="group inline-flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-accent grid place-content-center shadow-glow">
              <span className="font-black">M</span>
            </div>
            <span className="text-lg font-semibold tracking-tight group-hover:text-accent transition-colors">
              Movie<span className="text-accent">Port</span>al
            </span>
          </a>

          <form onSubmit={submit} className="ml-auto hidden md:flex items-center gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search movies..."
              className="w-[320px] rounded-xl bg-white/10 px-4 py-2 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary/60 placeholder:text-white/50"
            />
            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 font-medium shadow-glow hover:bg-primary/90">
              <Search className="h-4 w-4" />
              Search
            </button>
          </form>

          <button onClick={onOpenSignIn} className="ml-2 inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 font-medium hover:bg-white/10">
            <LogIn className="h-4 w-4" />
            Sign In
          </button>
        </div>

        <form onSubmit={submit} className="pb-3 md:hidden">
          <div className="flex items-center gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search movies..."
              className="flex-1 rounded-xl bg-white/10 px-4 py-2 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary/60 placeholder:text-white/50"
            />
            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 font-medium shadow-glow hover:bg-primary/90">
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </form>
      </div>
    </motion.header>
  );
}