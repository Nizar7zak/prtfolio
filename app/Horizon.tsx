import "./horizon.css";

// Each crest is drawn from left to right. The optional third coordinate is
// the horizontal drift of a spur as it descends towards the valley floor.
type Summit = [number, number, number?];

function ridge(crest: Summit[], layers: number, ink: number, ground: string) {
  const row = (t: number) =>
    crest.map(([x, y, drift = 0]) => {
      const falling = t * (0.7 + 0.3 * t);
      return [
        Math.round(x + drift * falling),
        Math.round(y + (435 - y) * t),
      ].join(" ");
    });
  const edge = row(0);
  const mesh = Array.from(
    { length: layers - 1 },
    (_, n) => "M" + row((n + 1) / layers).join(" "),
  ).join("");
  const base = row(1);
  const folds = edge.map((p, i) => "M" + p + "L" + base[i]).join("");

  return (
    <g fill="none" stroke="currentColor" strokeLinejoin="round">
      <path
        d={"M" + edge.join(" ") + "V450H-20Z"}
        fill={ground}
        stroke="none"
      />
      <path d={"M" + edge.join(" ")} opacity={ink} strokeWidth="1.45" />
      <path d={mesh} opacity={ink * 0.84} vectorEffect="non-scaling-stroke" />
      <path d={folds} opacity={ink * 0.48} vectorEffect="non-scaling-stroke" />
    </g>
  );
}

const far = ridge(
  [
    [-20, 109],
    [46, 138],
    [112, 98],
    [160, 131],
    [217, 91],
    [286, 127],
    [373, 66],
    [404, 95],
    [452, 110],
    [476, 133],
    [518, 89],
    [541, 77],
    [577, 105],
    [592, 102],
    [618, 130],
    [644, 142],
    [676, 125],
    [695, 132],
    [716, 116],
    [745, 144],
    [792, 129],
    [829, 92],
    [851, 104],
    [883, 61],
    [963, 119],
    [1078, 135],
    [1128, 88],
    [1161, 96],
    [1233, 45],
    [1257, 77],
    [1281, 83],
    [1336, 141],
    [1390, 97],
    [1460, 124],
  ],
  16,
  0.34,
  "var(--alpine-sky)",
);

const massif = ridge(
  [
    [-20, 66],
    [35, 88],
    [53, 81],
    [87, 110],
    [124, 131],
    [171, 125],
    [232, 170],
    [305, 183],
    [395, 230],
    [518, 242],
    [631, 209],
    [699, 215],
    [741, 187],
    [769, 181],
    [785, 163],
    [805, 166],
    [852, 121],
    [876, 126],
    [909, 96, -17],
    [934, 80, -29],
    [969, 31, -46],
    [991, 10, -56],
    [1016, 4, -57],
    [1033, 34, -49],
    [1042, 64, -35],
    [1056, 73, -25],
    [1077, 113, 3],
    [1096, 137, 14],
    [1119, 142, 27],
    [1143, 165, 26],
    [1187, 182, 24],
    [1240, 161, 28],
    [1282, 164, 22],
    [1320, 201, 28],
    [1380, 220],
    [1460, 230],
  ],
  32,
  0.84,
  "color-mix(in srgb, var(--on-paper) 8%, var(--paper))",
);

const western = ridge(
  [
    [-20, 125],
    [84, 169],
    [124, 161],
    [148, 144],
    [199, 122],
    [231, 92, 22],
    [265, 127, 26],
    [284, 120, 25],
    [313, 128, 22],
    [341, 104, 12],
    [354, 79, 6],
    [372, 71, 10],
    [400, 33, 4],
    [432, 65, 25],
    [454, 75, 43],
    [490, 129, 62],
    [516, 143, 70],
    [533, 169, 67],
    [560, 176, 72],
    [603, 215, 63],
    [625, 221, 60],
    [643, 241, 57],
    [691, 252, 45],
    [748, 287, 24],
    [833, 300],
    [1112, 361],
    [1460, 403],
  ],
  29,
  0.86,
  "color-mix(in srgb, var(--on-paper) 14%, var(--paper))",
);

const valley = ridge(
  [
    [-20, 179],
    [54, 207],
    [88, 211],
    [136, 235],
    [173, 233],
    [227, 253],
    [290, 262],
    [352, 287],
    [411, 294],
    [471, 322],
    [651, 359],
    [717, 353],
    [822, 318],
    [900, 284],
    [971, 273],
    [1003, 247],
    [1070, 236],
    [1100, 212],
    [1150, 211],
    [1184, 191],
    [1223, 188],
    [1263, 155],
    [1306, 144],
    [1350, 117],
    [1374, 121],
    [1414, 94],
    [1460, 84],
  ],
  22,
  0.95,
  "color-mix(in srgb, var(--on-paper) 26%, var(--paper))",
);

export default function Horizon() {
  return (
    <div className="alpine" aria-hidden="true">
      <div className="alpineSun" />
      <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
        {far}
        {massif}
        {western}
        {valley}
      </svg>
    </div>
  );
}
