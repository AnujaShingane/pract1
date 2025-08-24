import MovieCard from './MovieCard';


export default function MovieGrid({ movies, emptyLabel = 'No movies found.' }) {
if (!movies?.length) {
return <div className="py-20 text-center text-white/70">{emptyLabel}</div>;
}


return (
<div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
{movies.map((m, i) => (
<MovieCard key={m.id} movie={m} index={i} />
))}
</div>
);
}