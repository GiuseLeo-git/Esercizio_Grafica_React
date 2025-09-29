import Navbar from './components/Navbar';
import MealsList from './components/MealsList';

function Hero() {
  return (
    <section style={{
      width: '100%',
      minHeight: '300px',
      backgroundImage: 'url(/meals.2971f633.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      padding: '4rem 2rem',
      textAlign: 'center',
      position: 'relative',
      boxSizing: 'border-box',
      clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)'
    }}>
      <div style={{
        backgroundColor: '#242424',
        margin: '5rem auto 0',
        borderRadius: '10px',
        padding: '2rem',
        boxShadow: '0 0 10px rgba(0,0,0,0.7)',
        maxWidth: '700px',
        boxSizing: 'border-box'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Delicious Food, Delivered To You
        </h2>
        <p>Choose your favorite meal from our broad selection of available meals and enjoy a delicious lunch or dinner at home.</p>
        <p>All our meals are cooked with high-quality ingredients, just-in-time and of course by experienced chefs!</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', maxWidth: '100vw', margin: 0, padding: 0 }}>
      <Navbar />
      <Hero />
      <MealsList />
    </div>
  );
}
