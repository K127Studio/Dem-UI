import { useState } from "react";
import { ImageDropzone } from "@dem-ui/core";

// `upload` stores the file and resolves to its URL: the storage is the project's.
export function CoverField({ upload }: { upload: (file: File) => Promise<string> }) {
  const [url, setUrl] = useState<string | null>(null);
  return <ImageDropzone label="Cover" value={url} onChange={setUrl} onUpload={upload} compressImage convertToWebp maxWidthOrHeight={1600} />;
}
