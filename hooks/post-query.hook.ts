import { useState } from "react";
import apiClient from "../apis/api-client";
import logger from "../utils/logger";

const usePostQuery = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();
  const [error, setError] = useState();

  const postQuery = async (params: any) => {
    const {
      url,
      onSuccess = () => {
        logger.log("onSuccess function");
      },
      onFail = () => {
        logger.log("onFail function");
      },
      postData,
      headers: headersfromParams,
    } = params;

    setLoading(true);

    let headers;
    if (postData instanceof FormData) {
      // Ensure multipart header so server receives files correctly; allow override via params
      headers = headersfromParams || { "Content-Type": "multipart/form-data" };
    } else {
      headers = headersfromParams || {
        "Content-Type": "application/json",
      };
    }

    try {
      const { data: apiData = {} } = await apiClient.post(url, postData, {
        headers,
      });
      setData(apiData);
      await onSuccess(apiData);
      logger.log(apiData, "postQuery-success");
    } catch (err: any) {
      const respData = err?.response?.data || err?.message || err;
      try {
        onFail(respData);
      } catch (e) {
        logger.log("onFail threw", e);
      }
      logger.log(err, "postQuery-fail");
      logger.log(err.message, "postQuery-fail");
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    postQuery,
    loading,
    setLoading,
    data,
    setData,
    error,
    setError,
  };
};

export default usePostQuery;
