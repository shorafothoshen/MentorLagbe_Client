const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function getImgBBImageUrl(payload: unknown) {
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("data" in payload)
  ) {
    return undefined;
  }

  const data = payload.data;
  if (typeof data !== "object" || data === null || !("url" in data)) {
    return undefined;
  }

  return typeof data.url === "string" ? data.url : undefined;
}

export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Avatar uploads are not configured on the server." },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { error: "Upload a valid image file." },
      { status: 400 },
    );
  }

  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) {
    return Response.json(
      { error: "Choose an image file to upload." },
      { status: 400 },
    );
  }

  if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
    return Response.json(
      { error: "Use a JPEG, PNG, or WebP image." },
      { status: 415 },
    );
  }

  if (image.size > MAX_IMAGE_SIZE_BYTES) {
    return Response.json(
      { error: "The image must be 5 MB or smaller." },
      { status: 413 },
    );
  }

  const uploadData = new FormData();
  uploadData.set("image", image, image.name);

  let uploadResponse: Response;
  try {
    uploadResponse = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: uploadData,
      },
    );
  } catch (error) {
    console.error("Could not reach ImgBB for avatar upload.", error);
    return Response.json(
      { error: "The image upload service is unavailable. Try again." },
      { status: 502 },
    );
  }

  if (!uploadResponse.ok) {
    console.error("ImgBB rejected avatar upload.", uploadResponse.status);
    return Response.json(
      { error: "The image could not be uploaded. Try another image." },
      { status: 502 },
    );
  }

  let result: unknown;
  try {
    result = await uploadResponse.json();
  } catch (error) {
    console.error("ImgBB returned an invalid avatar upload response.", error);
    return Response.json(
      { error: "The image upload service returned an invalid response." },
      { status: 502 },
    );
  }

  const imageUrl = getImgBBImageUrl(result);
  if (!imageUrl) {
    return Response.json(
      { error: "The image upload service did not return an image URL." },
      { status: 502 },
    );
  }

  return Response.json({ url: imageUrl });
}
