import { expoClient } from "@better-auth/expo/client";
import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
	baseURL: "http://192.168.0.110:6001",
	disableDefaultFetchPlugins: true,
	plugins: [
		expoClient({
			scheme: "com.auth.app",
			storagePrefix: "auth_app_",
			storage: SecureStore,
		}),
		jwtClient(),
	],
});
