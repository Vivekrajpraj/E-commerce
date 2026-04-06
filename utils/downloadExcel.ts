import { apiBaseUrl } from "@/apis/apis";
import { getItem } from "@/utils/asyncStorage";
import asyncStorageConstants from "@/utils/asyncStorageConstants";
import * as FileSystem from "expo-file-system/legacy"; // ✅ FIXED
import * as Sharing from "expo-sharing";

interface DownloadExcelOptions {
  url: string;
  fileName?: string;
  onSuccess?: (message: string, fileUri: string) => void;
  onError?: (error: string) => void;
  onLoadingChange?: (isLoading: boolean) => void;
}

export const downloadExcel = async ({
  url,
  fileName,
  onSuccess,
  onError,
  onLoadingChange,
}: DownloadExcelOptions) => {
  try {
    onLoadingChange?.(true);

    const fullUrl = url.startsWith("http") ? url : `${apiBaseUrl}${url}`;

    console.log("📥 Downloading Excel from:", fullUrl);

    const token = await getItem(asyncStorageConstants.accessToken);

    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    const generatedFileName = fileName || `Report_${Date.now()}.xlsx`;

    const fileUri = `${FileSystem.documentDirectory}${generatedFileName}`;

    const result = await FileSystem.downloadAsync(fullUrl, fileUri, {
      headers,
    });

    console.log("✅ Download status:", result.status);

    if (result.status !== 200) {
      throw new Error("Download failed");
    }

    const canShare = await Sharing.isAvailableAsync();

    if (canShare) {
      await Sharing.shareAsync(fileUri, {
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        dialogTitle: generatedFileName,
      });
    }

    onLoadingChange?.(false);
    onSuccess?.("Excel downloaded successfully", fileUri);
  } catch (error: any) {
    console.error("❌ Excel download failed:", error);

    onLoadingChange?.(false);
    onError?.(error?.message || "Download failed");
  }
};
