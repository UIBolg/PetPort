import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { StarIcon, MinusIcon, PlusIcon, BasketIcon } from '../../components/Icons';
import { products } from '../../data/mockData';
import { useAppState } from '../../context/AppState';

export default function ItemDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart, cartCount } = useAppState();
  const product = products.find((p) => p.id === id) || products[0];
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Screen>
      <ScreenHeader
        title="Details"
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

      <div className="px-6 pb-4">
        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4">
          <img src={product.image} alt={product.name} className="w-full aspect-square rounded-lg object-cover" />

          <h1 className="text-sm font-medium text-ink mt-4">{product.name}</h1>
          <div className="flex items-center gap-1 mt-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <StarIcon
                key={n}
                className={n <= product.rating ? 'size-3.5 text-primary' : 'size-3.5 text-surface-alt'}
                filled={n <= product.rating}
              />
            ))}
          </div>

          <div className="border-t border-surface-alt my-3" />

          <div className="flex items-center justify-between">
            <p className="text-base font-medium text-ink">
              {product.price.toFixed(2)} JOD
              {product.unit && <span className="text-xs text-muted font-normal"> /{product.unit}</span>}
            </p>
            <div className="flex items-center gap-3 bg-surface-alt rounded-md px-2.5 py-1.5">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-ink">
                <MinusIcon className="size-3.5" />
              </button>
              <span className="text-xs font-medium text-ink w-4 text-center">{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} className="text-ink">
                <PlusIcon className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-card rounded-xl shadow-card border border-black/[0.045] p-4">
          <h2 className="text-sm font-medium text-ink mb-1.5">Description</h2>
          <p className="text-xs text-muted leading-relaxed whitespace-pre-line">{product.description}</p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="w-full h-[50px] rounded-lg text-white text-base font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] mt-6"
          style={{ background: 'var(--gradient-primary)' }}
        >
          {added ? 'Added to Cart ✓' : 'Add to Cart'}
        </button>
      </div>
    </Screen>
  );
}
