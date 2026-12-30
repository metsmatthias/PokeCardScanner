import { UserSettings } from "@/types/card";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_KEY = "@poke_scanner_settings";

export const saveSettings = async (settings: UserSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Error saving settings:", error);
  }
};

export const loadSettings = async (): Promise<UserSettings> => {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (raw !== null) {
      const rawData: UserSettings = JSON.parse(raw);
      return rawData;
    } else {
      return { currency: "EUR" }; //standaard EUR
    }
  } catch (error) {
    console.error("Error loading settings:", error);
    return { currency: "EUR" }; //standaard EUR
  }
};
