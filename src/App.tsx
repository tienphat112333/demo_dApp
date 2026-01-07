import { ToastContainer } from "react-toastify";
import WalletInfo from "./components/WalletInfo";

function App() {
  return (
    <>
      <WalletInfo />
      <ToastContainer
        position="top-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
