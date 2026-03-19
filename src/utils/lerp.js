export const lerp = (a, b, t) => a + (b - a) * t

export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

export const inverseLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1)
