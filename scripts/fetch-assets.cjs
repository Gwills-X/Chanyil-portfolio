const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env.local") });

cloudinary.config({
  cloud_name: process.env.VITE_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function generateAssetManifest() {
  try {
    const folders = [
      "widows",
      "orphans",
      "hospitals",
      "conference",
      "evangelism",
    ];
    const manifest = {};

    for (const folder of folders) {
      const result = await cloudinary.search
        .expression(`folder=chayil-2026/${folder}/*`)
        .sort_by("created_at", "desc")
        .max_results(30)
        .execute();

      manifest[folder] = result.resources.map((file) => file.secure_url);
    }

    const outputDir = path.join(__dirname, "../src/data");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(
      path.join(outputDir, "dynamicAssets.json"),
      JSON.stringify(manifest, null, 2),
    );

    console.log(
      "Successfully generated dynamic asset manifest from Cloudinary folders!",
    );
  } catch (error) {
    console.error("Error fetching assets from Cloudinary:", error);
    process.exit(1);
  }
}

generateAssetManifest();
