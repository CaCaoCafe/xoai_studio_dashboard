import useSWR from "swr";
import { getAllTacNhan, TacNhanListResponse } from "@/lib/data/tac-nhan";

export function useTacnhan() {
  const { data, error, isLoading, isValidating, mutate } =
    useSWR<TacNhanListResponse>(["tac-nhan", "all"], () => getAllTacNhan(), {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    });

  return {
    tacnhans: data?.items ?? [],
    total: data?.total ?? 0,
    isLoading,
    isValidating,
    error,
    refresh: mutate,
  } as const;
}
