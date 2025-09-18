"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useAuth } from "@/context/AuthContext";

export default function useAuthGuard() {
  const { isAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("authToken");
    if (!token && !isAuth) {
      router.replace("/login");
    }
  }, [isAuth, router]);
}
