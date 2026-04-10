import { StyleSheet, Text, TextInput, View } from "react-native";

type InputProps = {
	label: string;
	placeholder: string;
	value: string;
	onChangeText: (text: string) => void;
};

export const Input = ({
	label,
	placeholder,
	value,
	onChangeText,
}: InputProps) => {
	return (
		<View style={styles.container}>
			<Text style={styles.label}>{label}</Text>
			<TextInput
				style={styles.input}
				placeholder={placeholder}
				value={value}
				onChangeText={onChangeText}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		gap: 5,
	},
	label: {
		color: "white",
		fontSize: 18,
		marginBottom: 5,
	},
	input: {
		backgroundColor: "white",
		padding: 10,
		fontSize: 18,
		borderRadius: 5,
	},
});
