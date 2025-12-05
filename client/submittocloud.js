async function submitToCloudFunction(formDataObject) {
  const formData = new FormData();

  // Append all key/value fields
  for (const key in formDataObject) {
    if (formDataObject[key] !== null) {
      formData.append(key, formDataObject[key]);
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
