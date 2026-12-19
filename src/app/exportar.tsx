import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useGastos } from "../context/gastos-context";
import { crearContenidoCsv } from "../utils/csv";

export default function Exportar() {
  const {
    gastos,
    gastosCargados,
    storageError,
    marcarGastosPendientesComoExportados,
  } = useGastos();
  const [exportando, setExportando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const pendientes = gastos.filter((gasto) => !gasto.exported);

  const exportarCsv = async () => {
    if (!pendientes.length) {
      setMensaje("No hay gastos pendientes para exportar.");
      return;
    }

    setExportando(true);
    setMensaje("");

    try {
      const contenidoCsv = crearContenidoCsv(pendientes);
      const archivo = new File(
        Paths.cache,
        `gastos-${Date.now()}.csv`,
      );

      archivo.create({ overwrite: true, intermediates: true });
      await archivo.write(contenidoCsv, { encoding: "utf8" });
      await marcarGastosPendientesComoExportados();

      if (!(await Sharing.isAvailableAsync())) {
        setMensaje(
          `CSV generado con ${pendientes.length} gasto${pendientes.length === 1 ? "" : "s"}.`,
        );
        return;
      }

      try {
        await Sharing.shareAsync(archivo.uri, {
          dialogTitle: "Compartir gastos",
          mimeType: "text/csv",
        });
        setMensaje(
          `${pendientes.length} gasto${pendientes.length === 1 ? "" : "s"} exportado${pendientes.length === 1 ? "" : "s"}.`,
        );
      } catch (error) {
        console.error("No se pudo compartir el CSV.", error);
        setMensaje(
          "CSV generado y gastos marcados, pero no se pudo compartir.",
        );
      }
    } catch (error) {
      console.error("No se pudo exportar el CSV.", error);
      setMensaje("No se pudo exportar el CSV.");
    } finally {
      setExportando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exportar CSV</Text>
      <Text style={styles.description}>
        Se exportarán {pendientes.length} gasto
        {pendientes.length === 1 ? "" : "s"} pendiente
        {pendientes.length === 1 ? "" : "s"}.
      </Text>

      {storageError ? (
        <Text style={styles.error}>{storageError}</Text>
      ) : null}
      {mensaje ? <Text style={styles.message}>{mensaje}</Text> : null}

      <Pressable
        style={[
          styles.button,
          (!gastosCargados || exportando || pendientes.length === 0) &&
            styles.buttonDisabled,
        ]}
        disabled={
          !gastosCargados || exportando || pendientes.length === 0
        }
        onPress={exportarCsv}
      >
        <Text style={styles.buttonText}>
          {exportando ? "Exportando..." : "Exportar CSV"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  description: {
    color: "#666666",
    fontSize: 16,
    marginBottom: 20,
  },
  error: {
    color: "#b00020",
    marginBottom: 12,
  },
  message: {
    color: "#2563eb",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#ea580c",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
