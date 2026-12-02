// Re-encodes the source into web-sized mp4s in public/: 1080p (desktop) and 720p (mobile) + poster.
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
const src = '../Digisrupt 3.mp4'
const run = (a) => execFileSync(ffmpeg, ['-y', '-i', src, ...a], { stdio: 'inherit' })
const enc = (w, crf, out) => run(['-vf', `scale=${w}:-2:flags=lanczos`, '-c:v', 'libx264', '-profile:v', 'high', '-crf', String(crf), '-preset', 'slower', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', out])
enc(1920, 21, 'public/hero-1080.mp4')
enc(1280, 24, 'public/hero-720.mp4')
run(['-ss', '1', '-vframes', '1', '-update', '1', '-q:v', '2', '-vf', 'scale=1920:-2', 'public/poster.jpg'])
