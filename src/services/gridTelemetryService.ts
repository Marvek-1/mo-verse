// src/services/gridTelemetryService.ts

export interface GridTelemetry {
  status: 'Pilot';
  timestamp?: string;
}

export const fetchGridTelemetry = async (): Promise<GridTelemetry> => {
  return {
    status: 'Pilot',
    timestamp: new Date().toISOString(),
  };
};

export const subscribeToGridTelemetry = (
  _callback: (telemetry: GridTelemetry) => void
): (() => void) => {
  return () => {};
};
