import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "tdesign-react/dist/tdesign.css"; // 全局引入所有组件样式代码
// 在 React19 使用，引入下面这行
import "tdesign-react/es/_util/react-19-adapter";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
