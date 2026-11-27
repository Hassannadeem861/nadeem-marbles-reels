import ffmpegPath from "ffmpeg-static";
import ffprobeStatic from "ffprobe-static";
import { spawn } from "node:child_process";

export const ffmpeg = ffmpegPath;
export const ffprobe = ffprobeStatic.path;

export function run(bin, args, { capture = false } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (code) => (code === 0 ? resolve(capture ? out + err : out) : reject(new Error(`${bin} exited ${code}\n${err.slice(-2000)}`))));
  });
}
