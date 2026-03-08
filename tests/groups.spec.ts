import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { GroupsModule } from "../src/modules/groups";

ensure("Módulo de Grupos", () => {
  const http = stub();
  const groupsModule = new GroupsModule(http as any, "test-instance");

  verify("Criação de grupo", async () => {
    const mockGroup = { id: "group123@g.us", subject: "Test Group", participants: [] };
    http.post.forceReturn(mockGroup);

    const result = await groupsModule.create({
      subject: "Test Group",
      participants: ["user1@s.whatsapp.net"]
    });

    that(result).is(mockGroup);
    that(http.post).calledWith("/group/create", {
      subject: "Test Group",
      participants: ["user1@s.whatsapp.net"]
    }, { instance: "test-instance" });
  });

  verify("Busca de todos os grupos", async () => {
    const mockGroups = [{ id: "group123@g.us", subject: "Test Group", participants: [] }];
    http.get.forceReturn(mockGroups);

    const result = await groupsModule.findAll(true);

    that(result).is(mockGroups);
    that(http.get).calledWith("/group/findAll", {
      instance: "test-instance",
      withParticipants: true
    });
  });

  verify("Adicionar participantes", async () => {
    http.post.forceReturn({ success: true });

    await groupsModule.addParticipants("group123@g.us", ["user2@s.whatsapp.net"]);

    that(http.post).calledWith("/group/updateMembers", {
      groupJid: "group123@g.us",
      action: "add",
      participants: ["user2@s.whatsapp.net"]
    }, { instance: "test-instance" });
  });

  verify("Sair de um grupo", async () => {
    http.post.forceReturn({ success: true });

    await groupsModule.leave({ groupJid: "group123@g.us" });

    that(http.post).calledWith("/group/leave", { groupJid: "group123@g.us" }, { instance: "test-instance" });
  });

  verify("Obter link de convite", async () => {
    http.get.forceReturn({ inviteLink: "https://chat.whatsapp.com/123" });

    const result = await groupsModule.getInviteLink("group123@g.us");

    that(result).is("https://chat.whatsapp.com/123");
    that(http.get).calledWith("/group/getInviteLink", {
      instance: "test-instance",
      groupJid: "group123@g.us"
    });
  });
});
