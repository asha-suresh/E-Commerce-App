import { useState } from 'react';
import Icon from './Icon';
import { imageSrc } from '../utils';

export default function ProductThumb({ url, size = 44, alt = '' }) {
  const [failed, setFailed] = useState(false);
  const src = imageSrc(url);
  return (
    <div className="thumb" style={{ width: size, height: size }}>
      {src && !failed ? <img src={src} alt={alt} onError={() => setFailed(true)} /> : <Icon name="image" size={size * 0.45} />}
    </div>
  );
}
