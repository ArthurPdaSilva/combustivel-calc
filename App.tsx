import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Input } from "./src/components/Input";
import { ModalContainer } from "./src/components/Modal";
import type { FormType } from "./src/types";

export default function App() {
	const [modalVisible, setModalVisible] = useState<boolean>(false);
	const [form, setForm] = useState<FormType>({
		alcool: "",
		gasolina: "",
	});

	const handleCalculate = () => {
		if (form.alcool.trim() === "" || form.gasolina.trim() === "") {
			alert("Por favor, preencha ambos os campos.");
			return;
		}

		setModalVisible(true);
	};

	return (
		<View style={styles.container}>
			<Image source={require("./assets/logo.png")} />
			<Text style={styles.title}>Qual a melhor opção?</Text>
			<View style={styles.form}>
				<Input
					label="Álcool (preço por Litro):"
					placeholder="4.60"
					value={form.alcool}
					onChangeText={(text) => setForm({ ...form, alcool: text })}
				/>
				<Input
					label="Gasolina (preço por Litro):"
					placeholder="7.30"
					value={form.gasolina}
					onChangeText={(text) => setForm({ ...form, gasolina: text })}
				/>
				<TouchableOpacity style={styles.button} onPress={handleCalculate}>
					<Text style={styles.buttonText}>Calcular</Text>
				</TouchableOpacity>
			</View>
			<ModalContainer
				modalVisible={modalVisible}
				setModalVisible={setModalVisible}
				alcool={form.alcool}
				gasolina={form.gasolina}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "black",
		alignItems: "center",
		gap: 15,
		padding: 10,
		justifyContent: "center",
	},
	title: {
		fontSize: 28,
		color: "white",
		fontWeight: "bold",
		marginBottom: 20,
	},
	form: {
		width: "100%",
		gap: 15,
	},
	button: {
		backgroundColor: "#e90404",
		padding: 5,
		borderRadius: 5,
	},
	buttonText: {
		color: "white",
		textAlign: "center",
		fontSize: 24,
		fontWeight: "bold",
	},
});
