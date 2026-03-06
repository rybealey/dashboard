export default function MeshPattern() {
  const verticalLines = [80, 160, 240, 320, 400, 480, 560];
  const horizontalLines = [80, 160, 240, 320, 400, 480, 560, 640, 720, 800];
  const dots = [
    [158, 158], [318, 158], [478, 158],
    [78, 318], [238, 318], [398, 318], [558, 318],
    [158, 478], [318, 478], [478, 478],
    [78, 638], [238, 638], [398, 638], [558, 638],
    [158, 798], [318, 798], [478, 798],
  ];

  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
      {verticalLines.map((x) => (
        <div
          key={`v${x}`}
          className="absolute top-0 h-full w-px bg-white"
          style={{ left: `${(x / 640) * 100}%` }}
        />
      ))}
      {horizontalLines.map((y) => (
        <div
          key={`h${y}`}
          className="absolute left-0 h-px w-full bg-white"
          style={{ top: `${(y / 900) * 100}%` }}
        />
      ))}
      {dots.map(([x, y]) => (
        <div
          key={`d${x}-${y}`}
          className="absolute h-[5px] w-[5px] rounded-full bg-white"
          style={{
            left: `${(x / 640) * 100}%`,
            top: `${(y / 900) * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
