import { motion } from "framer-motion";

export default function MovieCard({ movie, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: 0.03 * index, duration: 0.35 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
    >
      {/* 3D flip container */}
      <div className="aspect-[2/3] w-full [perspective:1000px]">
        <div
          className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
        >
          {/* FRONT: poster */}
          <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden]">
            <img
              src={movie.poster}
              alt={movie.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              loading="lazy"
            />
            {/* gradient for readability (optional) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>

          {/* BACK: details */}
          <div className="absolute inset-0 rounded-2xl bg-ink px-4 py-3 text-sm [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <h3 className="mb-1 text-base font-semibold text-white">{movie.title}</h3>
            <p className="mb-2 text-white/70">{movie.genre} • {movie.year}</p>
            <p className="line-clamp-6 text-white/80">{movie.plot}</p>
            <div className="absolute bottom-3 right-3 rounded bg-primary/20 px-2 py-1 text-xs font-semibold text-accent">
              ★ {movie.rating}
            </div>
          </div>
        </div>
      </div>

      {/* Text BELOW (kept minimal since back has full info) */}
      <div className="p-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-tight break-words text-white">
            {movie.title}
          </h3>
          <span className="shrink-0 rounded-lg bg-white/10 px-2 py-1 text-xs font-medium">
            {movie.year}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-white/80">
          <span className="truncate">{movie.genre}</span>
          <span className="rounded bg-primary/20 px-1.5 py-0.5 font-semibold text-accent">
            ★ {movie.rating}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
