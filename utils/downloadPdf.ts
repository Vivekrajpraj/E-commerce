import { apiClient } from "@/apis/api-client";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

interface DownloadPdfOptions {
  url: string;
  fileName?: string;
  onSuccess?: (message: string, fileUri: string) => void;
  onError?: (error: string) => void;
  onLoadingChange?: (isLoading: boolean) => void;
  showToast?: (type: string, message: string) => void;
}

export const downloadPdf = async ({
  url,
  fileName,
  onSuccess,
  onError,
  onLoadingChange,
  showToast,
}: DownloadPdfOptions) => {
  try {
    onLoadingChange?.(true);

    // Step 1: Fetch PDF as ArrayBuffer
    console.log("📥 Starting PDF download from:", url);

    const response = await apiClient.get(url, {
      responseType: "arraybuffer",
    });

    const arrayBuffer = response.data;
    onLoadingChange?.(false);

    // Validate response
    if (!arrayBuffer || arrayBuffer.byteLength === 0) {
      throw new Error("No data received from server");
    }

    // Step 2: Create filename
    const generatedFileName = fileName || `Report_${new Date().getTime()}.pdf`;
    const documentDirectory = FileSystem.documentDirectory;

    if (!documentDirectory) {
      throw new Error("Document directory not available");
    }

    const fileUri = `${documentDirectory}${generatedFileName}`;
    console.log("💾 Saving to path:", fileUri);

    // Step 3: Convert ArrayBuffer to base64
    const bytes = new Uint8Array(arrayBuffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64Data = btoa(binary);

    // Step 4: Write file using expo-file-system
    const FileSystemLegacy = require("expo-file-system/legacy");
    await FileSystemLegacy.writeAsStringAsync(fileUri, base64Data, {
      encoding: FileSystemLegacy.EncodingType.Base64,
    });

    console.log("✅ File saved successfully");

    // Step 5: Share/Open the file
    console.log("📂 Opening PDF with file URI:", fileUri);
    await Sharing.shareAsync(fileUri, {
      mimeType: "application/pdf",
      dialogTitle: generatedFileName,
    });

    const successMsg = `PDF downloaded: ${generatedFileName}`;
    onSuccess?.(successMsg, fileUri);
    showToast?.("success", successMsg);
  } catch (error: any) {
    console.error("❌ PDF download error:", error);
    console.error("❌ Error details:", {
      message: error?.message,
      code: error?.code,
      response: error?.response?.status,
    });

    const errorMsg =
      error?.response?.data?.message ||
      error?.message ||
      "Failed to download PDF file";

    onLoadingChange?.(false);
    onError?.(errorMsg);
    showToast?.("error", errorMsg);
  }
};
