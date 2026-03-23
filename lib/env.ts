const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const env = {
  authApiUrl: trimTrailingSlash(
    process.env.NEXT_PUBLIC_AUTH_API_URL ??
      process.env.NEXT_PUBLIC_API_URL ??
      "http://localhost:4000",
  ),
  appUrl: trimTrailingSlash(
    process.env.NEXT_PUBLIC_APP_URL ??
      process.env.NEXT_PUBLIC_WEB_URL ??
      "http://localhost:3000",
  ),
};

export const getAuthApiUrl = () => env.authApiUrl;
export const getAppUrl = () => env.appUrl;
