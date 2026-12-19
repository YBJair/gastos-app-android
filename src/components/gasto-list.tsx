import type { ReactNode } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import type { Gasto } from "../context/gastos-context";

type GastoListProps = {
  gastos: Gasto[];
  header?: ReactNode;
  emptyMessage: string;
};

export function GastoList({
  gastos,
  header,
  emptyMessage,
}: GastoListProps) {
  return (
    <FlatList
      data={gastos}
      keyExtractor={(gasto) => gasto.id}
      ListHeaderComponent={header ? <>{header}</> : undefined}
      ListEmptyComponent={
        <Text style={styles.emptyMessage}>{emptyMessage}</Text>
      }
      style={styles.container}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.expense}>
          <View>
            <Text style={styles.concept}>{item.concepto}</Text>
            <Text style={styles.date}>{item.fecha}</Text>
          </View>
          <Text style={styles.amount}>€{item.monto.toFixed(2)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    gap: 12,
  },
  expense: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
  },
  concept: {
    fontSize: 18,
    fontWeight: "600",
  },
  date: {
    color: "#666666",
    marginTop: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptyMessage: {
    color: "#666666",
    textAlign: "center",
    paddingVertical: 24,
  },
});
