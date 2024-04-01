// @ts-ignore
import { Mp3Encoder } from "lamejs";
const convertToMP3 = async (blob: Blob): Promise<Blob> => {
  // Convert blob to ArrayBuffer
  const arrayBuffer = await blob.arrayBuffer();

  // Create a new instance of lamejs's Mp3Encoder
  const mp3Encoder = new Mp3Encoder(1, 44100, 128); // Mono, 44.1 kHz sample rate, 128 kbps bitrate

  // Convert ArrayBuffer to PCM samples (Int16Array)
  const pcmSamples = new Int16Array(arrayBuffer);

  // Encode PCM samples to MP3
  const mp3Buffer = mp3Encoder.encodeBuffer(pcmSamples);

  // Flush remaining MP3 frames
  const finalMp3Buffer = mp3Encoder.flush();

  // Concatenate buffers
  const concatenatedBuffer = new Uint8Array(
    mp3Buffer.length + finalMp3Buffer.length,
  );
  concatenatedBuffer.set(mp3Buffer, 0);
  concatenatedBuffer.set(finalMp3Buffer, mp3Buffer.length);

  // Convert concatenated buffer to Blob
  const mp3Blob = new Blob([concatenatedBuffer], { type: "audio/mp3" });

  return mp3Blob;
};

export default convertToMP3;
