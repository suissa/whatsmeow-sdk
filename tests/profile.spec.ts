import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { ProfileModule } from "../src/modules/profile";
import { PrivacySettingValue } from "../src/types";

ensure("Módulo de Perfil", () => {
  const http = stub();
  const profileModule = new ProfileModule(http as any, "test-instance");

  verify("Busca de perfil de usuário", async () => {
    const mockProfile = { id: "5511999999999@s.whatsapp.net", name: "User" };
    http.get.forceReturn(mockProfile);

    const result = await profileModule.fetchProfile("5511999999999");

    that(result).is(mockProfile);
    that(http.get).calledWith("/profile/fetchProfile", {
      instance: "test-instance",
      number: "5511999999999"
    });
  });

  verify("Atualização de nome de perfil", async () => {
    http.post.forceReturn({ success: true });

    await profileModule.updateName({ name: "New Name" });

    that(http.post).calledWith("/profile/updateName", { name: "New Name" }, { instance: "test-instance" });
  });

  verify("Remoção de foto de perfil", async () => {
    http.delete.forceReturn({ success: true });

    await profileModule.removePicture();

    that(http.delete).calledWith("/profile/removePicture", { instance: "test-instance" });
  });

  verify("Busca de configurações de privacidade", async () => {
    const mockSettings = { 
      last: PrivacySettingValue.ALL, 
      status: PrivacySettingValue.CONTACTS,
      profile: PrivacySettingValue.ALL,
      readreceipts: PrivacySettingValue.ALL,
      groupadd: PrivacySettingValue.ALL,
      calladd: PrivacySettingValue.ALL
    };
    http.get.forceReturn(mockSettings);

    const result = await profileModule.fetchPrivacySettings();

    that(result).is(mockSettings);
    that(http.get).calledWith("/profile/fetchPrivacySettings", { instance: "test-instance" });
  });

  verify("Bloquear um usuário", async () => {
    http.post.forceReturn({ success: true });

    await profileModule.updateBlockStatus("5511999999999@s.whatsapp.net", true);

    that(http.post).calledWith("/profile/updateBlockStatus", {
      jid: "5511999999999@s.whatsapp.net",
      block: true
    }, { instance: "test-instance" });
  });
});
