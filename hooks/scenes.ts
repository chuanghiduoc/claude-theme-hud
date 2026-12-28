import { PI, abs, cos, floor, hex, max, min, mix, mod, noise, round, sin } from './canvas'
import type { Rgb } from './canvas'
import type { Stage } from './stage'
import type { SceneName } from './themes'

// The 30 scenes. `back` draws behind the hero and `front` before it.

export type Movement = 'hop' | 'float' | 'roll' | 'fly' | 'swim' | 'drive' | 'light'
export type Scene = { movement: Movement; ground: readonly [string, string]; back: (s: Stage) => void; front?: (s: Stage) => void }

const FLOWERS = ['#ff5d8f', '#ffd60a', '#b388ff', '#ff8c42'] as const
const CROWD = ['#ff595e', '#ffca3a', '#8ac926', '#f1f1f1', '#6a8fd8'].map(hex)
const RAINBOW = ['#ff6b6b', '#ffd166', '#7ae582', '#5fc9ff', '#b388ff'].map(hex)
const each = (count: number, draw: (i: number) => void) => { for (let i = 0; i < count; i++) draw(i) }

const codeRain = (s: Stage) => {
  for (let x = 0; x < s.width; x += 2) {
    const head = mod(noise(x + 9) * 30 + s.now.time * (3 + noise(x) * 7) * (0.4 + s.now.speed), s.height + 12)
    each(8, j => s.canvas.set(x, head - j, j === 0 ? [200, 255, 220] : [0, 255 - j * 24, 120], 1 - j / 8))
  }
}
const stadium = (s: Stage) => {
  each(s.many(150), i => {
    const isUp = s.now.isWorking && noise(i + floor(s.now.time * 5)) > 0.7
    s.canvas.set((i * 7) % s.width, 2 + ((i * 3) % max(3, s.height - 8)) - (isUp ? 1 : 0), CROWD[i % CROWD.length] ?? [255, 255, 255], 0.75)
  })
  for (let x = 0; x < s.width; x++) {
    const grass: Rgb = mod(floor((x + s.now.distance * 0.4) / 8), 2) === 1 ? [47, 158, 68] : [64, 184, 84]
    each(4, y => s.canvas.set(x, s.height - 1 - y, grass))
  }
}
const seaweed = (s: Stage) => {
  each(5, k => each(s.height, y => each(4, j => s.canvas.set(s.x(12 + k * 24) + y * 0.8 + j + sin(s.now.time * 0.5 + k) * 3, y, [190, 240, 255], 0.13))))
  each(s.many(14), i => each(3 + noise(i) * 4, y => s.canvas.set(i * 9 + 3 + sin(s.now.time * 1.6 + y * 0.7 + i) * 1.1, s.height - 1 - y, [40, 160, 110])))
}
const equalizer = (s: Stage) => {
  const [low, high] = [hex('#8338ec'), hex('#ff4fa3')]
  for (let x = 0; x < s.width; x += 3) {
    const i = x / 3
    const beat = abs(sin(s.now.time * (2 + noise(i) * 4) + i) * 0.6 + sin(s.now.time * 3.3 + i * 0.5) * 0.4)
    each((0.12 + s.now.speed * 0.8) * beat * s.height + 1, y => s.canvas.rect(x, s.height - 1 - y, [2, 1], mix(low, high, y / s.height), 0.85))
  }
}
const buildings = (s: Stage) => {
  each(9, i => {
    const h = round(min(s.height - 3, 2 + max(0, s.now.fill * 14 - i * 0.9) * (0.5 + 0.5 * noise(i))))
    s.rect(12 + i * 9, s.height - h, [7, h], i % 2 === 1 ? '#7c5a4a' : '#94705c')
    for (let y = 1; y < h - 1; y += 2) for (const k of [1, 3, 5]) s.canvas.set(s.x(12 + i * 9) + k, s.height - h + y, [255, 226, 140], 0.9)
  })
  const rope = 3 + abs(sin(s.now.time * 0.8)) * 4
  s.rect(88, 1, [1, s.height], '#c1121f')
  s.canvas.rect(s.x(88) - 18, 1, [24, 1], hex('#c1121f'))
  s.canvas.rect(s.x(88) - 14, 2, [1, rope], hex('#444444'))
  s.canvas.rect(s.x(88) - 15, 2 + rope, [3, 2], hex('#8d99ae'))
}
const palms = (s: Stage) => each(s.many(9), i => {
  const x = mod(i * 15 - s.now.distance * 1.6, s.width + 8) - 4
  s.canvas.rect(x, s.height - 4, [1, 4], hex('#5b3a21'))
  s.canvas.disc(x, s.height - 5, 1, hex('#1f5c44'))
})
const filmScreen = (s: Stage) => {
  const w = round(s.x(72))
  const flicker = floor(s.now.time * 9)
  s.rect(22, 1, [w, s.height - 5], '#d9dce6', 0.9 + 0.1 * noise(flicker))
  each(9, i => s.canvas.set(s.x(23) + noise(i + flicker) * (w - 2), 1 + noise(i + 5 + flicker) * (s.height - 6), [90, 90, 100], 0.7))
  s.disc(58, (s.height - 4) / 2, 2, '#3a3a48')
  each(s.many(15), i => s.canvas.disc(i * 8 + 2, s.height - 2, 1.6, hex('#2a1118')))
}
const lava = (s: Stage) => each(16, i => {
  const u = mod(s.now.time * 0.5 + noise(i), 1)
  s.canvas.set(s.x(24) + (noise(i + 2) - 0.5) * 26 * u, 3 - 6 * u + 14 * u * u, [255, 170 - 90 * u, 40])
})
const rainbow = (s: Stage) => RAINBOW.forEach((color, k) => each(90, a => {
  const angle = PI + (a / 89) * PI
  s.canvas.set(s.x(58) + cos(angle) * (34 - k * 1.4), s.height + 2 + sin(angle) * (s.height - k), color, 0.6)
}))
const pirateShip = (s: Stage) => {
  const x = s.x(46)
  const y = s.height - 8 + sin(s.now.time * 1.4)
  s.canvas.rect(x, y + 4, [18, 3], hex('#6b3e1e'))
  s.canvas.rect(x + 8, y - 5, [1, 9], hex('#3f2410'))
  s.canvas.rect(x + 3, y - 4, [11, 6], hex('#16161c'))
  s.canvas.rect(x + 7, y - 3, [3, 2], [255, 255, 255])
}
const heartbeat = (s: Stage) => {
  const pulse = (x: number) => {
    const u = mod(x + s.now.distance * 1.5, 26)
    if (u < 3) return (-5 * u) / 3
    if (u < 6) return -5 + (11 * (u - 3)) / 3
    return u < 8 ? 6 - 3 * (u - 6) : 0
  }
  for (let x = 0; x < s.width; x++) s.canvas.set(x, s.height * 0.45 + (pulse(x) * s.height) / 16, [6, 214, 160])
  each(4, i => {
    const x = s.x(20 + i * 24)
    s.canvas.rect(x, s.height - 3, [8, 1], hex('#adb5bd'))
    s.canvas.rect(x - 1, s.height - 5, [2, 5], hex('#343a40'))
    s.canvas.rect(x + 7, s.height - 5, [2, 5], hex('#343a40'))
  })
}
const chalk = (s: Stage) => each(4, k => each(min(mod(s.now.time * 9 - k * 22, 110), 20), x => {
  s.canvas.set(s.x(12 + k * 23) + x, 3 + (k % 2) * 3 + round(sin(x * 1.9 + k)), [235, 245, 238], 0.8)
}))
const garlands = (s: Stage) => each(Math.ceil(s.width / 15), i => {
  each(15, x => s.canvas.set(i * 15 + x, round(sin((x / 14) * PI) * 3), [255, 255, 255]))
  s.canvas.disc(i * 15, 1, 1, hex('#ff8fab'))
})
const flowerBed = (s: Stage, height: (i: number) => number) => each(s.many(11), i => {
  const h = height(i)
  s.canvas.rect(6 + i * 9, s.height - h, [1, h], hex('#3f8f29'))
  s.canvas.disc(6 + i * 9, s.height - h - 1, h > 3 ? 1.2 : 0.3, hex(FLOWERS[i % FLOWERS.length] ?? FLOWERS[0]))
})
const nightStreet = (s: Stage) => each(Math.ceil(s.width / 12), i => {
  const top = s.height - 9 + round(noise(i) * 4)
  s.canvas.rect(i * 12 + 2, top, [9, 12], hex('#0d131d'))
  each(3, k => { if (noise(i * 5 + k) > 0.55) s.canvas.set(i * 12 + 4 + k * 2, top + 3, hex('#e8b84a'), 0.6) })
})
const flashlight = (s: Stage) => each(34, x => {
  for (let j = -x * 0.22; j <= x * 0.22; j++) s.canvas.set(s.heroX + s.spriteSize - 1 + x, s.height * 0.35 + j + x * 0.12, [255, 236, 170], 0.42 * (1 - x / 34))
})
const jungle = (s: Stage) => {
  each(s.many(12), i => {
    const x = mod(i * 11 - s.now.distance * 0.4, s.width + 12) - 6
    s.canvas.rect(x, 0, [2, s.height], hex('#24402b'))
    s.canvas.disc(x + 1, 0, 3, hex('#1b5a35'))
  })
  each(s.many(9), i => each(4 + noise(i) * 4, y => s.canvas.set(i * 13 + 6 + sin(s.now.time + y * 0.5 + i) * 1.2, y, [120, 190, 80])))
}

