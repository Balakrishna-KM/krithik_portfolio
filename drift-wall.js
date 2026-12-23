// Vanilla JS port of React Bits DriftWall + 6-topic Vimeo video data
// Autoplays up to 6 visible videos at a time (Vimeo iframe + local mp4 fallback) with thumbnail fallback

export const TOPIC_DRIFT_WALLS = {
  "Reels & Shorts": [
    { title: "Content Reel 01", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257582565", image: "https://vumbnail.com/1257582565.jpg" },
    { title: "Content Reel 02", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257582568", image: "https://vumbnail.com/1257582568.jpg" },
    { title: "Content Reel 03", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257582566", image: "https://vumbnail.com/1257582566.jpg" },
    { title: "Commercial Reel 01", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257582292", image: "https://vumbnail.com/1257582292.jpg" },
    { title: "AI Reel 01", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257585879", image: "https://vumbnail.com/1257585879.jpg" },
    { title: "Content Reel 04", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257582640", image: "https://vumbnail.com/1257582640.jpg" },
    { title: "Food Reel 01", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257585837", image: "https://vumbnail.com/1257585837.jpg" },
    { title: "Food Reel 02", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257585839", image: "https://vumbnail.com/1257585839.jpg" },
    { title: "Architecture Reel 01", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257585917", image: "https://vumbnail.com/1257585917.jpg" },
    { title: "Before vs After", subtitle: "Reels & Shorts", vimeo: "https://vimeo.com/1257586409", image: "https://vumbnail.com/1257586409.jpg" }
  ],
  "YouTube Editing": [
    { title: "Retention Edit 01", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257580678", image: "https://vumbnail.com/1257580678.jpg" },
    { title: "Podcast Clip 01", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257580676", image: "https://vumbnail.com/1257580676.jpg" },
    { title: "Podcast Clip 02", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257586650", image: "https://vumbnail.com/1257586650.jpg" },
    { title: "Retention Edit 02", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257580677", image: "https://vumbnail.com/1257580677.jpg" },
    { title: "Retention Edit 03", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257579021", image: "https://vumbnail.com/1257579021.jpg" },
    { title: "Commercial Reel 02", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257582176", image: "https://vumbnail.com/1257582176.jpg" },
    { title: "Commercial Reel 03", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257582154", image: "https://vumbnail.com/1257582154.jpg" },
    { title: "Celebrity Reel 02", subtitle: "YouTube Editing", vimeo: "https://vimeo.com/1257583195", image: "https://vumbnail.com/1257583195.jpg" }
  ],
  "Cinematic Films": [
    { title: "Cinematic Reel 1", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257585338", image: "https://vumbnail.com/1257585338.jpg" },
    { title: "Cinematic Reel 2", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584977", image: "https://vumbnail.com/1257584977.jpg" },
    { title: "Cinematic Reel 3", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257585182", image: "https://vumbnail.com/1257585182.jpg" },
    { title: "Cinematic Reel 4", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257585010", image: "https://vumbnail.com/1257585010.jpg" },
    { title: "Cinematic Reel 5", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584527", image: "https://vumbnail.com/1257584527.jpg" },
    { title: "Cinematic Reel 6", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584444", image: "https://vumbnail.com/1257584444.jpg" },
    { title: "Cinematic Reel 7", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584217", image: "https://vumbnail.com/1257584217.jpg" },
    { title: "Cinematic Reel 8", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584219", image: "https://vumbnail.com/1257584219.jpg" },
    { title: "Cinematic Reel 9", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584218", image: "https://vumbnail.com/1257584218.jpg" },
    { title: "Cinematic Reel 10", subtitle: "Cinematic Films", vimeo: "https://vimeo.com/1257584220", image: "https://vumbnail.com/1257584220.jpg" }
  ],
  "Motion Graphics": [
    { title: "VFX Reel 01", subtitle: "Motion Graphics", vimeo: "https://vimeo.com/1257581180", image: "https://vumbnail.com/1257581180.jpg" },
    { title: "VFX Reel 02", subtitle: "Motion Graphics", vimeo: "https://vimeo.com/1257581195", image: "https://vumbnail.com/1257581195.jpg" },
    { title: "VFX Reel 03", subtitle: "Motion Graphics", vimeo: "https://vimeo.com/1257581193", image: "https://vumbnail.com/1257581193.jpg" },
    { title: "VFX Reel 04", subtitle: "Motion Graphics", vimeo: "https://vimeo.com/1257581194", image: "https://vumbnail.com/1257581194.jpg" },
    { title: "Before vs After", subtitle: "Motion Graphics", vimeo: "https://vimeo.com/1257586409", image: "https://vumbnail.com/1257586409.jpg" }
  ],
  "Promotional Videos": [
    { title: "Architecture Reel 01", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257585917", image: "https://vumbnail.com/1257585917.jpg" },
    { title: "Food Promo 01", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257585838", image: "https://vumbnail.com/1257585838.jpg" },
    { title: "Commercial Reel 04", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257581928", image: "https://vumbnail.com/1257581928.jpg" },
    { title: "Commercial Reel 05", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257581930", image: "https://vumbnail.com/1257581930.jpg" },
    { title: "Commercial Reel 06", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257581929", image: "https://vumbnail.com/1257581929.jpg" },
    { title: "Commercial Reel 07", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257582149", image: "https://vumbnail.com/1257582149.jpg" },
    { title: "Commercial Reel 08", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257581931", image: "https://vumbnail.com/1257581931.jpg" },
    { title: "Content Reel 05", subtitle: "Promotional Videos", vimeo: "https://vimeo.com/1257582642", image: "https://vumbnail.com/1257582642.jpg" }
  ],
  "Colour & Sound": [
    { title: "Celebrity Reel 01", subtitle: "Colour & Sound", vimeo: "https://vimeo.com/1257583197", image: "https://vumbnail.com/1257583197.jpg" },
    { title: "Celebrity Reel 03", subtitle: "Colour & Sound", vimeo: "https://vimeo.com/1257583196", image: "https://vumbnail.com/1257583196.jpg" },
    { title: "Celebrity Reel 04", subtitle: "Colour & Sound", vimeo: "https://vimeo.com/1257583194", image: "https://vumbnail.com/1257583194.jpg" }
  ]
};

const MAX_LIVE_VIDEOS = 6;
const thumbCache = new Map();

function getVimeoId(url) {
  if (!url) return null;
  const match = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : (/^\d+$/.test(String(url)) ? String(url) : null);
}

function getVideoThumbnail(videoUrl) {
  if (thumbCache.has(videoUrl)) return thumbCache.get(videoUrl);

  const promise = new Promise((resolve) => {
    const vid = document.createElement('video');
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = 'auto';
    vid.src = encodeURI(videoUrl);

    const cleanup = () => {
      vid.pause();
      vid.removeAttribute('src');
      vid.load();
    };

    vid.addEventListener('loadeddata', () => {
      vid.currentTime = Math.min(0.5, (vid.duration || 1) * 0.1);
    }, { once: true });

    vid.addEventListener('seeked', () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(vid.videoWidth || 400, 480);
        canvas.height = Math.round(canvas.width * ((vid.videoHeight || 264) / (vid.videoWidth || 400)));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        cleanup();
        resolve(dataUrl);
      } catch {
        cleanup();
        resolve(null);
      }
    }, { once: true });

    vid.addEventListener('error', () => {
      cleanup();
      resolve(null);
    }, { once: true });
  });

  thumbCache.set(videoUrl, promise);
  return promise;
}

const columnFactor = (index, variance) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

export function initDriftWall(container, options = {}) {
  if (!container) return null;

  const {
    items = [],
    columns = 5,
    tileWidth = 200,
    tileHeight = 132,
    gap = 18,
    radius = 14,
    tilt = 16,
    turn = -14,
    roll = 0,
    perspective = 1200,
    depth = 120,
    speed = 42,
    direction = 'up',
    variance = 0.45,
    parallax = 0.6,
    pauseOnHover = false,
    lift = 64,
    fade = 0.25,
    dim = 1,
    grayscale = false,
    overlayColor = '#0b0b0c',
    onSelect = null
  } = options;

  if (!items.length) {
    container.innerHTML = `<div class="w-full h-full flex items-center justify-center text-neutral-400 text-xs uppercase tracking-widest">No videos added for this topic yet.</div>`;
    return { destroy: () => {} };
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const containerHeight = container.clientHeight || 600;

  const columnItems = Array.from({ length: columns }, (_, c) => {
    const len = items.length;
    const start = Math.round((c * len) / columns) % len;
    return Array.from({ length: len }, (_, i) => items[(start + i) % len]);
  });

  const unit = tileHeight + gap;
  const columnMeta = columnItems.map((col) => {
    const copyHeight = Math.max(unit, col.length * unit);
    const copies = Math.max(2, Math.ceil((containerHeight * 1.6) / copyHeight) + 1);
    return { copyHeight, copies };
  });

  const dirSign = direction === 'up' ? 1 : -1;
  const baseVelocities = columnItems.map((_, c) => {
    const altSign = c % 2 === 0 ? 1 : -1;
    return speed * columnFactor(c, variance) * dirSign * altSign;
  });

  const offsets = columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
  const velocities = columnItems.map(() => 0);

  let hoveredCol = -1;
  let wallHovered = false;
  let activeTileEl = null;
  const pointer = { x: 0, y: 0 };
  const pointerDamped = { x: 0, y: 0 };
  let lastTs = null;
  let rafId = null;
  let alive = true;

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = `drift-wall${reduced ? ' drift-wall--reduced' : ''}`;
  root.style.setProperty('--dw-tile-w', `${tileWidth}px`);
  root.style.setProperty('--dw-tile-h', `${tileHeight}px`);
  root.style.setProperty('--dw-gap', `${gap}px`);
  root.style.setProperty('--dw-radius', `${radius}px`);
  root.style.setProperty('--dw-perspective', `${perspective}px`);
  root.style.setProperty('--dw-lift', `${lift}px`);
  root.style.setProperty('--dw-dim', String(dim));
  root.style.setProperty('--dw-gray', grayscale ? '1' : '0');
  root.style.setProperty('--dw-overlay', overlayColor);
  root.style.setProperty('--dw-edge', `${Math.max(0, (1 - fade) * 100)}%`);

  const plane = document.createElement('div');
  plane.className = 'drift-wall__plane';

  const trackEls = [];
  const allTiles = [];
  const tileItemMap = new WeakMap();
  const liveVideos = new Map(); // tile -> <video> | <iframe>

  columnItems.forEach((col, c) => {
    const colEl = document.createElement('div');
    colEl.className = 'drift-wall__col';

    const trackEl = document.createElement('div');
    trackEl.className = 'drift-wall__track';

    for (let copyIndex = 0; copyIndex < columnMeta[c].copies; copyIndex++) {
      col.forEach((item, itemIndex) => {
        const tile = document.createElement('div');
        tile.className = 'drift-wall__tile';
        tile.tabIndex = 0;
        tile.setAttribute('role', 'button');
        tile.setAttribute('aria-label', item.title || 'Video tile');
        tile.dataset.tileId = `${c}-${copyIndex}-${itemIndex}`;
        tile.dataset.col = String(c);
        tileItemMap.set(tile, item);

        const inner = document.createElement('span');
        inner.className = 'drift-wall__inner';

        const img = document.createElement('img');
        img.alt = item.title || '';
        img.draggable = false;
        inner.appendChild(img);

        if (item.image) {
          img.src = item.image;
        } else if (item.video) {
          getVideoThumbnail(item.video).then((dataUrl) => {
            if (alive && dataUrl) img.src = dataUrl;
          });
        }

        const overlay = document.createElement('span');
        overlay.className = 'drift-wall__overlay';
        inner.appendChild(overlay);

        const label = document.createElement('span');
        label.className = 'drift-wall__label';
        label.textContent = item.title || '';
        inner.appendChild(label);

        tile.appendChild(inner);

        tile.addEventListener('click', () => {
          if (onSelect) onSelect(item);
        });
        tile.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (onSelect) onSelect(item);
          }
        });

        trackEl.appendChild(tile);
        allTiles.push(tile);
      });
    }

    colEl.appendChild(trackEl);
    plane.appendChild(colEl);
    trackEls.push(trackEl);
  });

  root.appendChild(plane);
  container.appendChild(root);

  const attachVideo = (tile) => {
    if (liveVideos.has(tile)) return;
    const item = tileItemMap.get(tile);
    if (!item?.video && !item?.vimeo) return;

    const inner = tile.querySelector('.drift-wall__inner');
    if (!inner) return;

    const vimeoId = item.vimeo ? getVimeoId(item.vimeo) : null;

    if (vimeoId) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0`;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.setAttribute('frameborder', '0');
      iframe.style.cssText =
        'position:absolute;top:50%;left:50%;width:177.78%;height:177.78%;' +
        'transform:translate(-50%,-50%);border:0;z-index:2;pointer-events:none;' +
        'opacity:0;transition:opacity 0.35s ease;';
      iframe.addEventListener('load', () => {
        iframe.style.opacity = '1';
      }, { once: true });

      inner.appendChild(iframe);
      liveVideos.set(tile, iframe);
      return;
    }

    const vid = document.createElement('video');
    vid.src = encodeURI(item.video);
    vid.muted = true;
    vid.defaultMuted = true;
    vid.loop = true;
    vid.autoplay = true;
    vid.playsInline = true;
    vid.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;' +
      'z-index:2;pointer-events:none;opacity:0;transition:opacity 0.25s ease;';
    vid.addEventListener('playing', () => {
      vid.style.opacity = '1';
    }, { once: true });

    inner.appendChild(vid);
    vid.play().catch(() => {});
    liveVideos.set(tile, vid);
  };

  const detachVideo = (tile) => {
    const media = liveVideos.get(tile);
    if (!media) return;
    if (media.tagName === 'VIDEO') {
      media.pause();
      media.removeAttribute('src');
      media.load();
    } else {
      media.src = 'about:blank';
    }
    media.remove();
    liveVideos.delete(tile);
  };

  const syncAutoplayVideos = () => {
    if (!alive) return;
    const rootRect = root.getBoundingClientRect();
    if (!rootRect.width || !rootRect.height) return;

    const cx = rootRect.left + rootRect.width / 2;
    const cy = rootRect.top + rootRect.height / 2;

    // 1. Remove videos that drifted outside the visible area
    for (const [tile] of liveVideos) {
      if (tile === activeTileEl) continue;
      const r = tile.getBoundingClientRect();
      const out = r.bottom < rootRect.top || r.top > rootRect.bottom || r.right < rootRect.left || r.left > rootRect.right;
      if (out) detachVideo(tile);
    }

    // 2. Always play hovered tile immediately
    if (activeTileEl && !liveVideos.has(activeTileEl)) {
      if (liveVideos.size >= MAX_LIVE_VIDEOS) {
        const firstKey = liveVideos.keys().next().value;
        if (firstKey && firstKey !== activeTileEl) detachVideo(firstKey);
      }
      attachVideo(activeTileEl);
    }

    // 3. Fill remaining slots with visible tiles closest to the center
    if (liveVideos.size < MAX_LIVE_VIDEOS) {
      const candidates = [];
      for (const tile of allTiles) {
        if (liveVideos.has(tile)) continue;
        const r = tile.getBoundingClientRect();
        const visible = r.bottom > rootRect.top + 20 && r.top < rootRect.bottom - 20 && r.right > rootRect.left + 20 && r.left < rootRect.right - 20;
        if (!visible) continue;
        const dist = Math.hypot((r.left + r.right) / 2 - cx, (r.top + r.bottom) / 2 - cy);
        candidates.push({ tile, dist });
      }
      candidates.sort((a, b) => a.dist - b.dist);
      for (const { tile } of candidates) {
        if (liveVideos.size >= MAX_LIVE_VIDEOS) break;
        attachVideo(tile);
      }
    }
  };

  const videoSyncTimer = setInterval(syncAutoplayVideos, 400);
  setTimeout(syncAutoplayVideos, 150);

  const setActiveTile = (tile) => {
    if (activeTileEl === tile) return;
    if (activeTileEl) activeTileEl.classList.remove('is-active');
    activeTileEl = tile;
    if (tile) {
      tile.classList.add('is-active');
      hoveredCol = Number(tile.dataset.col);
      syncAutoplayVideos();
    } else {
      hoveredCol = -1;
    }
  };

  const onPointerMove = (e) => {
    const rect = root.getBoundingClientRect();
    if (parallax > 0 && !reduced) {
      pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
    }
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const tile = hit?.closest?.('[data-tile-id]') || null;
    setActiveTile(tile);
  };

  const onPointerEnter = () => { wallHovered = true; };
  const onPointerLeave = () => {
    wallHovered = false;
    pointer.x = 0;
    pointer.y = 0;
    setActiveTile(null);
  };

  root.addEventListener('pointermove', onPointerMove);
  root.addEventListener('pointerenter', onPointerEnter);
  root.addEventListener('pointerleave', onPointerLeave);

  const animate = (ts) => {
    if (!alive) return;
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, ts - lastTs) / 1000);
    lastTs = ts;

    const maxTilt = parallax * 8;
    const targetX = pointer.x * maxTilt;
    const targetY = -pointer.y * maxTilt;
    const damp = 1 - Math.exp(-dt / 0.12);
    pointerDamped.x += (targetX - pointerDamped.x) * damp;
    pointerDamped.y += (targetY - pointerDamped.y) * damp;

    plane.style.transform =
      `translate(-50%, -50%) scale(1.18) ` +
      `rotateX(${tilt + pointerDamped.y}deg) rotateY(${turn + pointerDamped.x}deg) rotateZ(${roll}deg) ` +
      `translateZ(${-depth}px)`;

    if (!reduced) {
      for (let c = 0; c < trackEls.length; c++) {
        const meta = columnMeta[c];
        const paused = wallHovered && pauseOnHover;
        const factor = paused || hoveredCol === c ? 0 : 1;
        const target = baseVelocities[c] * factor;
        const ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
        velocities[c] += (target - velocities[c]) * ease;

        let next = offsets[c] + velocities[c] * dt;
        next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
        offsets[c] = next;
        trackEls[c].style.transform = `translate3d(0, ${-next}px, 0)`;
      }
    } else {
      for (let c = 0; c < trackEls.length; c++) {
        trackEls[c].style.transform = `translate3d(0, ${-offsets[c]}px, 0)`;
      }
    }

    rafId = requestAnimationFrame(animate);
  };

  rafId = requestAnimationFrame(animate);

  return {
    destroy: () => {
      alive = false;
      clearInterval(videoSyncTimer);
      if (rafId) cancelAnimationFrame(rafId);
      for (const [tile] of liveVideos) detachVideo(tile);
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerenter', onPointerEnter);
      root.removeEventListener('pointerleave', onPointerLeave);
      container.innerHTML = '';
    }
  };
}