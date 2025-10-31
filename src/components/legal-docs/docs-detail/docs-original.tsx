"use client";

import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { useTheme } from "next-themes";

interface DocsOriginalProps {
  fileUrl: string;
}

export default function DocsOriginal({ fileUrl }: DocsOriginalProps) {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  const {theme} = useTheme();
  return (
    <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
      <Viewer
        fileUrl={fileUrl}
        plugins={[
          // Register plugins
          defaultLayoutPluginInstance,
        ]}
        theme={theme}
      />
    </Worker>
  );
}