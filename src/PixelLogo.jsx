// Each "1" is one pixel. Edit these to change the initials.
const Y = ['10001', '10001', '01010', '00100', '00100', '00100', '00100']
const P = ['11110', '10001', '10001', '11110', '10000', '10000', '10000']

export default function PixelLogo() {
  const pixels = [Y, P].flatMap((letter, n) =>
    letter.flatMap((row, y) =>
      [...row].flatMap((on, x) => (on === '1' ? [{ x: x + n * 6, y }] : []))
    )
  )
  return (
    <svg className="logo" viewBox="0 0 12 8" role="img" aria-label="YP" shapeRendering="crispEdges">
      {pixels.map(({ x, y }, i) => (
        <g key={i} style={{ animationDelay: `${x * 0.1}s` }}>
          <rect className="shadow" x={x + 0.45} y={y + 0.45} width="1" height="1" />
          <rect className="pixel" x={x} y={y} width="1" height="1" />
        </g>
      ))}
    </svg>
  )
}
