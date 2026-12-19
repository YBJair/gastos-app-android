import { StyleSheet, TextInput } from "react-native";

type DateFieldProps = {
  value: Date;
  onChange: (date: Date) => void;
};

const formatearFecha = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export function DateField({ value, onChange }: DateFieldProps) {
  return (
    <TextInput
      style={styles.field}
      value={formatearFecha(value)}
      onChangeText={(texto) => {
        const fecha = new Date(`${texto}T12:00:00`);

        if (!Number.isNaN(fecha.getTime())) {
          onChange(fecha);
        }
      }}
      placeholder="Fecha"
    />
  );
}

const styles = StyleSheet.create({
  field: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});
