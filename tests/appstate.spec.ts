import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { AppStateModule } from "../src/modules/appstate";
import { AppStateName } from "../src/types";

ensure("Módulo de AppState", () => {
  const http = stub();
  const appStateModule = new AppStateModule(http as any, "test-instance");

  verify("Sincronização de estado da aplicação", async () => {
    const mockResult = { version: 1, hash: "abc", operations: [] };
    http.post.forceReturn(mockResult);

    const result = await appStateModule.sync({
      stateName: AppStateName.CRITICAL_BLOCK,
      fullSync: true
    });

    that(result).is(mockResult);
    that(http.post).calledWith("/appstate/sync", {
      stateName: AppStateName.CRITICAL_BLOCK,
      fullSync: true
    }, { instance: "test-instance" });
  });

  verify("Obter informações de um estado", async () => {
    const mockInfo = { name: AppStateName.REGULAR, version: 2, hash: "xyz", lastIndex: 10, updatedAt: 123456 };
    http.get.forceReturn(mockInfo);

    const result = await appStateModule.getInfo(AppStateName.REGULAR);

    that(result).is(mockInfo);
    that(http.get).calledWith("/appstate/getInfo", {
      instance: "test-instance",
      stateName: AppStateName.REGULAR
    });
  });

  verify("Definir valor no estado", async () => {
    http.post.forceReturn({ success: true });

    await appStateModule.set(AppStateName.REGULAR, ["index1"], { data: "value" });

    that(http.post).calledWith("/appstate/set", {
      stateName: AppStateName.REGULAR,
      index: ["index1"],
      value: { data: "value" }
    }, { instance: "test-instance" });
  });

  verify("Sincronização completa (fullSync)", async () => {
    http.post.forceReturn([]);

    await appStateModule.fullSync();

    that(http.post).calledWith("/appstate/fullSync", {}, { instance: "test-instance" });
  });
});
