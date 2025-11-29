export const figmaRGB = (r: number, g: number, b: number) => {
  return { r: r / 255, g: g / 255, b: b / 255 };
};

export const getDayName = (dateString: string  | number) => {
  const date = new Date(dateString);
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayIndex = date.getDay();
  return dayNames[dayIndex];
};

export const getAbbrDayName = (dateString: string  | number) => {
  const dayName = getDayName(dateString);
  return dayName.slice(0, 3);
};

export const formatTime = (dateString: string | number): string => {
  const date = new Date(dateString);

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;

  return `${hours}:${minutes} ${ampm}`;
};

export const formatDate = (dateString: string | number, short: boolean = false) => {
  const date = new Date(dateString);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const abbrDayName = getAbbrDayName(dateString);
  const day = date.getDate();
  const year = date.getFullYear();
  const month = months[date.getMonth()];

  const fullString = `${abbrDayName}, ${month.slice(0, 3)} ${day}, ${year} at ${formatTime(dateString)}`;
  const shortString = `${abbrDayName}, ${formatTime(dateString)}`;

  return short ? shortString : fullString;
};

export const getTargetBounds = () => {
  const selection = figma.currentPage.selection;

  if (selection.length > 0) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const node of selection) {
      const box = node.absoluteBoundingBox;
      if (!box) continue;
      if (box.x < minX) minX = box.x;
      if (box.y < minY) minY = box.y;
      if (box.x + box.width > maxX) maxX = box.x + box.width;
      if (box.y + box.height > maxY) maxY = box.y + box.height;
    }

    if (minX === Infinity) return null;

    return {
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY,
    };
  } else {
    const vw = figma.viewport.bounds.width;
    const vh = figma.viewport.bounds.height;
    return {
      x: figma.viewport.center.x - vw / 2,
      y: figma.viewport.center.y - vh / 2,
      width: vw,
      height: vh,
    };
  }
};

export const positionNode = (
  node: SceneNode
) => {
  const targetBounds = getTargetBounds();
  if (!targetBounds) return;

  // Center inside target
  node.x = targetBounds.x + (targetBounds.width - node.width) / 2;
  node.y = targetBounds.y + (targetBounds.height - node.height) / 2;
};

export const scaleAndPositionNode = (
  node: SceneNode,
  scalePercent = 1,
  maxWidthOption?: number,
  aspectRatio = 1
) => {
  const targetBounds = getTargetBounds();
  if (!targetBounds) return;

  const margin = 0;
  let targetWidth = targetBounds.width * scalePercent - margin;
  let targetHeight = targetBounds.height * scalePercent - margin;

  // Clamp width if requested
  if (maxWidthOption && targetWidth > maxWidthOption) {
    targetWidth = maxWidthOption;
  }

  // Force the region to match aspect ratio (reshape it)
  if (aspectRatio > 0) {
    // Derive height from width
    targetHeight = targetWidth / aspectRatio;

    // If it exceeds available height, adjust width instead
    if (targetHeight > targetBounds.height * scalePercent - margin) {
      targetHeight = targetBounds.height * scalePercent - margin;
      targetWidth = targetHeight * aspectRatio;
    }
  }

  // Resize node to that shape (no proportional lock)
  (node as any).resize(targetWidth, targetHeight);
  
  // Lock aspect ratio
  (node as any).lockAspectRatio();

  // Center inside target
  node.x = targetBounds.x + (targetBounds.width - targetWidth) / 2;
  node.y = targetBounds.y + (targetBounds.height - targetHeight) / 2;

  return { width: targetWidth, height: targetHeight };
};

export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};