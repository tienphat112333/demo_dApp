import { parseEther } from "viem";
import { useSendTransaction } from "wagmi";

export function useTransferNative() {
  const { sendTransaction, isPending } = useSendTransaction();
  const tranfer = async (to: `0x${string}`, amount: string) => {
    return sendTransaction({
      to,
      value: parseEther(amount),
    });
  };
  return { tranfer, isPending };
}
