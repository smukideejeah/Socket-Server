import { spawn } from 'child_process';
import { tmpdir } from 'os';
import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';

export default async function(gifBuffer: Buffer): Promise<Buffer> {
  const inputPath = path.join(tmpdir(), `${randomUUID()}.gif`);
  const outputPath = path.join(tmpdir(), `${randomUUID()}.mp4`);
     console.log("Converting GIF to MP4...");
  await fs.writeFile(inputPath, gifBuffer);

  return new Promise((resolve, reject) => {
    const ffmpeg = spawn('ffmpeg', [
      '-i', inputPath,
      '-movflags', 'faststart',
      '-pix_fmt', 'yuv420p',
      '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
      outputPath,
    ]);

    ffmpeg.on('close', async (code) => {
      if (code === 0) {
        try {
          const result = await fs.readFile(outputPath);
          await fs.unlink(inputPath);
          await fs.unlink(outputPath);
            console.log("Conversion complete.");
          resolve(result);
        } catch (err) {
          reject(err);
        }
      } else {
        reject(new Error(`FFmpeg exited with code ${code}`));
      }
    });
  });
}