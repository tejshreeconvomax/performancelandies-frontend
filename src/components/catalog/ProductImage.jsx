import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';

/** A picture from the shop, or a quiet stand-in when there is none. */
export default function ProductImage({ src, alt = '', ...props }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [src]);

  if (!src || broken) return <span className="image-missing"><Icon label="Parts" /><small>Image coming soon</small></span>;
  return <img src={src} alt={alt} onError={() => setBroken(true)} {...props} />;
}
