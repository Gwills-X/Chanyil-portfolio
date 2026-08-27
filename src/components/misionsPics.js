import dynamicAssets from "../data/dynamicAssets.json";

// This automatically pulls whatever folders were fetched from Cloudinary
export const slideshowImages = {
  widows: dynamicAssets.widows || [],
  orphanage: dynamicAssets.orphans || [],
  hospital: dynamicAssets.hospitals || [],
  conference: dynamicAssets.conference || [],
  evangelism: dynamicAssets.evangelism || [],
};

export default slideshowImages;
