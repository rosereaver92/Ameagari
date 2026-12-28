import * as T from 'three';
import { box, cyl, patch, material, pi, sub } from './utilities-kit.js';

// One atlas for the little enameled plaques, painted pole sleeves and the
// fictional registration. All the lettering and patina are made locally.
export function makeSigns(ctx, f) {
  const rand = ctx.rng(70915);
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 1024;
  const g = c.getContext('2d');
  const cells = {};
  const white = '#e9e5d8',
    ink = '#1c2727',
    blue = '#114576',
    red = '#aa2822';
  function rect(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }
  function disk(x, y, r, color) {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * pi);
    g.fillStyle = color;
    g.fill();
  }
  function text(str, x, y, size, color, weight = 700, maxWidth = 500) {
    g.fillStyle = color;
    g.font = `${weight} ${size}px "Yu Gothic","Meiryo","Noto Sans CJK JP",sans-serif`;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.fillText(str, x, y, maxWidth);
  }
  function column(str, x, y, size, step, color) {
    [...str].forEach((a, i) => {
      text(a, x, y + i * step, size, color);
    });
  }
  function cell(name, x, y, w, h, bg, draw, wear = 0.9) {
    cells[name] = [x + 2, y + 2, w - 4, h - 4];
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    rect(0, 0, w, h, bg);
    draw(w, h);
    // Speckling and drain stains below fasteners, no photographs needed.
    for (let i = 0; i < w * h * 0.018 * wear; i++) {
      const streak = rand() < 0.035;
      g.globalAlpha = (0.025 + rand() * 0.19) * wear;
      rect(
        rand() * w,
        rand() * h,
        0.4 + rand() * 2.9,
        streak ? rand() * 33 : rand() * 1.7,
        rand() < 0.55 ? '#3b2111' : '#fbfaeb',
      );
    }
    for (let i = 0; i < (w + h) * 0.08 * wear; i++) {
      g.globalAlpha = rand() * 0.6 * wear;
      rect(rand() < 0.5 ? rand() * 4 : w - rand() * 5, rand() * h, rand() * 7, rand() * 23, '#604633');
    }
    g.restore();
  }
  const rivet = (x, y) => {
    disk(x, y + 1, 4, '#653d28');
    disk(x, y, 3, '#9b9e8d');
    disk(x - 1, y - 1, 1, '#eee8c2');
  };
  cell('clinic', 0, 0, 166, 784, white, (w, h) => {
    rect(6, 6, w - 12, h - 12, blue);
    rect(8, 108, w - 16, 434, white);
    text('眼 科', 83, 58, 50, white);
    column('若葉医院', 83, 163, 85, 107, ink);
    rect(8, 542, w - 16, 112, red);
    text('↑', 83, 592, 92, white);
    rect(8, 654, w - 16, 48, white);
    text('この先', 83, 679, 34, ink);
    text('二丁目', 83, 741, 35, white);
    rivet(83, 99);
    rivet(83, 766);
  });
  cell('safety', 176, 0, 168, 746, '#ece3ad', (w, h) => {
    rect(0, 0, w, 88, '#13705c');
    text('通学路', 84, 46, 43, white);
    column('とびだし', 84, 140, 68, 77, ink);
    column('注意', 84, 481, 87, 102, red);
    rect(0, 660, w, 86, '#13705c');
    text('町内会', 84, 700, 34, white);
    rivet(84, 17);
    rivet(84, h - 14);
  });
  cell('mirror', 354, 0, 156, 490, white, (w, h) => {
    rect(0, 0, w, 8, red);
    rect(0, h - 8, w, 8, red);
    text('▲', 78, 78, 94, red);
    column('注意', 78, 212, 105, 143, ink);
    rivet(78, 18);
    rivet(78, h - 18);
  });
  cell('address', 520, 0, 170, 550, '#0e555d', (w, h) => {
    g.strokeStyle = white;
    g.lineWidth = 3;
    g.strokeRect(7, 7, w - 14, h - 14);
    column('若葉二丁目', 85, 61, 64, 71, white);
    rect(15, 401, w - 30, 2, white);
    text('17', 85, 460, 89, white);
    rivet(85, 17);
    rivet(85, h - 17);
  });
  cell('tag', 0, 794, 298, 211, '#e1e3d6', (w) => {
    rect(12, 13, w - 24, 48, '#2a393e');
    text('若葉支  12', 149, 35, 34, white);
    text('204  8', 149, 109, 66, ink);
    rect(14, 150, w - 28, 3, ink);
    text('N  65-42', 149, 180, 28, ink);
    rivet(15, 105);
    rivet(w - 15, 105);
  });
  for (let i = 0; i < 12; i++) {
    cell(
      `tag${i}`,
      i < 6 ? 604 : 1170,
      563 + (i % 6) * 68,
      88,
      60,
      '#dbddd4',
      () => {
        rect(4, 4, 80, 14, '#273b3e');
        text(`若葉支 ${9 + i}`, 44, 11, 11, white);
        text(`20${i % 7} ${i + 4}`, 44, 31, 20, ink);
        text(`N  65-${39 + i}`, 44, 49, 10, ink);
        disk(5, 30, 1.3, '#635342');
        disk(83, 30, 1.3, '#635342');
      },
      0.45,
    );
  }
  cell(
    'hydrant',
    369,
    559,
    227,
    227,
    '#ac2218',
    () => {
      disk(113.5, 113.5, 113, white);
      disk(113.5, 113.5, 108, '#b0211a');
      text('FIRE HYDRANT', 113, 66, 19, white, 700, 174);
      text('消火栓', 113, 127, 61, white, 750, 186);
      rivet(113, 28);
      rivet(113, 199);
    },
    0.53,
  );
  cell('phone', 307, 801, 270, 192, '#445056', (w) => {
    text('電  話', 135, 34, 35, white);
    rect(23, 61, w - 46, 2, white);
    text('4-23', 135, 112, 62, white);
    text('WAKABA', 135, 165, 21, white);
    rivet(14, 95);
    rivet(w - 14, 95);
  });
  cell(
    'bike',
    711,
    0,
    448,
    158,
    white,
    (w) => {
      text('自転車を除く', w / 2, 80, 62, ink, 600, 388);
      rivet(17, 79);
      rivet(w - 17, 79);
    },
    0.48,
  );
  cell(
    'plate',
    712,
    168,
    541,
    269,
    '#e9b632',
    (w, h) => {
      g.strokeStyle = '#c1890e';
      g.lineWidth = 5;
      g.strokeRect(7, 7, w - 14, h - 14);
      text('多 摩  5 8 0', w * 0.5, 55, 47, ink);
      text('な', 58, 163, 57, ink);
      text('27-36', 304, 166, 141, ink, 600, 414);
      rivet(71, 46);
      rivet(w - 71, 46);
    },
    0.29,
  );
  cell('zone', 712, 450, 448, 486, '#edecdc', (w, h) => {
    rect(0, 0, w, 72, '#196558');
    text('生活道路', w / 2, 38, 48, white);
    text('最徐行', w / 2, 164, 92, red);
    text('こども', w / 2, 266, 72, ink);
    text('飛出し注意', w / 2, 351, 64, ink);
    rect(0, h - 66, w, 66, '#196558');
    text('若葉町内会', w / 2, h - 32, 32, white);
    rivet(15, 14);
    rivet(w - 15, 14);
    rivet(15, h - 14);
    rivet(w - 15, h - 14);
  });
  cell(
    'sleeve',
    1270,
    0,
    768,
    982,
    '#242828',
    (w, h) => {
      for (let i = 0; i < 8; i++) {
        const left = i * 96;
        rect(left, 5, 3, h, '#17171b');
        rect(left + 4, 0, 2, h, '#444a46');
        for (const row of [42, 212, 797]) {
          rect(left + 12, row, 70, 111, '#ce9e2e');
          rect(left + 15, row + 4, 64, 102, '#e8ae29');
          rect(left + 16, row + 5, 59, 3, '#e8c952');
        }
        for (let j = 0; j < 14; j++) rect(left + 12 + j * 5, 360, 3, 392, '#333439');
      }
      for (let i = 0; i < 100; i++) {
        g.globalAlpha = rand() * 0.14;
        rect(rand() * w, rand() * 350, 1 + rand() * 12, rand() * 470, '#301a09');
      }
      g.globalAlpha = 1;
    },
    1.25,
  );
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  const enamel = material(0xffffff, 0.53, 0.07, { map: texture });
  function put(parent, name, width, height, depth = 0, arc = 0) {
    const [x, y, w, h] = cells[name];
    const m = patch(parent, enamel, arc ? 24 : 1, 1, (u, t) => {
      const a = (u - 0.5) * arc;
      return arc
        ? [depth * Math.sin(a), height * (t - 0.5), depth * Math.cos(a)]
        : [width * (u - 0.5), height * (t - 0.5), depth];
    });
    const uv = m.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, (x + w * uv.getX(i)) / c.width, 1 - (y + h * (1 - uv.getY(i))) / c.height);
    uv.needsUpdate = true;
    return m;
  }
  function panel(parent, name, width, height) {
    box(parent, f.zinc, 0, 0, 0, width + 0.008, height + 0.008, 0.016, 0.004);
    return put(parent, name, width, height, 0.0086);
  }
  function onPole(parent, angle, name, width, height, midpoint, radius) {
    const mount = sub(parent, 0, midpoint, 0);
    mount.rotation.y = angle;
    put(mount, name, width, height, radius, width / radius);
    if (name !== 'sleeve') {
      for (const v of [-1, 1]) {
        cyl(mount, f.iron, 0, v * (height * 0.46), 0, radius - 0.003, 0.016, 24, radius - 0.003, true);
      }
    }
  }
  function round(parent, name, radius) {
    const [x, y, w, h] = cells[name];
    const m = patch(parent, enamel, 42, 1, (u, t) => {
      const a = u * pi * 2,
        r = radius * (1 - 0.999 * t);
      return [r * Math.cos(a), r * Math.sin(a), 0.011];
    });
    const { uv, position } = m.geometry.attributes;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(
        i,
        (x + 0.5 * w * (1 + position.getX(i) / radius)) / c.width,
        1 - (y + 0.5 * h * (1 - position.getY(i) / radius)) / c.height,
      );
    }
    return m;
  }
  return { put, panel, onPole, round };
}
