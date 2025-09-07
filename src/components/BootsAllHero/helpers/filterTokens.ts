import type { LegacyAnimationControls } from 'framer-motion';

type ExclusionZone = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type Token = {
  controls: LegacyAnimationControls;
  src: string;
};

const tokensPerRow = [4, 8, 14];
const radii = [80, 100, 130];

const exclusionZone: ExclusionZone = {
  left: -450,
  top: -50,
  width: 900,
  height: 70,
};

const centerX = 0;
const centerY = 0;

const isInExclusionZone = (x: number, y: number, zone: ExclusionZone) => {
  const { left, top, width, height } = zone;
  return x >= left && x <= left + width && y >= top && y <= top + height;
};

// Функция для нахождения безопасного угла, который не попадает в exclusion zone
const findSafeAngle = (
  radius: number,
  startAngle: number,
  zone: ExclusionZone
): number => {
  const angleStep = 0.1; // Шаг поиска в радианах
  const maxAttempts = Math.floor((2 * Math.PI) / angleStep);

  // Проверяем исходный угол
  let testAngle = startAngle;
  let x = radius * Math.cos(testAngle);
  let y = radius * Math.sin(testAngle);

  if (!isInExclusionZone(x, y, zone)) {
    return testAngle;
  }

  // Ищем безопасный угол, проверяя по спирали в обе стороны
  for (let attempt = 1; attempt <= maxAttempts / 2; attempt++) {
    // Проверяем против часовой стрелки
    testAngle = startAngle - angleStep * attempt;
    x = radius * Math.cos(testAngle);
    y = radius * Math.sin(testAngle);

    if (!isInExclusionZone(x, y, zone)) {
      return testAngle;
    }

    // Проверяем по часовой стрелке
    testAngle = startAngle + angleStep * attempt;
    x = radius * Math.cos(testAngle);
    y = radius * Math.sin(testAngle);

    if (!isInExclusionZone(x, y, zone)) {
      return testAngle;
    }
  }

  // Если не нашли безопасный угол на текущем радиусе, возвращаем угол, который находится вне зоны
  // Находим углы, которые точно не попадают в exclusion zone
  const safeAngles = [
    -Math.PI / 2, // нижняя точка
    (-3 * Math.PI) / 4, // нижний левый
    -Math.PI / 4, // нижний правый
    Math.PI / 2, // верхняя точка (может попадать в зону, но менее вероятно)
  ];

  for (const safeAngle of safeAngles) {
    x = radius * Math.cos(safeAngle);
    y = radius * Math.sin(safeAngle);
    if (!isInExclusionZone(x, y, zone)) {
      return safeAngle;
    }
  }

  return startAngle; // В крайнем случае возвращаем исходный угол
};

// Функция для создания равномерного распределения видимых токенов
const createDistributedVisibility = (
  totalTokens: number,
  visibleCount: number
) => {
  const visibility = new Array(totalTokens).fill(false);

  if (visibleCount >= totalTokens) {
    return visibility.fill(true);
  }

  // Используем равномерное распределение с небольшой рандомизацией
  const step = totalTokens / visibleCount;

  for (let i = 0; i < visibleCount; i++) {
    let index = Math.round(i * step);

    // Добавляем небольшое смещение для более естественного вида
    const offset = Math.floor((Math.random() - 0.5) * step * 0.3);
    index = Math.max(0, Math.min(totalTokens - 1, index + offset));

    // Если позиция уже занята, ищем ближайшую свободную
    let searchRadius = 0;
    while (visibility[index] && searchRadius < totalTokens / 2) {
      searchRadius++;
      const leftIndex = index - searchRadius;
      const rightIndex = index + searchRadius;

      if (leftIndex >= 0 && !visibility[leftIndex]) {
        index = leftIndex;
        break;
      }
      if (rightIndex < totalTokens && !visibility[rightIndex]) {
        index = rightIndex;
        break;
      }
    }

    visibility[index] = true;
  }

  return visibility;
};

export const layoutTokens = (
  tokens: Token[],
  pass: 0 | 1 | 2 | 3,
  timing: number
) => {
  // Для первого шага (pass 0) - выполняем полную раскладку
  if (pass === 0) {
    const layoutPromises = tokens.map((t, subIndex) => {
      let currentRow = 0;
      let tokenIndexInRow = subIndex;
      let accumulatedTokens = 0;

      // Определяем в какой ряд попадает токен
      for (let row = 0; row < tokensPerRow.length; row++) {
        if (tokenIndexInRow < tokensPerRow[row]) {
          currentRow = row;
          break;
        }
        tokenIndexInRow -= tokensPerRow[row];
        accumulatedTokens += tokensPerRow[row];
      }

      if (currentRow >= tokensPerRow.length) {
        currentRow = tokensPerRow.length - 1;
        tokenIndexInRow = subIndex - accumulatedTokens;
      }

      const radius = radii[currentRow];
      const tokensInCurrentRow = tokensPerRow[currentRow];

      // Вычисляем базовый угол для токена
      const baseAngle = (2 * Math.PI * tokenIndexInRow) / tokensInCurrentRow;

      // Добавляем небольшое случайное смещение
      const randomOffset = (Math.random() - 0.5) * 0.3;
      const targetAngle = baseAngle + randomOffset;

      // Находим безопасный угол, который не попадает в exclusion zone
      const safeAngle = findSafeAngle(radius, targetAngle, exclusionZone);

      // Добавляем небольшое случайное смещение радиуса
      const radiusOffset = (Math.random() - 0.5) * 20;
      const finalRadius = radius + radiusOffset;

      const x = finalRadius * Math.cos(safeAngle);
      const y = finalRadius * Math.sin(safeAngle);

      // Дополнительная проверка и коррекция, если токен все еще в зоне исключения
      let finalX = x;
      let finalY = y;

      if (isInExclusionZone(x, y, exclusionZone)) {
        // Пытаемся переместить на следующий радиус
        const nextRadius =
          radii[Math.min(currentRow + 1, radii.length - 1)] + 30;
        const fallbackAngle = findSafeAngle(
          nextRadius,
          safeAngle,
          exclusionZone
        );
        finalX = nextRadius * Math.cos(fallbackAngle);
        finalY = nextRadius * Math.sin(fallbackAngle);
      }

      return t.controls.start({
        opacity: 1,
        left: '50%',
        top: '50%',
        x: finalX - centerX,
        y: finalY - centerY,
        translateX: '-50%',
        translateY: '-50%',
        transition: { duration: timing, type: 'tween', ease: 'backInOut' },
      });
    });

    return layoutPromises;
  }

  // Для шага 4 (pass 3) - скрываем все токены
  if (pass === 3) {
    const promises = tokens.map((token) => {
      return token.controls.start({
        opacity: 0,
        transition: { duration: 0 },
      });
    });

    return promises;
  }

  // Для шагов 2 и 3 (pass 1 и 2) - равномерное скрытие токенов по всему кругу
  let visibility: boolean[];

  if (pass === 1) {
    // Второй шаг - показываем 75% токенов, равномерно распределенных
    const visibleCount = Math.round(tokens.length * 0.75);
    visibility = createDistributedVisibility(tokens.length, visibleCount);
  } else {
    // Третий шаг - показываем 50% токенов, равномерно распределенных
    const visibleCount = Math.round(tokens.length * 0.5);
    visibility = createDistributedVisibility(tokens.length, visibleCount);
  }

  const promises = tokens.map((token, i) => {
    return token.controls.start({
      opacity: visibility[i] ? 1 : 0,
      transition: { duration: timing },
    });
  });

  return promises;
};
