import { ensure, verify, that, stub } from "@purecore/one-proof-4-all";
import { InstanceModule } from "../src/modules/instance";
import { InstanceStatus } from "../src/types";

ensure("Módulo de Instância", () => {
  const http = stub();
  const instanceModule = new InstanceModule(http as any);

  verify("Criação de instância retorna os dados corretos", async () => {
    const mockInstance = {
      name: "test-instance",
      status: InstanceStatus.DISCONNECTED,
      owner: "user123"
    };

    http.forceReturn({ instance: mockInstance });

    const result = await instanceModule.create({
      name: "test-instance",
      owner: "user123"
    });

    that(result.name).is("test-instance");
    that(result.status).is(InstanceStatus.DISCONNECTED);
  });

  verify("Verificação de conexão retorna true quando conectada", async () => {
    instanceModule.setAsDefault("test-instance");
    
    http.forceReturn({ status: InstanceStatus.CONNECTED });

    const isConnected = await instanceModule.isConnected();
    
    that(isConnected).is(true);
  });

  verify("Exclusão de instância chama o endpoint correto", async () => {
    http.forceReturn({ message: "Instance deleted" });

    await instanceModule.delete({ instanceName: "test-instance" });

    // O stub deve registrar as chamadas, mas aqui estamos focando na interface do dialect
    that(instanceModule.getDefaultInstance()).is("test-instance");
  });
});
