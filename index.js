import { neonCursor } from 'https://unpkg.com/threejs-toys@0.0.2/build/threejs-toys.module.cdn.min.js';
import { ICONS } from './image/icons.js';

/* ─── Inject the icon set into each social button ───────────────────────────── */
document.querySelectorAll('.social-btn').forEach((btn) => {
	const key = btn.dataset.key;
	const slot = btn.querySelector('.icon-slot');
	if (slot && ICONS[key]) slot.innerHTML = ICONS[key];
});

/* ─── Neon cursor trail (3D, works as a touch-following comet on mobile too) ── */
const isTouch = matchMedia('(hover: none)').matches;

neonCursor({
	el: document.getElementById('app'),
	shaderPoints: 16,
	curvePoints: 80,
	curveLerp: 0.5,
	radius1: isTouch ? 2 : 2.4,
	radius2: isTouch ? 9 : 11,
	velocityTreshold: 10,
	sleepRadiusX: 100,
	sleepRadiusY: 100,
	sleepTimeCoefX: 0.0025,
	sleepTimeCoefY: 0.0025,
});

/* Push the threejs canvas BEHIND the card but above the bg-canvas. The card
   itself sits in front (z-index 20+) so the trail naturally tucks behind it —
   but its glow can still bloom through the glass at full brightness, which is
   what was washing out the text. Two fixes: lower overall trail opacity, and
   fade it out further while the pointer is actually over the card area so it
   never competes with the copy. */
requestAnimationFrame(() => {
	const app = document.getElementById('app');
	const threeCanvas = [...app.querySelectorAll('canvas')].find(
		(c) => c.id !== 'bg-canvas'
	);
	if (threeCanvas) {
		threeCanvas.style.position = 'fixed';
		threeCanvas.style.inset = '0';
		threeCanvas.style.zIndex = '1';
		threeCanvas.style.pointerEvents = 'none';
		threeCanvas.style.opacity = '0.55';
		threeCanvas.style.transition = 'opacity 0.25s ease';

		const card = document.getElementById('card');
		if (card) {
			const updateTrailOpacity = (e) => {
				const r = card.getBoundingClientRect();
				const overCard =
					e.clientX >= r.left && e.clientX <= r.right &&
					e.clientY >= r.top && e.clientY <= r.bottom;
				threeCanvas.style.opacity = overCard ? '0.16' : '0.55';
			};
			window.addEventListener('pointermove', updateTrailOpacity);
		}
	}
});

/* On touch devices the trail needs a pointer position to chase, since there's
   no hover. Feed it the active touch point as a synthetic pointermove so the
   comet follows the finger while dragging across the screen. */
if (isTouch) {
	window.addEventListener(
		'touchmove',
		(e) => {
			const t = e.touches[0];
			if (!t) return;
			window.dispatchEvent(
				new PointerEvent('pointermove', {
					clientX: t.clientX,
					clientY: t.clientY,
				})
			);
		},
		{ passive: true }
	);
}

/* ─── 3D tilt: card leans toward the pointer (desktop) or device tilt (mobile) ─ */
(function initTilt() {
	const card = document.getElementById('card');
	const stage = document.querySelector('.stage');
	if (!card) return;

	const MAX_DEG = 7;
	let rafId = null;
	let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;

	function setGlowPosition(xPct, yPct) {
		card.style.setProperty('--mx', `${xPct}%`);
		card.style.setProperty('--my', `${yPct}%`);
	}

	function loop() {
		curRX += (targetRX - curRX) * 0.12;
		curRY += (targetRY - curRY) * 0.12;
		card.style.setProperty('--rx', `${curRX.toFixed(2)}deg`);
		card.style.setProperty('--ry', `${curRY.toFixed(2)}deg`);
		if (Math.abs(targetRX - curRX) > 0.01 || Math.abs(targetRY - curRY) > 0.01) {
			rafId = requestAnimationFrame(loop);
		} else {
			rafId = null;
		}
	}

	function kick() {
		if (!rafId) rafId = requestAnimationFrame(loop);
	}

	if (!isTouch) {
		stage.addEventListener('pointermove', (e) => {
			const r = card.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width;
			const py = (e.clientY - r.top) / r.height;
			targetRY = (px - 0.5) * MAX_DEG * 2;
			targetRX = -(py - 0.5) * MAX_DEG * 2;
			setGlowPosition(px * 100, py * 100);
			kick();
		});

		stage.addEventListener('pointerleave', () => {
			targetRX = 0;
			targetRY = 0;
			setGlowPosition(50, 50);
			kick();
		});
	} else {
		/* Mobile: use the gyroscope so the card visibly tilts as you move the
		   phone — same signature effect, translated to a touch device. */
		let permissionGranted = false;

		function handleOrientation(e) {
			const beta = e.beta ?? 0; // front-back tilt
			const gamma = e.gamma ?? 0; // left-right tilt
			targetRX = Math.max(-MAX_DEG, Math.min(MAX_DEG, (beta - 35) * 0.25));
			targetRY = Math.max(-MAX_DEG, Math.min(MAX_DEG, gamma * 0.3));
			setGlowPosition(50 + targetRY * 3, 50 + targetRX * 3);
			kick();
		}

		function enableGyro() {
			if (permissionGranted) return;
			permissionGranted = true;
			window.addEventListener('deviceorientation', handleOrientation);
		}

		if (
			typeof DeviceOrientationEvent !== 'undefined' &&
			typeof DeviceOrientationEvent.requestPermission === 'function'
		) {
			/* iOS Safari requires an explicit user gesture to grant motion access */
			window.addEventListener(
				'touchstart',
				function requestOnce() {
					DeviceOrientationEvent.requestPermission()
						.then((state) => {
							if (state === 'granted') enableGyro();
						})
						.catch(() => { });
					window.removeEventListener('touchstart', requestOnce);
				},
				{ once: true }
			);
		} else {
			enableGyro();
		}

		/* Fallback / extra interaction: a soft touch-drag tilt on the card itself */
		card.addEventListener('touchmove', (e) => {
			const t = e.touches[0];
			if (!t) return;
			const r = card.getBoundingClientRect();
			const px = (t.clientX - r.left) / r.width;
			const py = (t.clientY - r.top) / r.height;
			setGlowPosition(px * 100, py * 100);
		}, { passive: true });
	}
})();

