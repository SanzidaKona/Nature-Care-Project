export function QrCodeSvg({ seed, size = 128 }) {
  const safeSeed = String(seed || "NATURECARE-DEFAULT");
  const gridSize = 21;
  let hash = 2166136261;

  for (let i = 0; i < safeSeed.length; i++) {
    hash ^= safeSeed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderCell = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= gridSize - 7;
    const inBottomLeft = r >= gridSize - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;

    const lr = r >= gridSize - 7 ? r - (gridSize - 7) : r;
    const lc = c >= gridSize - 7 ? c - (gridSize - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells = [];
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const finder = isFinderCell(r, c);
      if (finder === true) {
        cells.push({ r, c });
      } else if (finder === null) {
        const bit = ((hash ^ (r * 31 + c * 17)) >>> ((r + c) % 16)) & 1;
        if (bit === 1 || (r === 6 && c % 2 === 0) || (c === 6 && r % 2 === 0)) {
          cells.push({ r, c });
        }
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize + 2} ${gridSize + 2}`}
      className="bg-white rounded-lg p-1.5 border border-outline-variant/40"
      role="img"
      aria-label={`Verification QR code for ${safeSeed}`}
    >
      <rect width={gridSize + 2} height={gridSize + 2} fill="#ffffff" />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c + 1}
          y={r + 1}
          width={0.92}
          height={0.92}
          rx={0.12}
          fill="#004c22"
        />
      ))}
    </svg>
  );
}