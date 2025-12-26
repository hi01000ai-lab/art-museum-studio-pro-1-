/**
 * Creates a composite image (collage) of the generated artworks.
 * Returns a Promise that resolves to a data URL.
 */
export const createAlbumPage = async (images: Record<string, string>): Promise<string> => {
  const styles = Object.keys(images);
  if (styles.length === 0) throw new Error("No images to process");

  // A4 size @ 150dpi approx
  const canvas = document.createElement('canvas');
  const width = 1240; 
  const height = 1754;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error("Could not get canvas context");

  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, width, height);

  // Title
  ctx.font = 'bold 60px "Permanent Marker", cursive, sans-serif';
  ctx.fillStyle = '#1a1a1a';
  ctx.textAlign = 'center';
  ctx.fillText('My Art Museum Collection', width / 2, 100);

  // Grid layout
  const cols = 2;
  const cardWidth = 500;
  const cardHeight = 600; // Includes polaroid padding
  const startX = (width - (cols * cardWidth)) / 2 + 50; // offset slightly
  const startY = 180;
  const gapX = 40;
  const gapY = 40;

  const loadImage = (url: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  };

  for (let i = 0; i < styles.length; i++) {
    const style = styles[i];
    const url = images[style];
    
    try {
      const img = await loadImage(url);
      
      const col = i % cols;
      const row = Math.floor(i / cols);
      
      const x = 80 + (col * (cardWidth + gapX));
      const y = startY + (row * (cardHeight / 1.5 + gapY)); // Condensed vertical stacking

      // Draw Polaroid Background
      ctx.save();
      // Add slight random rotation
      const rotation = (Math.random() - 0.5) * 0.1; 
      ctx.translate(x + cardWidth/2, y + cardHeight/2);
      ctx.rotate(rotation);
      ctx.translate(-(x + cardWidth/2), -(y + cardHeight/2));

      // Shadow
      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 15;
      ctx.shadowOffsetX = 5;
      ctx.shadowOffsetY = 5;
      
      // Card Body
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, 400, 500);
      
      // Remove shadow for image
      ctx.shadowColor = "transparent";

      // Draw Image
      // Maintain aspect ratio, center crop
      const imgAspect = img.width / img.height;
      const targetAspect = 1; // Square
      let drawW, drawH, drawX, drawY;

      if (imgAspect > targetAspect) {
        drawH = img.height;
        drawW = img.height * targetAspect;
        drawX = (img.width - drawW) / 2;
        drawY = 0;
      } else {
        drawW = img.width;
        drawH = img.width / targetAspect;
        drawX = 0;
        drawY = (img.height - drawH) / 2;
      }

      // Image placeholder area on polaroid is usually square with margins
      const margin = 20;
      const photoSize = 360;
      
      ctx.drawImage(img, drawX, drawY, drawW, drawH, x + margin, y + margin, photoSize, photoSize);

      // Caption
      ctx.font = '24px "Permanent Marker", cursive, sans-serif';
      ctx.fillStyle = '#333';
      ctx.textAlign = 'left';
      ctx.fillText(style, x + margin, y + margin + photoSize + 40);

      ctx.restore();

    } catch (e) {
      console.error(`Failed to load image for ${style}`, e);
    }
  }

  // Footer
  ctx.font = '16px sans-serif';
  ctx.fillStyle = '#888';
  ctx.textAlign = 'center';
  ctx.fillText(`Generated on ${new Date().toLocaleDateString()}`, width / 2, height - 30);

  return canvas.toDataURL('image/jpeg', 0.85);
};