import { StyleSheet, Text, View } from "react-native";
import { GastoList } from "../components/gasto-list";
import { useGastos } from "../context/gastos-context";

export default function Historico() {
  const { gastos } = useGastos();
  const historico = gastos.filter((gasto) => gasto.exported);

  return (
    <GastoList
      gastos={historico}
      emptyMessage="No hay gastos históricos."
      header={
        <View>
          <Text style={styles.title}>Histórico gastos</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
  },
});
