import { ensure, verify, that, stub } from "../packages/tests2dialects/src/index.js";
import { MediaModule, MediaType } from "../src/modules/media";

ensure("Módulo de Mídia", () => {
  const http = stub();
  const mediaModule = new MediaModule(http as any, "test-instance");

  verify("Upload de imagem via base64", async () => {
    const mockResult = { 
      url: "https://media.com/img123", 
      mediaId: "img123",
      mediaKey: "key",
      directPath: "/path",
      fileSha256: "sha",
      fileLength: 100,
      mimetype: "image/jpeg"
    };
    http.post.forceReturn(mockResult);

    const result = await mediaModule.uploadImage("base64data");

    that(result).is(mockResult);
    // Nota: O teste do FormData pode variar dependendo da implementação do mock, 
    // mas aqui validamos que o endpoint e a instância estão corretos.
    that(http.post).toHaveBeenCalledWith("/media/upload", expect.any(Object), { instance: "test-instance" });
  });

  verify("Download de mídia como base64", async () => {
    http.post.forceReturn({ base64: "dGhlIGRhdGE=" });

    const result = await mediaModule.downloadBase64({ id: "msg123" });

    that(result).is("dGhlIGRhdGE=");
    that(http.post).calledWith("/media/downloadBase64", { message: { id: "msg123" } }, { instance: "test-instance" });
  });

  verify("Obter URL de mídia", async () => {
    http.get.forceReturn({ url: "https://media.com/123" });

    const result = await mediaModule.getUrl("media123");

    that(result).is("https://media.com/123");
    that(http.get).calledWith("/media/getUrl", { instance: "test-instance", mediaId: "media123" });
  });

  verify("Deletar mídia", async () => {
    http.delete.forceReturn({ success: true });

    await mediaModule.delete("media123");

    that(http.delete).calledWith("/media/delete", { instance: "test-instance", mediaId: "media123" });
  });
});

// Helper para o mock
const expect = {
  any: (type: any) => ({
    asymmetricMatch: (actual: any) => actual instanceof type
  })
};
