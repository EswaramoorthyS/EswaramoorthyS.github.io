import base from './textures/base.webp';
import grimace from './textures/g_grimace.webp';
import ouch from './textures/g_ouch.webp';
import squish from './textures/g_squish.webp';
import left from './textures/l_left.webp';
import right from './textures/l_right.webp';
import cross from './textures/x_cross.webp';
import dizzy from './textures/x_dizzy.webp';
import laugh from './textures/x_laugh.webp';
import shock from './textures/x_shock.webp';
import skeptic from './textures/x_skeptic.webp';
import smug from './textures/x_smug.webp';
import tongue from './textures/x_tongue.webp';
import whistle from './textures/x_whistle.webp';

/** Registered 1024px cut-outs: do not crop or resize individual expressions. */
export const faces = {
  base: {src: base, mood: 'chill'},
  l_left: {src: left, mood: 'watching you'},
  l_right: {src: right, mood: 'watching you'},
  x_cross: {src: cross, mood: 'suspicious'},
  x_tongue: {src: tongue, mood: 'goofy'},
  x_shock: {src: shock, mood: 'startled'},
  x_laugh: {src: laugh, mood: 'cackling'},
  x_skeptic: {src: skeptic, mood: 'unconvinced'},
  x_whistle: {src: whistle, mood: 'innocent'},
  x_smug: {src: smug, mood: 'smug'},
  x_dizzy: {src: dizzy, mood: 'seeing stars'},
  g_grimace: {src: grimace, mood: 'being squeezed'},
  g_ouch: {src: ouch, mood: 'OW'},
  g_squish: {src: squish, mood: 'pinched'},
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross'];

/**
 * Landmarks in image UV (0–1, v from the top) measured on the prepared faces
 * (2:3 busts padded to square, so the sweater spans u 0.167–0.833 and meets
 * the frame edge from v 0.845 down). The disc is drawn in the same space and
 * sized so its arc clips the shoulders before they reach those edges.
 */
export const rig = {
  disc: {x: 0.5, y: 0.58, r: 0.41},
  nose: {x: 0.505, y: 0.505, r: 0.04},
  cheeks: [
    {x: 0.385, y: 0.53},
    {x: 0.625, y: 0.53},
  ],
  face: {x: 0.5, y: 0.51, rx: 0.175, ry: 0.23},
  hairLine: 0.26,
  /** |u − 0.5| beyond which a grab above the jaw is the ears / side hair. */
  sides: 0.19,
};
