import { useState } from "react";
import apiClient from "../apis/api-client";
import logger from "../utils/logger";

const useDeleteQuery = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();
  const [error, setError] = useState();

  const deleteQuery = async (params: any) => {
    const {
      url,
      onSuccess = () => {
        logger.log("onSuccess function");
      },
      onFail = () => {
        logger.log("onFail function");
      },
    } = params;
    setLoading(true);

    try {
      const { data: apiData = {} } = await apiClient.delete(url);
      setData(apiData);
      await onSuccess(apiData);
      logger.log(apiData, "deleteQuery-success");
    } catch (err: any) {
      const respData = err?.response?.data || err?.message || err;
      try {
        onFail(respData);
      } catch (e) {
        logger.log("onFail threw", e);
      }
      logger.log(err, "deleteQuery-fail");
      logger.log(err.message, "deleteQuery-fail");
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteQuery,
    loading,
    setLoading,
    data,
    setData,
    error,
    setError,
  };
};

export default useDeleteQuery;
