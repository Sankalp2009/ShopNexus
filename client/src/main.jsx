import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { ChakraProvider } from "@chakra-ui/react";
import { Provider } from "react-redux";
import GlobalInfo from "./Redux/store.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChakraProvider>
      <BrowserRouter>
        <Provider store={GlobalInfo}>
          <App />
        </Provider>
      </BrowserRouter>
    </ChakraProvider>
  </StrictMode>
);
