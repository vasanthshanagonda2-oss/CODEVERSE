interface PyodideRuntime {
  runPython(code: string): unknown;
  runPythonAsync(code: string): Promise<unknown>;
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
}

interface Window {
  loadPyodide?: (options: { indexURL: string }) => Promise<PyodideRuntime>;
}
