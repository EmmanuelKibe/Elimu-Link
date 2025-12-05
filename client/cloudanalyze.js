const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-2.0-pro" });
const Busboy = require("busboy");
const { Storage } = require("@google-cloud/storage");
const storage = new Storage();
const bucket = storage.bucket("your-bucket-name");

exports.uploadAndAnalyze = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const busboy = new Busboy({ headers: req.headers });
  const fields = {};
  const uploads = {};

  const fileWrites = [];

  busboy.on("file", (fieldName, file, filename, encoding, mimeType) => {
    const filePath = `uploads/${Date.now()}-${filename}`;
    const uploadTo = bucket.file(filePath);

    const writeStream = uploadTo.createWriteStream({
      metadata: { contentType: mimeType },
    });

    file.pipe(writeStream);

    fileWrites.push(
      new Promise((resolve, reject) => {
        writeStream.on("finish", () => {
          uploads[fieldName] = `gs://${bucket.name}/${filePath}`;
          resolve();
        });
        writeStream.on("error", reject);
      })
    );
  });

  busboy.on("field", (fieldName, value) => {
    fields[fieldName] = value;
  });

  busboy.on("finish", async () => {
    await Promise.all(fileWrites);

    // ------------------------------------
    // 🧠 Your AI or rule-based analysis HERE
    // ------------------------------------
    const result = {
      financialRealityScore: 8.4,
      recommendedBand: "Band 2",
      flaggedForAppeal: false,
      confidence: 0.91,
      findings: [
        "AI analyzed income documents",
        "Low household income detected",
        "Documents consistent with Band 2 eligibility",
      ],
      uploadedFiles: uploads,
      receivedData: fields,
    };

    return res.status(200).json(result);
  });

  req.pipe(busboy);
};


const aiResponse = await model.generateContent(`
  Analyze financial hardship:
  Income: ${fields.monthlyIncome}
  Dependents: ${fields.numDependents}
  Documents: ${JSON.stringify(uploads)}
`);


// Convert your payload to a readable structured message for Gemini
const prompt = `
You are an AI system that determines a student's financial hardship band.

Analyze the following data and compute:

- financialRealityScore (0–10)
- recommendedBand (Band 1–5)
- flaggedForAppeal (true/false)
- detailed findings (bullet points)
- overall confidence (0–1)

STUDENT DATA:
${JSON.stringify(fields, null, 2)}

UPLOADED DOCUMENTS (Cloud Storage URLs):
${JSON.stringify(uploads, null, 2)}

Consider the income, dependents, employment, vulnerability indicators, and document evidence.
Return JSON only. No explanation.
`;

// Call Gemini
const aiResponse = await model.generateContent(prompt);

// Extract JSON from Gemini's generated text
let parsed;
try {
  parsed = JSON.parse(aiResponse.response.text());
} catch (err) {
  console.error("Could not parse Gemini output:", err);
  parsed = {
    error: true,
    message: "Model output could not be parsed",
    raw_output: aiResponse.response.text(),
  };
}
