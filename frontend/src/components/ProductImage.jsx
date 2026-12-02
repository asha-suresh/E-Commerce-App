import { useState } from 'react';
import Icon from './Icon';
import { imageSrc } from '../utils';

// Soft tinted placeholder, picked from the product name so each product keeps the same colour.
const TINTS = ['#f6e7df', '#e3ecf5', '#e7f1e6', '#f3e8f3', '#f5efdc', '#e4eef0'];
const tintFor = (seed = '') => TINTS[[...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % TINTS.length];

export default function ProductImage({ url, name = '', className = '' }) {
  const [failed, setFailed] = useState(false);
  const src = imageSrc(url);
  if (src && !failed) {
    return <img className={`product-img ${className}`} src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />;
  }
  return (
    <div className={`product-img placeholder ${className}`} style={{ background: tintFor(name) }} aria-label={name}>
      <span className="placeholder-letter">{name.trim()[0]?.toUpperCase() || <Icon name="image" />}</span>
    </div>
  );
}
