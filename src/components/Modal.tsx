import {
	Image,
	Modal,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { IS_ALCOOL_BETTER } from "../types";

type ModalContainerProps = {
	modalVisible: boolean;
	setModalVisible: (visible: boolean) => void;
	alcool: string;
	gasolina: string;
};

export const ModalContainer = ({
	modalVisible,
	setModalVisible,
	alcool,
	gasolina,
}: ModalContainerProps) => {
	const numberToReal = (value: number): string => {
		return value.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		});
	};

	const getBestOption = () => {
		const alcoolValue = parseFloat(alcool);
		const gasolinaValue = parseFloat(gasolina);

		if (Number.isNaN(alcoolValue) || Number.isNaN(gasolinaValue)) {
			return "Valores inválidos";
		}

		const ratio = alcoolValue / gasolinaValue;

		if (ratio <= IS_ALCOOL_BETTER) {
			return "Álcool é a melhor opção!";
		}

		return "Gasolina é a melhor opção!";
	};

	return (
		<Modal animationType="slide" transparent={true} visible={modalVisible}>
			<View style={styles.container}>
				<Image source={require("../../assets/gas.png")} />
				<Text style={styles.title}>{getBestOption()}</Text>

				<View style={styles.result}>
					<Text style={styles.label}>Com os preços:</Text>
					<Text style={styles.value}>
						Álcool: {numberToReal(parseFloat(alcool))}
					</Text>
					<Text style={styles.value}>
						Gasolina: {numberToReal(parseFloat(gasolina))}
					</Text>
					<TouchableOpacity
						style={styles.button}
						onPress={() => setModalVisible(false)}
					>
						<Text style={styles.buttonText}>Calcular novamente</Text>
					</TouchableOpacity>
				</View>
			</View>
		</Modal>
	);
};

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
		color: "#018501",
		fontWeight: "bold",
		marginBottom: 20,
	},
	result: {
		flex: 1,
		alignItems: "center",
	},
	label: {
		fontSize: 24,
		color: "white",
		marginBottom: 10,
	},
	value: {
		fontSize: 20,
		color: "white",
	},
	button: {
		marginTop: 20,
		backgroundColor: "#018501",
		padding: 10,
		borderRadius: 5,
	},
	buttonText: {
		color: "white",
		fontSize: 18,
		fontWeight: "bold",
	},
});
