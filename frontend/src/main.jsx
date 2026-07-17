import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "./context/AuthContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
 <React.StrictMode>
  <AuthProvider>
    <RouterProvider router={router} />
    <Toaster position="bottom-right" richColors />
  </AuthProvider>
</React.StrictMode>
);
