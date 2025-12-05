export default async function submitToCloudFunction(data) {
  let formData;
  if (data instanceof FormData) {
    formData = data;
  } else {
    formData = new FormData();
    for (const key in data) {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    }
  }
  try {
    const response = await fetch(
      "https://band-ai-74650041320.europe-west1.run.app/",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Cloud Function returned an error");
    }

    const result = await response.json();
    return result;
  } catch (err) {
    console.error("Error sending to Cloud Function:", err);
    throw err;
  }
}