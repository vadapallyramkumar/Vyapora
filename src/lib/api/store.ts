import { apiGet } from "./base";
import {
  defaultStoreProfile,
  mergeStoreProfile,
  type StoreProfile,
} from "@/lib/store-profile";

type StoreEnvelope = {
  data?: Partial<StoreProfile>;
};

export async function fetchStoreProfile(): Promise<StoreProfile> {
  const json = await apiGet<StoreEnvelope>("/store");
  if (!json?.data) return defaultStoreProfile;
  return mergeStoreProfile(json.data);
}
