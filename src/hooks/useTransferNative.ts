import { parseEther } from "viem";
import { useSendTransaction } from "wagmi";

export function useTransferNative() {
  const { mutateAsync, isPending } = useSendTransaction();
  const tranfer = async (to: `0x${string}`, amount: string) => {
    return mutateAsync({
      to,
      value: parseEther(amount),
    });
  };
  return { tranfer, isPending };
}
