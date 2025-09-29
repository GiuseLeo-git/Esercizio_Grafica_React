import { useState } from 'react';
import styles from './MealsList.module.css';

const DUMMY_MEALS = [
  { id: 'm1', name: 'Sushi', description: 'Finest fish and veggies', price: 22.99 },
  { id: 'm2', name: 'Schnitzel', description: 'A german specialty!', price: 16.50 },
  { id: 'm3', name: 'Green Bowl', description: 'Healthy...and green...', price: 18.99 },
  { id: 'm4', name: 'Honey', description: 'The sweetest taste ever', price: 20.00 },
  { id: 'm5', name: 'Sweeties', description: 'The sweetest taste ever', price: 26.00 },
  { id: 'm6', name: 'WINSTER', description: 'ryjn', price: 222.00 },
];

export default function MealsList() {
  const [amounts, setAmounts] = useState(() => {
    const initialAmounts: Record<string, number> = {};
    DUMMY_MEALS.forEach(meal => {
      initialAmounts[meal.id] = 1;
    });
    return initialAmounts;
  });

  function amountChangeHandler(id: string, value: number) {
    if (value < 1) return;
    setAmounts(prev => ({ ...prev, [id]: value }));
  }

  function addToCartHandler(id: string) {
    alert(`Added ${amounts[id]} of ${DUMMY_MEALS.find(m => m.id === id)?.name} to cart.`);
  }

  return (
    <section className={styles.meals}>
      <ul className={styles['meals-list']}>
        {DUMMY_MEALS.map(meal => (
          <li key={meal.id} className={styles['meal-item']}>
            <div className={styles.mealInfo}>
              <h3>{meal.name}</h3>
              <p className={styles.description}>{meal.description}</p>
              <p className={styles.price}>${meal.price.toFixed(2)}</p>
            </div>
            <div className={styles.actions}>
              <div className={styles.amountWrapper}>
                <label htmlFor={`amount_${meal.id}`} className={styles.amountLabel}>Amount</label>
                <input
                  id={`amount_${meal.id}`}
                  type="number"
                  min="1"
                  step="1"
                  value={amounts[meal.id]}
                  onChange={e => amountChangeHandler(meal.id, +e.target.value)}
                  className={styles.amount}
                />
              </div>
              <button onClick={() => addToCartHandler(meal.id)} className={styles.addButton}>
                + Add
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
