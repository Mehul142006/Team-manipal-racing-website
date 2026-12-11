import fs from "node:fs";
import path from "node:path";

const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");
const PHOTO_DIR = path.join(process.cwd(), "public", "photo");
const IMAGE_EXTENSIONS = [".jpeg", ".jpg", ".png", ".webp", ".avif", ".gif"] as const;

export type HomePhotos = {
  teamPhoto: string | null;
  saeEbaja: string | null;
  nationalPodiums: string | null;
};

function resolveBasenameInDir(dir: string, urlPrefix: string, basename: string): string | null {
  try {
    if (!fs.existsSync(dir)) {
      return null;
    }

    const match = fs
      .readdirSync(dir)
      .find((filename) =>
        IMAGE_EXTENSIONS.some(
          (ext) => filename.toLowerCase() === `${basename.toLowerCase()}${ext}`
        )
      );

    if (match) {
      return `${urlPrefix}/${match}`;
    }
  } catch {
    /* ignore */
  }

  return null;
}

function resolveBasename(basename: string): string | null {
  return (
    resolveBasenameInDir(PHOTO_DIR, "/photo", basename) ??
    resolveBasenameInDir(PHOTOS_DIR, "/photos", basename)
  );
}

export function getHomePhotos(): HomePhotos {
  return {
    teamPhoto: resolveBasename("Team_Photo"),
    saeEbaja: resolveBasename("SAE-Ebaja"),
    nationalPodiums: resolveBasename("National_podiums"),
  };
}
