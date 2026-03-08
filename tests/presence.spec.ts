import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { PresenceModule } from "../src/modules/presence";
import { PresenceType } from "../src/types";

ensure("Módulo de Presença", () => {
  const http = stub();
  const presenceModule = new PresenceModule(http as any, "test-instance");

  verify("Enviar atualização de presença genérica", async () => {
    http.post.forceReturn({ success: true });

    await presenceModule.update({
      number: "5511999999999",
      presence: PresenceType.AVAILABLE
    });

    that(http.post).calledWith("/presence/update", {
      number: "5511999999999",
      presence: PresenceType.AVAILABLE
    }, { instance: "test-instance" });
  });

  verify("Enviar notificação de digitando (typing)", async () => {
    http.post.forceReturn({ success: true });

    await presenceModule.sendTyping("5511999999999@s.whatsapp.net");

    that(http.post).calledWith("/presence/sendTyping", {
      chatJid: "5511999999999@s.whatsapp.net",
      presence: PresenceType.COMPOSING
    }, { instance: "test-instance" });
  });

  verify("Ficar disponível online", async () => {
    http.post.forceReturn({ success: true });

    await presenceModule.sendAvailable();

    that(http.post).calledWith("/presence/sendAvailable", {
      presence: PresenceType.AVAILABLE
    }, { instance: "test-instance" });
  });

  verify("Inscrever para atualizações de presença", async () => {
    http.post.forceReturn({ success: true });

    await presenceModule.subscribe("5511999999999@s.whatsapp.net");

    that(http.post).calledWith("/presence/subscribe", {
      jid: "5511999999999@s.whatsapp.net"
    }, { instance: "test-instance" });
  });
});
