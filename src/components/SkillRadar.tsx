
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'

/* ===========================================================================
   SKILL RADAR
   ---------------------------------------------------------------------------
   Kept in its own file because the charting library is large -- about two
   thirds of the whole bundle on its own. SkillsView loads this file lazily.

   Axis labels use a custom tick renderer so longer skill-group names can wrap
   across multiple lines instead of being clipped.
   =========================================================================== */

function WrappedAxisTick({
  x,
  y,
  payload,
}: {
  x?: number
  y?: number
  payload?: { value?: string }
}) {
  const label = payload?.value ?? ''
  const words = label.split(' ')
  const lines: string[] = []
  let currentLine = ''

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word

    if (candidate.length > 13 && currentLine) {
      lines.push(currentLine)
      currentLine = word
    } else {
      currentLine = candidate
    }
  }

  if (currentLine) lines.push(currentLine)

  return (
    <text
      x={x}
      y={y}
      fill="var(--ink-muted)"
      fontSize={11}
      textAnchor="middle"
    >
      {lines.map((line, index) => (
        <tspan key={index} x={x} dy={index === 0 ? 0 : '1.2em'}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

export default function SkillRadar({
  data,
}: {
  data: { group: string; level: number }[]
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} outerRadius="65%">
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis
          dataKey="group"
          tick={<WrappedAxisTick />}
          tickSize={30}
        />
        <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
        <Radar
          dataKey="level"
          stroke="var(--brand)"
          fill="var(--brand)"
          fillOpacity={0.25}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}