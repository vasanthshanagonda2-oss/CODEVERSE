importScripts("/clang/clang-wasm.global.js");

let compilers = {};

self.onmessage = async (event) => {
  const { language, code } = event.data;

  try {
    if (!["c", "cpp"].includes(language)) {
      throw new Error("Select C or C++.");
    }

    if (!compilers[language]) {
      compilers[language] = await self.clangWasm.createCompiler(language, {
        baseUrl: new URL("/clang/", self.location.origin),
        std: language === "c" ? "gnu17" : "gnu++20"
      });
    }

    const result = await compilers[language].run(code, "");

    self.postMessage({
      success: true,
      output: result.output || "",
      errors: (result.errors || []).join("\n"),
      exitCode: result.exitCode
    });
  } catch (error) {
    self.postMessage({
      success: false,
      errors: error instanceof Error ? error.message : String(error)
    });
  }
};
