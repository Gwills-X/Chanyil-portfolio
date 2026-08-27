import { exec } from "child_process";
import fs from "fs";
import path from "path";
import process from "process";

export default function handler(req, res) {
  // Simple password check via query parameter
  const key = req.query.key;
  const SECRET_PASSWORD = process.env.TRIGGER_SECRET_KEY || "Ch!";

  if (key !== SECRET_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized: Invalid password" });
  }

  // Clear cache: Delete old dynamicAssets.json if it exists to force a fresh pull
  const jsonPath = path.join(
    process.cwd(),
    "src",
    "data",
    "dynamicAssets.json",
  );
  let cacheCleared = false;

  try {
    if (fs.existsSync(jsonPath)) {
      fs.unlinkSync(jsonPath);
      cacheCleared = true;
    }
  } catch (err) {
    console.warn("Could not clear old asset manifest cache:", err);
  }

  // Run your asset fetching script
  exec("node scripts/fetch-assets.cjs", (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return res.status(500).json({
        success: false,
        cacheCleared,
        error: error.message,
        stderr,
      });
    }

    return res.status(200).json({
      success: true,
      cacheCleared,
      message:
        "Successfully fetched fresh assets from Cloudinary and cleared cache!",
      output: stdout,
    });
  });
}
