import { cache } from "react";
import apiFetch from "@/lib/api";

export type InfoValue = {
  value: string | null;
  image: string | null;
  url: string | null;
};

// Deduplicated per request: many getValue() calls = one API call
const getInfo = cache(async (): Promise<any[]> => {
  const { data } = await apiFetch(`info`);
  return data?.data ?? [];
});

export async function getValue(key: string): Promise<InfoValue | null> {
  const items = await getInfo();
  const found = items.find((item) => item.key === key);

  if (found?.value || found?.image || found?.url) {
    return {
      value: found.value ?? null,
      image: found.image ?? null,
      url: found.url ?? null,
    };
  }
  return null;
}