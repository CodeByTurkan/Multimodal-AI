import OpenAI from "openai";

const client = new OpenAI();
import { writeFileSync, createReadStream } from "fs";
import { buffer } from "stream/consumers";

async function createTranscription() {
  const response = await client.audio.transcriptions.create({
    file: createReadStream("Nazim_Hikmət_street.m4a"),
    model: "whisper-1",
    language: "en",
  });
  console.log(response);
}

// createTranscription()
async function createTranslate() {
  const response = await client.audio.translations.create({
    file: createReadStream("German.m4a"),
    model: "whisper-1",
  });
  console.log(response);
}
// createTranslate();

async function textToSpeech() {
  const sample =
    "So, so, so. Have a nice day, folks. Everything's alright, anyway. Hello, I'm Qualibop, and you are... ...nice to meet you.";
  const response = await client.audio.speech.create({
    input: sample,
    model: "tts-1",
    voice: "ash",
    response_format: "mp3",
  });
    const buffer = Buffer.from(await response.arrayBuffer());
    writeFileSync( 'german.mp3',buffer)
}

textToSpeech()