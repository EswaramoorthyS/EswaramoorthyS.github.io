import {chromium} from '@playwright/test';
import {readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

// Local-only approximation. All 14 registered textures keep their original
// dimensions and landmarks. No reference photograph is uploaded or embedded.
// Run once against the original expression set, with the local app running.
const root = resolve(import.meta.dirname, '..');
const keys = ['base', 'g_grimace', 'g_ouch', 'g_squish', 'l_left', 'l_right', 'x_cross', 'x_tongue', 'x_shock', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_dizzy'];
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined});
const page = await browser.newPage();
await page.goto('http://127.0.0.1:4173');
try {
  for (const key of keys) {
    const input = await readFile(resolve(root, 'public/faces', `${key}.webp`));
    const output = await page.evaluate(async ({data, key}) => {
      const image = new Image();
      image.src = `data:image/webp;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);
      const pixels = ctx.getImageData(0, 0, 1024, 1024);
      const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
      for (let i = 0; i < pixels.data.length; i += 4) {
        if (!pixels.data[i + 3]) continue;
        const x = (i / 4 % 1024) / 1024;
        const y = Math.floor(i / 4 / 1024) / 1024;
        const r = pixels.data[i], g = pixels.data[i + 1], b = pixels.data[i + 2];
        const light = (r * .3 + g * .59 + b * .11) / 255;
        const orange = Math.max(0, Math.min(1, (r - b - 35) / 60));
        const hair = y < .255 || (y < .51 && g / Math.max(b, 1) > 1.65 && r / Math.max(g, 1) > 1.38 && r - g > 42);
        const knit = y > .64 && r > g * 1.12 && g > b * 2.05 && r - b > 85;
        if (hair && orange > .1) {
          const h = Math.pow(light, 1.2);
          pixels.data[i] = mix(r, 10 + h * 49, orange);
          pixels.data[i + 1] = mix(g, 15 + h * 49, orange);
          pixels.data[i + 2] = mix(b, 20 + h * 55, orange);
        } else if (knit) {
          pixels.data[i] = 10 + light * 22;
          pixels.data[i + 1] = 20 + light * 36;
          pixels.data[i + 2] = 37 + light * 61;
        } else {
          // Warm medium-brown skin, while leaving eyes, teeth, and mouth alone.
          const skin = Math.min(1, Math.max(0, (r - b - 18) / 45)) * Math.min(1, Math.max(0, (g - 35) / 40));
          pixels.data[i] = mix(r, r * .76, skin);
          pixels.data[i + 1] = mix(g, g * .69, skin);
          pixels.data[i + 2] = mix(b, b * .59, skin);
        }
      }
      ctx.putImageData(pixels, 0, 0);
      // Keep the measured face and nose fixed; only shorten the upper quiff.
      const recolored = document.createElement('canvas');
      recolored.width = recolored.height = 1024;
      recolored.getContext('2d').drawImage(canvas, 0, 0);
      // The already recolored quiff compresses into the original hairline.
      ctx.clearRect(0, 0, 1024, 265);
      ctx.drawImage(recolored, 0, 0, 1024, 265, 0, 45, 1024, 220);

      // Expression-aware grooming: the moustache follows each mouth position.
      const positions = {
        base: [.502, .569, 0], l_left: [.502, .569, 0], l_right: [.502, .569, 0],
        g_grimace: [.498, .548, 0], g_ouch: [.5, .536, 0], g_squish: [.5, .559, -.18],
        x_tongue: [.498, .56, -.06], x_shock: [.501, .572, 0], x_laugh: [.502, .538, 0],
        x_skeptic: [.503, .573, -.11], x_whistle: [.501, .576, 0], x_smug: [.5, .565, -.04],
        x_cross: [.502, .589, 0], x_dizzy: [.497, .565, -.12],
      };
      const [mx, my, angle] = positions[key];
      ctx.save();
      ctx.translate(mx * 1024, my * 1024);
      ctx.rotate(angle);
      ctx.fillStyle = '#211e1d';
      ctx.beginPath();
      ctx.moveTo(-75, 11);
      ctx.bezierCurveTo(-52, -1, -25, -16, -5, -3);
      ctx.quadraticCurveTo(0, 2, 5, -3);
      ctx.bezierCurveTo(25, -16, 52, -1, 75, 11);
      ctx.bezierCurveTo(44, 19, 21, 11, 0, 7);
      ctx.bezierCurveTo(-21, 11, -44, 19, -75, 11);
      ctx.fill();
      ctx.strokeStyle = '#6c59474d';
      ctx.lineWidth = .8;
      for (let x = -65; x < 65; x += 3) {
        ctx.beginPath(); ctx.moveTo(x, 5); ctx.lineTo(x + (x < 0 ? -3 : 3), 12); ctx.stroke();
      }
      ctx.restore();
      // Light, shaped jaw stubble instead of a painted solid beard.
      let seed = 127;
      const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      ctx.strokeStyle = '#221e1b70';
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 2100; i++) {
        const u = .338 + random() * .326;
        const v = .557 + random() * .163;
        const dx = (u - .5) / .166;
        const dy = (v - .525) / .19;
        const radius = dx * dx + dy * dy;
        const side = Math.abs(u - .5) > .105 && v < .657;
        const chin = v > .673 && Math.abs(u - .5) < .1;
        if (radius > 1.04 || radius < .67 || (!side && !chin)) continue;
        const at = (Math.floor(v * 1024) * 1024 + Math.floor(u * 1024)) * 4;
        if (pixels.data[at + 3] < 220 || pixels.data[at] < 100) continue;
        ctx.beginPath(); ctx.moveTo(u * 1024, v * 1024); ctx.lineTo(u * 1024 + dx, v * 1024 + 2.5); ctx.stroke();
      }
      return canvas.toDataURL('image/webp', .96).split(',')[1];
    }, {data: input.toString('base64'), key});
    await writeFile(resolve(root, 'public/faces', `${key}.webp`), Buffer.from(output, 'base64'));
    console.log(`Styled ${key}`);
  }
} finally { await browser.close(); }
