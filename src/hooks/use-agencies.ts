import useSWR from "swr";
import { getAllAgencies, CoQuan, TatCaCoQuanResponse } from "@/lib/data/co-quan";

export function useAgencies() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<
    TatCaCoQuanResponse
  >(["co-quan", "all"], () => getAllAgencies(), {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  return {
    agencies: data?.items ?? [],
    total: data?.total ?? 0,
    isLoading,
    isValidating,
    error,
    refresh: mutate,
  } as const;
}
