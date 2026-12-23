import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { BasketIcon, SearchIcon, PawIcon, FoodBowlIcon, YarnBallIcon, GroomingBottleIcon } from '../../components/Icons';
import { productCategories, products } from '../../data/mockData';
import { useAppState } from '../../context/AppState';

const categoryIcons = { All: PawIcon, Food: FoodBowlIcon, Toys: YarnBallIcon, Care: GroomingBottleIcon };

export default function StoreHome() {
  const navigate = useNavigate();
  const { cartCount, addToCart } = useAppState();
  const orderAgain = products.find((p) => p.id === 'reflex-chicken-rice');
  const deal = products.find((p) => p.id === 'royal-canin-mother-baby');
  const recommended = products.find((p) => p.id === 'chew-n-clean');

  return (
    <Screen>
      <div className="px-6 pt-4 flex items-center justify-between">
        <h1 className="text-xl font-medium text-ink">Store</h1>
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
      </div>

      <div className="px-6 mt-4">
        <div className="flex items-center gap-2 bg-card rounded-xl shadow-card border border-black/[0.045] px-3.5 py-2.5">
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
          {productCategories.map((cat) => {
            const Icon = categoryIcons[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => navigate('/store/categories', { state: { category: cat } })}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="size-16 rounded-lg bg-card shadow-card flex items-center justify-center">
                  <Icon className="size-7 text-ink" />
                </span>
                <span className="text-xs font-medium text-ink">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {orderAgain && (
        <div className="px-6 mt-6">
          <h2 className="text-base font-medium text-ink mb-3">Order Again</h2>
          <div className="bg-card rounded-xl shadow-card border border-black/[0.045] p-3 flex items-center gap-3">
            <img src={orderAgain.image} alt={orderAgain.name} className="size-[61px] rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink">{orderAgain.name}</p>
              <p className="text-[10px] text-muted mt-0.5">
                {orderAgain.price.toFixed(2)} JOD{orderAgain.unit ? ` /${orderAgain.unit}` : ''}
              </p>
              <button
                type="button"
                onClick={() => addToCart(orderAgain.id)}
                className="text-[10px] font-medium text-primary mt-1"
              >
                Order Again
              </button>
            </div>
          </div>
        </div>
      )}

      {deal && (
        <div className="px-6 mt-6">
          <h2 className="text-base font-medium text-ink mb-3">{`Today's Deals`}</h2>
          <button
            type="button"
            onClick={() => navigate('/store/categories', { state: { category: 'Food' } })}
            className="w-full bg-primary-tint border border-primary rounded-xl shadow-card border border-black/[0.045] p-3 flex items-center gap-3 text-left"
          >
            <img src={deal.image} alt="" className="size-[61px] rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <span
                className="inline-block text-[10px] font-medium uppercase tracking-wide rounded px-2 py-0.5 mb-1 border"
                style={{ color: 'var(--color-gold)', borderColor: 'var(--color-gold)' }}
              >
                Limited Offer
              </span>
              <p className="text-xs font-bold text-ink">Buy 1 Get 1 Free on Dry Food!</p>
              <p className="text-[10px] font-medium text-ink mt-1">Go to the deal &rarr;</p>
            </div>
          </button>
        </div>
      )}

      {recommended && (
        <div className="px-6 mt-6 pb-4">
          <h2 className="text-base font-medium text-ink mb-3">Recommended for You</h2>
          <button
            type="button"
            onClick={() => navigate(`/store/item/${recommended.id}`)}
            className="w-full bg-card rounded-xl shadow-card border border-black/[0.045] p-3 flex items-center gap-3 text-left"
          >
            <img src={recommended.image} alt={recommended.name} className="size-[61px] rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-ink">Your dog loves chew toys</p>
              <p className="text-[10px] font-medium text-primary mt-1">Try this new flavor!</p>
            </div>
          </button>
        </div>
      )}
    </Screen>
  );
}
