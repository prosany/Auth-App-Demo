"use client";

import React from "react";
import { Text } from "react-native";
import { authClient } from "@/lib/auth-client";

const User = () => {
	const { data: session } = authClient.useSession();

	return <Text>Welcome, {session?.user.name}</Text>;
};

export default User;
