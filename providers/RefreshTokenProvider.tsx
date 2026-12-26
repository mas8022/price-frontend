"use client";
import useRefreshToken from "@/hooks/useRefreshToken";
import { ReactNode } from "react";

const RefreshTokenProvider = ({ children }: { children: ReactNode }) => {
  useRefreshToken();
  return children;
};

export default RefreshTokenProvider;
