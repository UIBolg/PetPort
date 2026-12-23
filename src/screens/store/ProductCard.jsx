import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate(`/store/item/${product.id}`)}
      className="bg-white rounded-xl shadow-card border border-black/[0.045] overflow-hidden text-left flex flex-col w-[106px] shrink-0"
    >
      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
      <div className="p-2.5">
        <p className="text-[11px] font-medium text-ink truncate">{product.name}</p>
        <p className="text-[10px] text-ink mt-1">
          {product.price.toFixed(2)} JOD{product.unit ? ` /${product.unit}` : ''}
        </p>
      </div>
    </button>
  );
}
