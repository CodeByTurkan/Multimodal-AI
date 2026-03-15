import OpenAI from "openai";

const client = new OpenAI();
import { writeFileSync, createReadStream } from "fs";

async function generateImage() {
  const response = await client.images.generate({
    model: "dall-e-2",
    prompt: "A beautiful sunset over a calm ocean",
    size: "1024x1024",
    n: 1,
  });
  console.log(response.data?.[0].url);
}
// generateImage();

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

// generateLocalImage();         

async function generateImageVariation() {
  const response = await client.images.createVariation({
    image: createReadStream("sunset.png"),
    model: "dall-e-2",
    response_format: "b64_json",
    n: 1,
  });
   const rawImage = response.data?.[0].b64_json
  if (rawImage) {
    writeFileSync('sunsetVariation.png', Buffer.from(rawImage, "base64"))
  }
}

// Ensure sunset.png exists first: uncomment and run generateLocalImage() once
// generateLocalImage().then(() => generateImageVariation());
// generateImageVariation().catch(console.error);

async function editImage() {
  const response = await client.images.edit({
    image: createReadStream('city.png'),
    mask: createReadStream("cityMask.png"),
    prompt: 'add thunderstorm to the city',
    model:'dall-e-2',
    response_format:'b64_json'
  })
   const rawImage = response.data?.[0].b64_json;
   if (rawImage) {
     writeFileSync("cityEdited.png", Buffer.from(rawImage, "base64"));
   }

}
editImage()