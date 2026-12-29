// Which figures the status line shows, and where. Saved as text such as
// "model folder branch / context cache": `/` starts a row, a part not named is hidden.

export const PARTS = ['model', 'effort', 'folder', 'branch', 'cost', 'time', 'speed', 'context', 'session', 'week', 'cache'] as const
export type Part = (typeof PARTS)[number]
export type Layout = ReadonlyArray<readonly Part[]>

export const DEFAULT_LAYOUT: Layout = [['model', 'effort', 'folder', 'branch', 'cost', 'time', 'speed', 'context', 'session', 'week', 'cache']]
export const TWO_ROWS: Layout = [
  ['model', 'effort', 'folder', 'branch', 'cost', 'time', 'speed'],
  ['context', 'session', 'week', 'cache'],
]

const MAX_ROWS = 4
const LABELS: Record<Part, string> = {
  model: 'model', effort: 'mức effort', folder: 'thư mục', branch: 'git branch', cost: 'chi phí', time: 'thời gian phiên',
  speed: 'tok/s', context: 'context', session: 'hạn mức 5 giờ', week: 'hạn mức 7 ngày', cache: 'prompt cache',
}
const USAGE = [
  'Đặt cả bố cục: /theme-hud layout model folder branch / context week cache   (dấu / là xuống hàng, không ghi là ẩn)',
  'Chuyển chỗ: /theme-hud layout move cache 1 2   (hàng 1, vị trí 2; bỏ vị trí thì xuống cuối hàng)',
  'Một hàng gọn: /theme-hud layout one · Hai hàng có thanh: /theme-hud layout two',
  'Ẩn, hiện: /theme-hud layout hide cost · /theme-hud layout show cost · Về mặc định: /theme-hud layout reset',
].join('\n')

const findPart = (name: string) => PARTS.find(part => part === name.toLowerCase())
export const formatLayout = (layout: Layout): string => layout.map(row => row.join(' ')).join(' / ')

/** A layout, or the reason why the text is not one. */
export const parseLayout = (text: string): Layout | string => {
  const rows: Part[][] = []
  const seen = new Set<Part>()
  for (const line of text.split('/')) {
    const row: Part[] = []
    for (const name of line.split(/[\s,]+/).filter(Boolean)) {
      const part = findPart(name)
      if (part === undefined) return `Không có thành phần "${name}". Có: ${PARTS.join(', ')}.`
      if (seen.has(part)) return `"${part}" bị ghi hai lần.`
      seen.add(part)
      row.push(part)
    }
    if (row.length > 0) rows.push(row)
  }
  if (rows.length === 0) return 'Bố cục phải có ít nhất một thành phần.'
  return rows.length > MAX_ROWS ? `Tối đa ${MAX_ROWS} hàng.` : rows
}

/** The saved layout; a missing or damaged one is the default. */
export const savedLayout = (text: string): Layout => {
  const layout = parseLayout(text)
  return typeof layout === 'string' ? DEFAULT_LAYOUT : layout
}

const without = (layout: Layout, part: Part): Layout => layout.map(row => row.filter(p => p !== part))

/** Put `part` in a row (from 1) at a position (from 1; none = the end). A row past the last is a new one. */
const place = (layout: Layout, part: Part, row: number, position?: number): Layout => {
  const rows = without(layout, part).map(r => [...r])
  while (rows.length < row) rows.push([])
  const target = rows[row - 1] ?? []
  target.splice(position === undefined ? target.length : position - 1, 0, part)
  return rows
}

const move = (layout: Layout, part: Part, [row, position]: readonly string[]): Layout | string => {
  const isCount = (text: string | undefined) => text !== undefined && /^[1-9]\d?$/.test(text)
  if (!isCount(row) || (position !== undefined && !isCount(position))) return USAGE
  if (Number(row) > MAX_ROWS) return `Tối đa ${MAX_ROWS} hàng.`
  return place(layout, part, Number(row), position === undefined ? undefined : Number(position))
}

const show = (layout: Layout, part: Part): Layout => {
  if (layout.some(row => row.includes(part))) return layout
  const home = TWO_ROWS.findIndex(row => row.includes(part)) + 1
  return place(layout, part, Math.min(home, layout.length))
}

/** The layout after `/theme-hud layout <args>`, or the text to answer when nothing changes. */
export const changeLayout = (layout: Layout, args: string): Layout | string => {
  const [action = '', name = '', ...rest] = args.trim().split(/\s+/)
  const verb = action.toLowerCase()
  if (verb === '') {
    const hidden = PARTS.filter(part => !layout.some(row => row.includes(part)))
    return [
      ...layout.map((row, i) => `Hàng ${i + 1}: ${row.join(' | ')}`),
      `Đang ẩn: ${hidden.join(', ') || 'không có'}`,
      `Thành phần: ${PARTS.map(part => `${part} (${LABELS[part]})`).join(', ')}`,
      USAGE,
    ].join('\n')
  }
  if (verb === 'reset') return DEFAULT_LAYOUT
  if (verb === 'one') return [layout.flat()]
  if (verb === 'two') return TWO_ROWS
  if (verb !== 'hide' && verb !== 'show' && verb !== 'move') return parseLayout(args)
  const part = findPart(name)
  if (part === undefined) return `Không có thành phần "${name}". Có: ${PARTS.join(', ')}.`
  const changed = verb === 'hide' ? without(layout, part) : verb === 'show' ? show(layout, part) : move(layout, part, rest)
  // Through the parser: no empty row, and at least one part.
  return typeof changed === 'string' ? changed : parseLayout(formatLayout(changed))
}
