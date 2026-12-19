import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text } from "react-native";

type DateFieldProps = {
  value: Date;
  onChange: (date: Date) => void;
};

export function DateField({ value, onChange }: DateFieldProps) {
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  const manejarCambio = (
    event: DateTimePickerEvent,
    fechaSeleccionada?: Date,
  ) => {
    setMostrarCalendario(false);

    if (event.type === "set" && fechaSeleccionada) {
      onChange(fechaSeleccionada);
    }
  };

  return (
    <>
      <Pressable
        style={styles.field}
        onPress={() => setMostrarCalendario(true)}
        accessibilityRole="button"
        accessibilityLabel="Seleccionar fecha"
      >
        <Text style={styles.text}>
          {value.toLocaleDateString("es-ES")}
        </Text>
      </Pressable>

      {mostrarCalendario ? (
        <DateTimePicker
          value={value}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "calendar"}
          onChange={manejarCambio}
          locale="es-ES"
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  text: {
    fontSize: 16,
  },
});