export const SCENES: Record<SceneName, Scene> = {
  'Noel': { movement: 'hop', ground: ['#f4fbff', '#bcd9ee'], back: s => { s.sky('#0b1b3f', '#234a7d'); s.stars(26); s.disc(92, 3, 2, '#fff3c4'); s.hills([4, 2, 17], 0.2, '#7ea6cc'); s.hills([2, 1.4, 9], 0.5, '#dcecf8', '#ffffff'); s.prop('⛄', 30, s.height - 8) }, front: s => s.fall(46, ['#ffffff'], 4, 1.5) },
  'Halloween': { movement: 'float', ground: ['#3a2417', '#23150e'], back: s => { s.sky('#160a29', '#4a1a52', '#c2551b'); s.disc(24, 5, 4, '#ffd98a'); s.hills([3, 2, 11], 0.4, '#12091c'); each(3, i => s.drifting('🦇', i + 1, 1 + (i % 2) * 2 + sin(s.now.time * 4 + i), 1.1)) }, front: s => s.rise(14, ['#b06cff'], 1.5, { alpha: 0.45 }) },
  'Tết': { movement: 'float', ground: ['#d62828', '#8c1420'], back: s => { s.sky('#2b0610', '#6b0f1c'); s.fireworks(4, ['#fcbf49', '#ff5a5f', '#7ae582', '#ffd6ff']); each(5, i => s.prop('🏮', 10 + i * 24, round(sin(s.now.time * 1.5 + i) * 0.8) - 1)) }, front: s => s.fall(14, ['#ff9ebb', '#ffd166'], 2, 2) },
  'Trung thu': { movement: 'hop', ground: ['#6b5b2e', '#463b1e'], back: s => { s.sky('#0d1638', '#33406f'); s.stars(20); s.disc(58, 6, s.height > 10 ? 6 : 3, '#ffe08a'); s.hills([2, 1.5, 15], 0.3, '#1d2747'); each(3, i => s.drifting('🏮', i + 4, 1 + sin(s.now.time + i) * 1.2, 0.5)) }, front: s => s.rise(10, ['#ffd166'], 1) },
  'Valentine': { movement: 'float', ground: ['#c9184a', '#800f2f'], back: s => { s.sky('#4a0d2e', '#b5365f', '#ff9fb0'); s.hills([2, 1, 13], 0.3, '#8f1d44'); each(3, i => s.prop('🌹', 20 + i * 30, s.height - 8)) }, front: s => s.rise(26, ['#ff4d6d', '#ffd6e0', '#ffffff'], 2.2) },
  'Mùa hè': { movement: 'roll', ground: ['#ffe2a0', '#e8b962'], back: s => { s.sky('#1ba9e0', '#8fe0f2'); s.disc(18, 4, 3, '#fff1a8'); s.water(0.5, '#0a84b8', '#5fd0e6') } },
  'Vũ trụ': { movement: 'fly', ground: ['#3b2a66', '#22173f'], back: s => { s.sky('#05030f', '#160b33', '#2b1159'); s.stars(60, '#ffffff', 1.6); s.stars(18, '#8ecbff', 3); s.disc(34, 4, 2, '#d7d2e8') } },
  'Hacker': { movement: 'hop', ground: ['#00b36b', '#003d26'], back: s => { s.sky('#010805', '#02170e'); codeRain(s) } },
  'Mèo': { movement: 'hop', ground: ['#b98a62', '#8a6143'], back: s => { s.sky('#3d2f5b', '#6d5287'); s.rect(20, 2, [18, s.height * 0.5], '#1b2450'); s.canvas.disc(s.x(20) + 12, 4, 1, hex('#ffe9a8')); s.canvas.rect(s.x(20) + 8, 2, [1, s.height * 0.5], hex('#d9c2a7')); for (let x = 3; x < s.heroX; x += 9) s.canvas.set(x, s.height - 1 - (x % 2), [255, 179, 198], 0.8); s.prop('🧶', 70, s.height - 8, s.now.time * 2) } },
  'Phở': { movement: 'float', ground: ['#8a4b22', '#5a2f14'], back: s => { s.sky('#3a1a0e', '#8a3f16', '#d9812c'); each(4, i => s.prop(i % 2 === 1 ? '🥖' : '🍲', 14 + i * 24, s.height - 8)) }, front: s => { s.rise(20, ['#ffffff'], 3, { from: 98, to: 111, alpha: 0.75 }); s.rise(24, ['#ffe9cf'], 2, { from: 6, to: 96, alpha: 0.4 }) } },
  'Cà phê': { movement: 'roll', ground: ['#6b4226', '#402715'], back: s => { s.sky('#2a1a12', '#6d4a33'); s.rect(14, 1, [26, s.height * 0.55], '#a9c4c9'); s.canvas.rect(s.x(14) + 12, 1, [1, s.height * 0.55], hex('#4a3020')); each(14, i => s.canvas.set(s.x(14) + 1 + noise(i) * 24, mod(noise(i + 3) * 9 + s.now.time * 7, s.height * 0.55), [225, 240, 245], 0.7)); s.prop('🥐', 56, s.height - 8); s.prop('🍪', 74, s.height - 8) }, front: s => s.rise(20, ['#ffffff'], 2.4, { from: 99, to: 109 }) },
  'Bóng đá': { movement: 'roll', ground: ['#ffffff', '#2b9a38'], back: s => { s.sky('#14305c', '#3b6ea5'); stadium(s) } },
  'Đại dương': { movement: 'swim', ground: ['#d9b36c', '#9c7a42'], back: s => { s.sky('#2bb3d9', '#0b6fa8', '#052a55'); seaweed(s); s.prop('🦀', 44 + sin(s.now.time) * 5, s.height - 8); s.drifting('🐳', 2, 0, 0.3) }, front: s => s.rise(24, ['#d8f6ff'], 3) },
  'Nông trại': { movement: 'hop', ground: ['#7cb518', '#4f7a10'], back: s => { s.sky('#6ec6f1', '#dff4ff'); s.disc(100, 3, 2, '#ffd84d'); s.clouds(3); s.hills([4, 1.6, 19], 0.2, '#9bd15a'); s.hills([2, 1, 9], 0.5, '#6fae2e'); s.rect(38, s.height - 8, [9, 8], '#b5342b'); s.canvas.rect(s.x(38) + 3, s.height - 4, [3, 4], hex('#f3e3c7')); s.prop('🐮', 58, s.height - 8); s.prop('🐔', 78, s.height - 8 + (sin(s.now.time * 6) > 0.5 ? 1 : 0)) } },
  'Chó': { movement: 'hop', ground: ['#8fbf4d', '#5e8a2c'], back: s => { s.sky('#ffc97a', '#ffe9bf'); s.disc(26, 6, 3, '#fff6d6'); s.hills([3, 1.4, 15], 0.3, '#b9cf6a'); each(s.many(24), i => s.canvas.rect(mod(i * 5 - s.now.distance * 0.6, s.width + 5) - 3, s.height - 5, [2, 5], hex('#fffaf0'), 0.9)); s.rect(0, s.height - 3, [s.width, 1], '#fffaf0', 0.8) } },
  'Game': { movement: 'hop', ground: ['#c84c0c', '#7a2a05'], back: s => { s.sky('#12061f', '#2a0d49'); for (let x = 0; x < s.width; x++) if (mod(x + floor(s.now.distance), 12) === 0) for (let y = 0; y < s.height; y += 2) s.canvas.set(x, y, [90, 40, 150], 0.6); for (let x = 12; x < s.width - 14; x += 6) if (x > s.heroX + s.spriteSize) s.canvas.disc(x, s.height - 6, 0.4, hex('#ffe066')); each(3, i => s.rect(26 + i * 26, max(0, s.height - 13), [6, 3], sin(s.now.time * 5 + i) > 0 ? '#f7b32b' : '#ffd873')) } },
  'Âm nhạc': { movement: 'hop', ground: ['#ff006e', '#8338ec'], back: s => { s.sky('#12041f', '#31104f'); equalizer(s) } },
  'Công trường': { movement: 'drive', ground: ['#ffc300', '#2b2b2b'], back: s => { s.sky('#f08a3c', '#ffd08a'); buildings(s) } },
  'Đi phượt': { movement: 'drive', ground: ['#44474f', '#ffffff'], back: s => { s.sky('#ff7b54', '#ffb26b', '#ffe3a3'); s.disc(60, 7, 3, '#fff4c9'); s.peaks([11, 30], 0.15, '#5b6c8f', '#ffffff'); s.hills([3, 1.4, 13], 0.7, '#2f7d6b'); palms(s) } },
  'Phim ảnh': { movement: 'hop', ground: ['#7d1220', '#4a0a13'], back: s => { s.sky('#0c0c12', '#1d1b26'); filmScreen(s) } },
  'Khủng long': { movement: 'hop', ground: ['#6b4f2a', '#3f2d16'], back: s => { s.sky('#3a1330', '#b33a2a', '#ffac4d'); s.peaks([13, 46], 0.12, '#4a2a35', '#ff5400'); lava(s); s.hills([3, 1.6, 8], 0.7, '#2e5b2f', '#4f8f3a'); s.prop('🦕', 66, s.height - 9) }, front: s => s.fall(12, ['#ffb26b'], 2) },
  'Cổ tích': { movement: 'hop', ground: ['#c8a2ff', '#7a5cc0'], back: s => { s.sky('#6a4fb3', '#f3a6d8', '#ffe3f1'); rainbow(s); s.hills([2, 1.2, 12], 0.3, '#9ad7a5'); s.drifting('🧚', 3, 1 + sin(s.now.time * 2) * 1.5, 0.6) }, front: s => s.rise(24, ['#ffffff', '#fff0a8'], 1.5) },
  'Cướp biển': { movement: 'float', ground: ['#ffe2a0', '#c99a4b'], back: s => { s.sky('#1d3557', '#457b9d', '#f4a261'); s.water(0.45, '#0b4f6c', '#2a9dbb'); pirateShip(s); s.prop('⚓', 20, s.height - 8) } },
  'Phòng gym': { movement: 'hop', ground: ['#ef476f', '#7d1f38'], back: s => { s.sky('#101820', '#1f3a44'); heartbeat(s) } },
  'Trường học': { movement: 'hop', ground: ['#b08457', '#7a5836'], back: s => { s.sky('#1f4d3a', '#2c6650'); chalk(s); s.rect(0, s.height - 2, [s.width, 1], '#8a5a33'); s.prop('📚', 62, s.height - 9); s.prop('🏫', 36, s.height - 9) }, front: s => s.fall(12, ['#e8f3ec'], 1.5) },
  'Nhậu': { movement: 'hop', ground: ['#8a5a2b', '#573617'], back: s => { s.sky('#fff6dc', '#f9c440', '#e08e0b'); for (let x = 0; x < s.width; x++) each(2 + sin(x * 0.5 + s.now.time) + sin(x * 0.23), y => s.canvas.set(x, y, [255, 252, 240])) }, front: s => s.rise(60, ['#fffbe6'], 4, { alpha: 0.8 }) },
  'Đám cưới': { movement: 'hop', ground: ['#e63950', '#a01c33'], back: s => { s.sky('#ffd6e4', '#fff2e0'); garlands(s); flowerBed(s, () => 3) }, front: s => s.fall(40, ['#ff8fab', '#ffffff', '#ffd700'], 2.6, 2) },
  'Vườn cây': { movement: 'swim', ground: ['#70a83b', '#6b4423'], back: s => { s.sky('#9be7ff', '#eaffd9'); s.clouds(3); s.hills([2, 1, 14], 0.2, '#a8dd6b'); flowerBed(s, i => round(max(1, min(6, s.now.fill * 9 - i * 0.35 + 2)))); s.drifting('🦋', 2, 2 + sin(s.now.time * 3) * 2, 0.7) } },
  'Thám tử': { movement: 'light', ground: ['#4b5563', '#1f2937'], back: s => { s.sky('#070b12', '#121a26'); nightStreet(s); for (let x = 4; x < s.heroX; x += 8) s.canvas.rect(x, s.height - 1 - ((x / 4) % 2), [2, 1], hex('#5b7fa6'), 0.9) }, front: s => { flashlight(s); s.fall(26, ['#6d86a5'], 12, 0) } },
  'Rừng xanh': { movement: 'hop', ground: ['#3b7a2a', '#4a3218'], back: s => { s.sky('#0f3d2e', '#2f7d4f', '#a8d672'); jungle(s); s.prop('🐵', 38, round(sin(s.now.time * 2))); s.prop('🐘', 62, s.height - 8); s.hills([1.5, 1.2, 5], 1, '#1f6b32', '#4aa84a') } },
}
