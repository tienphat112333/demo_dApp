import { useConnection } from "wagmi";

export function useWallet() {
  const { address, connector, status } = useConnection();
  return {
    address,
    connector,
    status,
    isConnected: status === "connected",
  };
}
