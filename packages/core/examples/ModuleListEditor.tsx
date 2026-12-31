import { useState } from "react";
import type { ContentModule } from "@dem-ui/core";
import { ModuleListEditor } from "@dem-ui/core/content/editors";

export function PostEditor({ initial, upload }: { initial: ContentModule[]; upload: (file: File) => Promise<string> }) {
  const [modules, setModules] = useState(initial);
  return <ModuleListEditor modules={modules} onChange={setModules} uploadImage={upload} imageOptimization={{ compressImage: true, convertToWebp: true }} />;
}
