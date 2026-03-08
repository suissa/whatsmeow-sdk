import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { ReceiptsModule } from "../src/modules/receipts";
import { ReceiptType } from "../src/types";

ensure("Módulo de Recibos (Receipts)", () => {
  const http = stub();
  const receiptsModule = new ReceiptsModule(http as any, "test-instance");

  verify("Enviar recibo de leitura para contatos", async () => {
    http.post.forceReturn({ success: true });

    await receiptsModule.sendRead("5511999999999@s.whatsapp.net", ["msg123"]);

    that(http.post).calledWith("/receipt/send", {
      chatJid: "5511999999999@s.whatsapp.net",
      messageIds: ["msg123"],
      type: ReceiptType.READ
    }, { instance: "test-instance" });
  });

  verify("Enviar recibo de entrega", async () => {
    http.post.forceReturn({ success: true });

    await receiptsModule.sendDelivery("5511999999999@s.whatsapp.net", ["msg456"]);

    that(http.post).calledWith("/receipt/send", {
      chatJid: "5511999999999@s.whatsapp.net",
      messageIds: ["msg456"],
      type: ReceiptType.DELIVERY
    }, { instance: "test-instance" });
  });

  verify("Marcar mensagem como reproduzida (voice messages)", async () => {
    http.post.forceReturn({ success: true });

    await receiptsModule.sendPlayed("5511999999999@s.whatsapp.net", ["msg789"]);

    that(http.post).calledWith("/receipt/send", {
      chatJid: "5511999999999@s.whatsapp.net",
      messageIds: ["msg789"],
      type: ReceiptType.PLAYER_ACK
    }, { instance: "test-instance" });
  });

  verify("Obter status de recibo de uma mensagem", async () => {
    const mockStatus = { delivered: true, read: true, timestamp: 123456, deliveredTo: [], readBy: [] };
    http.get.forceReturn(mockStatus);

    const result = await receiptsModule.getStatus("5511999999999@s.whatsapp.net", "msg123");

    that(result).is(mockStatus);
    that(http.get).calledWith("/receipt/getStatus", {
      instance: "test-instance",
      chatJid: "5511999999999@s.whatsapp.net",
      messageId: "msg123"
    });
  });
});
