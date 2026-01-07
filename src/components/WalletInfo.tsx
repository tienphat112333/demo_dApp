import { useBalance } from "wagmi";
import { useWallet } from "../hooks/useWallet";
import { bscTestnet } from "viem/chains";
import { isAddress } from "viem";
import { LINK_ADDRESS } from "../constants/constants";
import { useFormattedBalance } from "../hooks/useFormattedBalance";
import { useERC20Balance } from "../hooks/useERC20Balance";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState } from "react";
import { useTransferNative } from "../hooks/useTransferNative";
import { toast } from "react-toastify";
const WalletInfo = () => {
  const { address, isConnected } = useWallet();
  const [receiverBNB, setReceiverBNB] = useState("");
  const [receiverERC20, setReceiverERC20] = useState("");
  const { tranfer: tranferNative, isPending: isPendingNative } =
    useTransferNative();
  const { data: nativeBalance } = useBalance({
    address,
    chainId: bscTestnet.id,
  });
  const {
    symbol,
    tokenBalance,
    tranfer: tranferERC20,
    isPending: isPendingERC20,
  } = useERC20Balance({
    tokenAddress: LINK_ADDRESS,
    userAddress: address,
    enabled: isConnected,
  });
  const bnbBalance = useFormattedBalance(
    nativeBalance?.value,
    nativeBalance?.decimals,
  );

  const handleTranferBNB = async () => {
    if (!isAddress(receiverBNB)) {
      toast.error("Invalid reciver address!");
      return;
    }
    try {
      const hash = await tranferNative(receiverBNB, "0.00000000001");
      console.log("tranfer success!", hash);
    } catch (error) {
      console.error("Tx fail", error);
    }
  };
  const handleTranferERC20 = async () => {
    if (!isAddress(receiverERC20)) {
      toast.error("Invalid receiver address!");
      return;
    }
    toast.promise(tranferERC20(receiverERC20, "1"), {
      pending: "Sending token...",
      success: "Tranfer success",
      error: "Tranfer fail",
    });
    try {
      await tranferERC20(receiverERC20, "1");
    } catch (error) {
      console.error("loi transfer ERC20", error);
    }
  };
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-10 overflow-x-hidden">
      <h1 className="text-xl font-bold">My First dApp</h1>
      <div className="my-2 flex h-full flex-col items-center justify-center gap-10 md:flex-row md:gap-20">
        <div className="flex flex-col items-center justify-center gap-4">
          <ConnectButton showBalance={false} />
          {isConnected && (
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="text-xl font-medium">Wallet Info</p>
              <p>
                Token Balance:
                <strong className="ml-2">
                  {tokenBalance} {symbol}
                </strong>
              </p>
              <p>
                Native Balance:
                <strong className="ml-2">
                  {bnbBalance} {nativeBalance?.symbol}
                </strong>
              </p>
            </div>
          )}
        </div>
        {isConnected && (
          <div className="my-2 flex flex-col items-center justify-center gap-4">
            <p className="text-xl font-medium">Tranfer</p>
            <div className="flex items-center justify-center gap-4">
              <input
                placeholder="Receiver address"
                value={receiverBNB}
                onChange={(e) => setReceiverBNB(e.target.value)}
                className="h-8 rounded-lg border bg-gray-100 px-2 py-2"
              />
              <button
                className="h-8 w-28 cursor-pointer rounded-2xl bg-sky-200"
                onClick={handleTranferBNB}
                disabled={isPendingNative}
              >
                {isPendingNative ? "Loading..." : "Transfer tBNB"}
              </button>
            </div>
            <div className="flex items-center justify-center gap-4">
              <input
                placeholder="Receiver address"
                value={receiverERC20}
                onChange={(e) => setReceiverERC20(e.target.value)}
                className="h-8 rounded-lg border bg-gray-100 px-2 py-2"
              />
              <button
                className="h-8 w-28 cursor-pointer rounded-2xl bg-sky-200"
                onClick={handleTranferERC20}
                disabled={isPendingERC20}
              >
                {isPendingERC20 ? "Loading" : "Transfer LINK"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default WalletInfo;
