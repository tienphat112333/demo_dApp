import { formatUnits } from "viem";

export function useFormattedBalance(value?: bigint, decimals: number = 18) {
  return value && decimals !== undefined ? formatUnits(value, decimals) : "0";
}