/* ─── Live clock in the status row ───────────────────────────────────────────── */
(function initClock() {
	const el = document.getElementById('clock');
	if (!el) return;
	function tick() {
		const now = new Date();
		const hh = String(now.getHours()).padStart(2, '0');
		const mm = String(now.getMinutes()).padStart(2, '0');
		el.textContent = `${hh}:${mm}`;
	}
	tick();
	setInterval(tick, 1000 * 15);
})();

/* ─── Floating particle background ─────────────────────────────────────────── */
(function initParticles() {
	const canvas = document.getElementById('bg-canvas');
	const ctx = canvas.getContext('2d');
	let W, H;
	const COLORS = ['#a78bfa', '#38bdf8', '#f472b6', '#818cf8', '#34d399'];
	let particles = [];

	function resize() {
		W = canvas.width = canvas.offsetWidth;
		H = canvas.height = canvas.offsetHeight;
	}

	function createParticles() {
		const count = window.innerWidth < 480 ? 40 : 70;
		particles = Array.from({ length: count }, () => ({
			x: Math.random() * W,
			y: Math.random() * H,
			r: Math.random() * 1.6 + 0.2,
			vx: (Math.random() - 0.5) * 0.28,
			vy: (Math.random() - 0.5) * 0.28,
			alpha: Math.random() * 0.55 + 0.08,
			color: COLORS[Math.floor(Math.random() * COLORS.length)],
		}));
	}

	function draw() {
		ctx.clearRect(0, 0, W, H);
		for (const p of particles) {
			p.x += p.vx;
			p.y += p.vy;
			if (p.x < 0) p.x = W;
			if (p.x > W) p.x = 0;
			if (p.y < 0) p.y = H;
			if (p.y > H) p.y = 0;

			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, '0');
			ctx.fill();
		}
		requestAnimationFrame(draw);
	}

	resize();
	createParticles();
	draw();
	window.addEventListener('resize', () => {
		resize();
		createParticles();
	});
})();

/* ─── Enhanced click / tap sparks ────────────────────────────────────────────── */
(function initSparks() {
	const COLORS = ['#a78bfa', '#38bdf8', '#f472b6', '#fb923c', '#4ade80', '#facc15'];

	function burst(x, y) {
		const count = 16;
		for (let i = 0; i < count; i++) {
			const spark = document.createElement('div');
			spark.className = 'spark';

			const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
			const dist = 36 + Math.random() * 60;
			const size = 3 + Math.random() * 4.5;
			const color = COLORS[i % COLORS.length];
			const dur = (0.45 + Math.random() * 0.35).toFixed(2);

			spark.style.cssText = [
				`left:${x}px`,
				`top:${y}px`,
				`width:${size}px`,
				`height:${size}px`,
				`background:${color}`,
				`box-shadow:0 0 8px 2px ${color}`,
				`--dx:${(Math.cos(angle) * dist).toFixed(1)}px`,
				`--dy:${(Math.sin(angle) * dist).toFixed(1)}px`,
				`animation-duration:${dur}s`,
			].join(';');

			document.body.appendChild(spark);
			spark.addEventListener('animationend', () => spark.remove(), { once: true });
		}
	}

	document.body.addEventListener('click', (e) => burst(e.clientX, e.clientY));
})();