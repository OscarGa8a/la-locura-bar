// Fotos y video reales del bar en Cloudinary (cloud dca8ngh11), los mismos public IDs que usa producción.
const CLOUD = 'dca8ngh11';

export const REAL_PHOTOS = {
  interiorPantalla: 'img1_wfnleb', // Interior con pantalla gigante y partido
  entradaNoche: 'img2_k1ikww', // Entrada principal de noche
  barra: 'img3_dhrnum', // Barra de tragos con luces
  fachadaDia: 'img4_zjpdzt', // Entrada secundaria de día
  pantallasSeleccion: 'img5_t884ev', // Ambiente con luces y pantallas, decoración de la Selección
  posterVideo: 'poster-vid-1_pgygmc', // Póster del video (hinchas viendo el partido)
  video: 'vid1_ylu2xr',
} as const;

/** URL de imagen optimizada (f_auto, q_auto) con recorte opcional. */
export function cldImage(publicId: string, opts: { w: number; h?: number; crop?: 'fill' | 'limit' } = { w: 1200 }): string {
  const parts = ['f_auto', 'q_auto', `w_${opts.w}`];
  if (opts.h) parts.push(`h_${opts.h}`);
  parts.push(`c_${opts.crop ?? (opts.h ? 'fill' : 'limit')}`);
  if (opts.h) parts.push('g_auto');
  return `https://res.cloudinary.com/${CLOUD}/image/upload/${parts.join(',')}/${publicId}`;
}

export function cldSrcset(publicId: string, widths: number[], ratio?: number): string {
  return widths
    .map((w) => `${cldImage(publicId, { w, h: ratio ? Math.round(w * ratio) : undefined })} ${w}w`)
    .join(', ');
}

export function cldVideo(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUD}/video/upload/${publicId}.mp4`;
}
