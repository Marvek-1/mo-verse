// src/services/gridTelemetryService.ts

export interface GridTelemetry {
  coherence: number;
  clean_records_percent: number;
  ollama_uptime: number;
  timestamp?: string;
}

export const fetchGridTelemetry = async (): Promise<GridTelemetry> => {
  return {
    coherence: 98.6,
    clean_records_percent: 99.4,
    ollama_uptime: 99.8,
    timestamp: new Date().toISOString(),
  };
};

export const subscribeToGridTelemetry = (
  callback: (telemetry: GridTelemetry) => void
): (() => void) => {
  const interval = setInterval(() => {
    callback({
      coherence: 98.2 + Math.random() * 1.5,
      clean_records_percent: 99.1 + Math.random() * 0.8,
      ollama_uptime: 99.5 + Math.random() * 0.4,
      timestamp: new Date().toISOString(),
    });
  }, 5000);

  return () => clearInterval(interval);
};
