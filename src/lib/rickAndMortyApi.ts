import api from "@/api/api";
import type { CharacterT, ResultCharactersT } from "@/types";

type CharacterQueryParams = {
  page: number;
  status?: string;
  gender?: string;
  name?: string;
};

export async function fetchCharacters({
  page,
  status,
  gender,
  name,
}: CharacterQueryParams): Promise<ResultCharactersT | null> {
  try {
    const response = await api.get<ResultCharactersT>("/character", {
      params: {
        page,
        ...(status ? { status } : {}),
        ...(gender ? { gender } : {}),
        ...(name ? { name } : {}),
      },
    });

    return response.data;
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "response" in error &&
      typeof (error as any).response === "object" &&
      (error as any).response?.status === 404
    ) {
      return null;
    }

    throw error;
  }
}

export async function fetchCharacter(id: string): Promise<CharacterT> {
  const response = await api.get<CharacterT>(`/character/${id}`);
  return response.data;
}
export { api };

