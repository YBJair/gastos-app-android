import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type Gasto = {
  id: string;
  fecha: string;
  concepto: string;
  monto: number;
  exported: boolean;
};

type NuevoGasto = Omit<Gasto, "id" | "exported">;

type GastosContextValue = {
  gastos: Gasto[];
  storageError: string;
  gastosCargados: boolean;
  agregarGasto: (gasto: NuevoGasto) => void;
  marcarGastosPendientesComoExportados: () => Promise<void>;
};

const gastosIniciales: Gasto[] = [
  {
    id: "1",
    fecha: "19/12/2026",
    concepto: "Supermercado",
    monto: 45.5,
    exported: false,
  },
  {
    id: "2",
    fecha: "18/12/2026",
    concepto: "Transporte",
    monto: 12,
    exported: false,
  },
  {
    id: "3",
    fecha: "17/12/2026",
    concepto: "Café",
    monto: 3.75,
    exported: false,
  },
];

const GASTOS_STORAGE_KEY = "@gastos-app-android/gastos";

const GastosContext = createContext<GastosContextValue | undefined>(undefined);

const esGasto = (value: unknown): value is Gasto => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const gasto = value as Record<string, unknown>;

  return (
    typeof gasto.id === "string" &&
    typeof gasto.fecha === "string" &&
    typeof gasto.concepto === "string" &&
    typeof gasto.monto === "number" &&
    typeof gasto.exported === "boolean"
  );
};

export function GastosProvider({ children }: { children: ReactNode }) {
  const [gastos, setGastos] = useState<Gasto[]>(gastosIniciales);
  const gastosRef = useRef(gastos);
  const [storageError, setStorageError] = useState("");
  const [gastosCargados, setGastosCargados] = useState(false);

  useEffect(() => {
    let cancelado = false;

    const cargarGastos = async () => {
      try {
        const gastosGuardados = await AsyncStorage.getItem(GASTOS_STORAGE_KEY);

        if (cancelado) {
          return;
        }

        if (gastosGuardados) {
          const gastosParseados: unknown = JSON.parse(gastosGuardados);

          if (
            !Array.isArray(gastosParseados) ||
            !gastosParseados.every(esGasto)
          ) {
            throw new Error("Los gastos guardados tienen un formato inválido.");
          }

          setGastos(gastosParseados);
        }
        setStorageError("");
      } catch (error) {
        console.error("No se pudieron cargar los gastos.", error);
        if (!cancelado) {
          setStorageError("No se pudieron cargar los gastos guardados.");
        }
      } finally {
        if (!cancelado) {
          setGastosCargados(true);
        }
      }
    };

    cargarGastos();

    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    if (!gastosCargados) {
      return;
    }

    const guardarGastos = async () => {
      try {
        await AsyncStorage.setItem(
          GASTOS_STORAGE_KEY,
          JSON.stringify(gastos),
        );
        setStorageError("");
      } catch (error) {
        console.error("No se pudieron guardar los gastos.", error);
        setStorageError("No se pudieron guardar los gastos.");
      }
    };

    guardarGastos();
  }, [gastos, gastosCargados]);

  useEffect(() => {
    gastosRef.current = gastos;
  }, [gastos]);

  const agregarGasto = (nuevoGasto: NuevoGasto) => {
    setGastos((gastosActuales) => [
      ...gastosActuales,
      {
        id: Date.now().toString(),
        ...nuevoGasto,
        exported: false,
      },
    ]);
  };

  const marcarGastosPendientesComoExportados = async () => {
    const gastosActualizados = gastosRef.current.map((gasto) =>
      gasto.exported ? gasto : { ...gasto, exported: true },
    );

    setGastos(gastosActualizados);

    try {
      await AsyncStorage.setItem(
        GASTOS_STORAGE_KEY,
        JSON.stringify(gastosActualizados),
      );
      setStorageError("");
    } catch (error) {
      console.error("No se pudieron guardar los gastos exportados.", error);
      setStorageError("No se pudieron guardar los gastos exportados.");
    }
  };

  return (
    <GastosContext.Provider
      value={{
        gastos,
        storageError,
        gastosCargados,
        agregarGasto,
        marcarGastosPendientesComoExportados,
      }}
    >
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  const context = useContext(GastosContext);

  if (!context) {
    throw new Error("useGastos debe usarse dentro de GastosProvider.");
  }

  return context;
}
