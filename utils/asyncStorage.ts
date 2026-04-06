import AsyncStorage from "@react-native-async-storage/async-storage";
import asyncStorageConstants from "./asyncStorageConstants";
import logger from "./logger";

const setItem = async (key: any, value: any) => {
  logger.log(key, value, "key-value-chat");
  try {
    const response = await AsyncStorage.setItem(key, value);
    return response;
  } catch (error: any) {
    logger.log(error, "error-setItem");
    return null;
  }
};

const getItem = async (key: any) => {
  try {
    const response = await AsyncStorage.getItem(key);
    return response;
  } catch (error: any) {
    logger.log(error, "error-getItem");
    return null;
  }
};

const removeItem = async (key: any) => {
  try {
    const response = await AsyncStorage.removeItem(key);
    return response;
  } catch (error: any) {
    logger.log(error, "error-removeItem");
    return null;
  }
};

const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
    await AsyncStorage.setItem(asyncStorageConstants.firstOpened, "true");
  } catch (error: any) {
    logger.log(error, "error-clear-local-storage");
  }
};

export { clearStorage, getItem, removeItem, setItem };
