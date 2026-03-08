import { intend, scenario, to, standIn } from "@purecore/one-proof-4-all";
import { MessagesModule } from "../src/modules/messages";

intend("Jornada de Envio de Mensagens", () => {
  const http = standIn();
  const messagesModule = new MessagesModule(http as any, "default-instance");

  scenario("Usuário envia uma mensagem de texto simples", async () => {
    http.forceReturn({ messageId: "msg_123", status: "sent" });

    const response = await messagesModule.sendText({
      number: "5511999999999",
      text: "Olá, mundo!"
    });

    to(response.status).be("sent");
    to(response.messageId).toBeDefined();
  });

  scenario("Usuário envia uma mensagem com override de instância", async () => {
    http.forceReturn({ messageId: "msg_456", status: "sent" });

    const response = await messagesModule.sendText(
      {
        number: "5511999999999",
        text: "Mensagem com override"
      },
      { instance: "other-instance" }
    );

    to(response.status).be("sent");
  });

  scenario("Falha ao enviar mensagem por falta de saldo/crédito", async () => {
    http.forceThrow(new Error("Insuficient funds"));

    try {
      await messagesModule.sendText({
        number: "5511999999999",
        text: "Mensagem que vai falhar"
      });
    } catch (error: any) {
      to(error.message).be("Insuficient funds");
    }
  });
});
