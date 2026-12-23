import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import ProductCard from './ProductCard';
import { BasketIcon, SearchIcon, PawIcon, FoodBowlIcon, YarnBallIcon, GroomingBottleIcon } from '../../components/Icons';
import { productCategories, products } from '../../data/mockData';
import { useAppState } from '../../context/AppState';

const categoryIcons = { All: PawIcon, Food: FoodBowlIcon, Toys: YarnBallIcon, Care: GroomingBottleIcon };
const sectionLabels = { Food: 'Foods', Toys: 'Toys', Care: 'Care' };

function CategoryCard({ cat, active, onClick }) {
  const Icon = categoryIcons[cat];
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-1.5">
      <span
        className={`size-16 rounded-lg flex items-center justify-center shadow-card ${
          active ? 'bg-primary-tint border-2 border-primary' : 'bg-white'
        }`}
      >
        <Icon className={`size-7 ${active ? 'text-primary' : 'text-ink'}`} />
      </span>
      <span className="text-xs font-medium text-ink">{cat}</span>
    </button>
  );
}

export default function AllCategories() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useAppState();
  const [category, setCategory] = useState(location.state?.category || 'All');

  const sections = category === 'All' ? productCategories.slice(1) : [category];

  return (
    <Screen>
      <ScreenHeader
        title="Store"
        size="md"
        right={
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="relative size-9 rounded-full bg-primary-tint text-primary flex items-center justify-center"
            aria-label="Cart"
          >
            <BasketIcon className="size-4.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[14px] h-3.5 px-1 rounded-full bg-primary text-white text-[8px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        }
      />

      <div className="px-6 mt-1">
        <div className="flex items-center gap-2 bg-white rounded-xl shadow-card border border-black/[0.045] px-3.5 py-2.5">
          <SearchIcon className="size-4 text-muted" />
          <input
            type="text"
            placeholder="Search food, toys, care"
            className="flex-1 text-xs text-ink outline-none bg-transparent placeholder:text-muted"
          />
        </div>
      </div>

      <div className="px-6 mt-5">
        <h2 className="text-base font-medium text-ink mb-3">Categories</h2>
        <div className="flex gap-3">
          {productCategories.map((cat) => (
            <CategoryCard key={cat} cat={cat} active={category === cat} onClick={() => setCategory(cat)} />
          ))}
        </div>
      </div>

      <div className="pb-4">
        {sections.map((cat) => {
          const items = products.filter((p) => p.category === cat);
          if (items.length === 0) return null;
          return (
            <div key={cat} className="px-6 mt-6">
              <h2 className="text-base font-medium text-ink mb-3">{sectionLabels[cat]}</h2>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Screen>
  );
}
