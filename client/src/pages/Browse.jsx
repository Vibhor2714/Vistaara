import MovieRow from '../components/MovieRow';
import { buildRows, demoMovies } from '../data/demoMovies';

const copy = {
  movie: {
    title: 'Movies',
    subtitle: 'Big-screen stories, action hits, sci-fi worlds, drama, and comedy in one place.',
    empty: 'No movies available yet.'
  },
  series: {
    title: 'Web Series',
    subtitle: 'Binge-worthy shows, crime stories, thrillers, and sci-fi series ready to watch.',
    empty: 'No web series available yet.'
  }
};

export default function Browse({ type = 'movie' }) {
  const page = copy[type] || copy.movie;
  const items = demoMovies.filter((movie) => (movie.type || 'movie') === type);
  const rows = buildRows(items).filter((row) => row.movies.length);

  return (
    <div className="min-h-screen bg-[#07080d] px-5 pb-16 pt-28 sm:px-8">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[.28em] text-white/42">Browse</p>
        <h1 className="mt-4 text-4xl font-black uppercase tracking-normal text-white/88 sm:text-6xl">{page.title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-white/58 sm:text-base">{page.subtitle}</p>
      </section>
      <div className="mt-8">
        {rows.length ? rows.map((row) => <MovieRow key={row.title} title={row.title} movies={row.movies} />) : <p className="text-white/58">{page.empty}</p>}
      </div>
    </div>
  );
}
