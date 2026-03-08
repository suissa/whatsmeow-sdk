import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { ChatsModule } from "../src/modules/chats";
import { PresenceType } from "../src/types";

ensure("Módulo de Chats", () => {
  const http = stub();
  const chatsModule = new ChatsModule(http as any, "test-instance");

  verify("Verificação de números registrados", async () => {
    const mockResponse = [{ number: "5511999999999", exists: true }];
    http.post.forceReturn(mockResponse);

    const result = await chatsModule.checkNumbers(["5511999999999"]);

    that(result).is(mockResponse);
    that(http.post).calledWith("/chat/checkNumbers", { numbers: ["5511999999999"] }, { instance: "test-instance" });
  });

  verify("Busca de todos os chats", async () => {
    const mockChats = [{ id: "123@s.whatsapp.net", name: "User", isGroup: false, archived: false, pinned: false }];
    http.get.forceReturn(mockChats);

    const result = await chatsModule.findAll();

    that(result).is(mockChats);
    that(http.get).calledWith("/chat/findAll", { instance: "test-instance" });
  });

  verify("Atualização de presença", async () => {
    http.post.forceReturn({ success: true });

    await chatsModule.updatePresence({
      number: "5511999999999",
      presence: PresenceType.COMPOSING
    });

    that(http.post).calledWith("/chat/updatePresence", {
      number: "5511999999999",
      presence: PresenceType.COMPOSING
    }, { instance: "test-instance" });
  });

  verify("Marcar como lido", async () => {
    http.post.forceReturn({ success: true });

    const data = { remoteJid: "123@s.whatsapp.net", fromMe: false, id: "msg123" };
    await chatsModule.markAsRead(data);

    that(http.post).calledWith("/chat/markAsRead", data, { instance: "test-instance" });
  });

  verify("Arquivar chat", async () => {
    http.post.forceReturn({ success: true });

    const data = { remoteJid: "123@s.whatsapp.net", archive: true };
    await chatsModule.archive(data);

    that(http.post).calledWith("/chat/archive", data, { instance: "test-instance" });
  });

  verify("Favoritar (pin) chat", async () => {
    http.post.forceReturn({ success: true });

    await chatsModule.pin("123@s.whatsapp.net", true);

    that(http.post).calledWith("/chat/pin", { chatId: "123@s.whatsapp.net", pin: true }, { instance: "test-instance" });
  });

  verify("Silenciar (mute) chat", async () => {
    http.post.forceReturn({ success: true });

    await chatsModule.mute("123@s.whatsapp.net", true, 3600);

    that(http.post).calledWith("/chat/mute", { chatId: "123@s.whatsapp.net", mute: true, duration: 3600 }, { instance: "test-instance" });
  });
});
