import "@rainbow-me/rainbowkit/styles.css";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { bscTestnet } from "viem/chains";
import { PROJECT_ID } from "./constants/constants";
import { http } from "viem";

export const config = getDefaultConfig({
  appName: "My first dApp",
  projectId: PROJECT_ID,
  chains: [bscTestnet],
  ssr: false,
  transports: { [bscTestnet.id]: http() },
});
