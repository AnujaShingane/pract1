// Local poster imports (make sure filenames & extensions match exactly)
import img1 from '../assets/images/Avengers.jpeg';         // Avengers
import img2 from '../assets/images/CMBYN.jpeg';            // Call Me by Your Name
import img3 from '../assets/images/FSOG.jpeg';             // Fifty Shades of Grey
import img4 from '../assets/images/RWRB.jpeg';             // Red, White & Royal Blue
import img5 from '../assets/images/StrangerThings.jpeg';   // Stranger Things

export const movies = [
  {
    id: 'st',
    title: 'Stranger Things',
    year: 2016,
    rating: 8.7,
    genre: 'Sci-Fi • Thriller',
    poster: img5,
    plot:
      'A group of kids uncovers secret experiments and supernatural mysteries in their small town while searching for a missing friend.',
  },
  {
    id: 'avg',
    title: 'Avengers',
    year: 2012,
    rating: 8.0,
    genre: 'Action • Superhero',
    poster: img1,
    plot:
      'Earth’s mightiest heroes unite to stop an otherworldly threat, overcoming differences to save the world.',
  },
  {
    id: 'fsg',
    title: 'Fifty Shades of Grey',
    year: 2015,
    rating: 4.2,
    genre: 'Drama • Romance',
    poster: img3,
    plot:
      'A literature student enters a complex relationship with a wealthy entrepreneur, exploring boundaries of love and control.',
  },
  {
    id: 'rwab',
    title: 'Red, White & Royal Blue',
    year: 2023,
    rating: 7.1,
    genre: 'Comedy • Romance',
    poster: img4,
    plot:
      'A public feud between a US First Son and a British prince turns into a secret romance with high-stakes consequences.',
  },
  {
    id: 'cmbyn',
    title: 'Call Me by Your Name',
    year: 2017,
    rating: 7.8,
    genre: 'Drama • Romance',
    poster: img2,
    plot:
      'A transformative summer romance blossoms in rural Italy between a teenager and a visiting scholar.',
  },
];
