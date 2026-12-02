import { formatPrice } from '../utils';

export default function Price({ product, large = false }) {
  const { price, finalPrice, discount } = product;
  return (
    <div className={`price ${large ? 'price-lg' : ''}`}>
      <span className="price-now">{formatPrice(finalPrice)}</span>
      {discount > 0 && price != null && <span className="price-was">{formatPrice(price)}</span>}
    </div>
  );
}
