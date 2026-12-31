"""Is the app's page there yet, or still the opening screen or the phone's own? There: exit code 0.  python3 tools/there.py <picture>.bmp

The opening screen is four bands of colour, so every line of it is all one colour. A page has its own colours at the edge, the
phone's home screen hasn't."""
import struct, sys
b = open(sys.argv[1], 'rb').read()
at, w, h, bits = struct.unpack_from('<I', b, 10)[0], *struct.unpack_from('<ii', b, 18), struct.unpack_from('<H', b, 28)[0]
n = bits // 8; line = (w * n + 3) // 4 * 4; up = h > 0; h = abs(h)
def px(x, y):
    i = at + (h - 1 - y if up else y) * line + x * n
    return b[i + 2], b[i + 1], b[i]
OURS = [(255, 200, 0), (255, 92, 53), (126, 174, 255), (255, 174, 208), (255, 255, 255), (0, 0, 0)]
near = lambda p, q: all(abs(a - c) < 40 for a, c in zip(p, q))
edge = all(any(near(px(x, h * y // 100), c) for c in OURS) for x in (6, w - 7) for y in (10, 30, 45))   # further down there can be a keyboard
lines = sum(len({px(x, h * y // 200) for x in range(0, w, 6)}) > 1 for y in range(24, 180))
print(w, h, bits, 'edge', edge, 'lines', lines)
sys.exit(0 if edge and lines > 8 else 1)
