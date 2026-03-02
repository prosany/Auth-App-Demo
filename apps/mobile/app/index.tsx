import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import User from "@/components/User";
import { authClient } from "@/lib/auth-client";

export default function Index() {
	// const session = authClient.useSession();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");

	const handleSignUp = () => {
		authClient.signUp.email(
			{
				email,
				password,
				name,
			},
			{
				onRequest: (ctx) => {
					//show loading
				},
				onSuccess: (ctx) => {
					//redirect to the dashboard or sign in page
				},
				onError: (ctx) => {
					// display the error message
					alert(ctx.error.message);
				},
			},
		);
	};

	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<User />
			<TextInput
				placeholder="Enter name"
				value={name}
				onChangeText={setName}
				style={styles.input}
			/>
			<TextInput
				placeholder="Enter email"
				value={email}
				onChangeText={setEmail}
				style={styles.input}
			/>
			<TextInput
				placeholder="Enter password"
				secureTextEntry
				value={password}
				style={styles.input}
				onChangeText={setPassword}
			/>
			<Pressable style={styles.button} onPress={handleSignUp}>
				<Text style={styles.buttonText}>Sign Up</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	input: {
		width: "80%",
		padding: 10,
		borderWidth: 1,
		borderColor: "#ccc",
		borderRadius: 5,
		marginBottom: 10,
	},
	button: {
		backgroundColor: "blue",
		padding: 10,
		borderRadius: 5,
	},
	buttonText: {
		color: "white",
	},
});
