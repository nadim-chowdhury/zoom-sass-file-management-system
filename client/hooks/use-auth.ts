import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store";
import { useGetMeQuery } from "@/services/authApi";
import { setCredentials, logout } from "@/store/slices/authSlice";

export const useAuth = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated } = useAppSelector((state) => state.auth);

  const { data: userData, error, isLoading, isFetching } = useGetMeQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (userData?.data) {
      dispatch(
        setCredentials({
          user: userData.data,
          token: token!,
        })
      );
    } else if (error && token) {
      dispatch(logout());
      if (pathname !== "/" && !pathname.startsWith("/login") && !pathname.startsWith("/register")) {
        router.push("/login");
      }
    }
  }, [userData, error, dispatch, token, router, pathname]);

  // Auth redirect logic
  useEffect(() => {
    if (!isLoading && !isFetching) {
      const isPublicPath = pathname === "/" || pathname === "/login" || pathname === "/register";
      if (!token && !isPublicPath) {
        router.push("/login");
      }
      if (token && isPublicPath && userData) {
        router.push("/dashboard");
      }
    }
  }, [token, pathname, router, isLoading, isFetching, userData]);

  return { user, isAuthenticated: !!token, isLoading: isLoading || isFetching };
};
