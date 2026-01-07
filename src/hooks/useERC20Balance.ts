import { useReadContract, useWriteContract } from "wagmi";
import { ERC20_ABI } from "../constants/constants";
import { useFormattedBalance } from "./useFormattedBalance";
import { parseUnits } from "viem";

type Params = {
  tokenAddress: `0x${string}`;
  userAddress?: `0x${string}`;
  enabled?: boolean;
};

export function useERC20Balance({
  tokenAddress,
  userAddress,
  enabled = true,
}: Params) {
  const { data: decimals } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: "decimals",
    query: {
      enabled,
      select: (data) => data as number,
    },
  });
  const { data: symbol } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: "symbol",
    query: {
      enabled,
      select: (data) => data as string,
    },
  });
  const { data: balance } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: userAddress ? [userAddress] : undefined,
    query: {
      enabled: enabled && !!userAddress,
      select: (data) => data as bigint,
    },
  });
  const tokenBalance = useFormattedBalance(balance, decimals);
  const { mutateAsync, isPending, isSuccess, error } = useWriteContract();
  const tranfer = async (receiver: `0x${string}`, amount: string) => {
    if (!decimals) throw new Error("Decimals not loaded");
    const value = parseUnits(amount, decimals);
    return mutateAsync({
      address: tokenAddress,
      abi: ERC20_ABI,
      functionName: "transfer",
      args: [receiver, value],
    });
  };
  return {
    balance,
    tokenBalance,
    decimals,
    symbol,
    tranfer,
    isPending,
    isSuccess,
    error,
  };
}
