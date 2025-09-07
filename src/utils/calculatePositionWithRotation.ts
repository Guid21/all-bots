interface PositionInput {
  width: number;
  height: number;
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  rotation?: number;
  origin?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
}

interface PositionOutput {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  transform?: string;
}

export function calculatePositionWithRotation({
  width,
  height,
  top,
  right,
  bottom,
  left,
  rotation = 0,
  origin = 'center',
}: PositionInput): PositionOutput {
  if (rotation === 0) {
    const result: PositionOutput = {};
    if (top !== undefined) result.top = top;
    if (right !== undefined) result.right = right;
    if (bottom !== undefined) result.bottom = bottom;
    if (left !== undefined) result.left = left;
    return result;
  }

  const angle = (rotation * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  let originX: number, originY: number;
  switch (origin) {
    case 'top-left':
      originX = 0;
      originY = 0;
      break;
    case 'top-right':
      originX = width;
      originY = 0;
      break;
    case 'bottom-left':
      originX = 0;
      originY = height;
      break;
    case 'bottom-right':
      originX = width;
      originY = height;
      break;
    case 'center':
    default:
      originX = width / 2;
      originY = height / 2;
      break;
  }

  const corners = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];

  const rotatedCorners = corners.map((corner) => ({
    x: (corner.x - originX) * cos - (corner.y - originY) * sin + originX,
    y: (corner.x - originX) * sin + (corner.y - originY) * cos + originY,
  }));

  const minX = Math.min(...rotatedCorners.map((c) => c.x));
  const maxX = Math.max(...rotatedCorners.map((c) => c.x));
  const minY = Math.min(...rotatedCorners.map((c) => c.y));
  const maxY = Math.max(...rotatedCorners.map((c) => c.y));

  const topOffset = minY;
  const rightOffset = maxX - width;
  const bottomOffset = maxY - height;
  const leftOffset = minX;

  const result: PositionOutput = {
    transform: `rotate(${rotation}deg)`,
  };

  if (top !== undefined) {
    result.top = top - topOffset;
  }

  if (right !== undefined) {
    result.right = right - rightOffset;
  }

  if (bottom !== undefined) {
    result.bottom = bottom - bottomOffset;
  }

  if (left !== undefined) {
    result.left = left - leftOffset;
  }

  return result;
}
