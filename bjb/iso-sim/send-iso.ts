// send-iso.ts
const net = require('net');
const ISO8583 = require('iso_8583');

// 1️⃣ Buat pesan ISO
const isoMessage = new ISO8583({
  0: '0800',
  7: '0623125928',
  11: '157438',
  70: '301',
});

// 2️⃣ Ambil buffer siap kirim (auto packed)
const packed = isoMessage.getBufferMessage();

// 3️⃣ Tambahkan 2-byte length header (standard TCP ISO framing)
const header = Buffer.alloc(2);
header.writeUInt16BE(packed.length, 0);
const fullMessage = Buffer.concat([header, packed]);

// 4️⃣ Kirim ke server
const client = new net.Socket();
client.connect(8083, '192.168.239.37', () => {
  console.log('[✅] Connected');
  client.write(fullMessage);
  console.log('[➡️] Sent:', packed.toString('hex').toUpperCase());
});

// 5️⃣ Terima dan decode response
client.on('data', (data: Buffer) => {
  const raw = data.slice(2); // potong header
  const response = new ISO8583(raw);
  console.log('[⬅️] Response (hex):', data.toString('hex').toUpperCase());
  console.log('[📝] Decoded:', response.getIsoJSON());
  client.destroy();
});

client.on('error', (err: Error) => {
  console.error('[❌] Error:', err.message);
});

client.on('close', () => {
  console.log('[🔒] Connection closed');
});
