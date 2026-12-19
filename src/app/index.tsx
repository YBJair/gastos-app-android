import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { DateField } from "../components/date-field";
import { GastoList } from "../components/gasto-list";
import { useGastos } from "../context/gastos-context";

export default function Index() {
  const { gastos, storageError, agregarGasto } = useGastos();
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");
  const [fecha, setFecha] = useState(new Date());
  const [error, setError] = useState("");

  const enviarGasto = () => {
    const montoNumerico = Number(monto.replace(",", "."));

    if (!concepto.trim() || !monto.trim()) {
      setError("Completa concepto y monto.");
      return;
    }

    if (!Number.isFinite(montoNumerico) || montoNumerico <= 0) {
      setError("Introduce un monto válido mayor que cero.");
      return;
    }

    agregarGasto({
      fecha: fecha.toLocaleDateString("es-ES"),
      concepto: concepto.trim(),
      monto: montoNumerico,
    });
    setConcepto("");
    setMonto("");
    setFecha(new Date());
    setError("");
  };

  const pendientes = gastos
    .filter((gasto) => !gasto.exported)
    .slice(-5)
    .reverse();

  return (
    <GastoList
      gastos={pendientes}
      emptyMessage="No hay gastos pendientes."
      header={
        <View>
          <Text style={styles.title}>Formulario</Text>

          {storageError ? (
            <Text style={styles.storageError}>{storageError}</Text>
          ) : null}

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              value={concepto}
              onChangeText={setConcepto}
              placeholder="Concepto"
              autoCapitalize="sentences"
            />
            <TextInput
              style={styles.input}
              value={monto}
              onChangeText={setMonto}
              placeholder="Monto (€)"
              keyboardType="decimal-pad"
            />
            <DateField value={fecha} onChange={setFecha} />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable style={styles.button} onPress={enviarGasto}>
              <Text style={styles.buttonText}>Agregar gasto</Text>
            </Pressable>
          </View>

          <Text style={styles.subtitle}>Últimos 5 gastos pendientes</Text>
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
  subtitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  storageError: {
    color: "#b00020",
    marginBottom: 12,
  },
  form: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  error: {
    color: "#b00020",
  },
  button: {
    backgroundColor: "#ea580c",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
