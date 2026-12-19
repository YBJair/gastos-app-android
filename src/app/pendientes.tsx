import { StyleSheet, Text, View } from "react-native";
import { GastoList } from "../components/gasto-list";
import { useGastos } from "../context/gastos-context";

export default function Pendientes() {
  const { gastos } = useGastos();
  const pendientes = gastos.filter((gasto) => !gasto.exported);

  return (
    <GastoList
      gastos={pendientes}
      emptyMessage="No hay gastos pendientes."
      header={
        <View>
          <Text style={styles.title}>Gastos Pendientes</Text>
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
