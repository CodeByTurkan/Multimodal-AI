import OpenAI from "openai";

const client = new OpenAI();
import { writeFileSync } from "fs";
import { buffer } from "stream/consumers";

async function generateImage() {
  const response = await client.images.generate({
    model: "dall-e-2",
    prompt: "A beautiful sunset over a calm ocean",
    size: "1024x1024",
    n: 1,
  });
  console.log(response.data?.[0].url);
}
generateImage();

async function generateLocalImage() {
  const response = await client.images.generate({
    model: "dall-e-2",
    prompt: "A beautiful sunset over a calm ocean",
    size: "1024x1024",
    n: 1,
    response_format: 'b64_json'
  });
  const rawImage = response.data?.[0].b64_json
  if (rawImage) {
    writeFileSync('sunset.png', Buffer.from(rawImage, "base64"))
  }
}

generateLocalImage();