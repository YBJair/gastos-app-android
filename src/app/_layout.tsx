import { NativeTabs } from "expo-router/native-tabs";
import { GastosProvider } from "../context/gastos-context";

export default function RootLayout() {
  return (
    <GastosProvider>
      <NativeTabs
        backgroundColor="#ffffff"
        labelVisibilityMode="labeled"
        labelStyle={{
          default: { color: "#fdba74" },
          selected: { color: "#ea580c" },
        }}
        indicatorColor="#ea580c"
        rippleColor="#ea580c"
      >
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label
            selectedStyle={{ color: "#ea580c" }}
          >
            Formulario
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="pendientes">
          <NativeTabs.Trigger.Label
            selectedStyle={{ color: "#ea580c" }}
          >
            Pendientes
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="exportar">
          <NativeTabs.Trigger.Label
            selectedStyle={{ color: "#ea580c" }}
          >
            Exportar
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="historico">
          <NativeTabs.Trigger.Label
            selectedStyle={{ color: "#ea580c" }}
          >
            Hist.
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </GastosProvider>
  );
}
