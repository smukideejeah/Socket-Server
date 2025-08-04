import { connect, StringCodec } from "nats";

async function main() {
  // Conectarse al servidor NATS (ajustá la URL y credenciales)
  const nc = await connect({
    servers: "tls://localhost:4222",
    user: "admin",
    pass: "admin123",
    // Si usás certificados, agregá tls options acá
  });

  const sc = StringCodec();

  // Suscribirse a un tema (subject)
  const sub = nc.subscribe("updates");

  (async () => {
    for await (const msg of sub) {
      console.log(`Mensaje recibido en 'updates': ${sc.decode(msg.data)}`);
    }
  })();

  // Publicar un mensaje
  nc.publish("updates", sc.encode("Hola Rafa, desde TypeScript!"));

  // Opcional: cerrar la conexión después de un rato (o nunca)
  // setTimeout(() => nc.close(), 10000);
}

main().catch(console.error);