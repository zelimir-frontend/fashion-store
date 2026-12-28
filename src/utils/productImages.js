import blazerImg from '../images/blazer.png';
import blouseImg from '../images/blouse.png';
import jeansImg from '../images/jeans.png';
import sweaterImg from '../images/sweater.png';

const OFFLINE_IMAGES = [blazerImg, blouseImg, jeansImg, sweaterImg];

export const CATEGORY_IMAGES = {
  women: blazerImg,
  kids: sweaterImg,
  men: jeansImg,
  promo: blouseImg
};

export function getProductImage(product) {
  if (!product) return blazerImg;

  const text = `${product.name || ''} ${product.category || ''} ${product.description || ''}`.toLowerCase();

  if (text.includes('blazer') || text.includes('women') || text.includes('dress')) {
    return blazerImg;
  }
  if (text.includes('blouse') || text.includes('shirt') || text.includes('sale') || text.includes('top')) {
    return blouseImg;
  }
  if (text.includes('jean') || text.includes('men') || text.includes('jacket') || text.includes('coat')) {
    return jeansImg;
  }
  if (text.includes('sweater') || text.includes('kid') || text.includes('hoodie')) {
    return sweaterImg;
  }

  const numericId = Number(product.id);
  if (!Number.isNaN(numericId) && numericId > 0) {
    return OFFLINE_IMAGES[(numericId - 1) % OFFLINE_IMAGES.length];
  }

  return blazerImg;
}

export function handleImageFallback(e) {
  const img = e.currentTarget;
  if (img.dataset.fallbackDone === 'true') return;
  img.dataset.fallbackDone = 'true';
  img.src = blazerImg;
}