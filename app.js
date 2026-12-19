const UUID = Object.freeze({
  service: '000001f0-0000-1000-8000-00805f9b34fb',
  write:   '000001f1-0000-1000-8000-00805f9b34fb',
  notify:  '000001f2-0000-1000-8000-00805f9b34fb',
});

const IMAGE = Object.freeze({ width: 368, height: 368, chunkSize: 446, opcode: 0x06 });
const ANIMATION = Object.freeze({ width: 368, height: 368, chunkSize: 446, opcode: 0x05, imageType: 11 });
const STORAGE_KEY = 'ebadge.macDeviceMap.v1';
const APP_VERSION = '0.7.0';
const DEVICE_FAMILY = Object.freeze({ F1: 'f1', E91: 'e91' });
const E91_UUID = Object.freeze({
  aeService: '0000ae00-0000-1000-8000-00805f9b34fb',
  aeWrite: '0000ae01-0000-1000-8000-00805f9b34fb',
  aeNotify: '0000ae02-0000-1000-8000-00805f9b34fb',
  fdService: 'c2e6fd00-e966-1000-8000-bef9c223df6a',
  fd01: 'c2e6fd01-e966-1000-8000-bef9c223df6a',
  fd02: 'c2e6fd02-e966-1000-8000-bef9c223df6a',
  fd03: 'c2e6fd03-e966-1000-8000-bef9c223df6a',
  fd05: 'c2e6fd05-e966-1000-8000-bef9c223df6a',
  batteryService: '0000180f-0000-1000-8000-00805f9b34fb',
  batteryLevel: '00002a19-0000-1000-8000-00805f9b34fb',
});
const E91_SAFE_ANIMATION_BYTES = 900 * 1024;
const KS=[0x64,0xac,0x28,0x5a,0xc9,0xb3,0x37,0xc5,0x0a,0x10,0xb7,0xa3,0xba,0xb1,0x97,0x46,0x3d,0x05,0xdc,0x66,0x6e,0xf6,0x9a,0xf8,0x0d,0x58,0x95,0x67,0xc6,0xaa,0xab,0xec,0xa0,0x68,0x9b,0x96,0xd4,0xeb,0xbf,0x43,0x49,0x36,0xe9,0x6a,0x89,0xd8,0xc3,0x8a,0x94,0x63,0x99,0xbc,0x7b,0xbe,0xc1,0x22,0xbb,0x5c,0x71,0xd5,0x1f,0x92,0x57,0x5d,0x8f,0x44,0x41,0x1d,0x51,0xe6,0x40,0x17,0xfb,0xfd,0x19,0x32,0x34,0xb8,0x61,0x2a,0xca,0x23,0x6f,0xda,0x39,0xf7,0xa2,0x01,0x7f,0xd6,0x31,0xe7,0xde,0x80,0x04,0xdd,0x2c,0x59,0x82,0xaf,0xa8,0xe0,0x0f,0xcd,0xa1,0x12,0x3e,0x30,0xd1,0x1c,0xd0,0x3a,0x33,0x72,0x2e,0x4f,0x90,0x02,0x13,0x06,0x75,0xce,0x87,0xc2,0xef,0xb2,0xad,0x7d,0x38,0x15,0xe1,0x52,0x9f,0x7a,0x6c,0x2f,0x27,0xc4,0xe2,0x81,0xa9,0xcf,0x8d,0xc0,0xd7,0xdf,0xff,0x60,0x76,0x14,0x8c,0x5e,0x55,0x09,0xe4,0x08,0xc7,0x42,0x20,0xfc,0xd2,0x50,0x91,0xd9,0x4c,0x62,0x9e,0xe8,0xb9,0xa6,0xf9,0x1a,0x00,0x21,0x0b,0xfa,0x35,0x9c,0x4e,0x4b,0x69,0x48,0xcb,0x0e,0xc8,0xa4,0x5b,0xea,0x84,0x07,0xb4,0x18,0xf4,0xae,0x6b,0xdb,0xa7,0xcc,0x3f,0x8b,0x4a,0x0c,0x3c,0x25,0xe5,0x54,0x4d,0x45,0x83,0xed,0x11,0xf0,0xb0,0x53,0x93,0xf2,0x74,0x26,0xb5,0x9d,0x6d,0x7c,0xf3,0x2d,0xf1,0x56,0x24,0x7e,0x47,0x1b,0x86,0xbd,0x70,0x8e,0x1e,0x3b,0x73,0x16,0x03,0xb6,0xac,0x28,0x5a,0xc9,0xb3,0x37,0xc5,0x0a,0x10,0xb7,0xa3,0xba,0xb1,0x97,0x46,0x88];
const S=[0x01,0x2d,0xe2,0x93,0xbe,0x45,0x15,0xae,0x78,0x03,0x87,0xa4,0xb8,0x38,0xcf,0x3f,0x08,0x67,0x09,0x94,0xeb,0x26,0xa8,0x6b,0xbd,0x18,0x34,0x1b,0xbb,0xbf,0x72,0xf7,0x40,0x35,0x48,0x9c,0x51,0x2f,0x3b,0x55,0xe3,0xc0,0x9f,0xd8,0xd3,0xf3,0x8d,0xb1,0xff,0xa7,0x3e,0xdc,0x86,0x77,0xd7,0xa6,0x11,0xfb,0xf4,0xba,0x92,0x91,0x64,0x83,0xf1,0x33,0xef,0xda,0x2c,0xb5,0xb2,0x2b,0x88,0xd1,0x99,0xcb,0x8c,0x84,0x1d,0x14,0x81,0x97,0x71,0xca,0x5f,0xa3,0x8b,0x57,0x3c,0x82,0xc4,0x52,0x5c,0x1c,0xe8,0xa0,0x04,0xb4,0x85,0x4a,0xf6,0x13,0x54,0xb6,0xdf,0x0c,0x1a,0x8e,0xde,0xe0,0x39,0xfc,0x20,0x9b,0x24,0x4e,0xa9,0x98,0x9e,0xab,0xf2,0x60,0xd0,0x6c,0xea,0xfa,0xc7,0xd9,0x00,0xd4,0x1f,0x6e,0x43,0xbc,0xec,0x53,0x89,0xfe,0x7a,0x5d,0x49,0xc9,0x32,0xc2,0xf9,0x9a,0xf8,0x6d,0x16,0xdb,0x59,0x96,0x44,0xe9,0xcd,0xe6,0x46,0x42,0x8f,0x0a,0xc1,0xcc,0xb9,0x65,0xb0,0xd2,0xc6,0xac,0x1e,0x41,0x62,0x29,0x2e,0x0e,0x74,0x50,0x02,0x5a,0xc3,0x25,0x7b,0x8a,0x2a,0x5b,0xf0,0x06,0x0d,0x47,0x6f,0x70,0x9d,0x7e,0x10,0xce,0x12,0x27,0xd5,0x4c,0x4f,0xd6,0x79,0x30,0x68,0x36,0x75,0x7d,0xe4,0xed,0x80,0x6a,0x90,0x37,0xa2,0x5e,0x76,0xaa,0xc5,0x7f,0x3d,0xaf,0xa5,0xe5,0x19,0x61,0xfd,0x4d,0x7c,0xb7,0x0b,0xee,0xad,0x4b,0x22,0xf5,0xe7,0x73,0x23,0x21,0xc8,0x05,0xe1,0x66,0xdd,0xb3,0x58,0x69,0x63,0x56,0x0f,0xa1,0x31,0x95,0x17,0x07,0x3a,0x28];
const I=[0x80,0x00,0xb0,0x09,0x60,0xef,0xb9,0xfd,0x10,0x12,0x9f,0xe4,0x69,0xba,0xad,0xf8,0xc0,0x38,0xc2,0x65,0x4f,0x06,0x94,0xfc,0x19,0xde,0x6a,0x1b,0x5d,0x4e,0xa8,0x82,0x70,0xed,0xe8,0xec,0x72,0xb3,0x15,0xc3,0xff,0xab,0xb6,0x47,0x44,0x01,0xac,0x25,0xc9,0xfa,0x8e,0x41,0x1a,0x21,0xcb,0xd3,0x0d,0x6e,0xfe,0x26,0x58,0xda,0x32,0x0f,0x20,0xa9,0x9d,0x84,0x98,0x05,0x9c,0xbb,0x22,0x8c,0x63,0xe7,0xc5,0xe1,0x73,0xc6,0xaf,0x24,0x5b,0x87,0x66,0x27,0xf7,0x57,0xf4,0x96,0xb1,0xb7,0x5c,0x8b,0xd5,0x54,0x79,0xdf,0xaa,0xf6,0x3e,0xa3,0xf1,0x11,0xca,0xf5,0xd1,0x17,0x7b,0x93,0x83,0xbc,0xbd,0x52,0x1e,0xeb,0xae,0xcc,0xd6,0x35,0x08,0xc8,0x8a,0xb4,0xe2,0xcd,0xbf,0xd9,0xd0,0x50,0x59,0x3f,0x4d,0x62,0x34,0x0a,0x48,0x88,0xb5,0x56,0x4c,0x2e,0x6b,0x9e,0xd2,0x3d,0x3c,0x03,0x13,0xfb,0x97,0x51,0x75,0x4a,0x91,0x71,0x23,0xbe,0x76,0x2a,0x5f,0xf9,0xd4,0x55,0x0b,0xdc,0x37,0x31,0x16,0x74,0xd7,0x77,0xa7,0xe6,0x07,0xdb,0xa4,0x2f,0x46,0xf3,0x61,0x45,0x67,0xe3,0x0c,0xa2,0x3b,0x1c,0x85,0x18,0x04,0x1d,0x29,0xa0,0x8f,0xb2,0x5a,0xd8,0xa6,0x7e,0xee,0x8d,0x53,0x4b,0xa1,0x9a,0xc1,0x0e,0x7a,0x49,0xa5,0x2c,0x81,0xc4,0xc7,0x36,0x2b,0x7f,0x43,0x95,0x33,0xf2,0x6c,0x68,0x6d,0xf0,0x02,0x28,0xce,0xdd,0x9b,0xea,0x5e,0x99,0x7c,0x14,0x86,0xcf,0xe5,0x42,0xb8,0x40,0x78,0x2d,0x3a,0xe9,0x64,0x1f,0x92,0x90,0x7d,0x39,0x6f,0xe0,0x89,0x30];
const KEY=[0x06,0x77,0x5f,0x87,0x91,0x8d,0xd4,0x23,0x00,0x5d,0xf1,0xd8,0xcf,0x0c,0x14,0x2b], MAGIC=[0x11,0x22,0x33,0x33,0x22,0x11], MASK=0x9999;
function ks(d){const o=Array(272).fill(0),b=d.slice(0,16); for(let i=0;i<16;i++)o[i]=d[i]; let x=0; for(const v of d)x^=v; b.push(x&255); for(let r=0;r<16;r++){for(let i=0;i<17;i++)b[i]=((b[i]<<3)|(b[i]>>>5))&255; let p=(r+1)%17; for(let j=0;j<16;j++){o[16+r*16+j]=(KS[15+r*16-j]+b[p])&255; if(++p>16)p=0;}} return o;}
function fib(s){const r={},M=0xffffffff; [r[16],r[17],r[3],r[4],r[5],r[6],r[7],r[19],r[20],r[21],r[22],r[23],r[24],r[25],r[26],r[27]]=s; r[28]=(r[17]+r[16]*2)&M;r[16]=(r[17]+r[16])&M;r[17]=(r[4]+r[3]*2)&M;r[3]=(r[4]+r[3])&M;r[4]=(r[6]+r[5]*2)&M;r[5]=(r[6]+r[5])&M;r[6]=(r[19]+r[7]*2)&M;r[7]=(r[19]+r[7])&M;r[19]=(r[21]+r[20]*2)&M;r[20]=(r[21]+r[20])&M;r[21]=(r[23]+r[22]*2)&M;r[22]=(r[23]+r[22])&M;r[23]=(r[25]+r[24]*2)&M;r[24]=(r[25]+r[24])&M;r[25]=(r[27]+r[26]*2)&M;r[26]=(r[27]+r[26])&M;
 r[27]=(r[22]+r[19]*2)&M;r[19]=(r[22]+r[19])&M;r[22]=(r[26]+r[23]*2)&M;r[23]=(r[26]+r[23])&M;r[26]=(r[16]+r[17]*2)&M;r[16]=(r[17]+r[16])&M;r[17]=(r[5]+r[6]*2)&M;r[5]=(r[6]+r[5])&M;r[6]=(r[20]+r[21]*2)&M;r[20]=(r[21]+r[20])&M;r[21]=(r[24]+r[25]*2)&M;r[24]=(r[25]+r[24])&M;r[25]=(r[7]+r[28]*2)&M;r[7]=(r[7]+r[28])&M;r[28]=(r[3]+r[4]*2)&M;r[3]=(r[4]+r[3])&M;
 r[4]=(r[24]+r[6]*2)&M;r[6]=(r[24]+r[6])&M;r[24]=(r[3]+r[25]*2)&M;r[3]=(r[25]+r[3])&M;r[25]=(r[19]+r[22]*2)&M;r[19]=(r[22]+r[19])&M;r[22]=(r[16]+r[17]*2)&M;r[16]=(r[17]+r[16])&M;r[17]=(r[20]+r[21]*2)&M;r[20]=(r[21]+r[20])&M;r[21]=(r[7]+r[28]*2)&M;r[7]=(r[7]+r[28])&M;r[28]=(r[5]+r[27]*2)&M;r[5]=(r[27]+r[5])&M;r[27]=(r[23]+r[26]*2)&M;r[23]=(r[23]+r[26])&M;
 r[26]=(r[7]+r[17]*2)&M;r[17]=(r[17]+r[7])&M;r[7]=(r[23]+r[28]*2)&M;r[23]=(r[23]+r[28])&M;r[28]=(r[6]+r[24]*2)&M;r[6]=(r[6]+r[24])&M;r[24]=(r[19]+r[22]*2)&M;r[19]=(r[19]+r[22])&M;r[22]=(r[20]+r[21]*2)&M;r[20]=(r[20]+r[21])&M;r[21]=(r[5]+r[27]*2)&M;r[5]=(r[27]+r[5])&M;r[27]=(r[16]+r[4]*2)&M;r[16]=(r[4]+r[16])&M;r[4]=(r[3]+r[25]*2)&M;r[3]=(r[25]+r[3])&M; return [r[26],r[17],r[7],r[23],r[28],r[6],r[24],r[19],r[22],r[20],r[21],r[5],r[27],r[16],r[4],r[3]].map(v=>v&255);}
function cm(s,k,ph){return s.map((v,i)=>((1<<i)&MASK)?(ph===3?(v^k[i]):((k[i]+v)&255)):(ph===3?((k[i]+v)&255):(v^k[i])))}
function sb(s){return s.map((v,i)=>[0,3,4,7,8,11,12,15].includes(i)?S[v]:I[v])}
function bc(inp,ek,mode){let s=inp.slice(),ini=inp.slice(); s=cm(s,ek.slice(0,16),3);s=sb(s);s=cm(s,ek.slice(16,32),5); for(let n=1;n<=8;n++){s=fib(s);const off=n*32;if(n===8){s=cm(s,ek.slice(256,272),3);break;} if(mode!==0&&n===2)s=s.map((v,i)=>((1<<i)&MASK)?(v^ini[i]):((ini[i]+v)&255)); s=cm(s,ek.slice(off,off+16),3);s=sb(s);s=cm(s,ek.slice(off+16,off+32),5);} return s;}
function encryptChallenge(input){const x=Array.from(input),ekey=Array.from({length:16},(_,i)=>MAGIC[i%6]); const c=bc(x.slice(0,16),ks(KEY),0); for(let i=0;i<16;i++)c[i]=(ekey[i]+(c[i]^x[i]))&255; const o=[(KEY[0]-0x17)&255,KEY[1]^0xe5,(KEY[2]-0x21)&255,KEY[3]^0xc1,(KEY[4]-0x4d)&255,KEY[5]^0xa7,(KEY[6]-0x6b)&255,KEY[7]^0x83,KEY[8]^0xe9,(KEY[9]-0x1b)&255,KEY[10]^0xdf,(KEY[11]-0x3f)&255,KEY[12]^0xb3,(KEY[13]-0x59)&255,KEY[14]^0x95,(KEY[15]-0x7d)&255]; return Uint8Array.from(bc(c,ks(o),1));}
function authSelfTest(){const c=Uint8Array.from([0x70,0xb7,0x59,0x92,0xe0,0x5e,0xa7,0x8f,0xec,0x53,0x3b,0xa1,0x29,0x79,0xb5,0x90]); const exp='ffe9e6c80ce1f40f5cceae20831c5879'; const got=[...encryptChallenge(c)].map(x=>x.toString(16).padStart(2,'0')).join(''); return {ok:got===exp,got,expected:exp};}

const $ = (id) => document.getElementById(id);
const state = {
  backendFamily: DEVICE_FAMILY.F1,
  device: null,
  server: null,
  writer: null,
  notifier: null,
  jpeg: null,
  payload: null,
  animationPayload: null,
  animationFrames: null,
  animationMeta: null,
  e91AviPayload: null,
  e91: { aeWrite:null, fdWrite:null, notify:[], queue:[], auth:false, seq:1, qixSeq:0, battery:null, fileCompleteAuto:false, fileCompleteHandled:false },
  lastDeviceInfo: null,
  preferredMac: normalizeMac(new URLSearchParams(location.search).get('mac') || ''),
  sending: false,
  pendingTransferAck: null,
  postTransferInfoWaiter: null,
  imageBitmap: null,
  crop: { zoom: 1, offsetX: 0, offsetY: 0 },
  drag: null,
  animCropSource: null,
  animCrop: { zoom: 1, offsetX: 0, offsetY: 0 },
  animDrag: null,
  animPreviewPlaying: false,
  animPreviewTimer: null,
  animPreviewIndex: 0,
  animPreviewBitmap: null,
};

function ts() {
  return new Date().toISOString();
}
function log(message, data) {
  let line = `[${ts()}] ${message}`;
  if (data !== undefined) line += ` ${typeof data === 'string' ? data : JSON.stringify(data)}`;
  const area = $('debugLog');
  area.value += (area.value ? '\n' : '') + line;
  area.scrollTop = area.scrollHeight;
  console.log(line);
}
function bytesToHex(bytes, limit = 256) {
  const a = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const view = a.slice(0, limit);
  const s = [...view].map(b => b.toString(16).padStart(2, '0')).join(' ').toUpperCase();
  return a.length > limit ? `${s} … (+${a.length-limit} bytes)` : s;
}
function normalizeMac(value) {
  const hex = String(value || '').replace(/[^0-9a-f]/gi, '').toLowerCase();
  return hex.length === 12 ? hex : '';
}
function readMap() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}
function writeMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}
function setStatus(connected, text) {
  $('statusChip').textContent = text || (connected ? '接続済み' : '未接続');
  $('statusChip').className = `status-chip ${connected ? 'connected' : 'disconnected'}`;
  $('connectionState').textContent = text || (connected ? '接続済み' : '未接続');
  $('disconnectBtn').disabled = !connected;
  $('sendHexBtn').disabled = !connected;
  updateSendButton();
}
function updateSendButton() {
  const f1 = state.backendFamily === DEVICE_FAMILY.F1;
  const connected = !!state.server?.connected;
  $('sendImageBtn').disabled = !(connected && !state.sending && (f1 ? (state.writer && state.payload) : (state.e91.aeWrite && state.jpeg)));
  $('sendAnimBtn').disabled = !(connected && !state.sending && (f1 ? (state.writer && state.animationPayload) : (state.e91.aeWrite && state.e91AviPayload)));
}
function bindDevice(device) {
  state.device = device;
  $('deviceName').value = device?.name || '(名称なし)';
  $('deviceId').textContent = device?.id || '-';
  if (device) device.addEventListener('gattserverdisconnected', onDisconnected, { once: true });
}
function onDisconnected() {
  log('GATT disconnected');
  state.server = state.writer = state.notifier = null;
  Object.assign(state.e91, { aeWrite:null, fdWrite:null, notify:[], queue:[], auth:false, seq:1, qixSeq:0, fileCompleteAuto:false, fileCompleteHandled:false });
  setStatus(false);
}

async function connectDevice(device, rememberForMac = true) {
  state.backendFamily = DEVICE_FAMILY.F1;
  if (!device) throw new Error('Bluetooth device is not selected');
  bindDevice(device);
  log('Connecting', { name: device.name, id: device.id });
  const server = await device.gatt.connect();
  const service = await server.getPrimaryService(UUID.service);
  const writer = await service.getCharacteristic(UUID.write);
  const notifier = await service.getCharacteristic(UUID.notify);

  notifier.addEventListener('characteristicvaluechanged', onNotify);
  await notifier.startNotifications();

  state.server = server;
  state.writer = writer;
  state.notifier = notifier;
  setStatus(true, `接続済み: ${device.name || 'E-badge'}`);
  log('GATT ready', UUID);

  if (rememberForMac && state.preferredMac) {
    const map = readMap();
    map[state.preferredMac] = { deviceId: device.id, name: device.name || '', updatedAt: Date.now() };
    writeMap(map);
    log('Stored preferred device mapping', { mac: state.preferredMac, deviceId: device.id });
  }
}

async function connectE91Device(device) {
  if (!device) throw new Error('Bluetooth device is not selected');
  const st = authSelfTest();
  if (!st.ok) throw new Error('JieLi auth self-test failed');
  state.backendFamily = DEVICE_FAMILY.E91;
  bindDevice(device);
  log('Connecting E91/JieLi', { name:device.name, id:device.id, authSelfTest:st.ok });
  const server = await device.gatt.connect();
  const ae = await server.getPrimaryService(E91_UUID.aeService);
  const aeWrite = await ae.getCharacteristic(E91_UUID.aeWrite);
  const aeNotify = await ae.getCharacteristic(E91_UUID.aeNotify);
  const fd = await server.getPrimaryService(E91_UUID.fdService);
  const fdWrite = await fd.getCharacteristic(E91_UUID.fd02);
  const notifies = [aeNotify];
  for (const id of [E91_UUID.fd01,E91_UUID.fd03,E91_UUID.fd05]) {
    try { notifies.push(await fd.getCharacteristic(id)); } catch (e) { log('Optional notify characteristic missing', { uuid:id, message:e.message }); }
  }
  for (const c of notifies) {
    c.addEventListener('characteristicvaluechanged', onE91Notify);
    await c.startNotifications();
    log('Notify enabled', { uuid:c.uuid });
  }
  state.server = server;
  state.writer = aeWrite; // manual HEX uses the primary RCSP writer on E91
  state.notifier = aeNotify;
  Object.assign(state.e91, { aeWrite, fdWrite, notify:notifies, queue:[], auth:false, seq:1, qixSeq:0, fileCompleteAuto:false, fileCompleteHandled:false });
  setStatus(true, `接続済み: ${device.name || 'E91'} (ZRun/JieLi)`);
  updateBackendUi();
  updateSendButton();
  log('E91 GATT ready', { ae:E91_UUID.aeService, fd:E91_UUID.fdService });
}

async function chooseDevice() {
  if (!navigator.bluetooth) throw new Error('Web Bluetooth is not supported in this browser');
  const family = $('deviceFamily')?.value || DEVICE_FAMILY.F1;
  if (family === DEVICE_FAMILY.E91) {
    const device = await navigator.bluetooth.requestDevice({
      filters: [{ namePrefix:'E' }],
      optionalServices: [E91_UUID.aeService,E91_UUID.fdService,E91_UUID.batteryService],
    });
    await connectE91Device(device);
    return;
  }
  const device = await navigator.bluetooth.requestDevice({
    filters: [
      { name: 'E-badge' },
      { services: ['0000af30-0000-1000-8000-00805f9b34fb'] },
    ],
    optionalServices: [UUID.service],
  });
  await connectDevice(device, true);
}

async function connectPreferred() {
  if (($('deviceFamily')?.value || DEVICE_FAMILY.F1) === DEVICE_FAMILY.E91) return chooseDevice();
  if (!navigator.bluetooth) throw new Error('Web Bluetooth is not supported in this browser');
  if (!navigator.bluetooth.getDevices) {
    log('navigator.bluetooth.getDevices() is not available; opening chooser');
    return chooseDevice();
  }

  const devices = await navigator.bluetooth.getDevices();
  log('Previously permitted Bluetooth devices', devices.map(d => ({ name:d.name, id:d.id })));

  let preferred = null;
  if (state.preferredMac) {
    const mapping = readMap()[state.preferredMac];
    if (mapping?.deviceId) preferred = devices.find(d => d.id === mapping.deviceId) || null;
  }
  if (!preferred && devices.length === 1) preferred = devices[0];
  if (!preferred) {
    log('No matching previously permitted device; opening chooser');
    return chooseDevice();
  }
  await connectDevice(preferred, false);
}

function onNotify(event) {
  const bytes = new Uint8Array(event.target.value.buffer, event.target.value.byteOffset, event.target.value.byteLength);
  log(`RX notify (${bytes.length} bytes)`, bytesToHex(bytes));
  const parsed = parseNotify(bytes);
  if (!parsed) return;
  log('RX parsed', parsed);

  if (parsed.opcode === 0x0B && parsed.text === '{GetPacketSuccess}') {
    parsed.receivedAtMs = performance.now();
    state.pendingTransferAck?.resolve(parsed);
    state.pendingTransferAck = null;
  }

  if (parsed.opcode === 0x0D && parsed.json) state.lastDeviceInfo = parsed.json;

  if (parsed.opcode === 0x0D && state.postTransferInfoWaiter) {
    state.postTransferInfoWaiter.resolve(parsed);
    state.postTransferInfoWaiter = null;
  }
}

function parseNotify(bytes) {
  if (bytes.length < 6 || bytes[0] !== 0xA0) return null;
  const len = bytes[4];
  if (5 + len >= bytes.length) return null;
  const payload = bytes.slice(5, 5 + len);
  let text = '';
  try { text = new TextDecoder().decode(payload); } catch {}
  const checksumOk = bytes.reduce((a,b) => (a+b)&0xff, 0) === 0;
  let json = null;
  if (text.startsWith('{') && text.endsWith('}')) {
    try { json = JSON.parse(text); } catch {}
  }
  return { opcode: bytes[1], length: len, text, json, checksumOk };
}

function additiveChecksum(bytes) {
  let sum = 0;
  for (const b of bytes) sum = (sum + b) & 0xff;
  return (-sum) & 0xff;
}

function makeFrame(opcode, total, index, data) {
  const frame = new Uint8Array(8 + data.length + 1);
  frame[0] = 0xF1;
  frame[1] = opcode;
  frame[2] = (total >>> 8) & 0xff;
  frame[3] = total & 0xff;
  frame[4] = (index >>> 8) & 0xff;
  frame[5] = index & 0xff;
  frame[6] = (data.length >>> 8) & 0xff;
  frame[7] = data.length & 0xff;
  frame.set(data, 8);
  frame[frame.length - 1] = additiveChecksum(frame.slice(0, -1));
  return frame;
}

function createImbHeader(jpegLength, width = IMAGE.width, height = IMAGE.height) {
  const b = new Uint8Array(36);
  const v = new DataView(b.buffer);
  b.set([0x49,0x4D,0x42,0x00], 0); // IMB\0
  v.setUint32(0x04, 4, true);
  v.setUint32(0x08, 32 + jpegLength, true); // observed: IMB size minus 4
  v.setUint32(0x0C, 11, true);
  v.setUint16(0x10, width, true);
  v.setUint16(0x12, height, true);
  v.setUint32(0x14, 36, true);
  v.setUint32(0x18, jpegLength, true);
  return b;
}

function concatBytes(...parts) {
  const total = parts.reduce((n,p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) { out.set(p, offset); offset += p.length; }
  return out;
}


function e91HexBytes(s) {
  const c = s.replace(/[^0-9a-f]/gi, '');
  const out = new Uint8Array(c.length / 2);
  for (let i=0; i<out.length; i++) out[i] = parseInt(c.slice(i*2,i*2+2),16);
  return out;
}
function e91ParseFE(raw) {
  if (raw.length < 8 || raw[0]!==0xfe || raw[1]!==0xdc || raw[2]!==0xba || raw[raw.length-1]!==0xef) return null;
  const len=(raw[5]<<8)|raw[6]; if (raw.length!==8+len) return null;
  return { flag:raw[3], cmd:raw[4], body:raw.slice(7,-1) };
}
function e91BuildFE(flag,cmd,body) {
  const out=new Uint8Array(8+body.length); out.set([0xfe,0xdc,0xba,flag,cmd,(body.length>>8)&255,body.length&255]); out.set(body,7); out[out.length-1]=0xef; return out;
}
function e91ParseQix(raw) {
  if (raw.length<6 || raw[0]!==0x9e) return null;
  const n=raw[4]|(raw[5]<<8); if(raw.length<6+n) return null;
  return { flag:raw[2], cmd:raw[3], payload:raw.slice(6,6+n) };
}
async function e91Write(ch,data) {
  const a=Uint8Array.from(data);
  if(ch.properties.writeWithoutResponse && ch.writeValueWithoutResponse) await ch.writeValueWithoutResponse(a); else await ch.writeValue(a);
}
async function e91WaitRaw(pred,timeout=5000,label='notification') {
  const started=performance.now();
  while(performance.now()-started<timeout) {
    for(let i=0;i<state.e91.queue.length;i++) { const r=state.e91.queue[i]; if(pred(r)){state.e91.queue.splice(i,1);return r;} }
    await sleep(20);
  }
  throw new Error(`timeout waiting for ${label}`);
}
async function e91WaitFE(pred,timeout=8000,label='FE frame') {
  const r=await e91WaitRaw(x=>{const f=e91ParseFE(x);return f&&pred(f)},timeout,label); return e91ParseFE(r);
}
function e91Crc16(data) { let crc=0; for(const b of data){crc^=b<<8;for(let i=0;i<8;i++)crc=(crc&0x8000)?((crc<<1)^0x1021):(crc<<1);crc&=0xffff;} return crc; }
function e91BuildFilePathResponse(seq, mode='image') {
  const d=new Date(); const ds=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}${String(d.getSeconds()).padStart(2,'0')}`;
  const ext=(mode==='image'||mode==='qr')?'.jpg':'.avi'; const s=`\u555C${ds}${ext}`;
  const p=new Uint8Array(s.length*2+2); for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);p[i*2]=c&255;p[i*2+1]=(c>>8)&255;}
  const b=new Uint8Array(2+p.length); b[0]=0;b[1]=seq;b.set(p,2);return b;
}
function onE91Notify(e) {
  const v=e.target.value; if(!v)return;
  const raw=new Uint8Array(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength)),f=e91ParseFE(raw),q=e91ParseQix(raw);
  if(f) log(`RX E91 FE flag=0x${f.flag.toString(16)} cmd=0x${f.cmd.toString(16)} body=${bytesToHex(f.body)}`);
  else if(q) log(`RX E91 QIX cmd=0x${q.cmd.toString(16)} payload=${bytesToHex(q.payload)}`);
  else log(`RX E91 RAW ${bytesToHex(raw)}`);
  if(state.e91.fileCompleteAuto && f && f.flag===0xc0 && f.cmd===0x20 && !state.e91.fileCompleteHandled) {
    state.e91.fileCompleteHandled=true; const seq=f.body[0]??0;
    const mode=state.e91.uploadMode||'image'; const resp=e91BuildFE(0x00,0x20,e91BuildFilePathResponse(seq,mode));
    log(`E91 AUTO-RESPOND cmd 0x20 seq=${seq} mode=${mode}`);
    e91Write(state.e91.aeWrite,resp).catch(err=>log('E91 cmd 0x20 response failed',{message:err.message}));
  }
  state.e91.queue.push(raw); if(state.e91.queue.length>500) state.e91.queue.shift();
}
async function e91Authenticate() {
  if(state.e91.auth)return;
  state.e91.queue.length=0;
  const init=new Uint8Array(17);init[0]=0;crypto.getRandomValues(init.subarray(1));log('E91 Auth TX init',bytesToHex(init));await e91Write(state.e91.aeWrite,init);
  const r1=await e91WaitRaw(r=>r.length===17&&r[0]===1,5000,'auth response');log('E91 Auth RX response',bytesToHex(r1));
  await e91Write(state.e91.aeWrite,Uint8Array.of(2,0x70,0x61,0x73,0x73));
  const ch=await e91WaitRaw(r=>r.length===17&&r[0]===0,5000,'auth challenge');log('E91 Auth RX challenge',bytesToHex(ch));
  const enc=encryptChallenge(ch.slice(1)),out=new Uint8Array(17);out[0]=1;out.set(enc,1);await e91Write(state.e91.aeWrite,out);
  await e91WaitRaw(r=>r.length>=5&&r[0]===2&&r[1]===0x70&&r[2]===0x61&&r[3]===0x73&&r[4]===0x73,5000,'auth pass');
  state.e91.auth=true; log('E91 Auth SUCCESS'); updateBackendUi();
}
async function e91SendFE(flag,cmd,body) { const f=e91BuildFE(flag,cmd,body);log(`TX E91 FE flag=0x${flag.toString(16)} cmd=0x${cmd.toString(16)} len=${body.length}`);await e91Write(state.e91.aeWrite,f); }
function e91Attrs(payload,names) { const out=[]; for(let i=0;i<payload.length;){const len=payload[i];if(!len||i+1+len>payload.length)break;const type=payload[i+1],data=payload.slice(i+2,i+1+len);let decoded='';if(data.length&&[...data].every(b=>b>=0x20&&b<=0x7e))decoded=new TextDecoder().decode(data);else if(data.length===1)decoded=String(data[0]);else if(data.length===2)decoded=String((data[0]<<8)|data[1]);out.push({type,name:names[type]||`attr_${type}`,data:bytesToHex(data),decoded});i+=1+len;} return out; }
const E91_TARGET={0:'protocol_version',1:'power_up_sys_info',2:'edr_addr',3:'platform',4:'function_info',5:'firmware_info',6:'sdk_type',7:'uboot_version',8:'support_double_backup',9:'mandatory_upgrade_flag',10:'vid_pid',11:'auth_key',12:'project_code',13:'protocol_mtu',14:'allow_connect',16:'name',17:'connect_ble_only',18:'peripherals_support',19:'dev_support_func',20:'recode_file_transfer',21:'file_transfer',31:'custom_ver'};
const E91_SYS={0:'battery',1:'volume',2:'music_dev_status',3:'err',4:'eq',5:'file_type',6:'cur_mode_type',7:'light',8:'fm_tx',9:'emitter_mode',10:'emitter_connect_status',15:'phone_status'};
async function e91Rcsp(cmd,param) { await e91Authenticate(); const seq=state.e91.seq&255;state.e91.seq=(seq+1)&255;if(state.e91.seq===0)state.e91.seq=1;const body=new Uint8Array(1+param.length);body[0]=seq;body.set(param,1);await e91SendFE(0xc0,cmd,body);return e91WaitFE(f=>f.cmd===cmd&&((f.flag&0x80)===0),10000,`cmd 0x${cmd.toString(16)}`); }
async function e91GetInfo() {
  if(state.backendFamily!==DEVICE_FAMILY.E91) throw new Error('E91/ZRun backendを選択してください');
  const a=await e91Rcsp(0x03,Uint8Array.of(0xff,0xff,0xff,0xff,0x00)),target=e91Attrs(a.body.slice(2),E91_TARGET);
  let sys=[]; try { const b=await e91Rcsp(0x07,Uint8Array.of(0xff,0xff,0xff,0xff,0xff));sys=e91Attrs(b.body.slice(3),E91_SYS); } catch(e){log('E91 SysInfo failed',{message:e.message});}
  $('e91Info').textContent=JSON.stringify({target,sys},null,2);log('E91 DeviceInfo',{target,sys});
}
async function e91Battery() {
  if(state.backendFamily!==DEVICE_FAMILY.E91) throw new Error('E91/ZRun backendを選択してください');
  try {const s=await state.server.getPrimaryService(E91_UUID.batteryService),c=await s.getCharacteristic(E91_UUID.batteryLevel),v=await c.readValue();if(v.byteLength<1)throw new Error('Battery characteristic returned zero bytes');state.e91.battery=v.getUint8(0);$('e91Battery').textContent=`${state.e91.battery}%`;log('E91 Battery standard',{level:state.e91.battery});return;}catch(e){log('E91 Battery standard unavailable',{message:e.message});}
  const seq=state.e91.qixSeq&15;state.e91.qixSeq=(seq+1)&15; const inner=Uint8Array.of(((seq&15)<<3)|0x02,0x29,0x01,0x00,0x80);let sum=0;for(const b of inner)sum=(sum+b)&255;const f=new Uint8Array(2+inner.length);f[0]=0x9e;f[1]=sum;f.set(inner,2);await e91Write(state.e91.fdWrite,f);
  const r=await e91WaitRaw(x=>{const q=e91ParseQix(x);return q&&q.cmd===0x27},5000,'Qix battery'),q=e91ParseQix(r);if(q.payload.length<2)throw new Error('short Qix battery response');state.e91.battery=q.payload[1];$('e91Battery').textContent=`${state.e91.battery}%${q.payload[0]?' (charging)':''}`;log('E91 Battery Qix',{charging:q.payload[0],level:state.e91.battery});
}
function putFourCC(out,off,s){for(let i=0;i<4;i++)out[off+i]=s.charCodeAt(i)||0;}
function buildMjpegAvi(jpegFrames, intervalMs, width=368, height=368) {
  if(!jpegFrames?.length) throw new Error('AVI needs JPEG frames');
  const frameCount=jpegFrames.length, maxFrame=Math.max(...jpegFrames.map(x=>x.length));
  const hdrlSize=4+(8+56)+(8+(4+(8+56)+(8+40)));
  let moviData=4; for(const f of jpegFrames)moviData+=8+f.length+(f.length&1);
  const moviChunkSize=4+(moviData-4); // includes 'movi' + chunks
  const idxSize=frameCount*16;
  const total=12+(8+hdrlSize)+(8+moviChunkSize)+(8+idxSize);
  const out=new Uint8Array(total);const v=new DataView(out.buffer);let p=0;
  const cc=s=>{putFourCC(out,p,s);p+=4};const u32=n=>{v.setUint32(p,n>>>0,true);p+=4};const u16=n=>{v.setUint16(p,n&0xffff,true);p+=2};
  cc('RIFF');u32(total-8);cc('AVI ');
  cc('LIST');u32(hdrlSize);cc('hdrl');
  cc('avih');u32(56);u32(Math.max(1,Math.round(intervalMs*1000)));u32(0);u32(0);u32(0x10);u32(frameCount);u32(0);u32(1);u32(maxFrame);u32(width);u32(height);u32(0);u32(0);u32(0);u32(0);
  const strlPayload=4+(8+56)+(8+40);cc('LIST');u32(strlPayload);cc('strl');
  cc('strh');u32(56);cc('vids');cc('MJPG');u32(0);u16(0);u16(0);u32(0);u32(intervalMs);u32(1000);u32(0);u32(frameCount);u32(maxFrame);u32(0xffffffff);u32(0);u16(0);u16(0);u16(width);u16(height);
  cc('strf');u32(40);u32(40);v.setInt32(p,width,true);p+=4;v.setInt32(p,height,true);p+=4;u16(1);u16(24);cc('MJPG');u32(width*height*3);u32(0);u32(0);u32(0);u32(0);
  cc('LIST');u32(moviChunkSize);const moviTagPos=p;cc('movi');
  const entries=[];let rel=4;
  for(const f of jpegFrames){entries.push({rel,size:f.length});cc('00dc');u32(f.length);out.set(f,p);p+=f.length;if(f.length&1)out[p++]=0;rel+=8+f.length+(f.length&1);}
  cc('idx1');u32(idxSize);for(const e of entries){cc('00dc');u32(0x10);u32(e.rel);u32(e.size);}
  if(p!==total) throw new Error(`AVI size mismatch ${p} != ${total}`);
  return out;
}
function aviSelfTest() { const tiny=[Uint8Array.of(0xff,0xd8,0xff,0xd9),Uint8Array.of(0xff,0xd8,0xff,0xd9)];const a=buildMjpegAvi(tiny,100);return new TextDecoder().decode(a.slice(0,4))==='RIFF'&&new TextDecoder().decode(a.slice(8,12))==='AVI '&&a.length>200; }
async function e91UploadFile(payload, uploadMode='image', progress=()=>{}, delay=3) {
  if(!payload?.length)throw new Error('payload is empty'); if(!state.e91.aeWrite)throw new Error('E91 not connected'); await e91Authenticate();state.e91.queue.length=0;state.e91.uploadMode=uploadMode;state.e91.fileCompleteAuto=false;state.e91.fileCompleteHandled=false;let seq=0;
  log('E91 upload phase 1: session reset',{mode:uploadMode,bytes:payload.length});await e91SendFE(0xc0,0x06,Uint8Array.of(0x02,0x00,0x01));seq=1;try{await e91Write(state.e91.fdWrite,e91HexBytes('9EBD0B600D0003'));await e91WaitFE(f=>f.cmd===0x06,3000,'ack 0x06')}catch(e){log('E91 0x06 ack not observed, continuing',{message:e.message});}
  const now=new Date(),tp=Uint8Array.of(0x9e,0x45,0x08,0x02,0x07,0x00,now.getFullYear()&255,(now.getFullYear()>>8)&255,now.getMonth()+1,now.getDate(),0,now.getHours(),now.getMinutes());await e91Write(state.e91.fdWrite,tp);await sleep(20);await e91Write(state.e91.fdWrite,e91HexBytes('9E200816010001'));await sleep(20);await e91Write(state.e91.fdWrite,e91HexBytes('9EB50B29010080'));await sleep(200);
  try{await e91SendFE(0xc0,0x03,Uint8Array.of(seq++,0xff,0xff,0xff,0xff,0x01));await e91Write(state.e91.fdWrite,e91HexBytes('9ED30BC6010001'));await sleep(20);await e91Write(state.e91.fdWrite,e91HexBytes('9E3008200200FF07'));await e91WaitFE(f=>f.cmd===0x03,3000,'ack 0x03')}catch(e){log('E91 phase 3 best-effort failed',{message:e.message});}
  try{await e91SendFE(0xc0,0x07,Uint8Array.of(seq++,0xff,0xff,0xff,0xff,0xff));await e91Write(state.e91.fdWrite,e91HexBytes('9E2B08FF02002200'));await sleep(40);await e91Write(state.e91.fdWrite,e91HexBytes('9E2D08FF02002400'));await e91WaitFE(f=>f.cmd===0x07,3000,'ack 0x07')}catch(e){log('E91 phase 4 best-effort failed',{message:e.message});}
  await e91Write(state.e91.fdWrite,e91HexBytes('9EB50B29010080'));await sleep(400);await e91Write(state.e91.fdWrite,e91HexBytes('9ED30BC6010001'));try{await e91WaitRaw(r=>r.length>=5&&r[0]===0x9e&&(r[3]===0xc7||r[2]===0xc7),3000,'FD C7')}catch{}await e91Write(state.e91.fdWrite,e91HexBytes('9EF40BDC01000C'));try{await e91WaitRaw(r=>r.length>=4&&r[0]===0x9e&&r[1]===0xe6,3000,'FD ready')}catch{}
  await e91SendFE(0xc0,0x21,Uint8Array.of(seq++,0));await e91WaitFE(f=>f.cmd===0x21,8000,'ack 0x21');await e91SendFE(0xc0,0x27,Uint8Array.of(seq++,0,0,0,0,2,1));await e91WaitFE(f=>f.cmd===0x27,8000,'ack 0x27');
  const name=`${Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0')}.tmp`,nb=new TextEncoder().encode(name),fc=e91Crc16(payload);const meta=new Uint8Array(1+4+2+nb.length+1);meta[0]=seq++;meta[1]=(payload.length>>>24)&255;meta[2]=(payload.length>>>16)&255;meta[3]=(payload.length>>>8)&255;meta[4]=payload.length&255;meta[5]=(fc>>8)&255;meta[6]=fc&255;meta.set(nb,7);meta[meta.length-1]=0;
  log('E91 metadata',{layout:'verified-no-random2',name,bytes:payload.length,crc16:`0x${fc.toString(16).padStart(4,'0')}`});await e91SendFE(0xc0,0x1b,meta);const ma=await e91WaitFE(f=>f.cmd===0x1b,8000,'ack 0x1b');const status=ma.body[0]??255;if(status!==0)throw new Error(`E91 metadata rejected: 0x${status.toString(16)}`);let chunkSize=490;if(ma.body.length>=4){const n=(ma.body[2]<<8)|ma.body[3];if(n>0&&n<=4096)chunkSize=n;}
  state.e91.fileCompleteAuto=true;state.e91.fileCompleteHandled=false;let dataSeq=seq,totalBytesSent=0;
  const sendWindow=async(offset,winSize)=>{let slot=0,bytes=0;while(bytes<winSize){const off=offset+bytes;if(off>=payload.length)break;const len=Math.min(chunkSize,winSize-bytes,payload.length-off),part=payload.slice(off,off+len),crc=e91Crc16(part),b=new Uint8Array(5+part.length);b[0]=dataSeq&255;b[1]=0x1d;b[2]=slot&255;b[3]=(crc>>8)&255;b[4]=crc&255;b.set(part,5);await e91SendFE(0x80,0x01,b);dataSeq=(dataSeq+1)&255;slot=(slot+1)&7;bytes+=len;totalBytesSent+=len;progress(Math.min(1,totalBytesSent/payload.length));if(delay>0 && !(offset===0&&winSize<=chunkSize))await sleep(delay);}};
  let ack=await e91WaitFE(f=>f.flag===0x80&&f.cmd===0x1d,10000,'initial window ack');while(true){if(ack.cmd===0x1d&&ack.body.length>=8){const st=ack.body[1],win=(ack.body[2]<<8)|ack.body[3],off=((ack.body[4]<<24)|(ack.body[5]<<16)|(ack.body[6]<<8)|ack.body[7])>>>0;log('E91 Window ACK',{status:st,winSize:win,nextOffset:off});if(st!==0)throw new Error(`E91 window status 0x${st.toString(16)}`);await sendWindow(off,win);}const f=await e91WaitFE(x=>(x.flag===0x80&&x.cmd===0x1d)||x.cmd===0x20||x.cmd===0x1c,15000,'window/file complete');if(f.cmd===0x20){if(!state.e91.fileCompleteHandled){const ds=f.body[0]??dataSeq;await e91SendFE(0x00,0x20,e91BuildFilePathResponse(ds,uploadMode));state.e91.fileCompleteHandled=true;}const close=await e91WaitFE(x=>x.cmd===0x1c,15000,'session close'),ds=close.body[0]??dataSeq,st=close.body[1]??255;await e91SendFE(0x00,0x1c,Uint8Array.of(0,ds));if(st!==0)throw new Error(`E91 session close status 0x${st.toString(16)}`);break;}if(f.cmd===0x1c){const ds=f.body[0]??dataSeq,st=f.body[1]??255;await e91SendFE(0x00,0x1c,Uint8Array.of(0,ds));if(st!==0)throw new Error(`E91 session close status 0x${st.toString(16)}`);break;}ack=f;}
  state.e91.fileCompleteAuto=false;progress(1);log('E91 UPLOAD SUCCESS',{bytes:payload.length,mode:uploadMode});
}
function updateBackendUi() {
  const e91=($('deviceFamily')?.value||state.backendFamily)===DEVICE_FAMILY.E91; state.backendFamily=e91?DEVICE_FAMILY.E91:DEVICE_FAMILY.F1;
  if($('connectionService')) $('connectionService').textContent=e91?E91_UUID.aeService:UUID.service;
  if($('connectionWrite')) $('connectionWrite').textContent=e91?`${E91_UUID.aeWrite} (+ FD02)`:UUID.write;
  if($('connectionNotify')) $('connectionNotify').textContent=e91?`${E91_UUID.aeNotify} (+ FD01/03/05)`:UUID.notify;
  if($('e91Actions')) $('e91Actions').classList.toggle('hidden',!e91);
  if($('e91Details')) $('e91Details').classList.toggle('hidden',!e91);
  if($('animProtocolMode')) $('animProtocolMode').disabled=e91;
  if(e91 && $('animProtocolSummary')) $('animProtocolSummary').textContent='MJPEG AVI / RCSP (E91実機確認待ち)';
  updateSendButton();
}

function makePicturePayload(jpegBytes) {
  const prefix = new TextEncoder().encode('{"type":6,"data":');
  const imb = createImbHeader(jpegBytes.length);
  const suffix = new TextEncoder().encode('}');
  return concatBytes(prefix, imb, jpegBytes, suffix);
}


function writeU32LE(view, offset, value) {
  view.setUint32(offset, value >>> 0, true);
}

function makeAnimationPayload(jpegFrames, intervalMs, containerType = 5) {
  if (!Array.isArray(jpegFrames) || jpegFrames.length < 2) throw new Error('Animation needs at least 2 frames');
  const frameCount = jpegFrames.length;
  const enc = new TextEncoder();
  const prefix = enc.encode(`{"type":${containerType},"data":`);
  const suffix = enc.encode('}');
  const pathText = `output/${intervalMs}ms`;
  const pathBytes = enc.encode(pathText);
  if (pathBytes.length > 12) throw new Error(`Animation path field is too long: ${pathText}`);

  const firstRecordOffset = 32 + frameCount * 16;
  const recordOffsets = [];
  let cursor = firstRecordOffset;
  for (const jpeg of jpegFrames) {
    recordOffsets.push(cursor);
    cursor += 32 + jpeg.length;
  }
  const dataLength = cursor;
  const data = new Uint8Array(dataLength);
  const view = new DataView(data.buffer);

  // Confirmed from HCI capture: 0x12345678, directory-size field, frame count, frame interval.
  writeU32LE(view, 0, 0x12345678);
  writeU32LE(view, 4, 24 + frameCount * 16); // observed: firstRecordOffset - 8
  writeU32LE(view, 8, frameCount);
  writeU32LE(view, 12, intervalMs);
  data.set(pathBytes, 16); // fixed 12-byte field, zero padded
  writeU32LE(view, 28, dataLength - 1); // observed exact value in captures

  for (let i = 0; i < frameCount; i++) {
    const tableOffset = 32 + i * 16;
    const name = `frame_${String(i + 1).padStart(5, '0')}.`;
    const nameBytes = enc.encode(name);
    if (nameBytes.length !== 12) throw new Error(`Unexpected frame name length: ${name}`);
    data.set(nameBytes, tableOffset);
    writeU32LE(view, tableOffset + 12, recordOffsets[i]);
  }

  for (let i = 0; i < frameCount; i++) {
    const jpeg = jpegFrames[i];
    const recordOffset = recordOffsets[i];
    const nextOffset = i + 1 < frameCount ? recordOffsets[i + 1] : recordOffsets[0]; // circular list observed
    writeU32LE(view, recordOffset + 0, recordOffset);
    writeU32LE(view, recordOffset + 4, nextOffset);
    writeU32LE(view, recordOffset + 8, ANIMATION.imageType);
    view.setUint16(recordOffset + 12, ANIMATION.width, true);
    view.setUint16(recordOffset + 14, ANIMATION.height, true);
    writeU32LE(view, recordOffset + 16, recordOffset + 32);
    writeU32LE(view, recordOffset + 20, jpeg.length);
    writeU32LE(view, recordOffset + 24, 0);
    writeU32LE(view, recordOffset + 28, 0);
    data.set(jpeg, recordOffset + 32);
  }

  return concatBytes(prefix, data, suffix);
}

function animationProtocol() {
  const mode = $('animProtocolMode')?.value || 'type5-f105';
  if (mode === 'type6-f105') return { mode, containerType: 6, opcode: 0x05, label: 'type 6 / F1 05', experimental: true };
  if (mode === 'type6-f106') return { mode, containerType: 6, opcode: 0x06, label: 'type 6 / F1 06（先頭フレーム静止画確認済み）', experimental: true };
  return { mode: 'type5-f105', containerType: 5, opcode: 0x05, label: 'type 5 / F1 05', experimental: false };
}

function rebuildAnimationPayloadFromFrames() {
  if (!state.animationFrames?.length || !state.animationMeta) return;
  const protocol = animationProtocol();
  state.animationPayload = makeAnimationPayload(state.animationFrames, state.animationMeta.intervalMs, protocol.containerType);
  state.e91AviPayload = buildMjpegAvi(state.animationFrames, state.animationMeta.intervalMs, ANIMATION.width, ANIMATION.height);
  const e91 = state.backendFamily === DEVICE_FAMILY.E91;
  const activePayload = e91 ? state.e91AviPayload : state.animationPayload;
  const chunks = e91 ? Math.ceil(activePayload.length / 490) : Math.ceil(activePayload.length / ANIMATION.chunkSize);
  $('animPayloadBytes').textContent = `${activePayload.length.toLocaleString()} bytes`;
  $('animChunkCount').textContent = String(chunks);
  if ($('e91AviSafety')) { const kb=Math.round(state.e91AviPayload.length/1024); $('e91AviSafety').textContent = state.e91AviPayload.length<=E91_SAFE_ANIMATION_BYTES ? `${kb} KiB / 試験範囲内` : `${kb} KiB / 900 KiB超`; }
  $('animPlaybackPeriod').textContent = `${(state.animationFrames.length * state.animationMeta.intervalMs / 1000).toFixed(3)} s`;
  $('animProtocolSummary').textContent = e91 ? 'MJPEG AVI / RCSP (E91実機確認待ち)' : protocol.label + (protocol.experimental ? ' (実験)' : '');
  updateSendButton();
}

function animationSettings() {
  const durationSec = Number($('animDuration').value);
  const fps = Number($('animFps').value);
  const intervalMs = Math.max(1, Math.round(Number($('animIntervalMs').value) || (1000 / fps)));
  const frameCount = Math.max(2, Math.round(durationSec * fps));
  return { durationSec, fps, intervalMs, frameCount };
}

function updateAnimationSettingsUi(syncInterval = false) {
  const fps = Number($('animFps').value);
  if (syncInterval) $('animIntervalMs').value = String(Math.max(1, Math.round(1000 / fps)));
  const { frameCount, intervalMs } = animationSettings();
  $('animFrameCount').value = String(frameCount);
  $('animQualityValue').textContent = Number($('animQuality').value).toFixed(2);
  $('animPlaybackPeriod').textContent = `${(frameCount * intervalMs / 1000).toFixed(3)} s`;
  const protocol = animationProtocol();
  $('animProtocolSummary').textContent = state.backendFamily===DEVICE_FAMILY.E91 ? 'MJPEG AVI / RCSP (E91実機確認待ち)' : protocol.label + (protocol.experimental ? ' (実験)' : '');
}

function drawMovingColorBars(canvas, frameIndex, frameCount) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const w = canvas.width, h = canvas.height;
  const colors = ['#ffffff','#ffff00','#00ffff','#00ff00','#ff00ff','#ff0000','#0000ff','#000000'];
  const barW = w / colors.length;
  const shift = (frameIndex / frameCount) * w;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  for (let repeat = -1; repeat <= 1; repeat++) {
    for (let i = 0; i < colors.length; i++) {
      ctx.fillStyle = colors[i];
      ctx.fillRect(i * barW + repeat * w + shift, 0, Math.ceil(barW) + 1, h);
    }
  }
  // A fixed reference line makes motion/direction obvious on the badge.
  ctx.fillStyle = '#000';
  ctx.fillRect(Math.floor(w / 2) - 2, 0, 4, h);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`${frameIndex + 1}/${frameCount}`, w / 2, h - 12);
}

async function canvasToJpegBytes(canvas, quality) {
  const blob = await new Promise((resolve, reject) => canvas.toBlob(
    b => b ? resolve(b) : reject(new Error('JPEG conversion failed')),
    'image/jpeg', quality
  ));
  return new Uint8Array(await blob.arrayBuffer());
}


function drawSourceToCanvas(source, canvas, crop = state.animCrop, fitMode = $('animFitMode')?.value || 'cover') {
  const ctx = canvas.getContext('2d', { alpha: false });
  const dw = canvas.width, dh = canvas.height;
  const sw = source.displayWidth || source.videoWidth || source.naturalWidth || source.width;
  const sh = source.displayHeight || source.videoHeight || source.naturalHeight || source.height;
  if (!sw || !sh) throw new Error('メディアの寸法を取得できません');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, dw, dh);
  if (fitMode === 'stretch') {
    ctx.drawImage(source, 0, 0, dw, dh);
    return;
  }
  const baseScale = fitMode === 'cover' ? Math.max(dw / sw, dh / sh) : Math.min(dw / sw, dh / sh);
  const zoom = fitMode === 'cover' ? crop.zoom : 1;
  const scale = baseScale * zoom;
  const rw = sw * scale, rh = sh * scale;
  if (fitMode === 'cover') {
    const maxX = Math.max(0, (rw - dw) / 2);
    const maxY = Math.max(0, (rh - dh) / 2);
    crop.offsetX = Math.max(-maxX, Math.min(maxX, crop.offsetX));
    crop.offsetY = Math.max(-maxY, Math.min(maxY, crop.offsetY));
  }
  const ox = fitMode === 'cover' ? crop.offsetX : 0;
  const oy = fitMode === 'cover' ? crop.offsetY : 0;
  ctx.drawImage(source, (dw - rw) / 2 + ox, (dh - rh) / 2 + oy, rw, rh);
}

function resetAnimCrop(render = true) {
  state.animCrop.zoom = 1;
  state.animCrop.offsetX = 0;
  state.animCrop.offsetY = 0;
  $('animZoomInput').value = '1';
  $('animZoomValue').textContent = '1.00×';
  if (render) renderAnimSourcePreview();
}

function renderAnimSourcePreview() {
  if (!state.animCropSource) return;
  stopAnimationPreview(false);
  drawSourceToCanvas(state.animCropSource, $('animPreviewCanvas'));
  const cropEnabled = $('animFitMode').value === 'cover';
  $('animZoomInput').disabled = !cropEnabled;
  $('animResetCropBtn').disabled = !cropEnabled;
  $('animCropHint').classList.toggle('hidden', !cropEnabled);
  $('animPreviewCanvas').style.cursor = cropEnabled ? 'grab' : 'default';
  $('animPreviewState').textContent = 'クロップ確認';
}

async function loadAnimationCropSource(file) {
  stopAnimationPreview();
  state.animCropSource?.close?.();
  state.animCropSource = null;
  if (!file) return;
  if (file.type === 'image/gif' || /\.gif$/i.test(file.name)) {
    state.animCropSource = await createImageBitmap(file);
  } else {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'auto'; video.muted = true; video.playsInline = true; video.src = url;
    try {
      await once(video, 'loadeddata');
      state.animCropSource = await createImageBitmap(video);
    } finally {
      URL.revokeObjectURL(url); video.removeAttribute('src'); video.load();
    }
  }
  resetAnimCrop(false);
  renderAnimSourcePreview();
}

async function renderAnimationJpegFrame(index) {
  if (!state.animationFrames?.length) return;
  const bytes = state.animationFrames[index % state.animationFrames.length];
  const bitmap = await createImageBitmap(new Blob([bytes], { type:'image/jpeg' }));
  state.animPreviewBitmap?.close?.();
  state.animPreviewBitmap = bitmap;
  const canvas = $('animPreviewCanvas');
  const ctx = canvas.getContext('2d', { alpha:false });
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  $('animPreviewState').textContent = `JPEG ${index + 1}/${state.animationFrames.length}`;
}

function stopAnimationPreview(resetButton = true) {
  state.animPreviewPlaying = false;
  if (state.animPreviewTimer) clearTimeout(state.animPreviewTimer);
  state.animPreviewTimer = null;
  if (resetButton && $('animPreviewToggleBtn')) $('animPreviewToggleBtn').textContent = '再生';
}

async function animationPreviewTick() {
  if (!state.animPreviewPlaying || !state.animationFrames?.length) return;
  const idx = state.animPreviewIndex % state.animationFrames.length;
  await renderAnimationJpegFrame(idx);
  state.animPreviewIndex = (idx + 1) % state.animationFrames.length;
  if (state.animPreviewPlaying) state.animPreviewTimer = setTimeout(animationPreviewTick, state.animationMeta?.intervalMs || 100);
}

async function toggleAnimationPreview() {
  if (!state.animationFrames?.length) return;
  if (state.animPreviewPlaying) { stopAnimationPreview(); return; }
  state.animPreviewPlaying = true;
  $('animPreviewToggleBtn').textContent = '停止';
  await animationPreviewTick();
}

function once(target, eventName) {
  return new Promise((resolve, reject) => {
    const ok = (e) => { cleanup(); resolve(e); };
    const bad = () => { cleanup(); reject(new Error(`${eventName} failed`)); };
    const cleanup = () => {
      target.removeEventListener(eventName, ok);
      target.removeEventListener('error', bad);
    };
    target.addEventListener(eventName, ok, { once: true });
    target.addEventListener('error', bad, { once: true });
  });
}

async function waitForDecodedVideoFrame(video) {
  // requestVideoFrameCallback may never fire for a paused video on some Chromium/Android builds.
  // `seeked` guarantees the seek completed; two animation frames give the compositor a chance
  // to expose the decoded frame without introducing an unbounded wait.
  if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    await once(video, 'loadeddata');
  }
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

async function seekVideoForCapture(video, t) {
  const target = Math.max(0, t);
  if (Math.abs(video.currentTime - target) > 0.0005) {
    video.currentTime = target;
    await once(video, 'seeked');
  }
  await waitForDecodedVideoFrame(video);
}

async function prepareVideoFrames(file, settings, quality, canvas, onProgress = () => {}) {
  const url = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.preload = 'auto';
  video.muted = true;
  video.playsInline = true;
  video.src = url;
  try {
    await once(video, 'loadedmetadata');
    const sourceDuration = Number.isFinite(video.duration) ? video.duration : settings.durationSec;
    const durationSec = Math.min(settings.durationSec, Math.max(0.05, sourceDuration));
    const frameCount = Math.max(2, Math.round(durationSec * settings.fps));
    const frames = [];
    // Sample within the requested window and never at the media end boundary.
    // A small guard interval plus waiting for an actually decoded frame avoids
    // browsers occasionally yielding a black terminal frame after seeked.
    const frameStep = 1 / settings.fps;
    const endGuard = Math.max(0.002, Math.min(frameStep * 0.25, 0.050));
    const safeEnd = Math.max(0, Math.min(durationSec, sourceDuration) - endGuard);
    for (let i = 0; i < frameCount; i++) {
      const nominal = i / settings.fps;
      const t = Math.min(safeEnd, nominal);
      await seekVideoForCapture(video, t);
      drawSourceToCanvas(video, canvas);
      frames.push(await canvasToJpegBytes(canvas, quality));
      onProgress(i + 1, frameCount, '動画フレーム生成');
      if ((i & 3) === 3) await sleep(0);
    }
    return { frames, sourceDuration, sampledDuration: durationSec, sourceKind: 'video' };
  } finally {
    URL.revokeObjectURL(url);
    video.removeAttribute('src');
    video.load();
  }
}

async function prepareGifFrames(file, settings, quality, canvas, onProgress = () => {}) {
  if (!('ImageDecoder' in window)) {
    throw new Error('このブラウザではGIFフレーム展開用 ImageDecoder が利用できません。GIFはChromium系の新しいブラウザで試してください。');
  }
  const data = new Uint8Array(await file.arrayBuffer());
  const decoder = new ImageDecoder({ data, type: file.type || 'image/gif' });
  await decoder.tracks.ready;
  const track = decoder.tracks.selectedTrack;
  const sourceFrameCount = track?.frameCount || 0;
  if (!sourceFrameCount) throw new Error('GIFのフレーム数を取得できません');

  const decoded = [];
  let totalUs = 0;
  for (let i = 0; i < sourceFrameCount; i++) {
    const result = await decoder.decode({ frameIndex: i, completeFramesOnly: true });
    const image = result.image;
    const durationUs = Math.max(1000, Number(image.duration) || 100000);
    decoded.push({ image, startUs: totalUs, durationUs });
    totalUs += durationUs;
    onProgress(i + 1, sourceFrameCount, 'GIFデコード', 0, 35);
  }

  try {
    const sourceDuration = totalUs / 1e6;
    const durationSec = Math.min(settings.durationSec, Math.max(0.05, sourceDuration));
    const frameCount = Math.max(2, Math.round(durationSec * settings.fps));
    const frames = [];
    let srcIdx = 0;
    for (let i = 0; i < frameCount; i++) {
      const targetUs = Math.floor((i / settings.fps) * 1e6);
      while (srcIdx + 1 < decoded.length && decoded[srcIdx + 1].startUs <= targetUs) srcIdx++;
      drawSourceToCanvas(decoded[srcIdx].image, canvas);
      frames.push(await canvasToJpegBytes(canvas, quality));
      onProgress(i + 1, frameCount, 'GIF JPEG生成', 35, 100);
      if ((i & 3) === 3) await sleep(0);
    }
    return { frames, sourceDuration, sampledDuration: durationSec, sourceKind: 'gif', sourceFrameCount };
  } finally {
    for (const f of decoded) f.image.close?.();
    decoder.close?.();
  }
}

async function prepareMediaFrames(file, settings, quality, canvas, onProgress = () => {}) {
  if (!file) throw new Error('GIFまたは動画ファイルを選択してください');
  if (file.type === 'image/gif' || /\.gif$/i.test(file.name)) {
    return prepareGifFrames(file, settings, quality, canvas, onProgress);
  }
  if (file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name)) {
    return prepareVideoFrames(file, settings, quality, canvas, onProgress);
  }
  throw new Error(`未対応のアニメーション入力形式です: ${file.type || file.name}`);
}

function setAnimGenerationProgress(done, total, label = '生成', rangeStart = 0, rangeEnd = 100) {
  const ratio = total > 0 ? Math.max(0, Math.min(1, done / total)) : 0;
  const pct = Math.round(rangeStart + ratio * (rangeEnd - rangeStart));
  $('animGenerateProgress').value = pct;
  $('animGenerateProgressText').textContent = `${label} ${pct}%`;
}

async function prepareAnimationTest() {
  const settings = animationSettings();
  const quality = Number($('animQuality').value);
  const canvas = $('animPreviewCanvas');
  const mode = $('animSourceMode').value;
  let frames = [];
  let sourceMeta = { sourceKind: 'bars', sampledDuration: settings.durationSec };
  $('animTransferResult').className = 'transfer-result';
  $('animTransferResult').textContent = '生成中…';
  $('animGenerateProgress').value = 0;
  $('animGenerateProgressText').textContent = '生成 0%';

  if (mode === 'file') {
    const file = $('animMediaInput').files?.[0];
    sourceMeta = await prepareMediaFrames(file, settings, quality, canvas, setAnimGenerationProgress);
    frames = sourceMeta.frames;
  } else {
    for (let i = 0; i < settings.frameCount; i++) {
      drawMovingColorBars(canvas, i, settings.frameCount);
      frames.push(await canvasToJpegBytes(canvas, quality));
      setAnimGenerationProgress(i + 1, settings.frameCount, 'カラーバー生成');
      if ((i & 7) === 7) await sleep(0);
    }
    drawMovingColorBars(canvas, 0, settings.frameCount);
  }

  const jpegTotal = frames.reduce((n, b) => n + b.length, 0);
  const protocol = animationProtocol();
  const payload = makeAnimationPayload(frames, settings.intervalMs, protocol.containerType);
  const aviPayload = buildMjpegAvi(frames, settings.intervalMs, ANIMATION.width, ANIMATION.height);
  state.animationFrames = frames;
  state.animationMeta = { ...settings, quality, sourceKind: sourceMeta.sourceKind, fitMode: $('animFitMode').value, crop: { ...state.animCrop } };
  state.animationPayload = payload;
  state.e91AviPayload = aviPayload;
  const e91 = state.backendFamily===DEVICE_FAMILY.E91;
  const activePayload=e91?aviPayload:payload;
  const chunks = e91?Math.ceil(activePayload.length/490):Math.ceil(activePayload.length / ANIMATION.chunkSize);
  $('animFrameCount').value = String(frames.length);
  $('animJpegBytes').textContent = `${jpegTotal.toLocaleString()} bytes`;
  $('animPayloadBytes').textContent = `${activePayload.length.toLocaleString()} bytes`;
  $('animChunkCount').textContent = String(chunks);
  if ($('e91AviSafety')) { const kb=Math.round(aviPayload.length/1024); $('e91AviSafety').textContent = aviPayload.length<=E91_SAFE_ANIMATION_BYTES ? `${kb} KiB / 試験範囲内` : `${kb} KiB / 900 KiB超`; }
  $('animAverageJpeg').textContent = `${Math.round(jpegTotal / frames.length).toLocaleString()} bytes`;
  $('animPlaybackPeriod').textContent = `${(frames.length * settings.intervalMs / 1000).toFixed(3)} s`;
  $('animProtocolSummary').textContent = e91 ? 'MJPEG AVI / RCSP (E91実機確認待ち)' : protocol.label + (protocol.experimental ? ' (実験)' : '');
  $('animTransferResult').textContent = `生成完了。${frames.length} frames / interval ${settings.intervalMs} ms`;
  $('animGenerateProgress').value = 100;
  $('animGenerateProgressText').textContent = '生成完了 100%';
  $('animPreviewToggleBtn').disabled = false;
  state.animPreviewIndex = 0;
  stopAnimationPreview();
  await renderAnimationJpegFrame(0);
  log('Animation prepared', {
    mode, protocol, durationSec: settings.durationSec, fps: settings.fps, intervalMs: settings.intervalMs,
    frameCount: frames.length, jpegTotal, payloadBytes: activePayload.length, f1PayloadBytes:payload.length, e91AviBytes:aviPayload.length, chunks, quality,
    sourceMeta: { ...sourceMeta, frames: undefined }
  });
  updateSendButton();
}

async function sendAnimationF1() {
  if (!state.writer || !state.animationPayload) throw new Error('Animation is not ready');
  const protocol = animationProtocol();
  const payload = state.animationPayload;
  const delayMs = Math.max(0, Number($('animChunkDelay').value) || 0);
  const total = Math.ceil(payload.length / ANIMATION.chunkSize);
  state.sending = true;
  updateSendButton();
  $('animSendProgress').value = 0;
  $('animProgressText').textContent = '0%';
  $('animTransferResult').className = 'transfer-result';
  $('animTransferResult').textContent = '転送中…';
  const transferStartMs = performance.now();
  const freeBefore = Number(state.lastDeviceInfo?.freespace);
  $('animAckDelay').textContent = '-';
  $('animTransferElapsed').textContent = '-';
  $('animSpaceDelta').textContent = '-';
  log('Animation transfer start', { total, payloadBytes:payload.length, chunkSize:ANIMATION.chunkSize, delayMs, protocol, freeBefore: Number.isFinite(freeBefore) ? freeBefore : null });

  const ackWait = deferredAck('GetPacketSuccess');
  state.pendingTransferAck = ackWait;
  try {
    for (let n = 0; n < total; n++) {
      const start = n * ANIMATION.chunkSize;
      const chunk = payload.slice(start, start + ANIMATION.chunkSize);
      const index = total - 1 - n;
      const frame = makeFrame(protocol.opcode, total, index, chunk);
      await state.writer.writeValueWithoutResponse(frame);
      const verbose = $('verboseTxLog').checked;
      log(`TX animation chunk ${n+1}/${total} index=${index} payload=${chunk.length} frame=${frame.length}`,
          verbose ? bytesToHex(frame, frame.length) : bytesToHex(frame, 48));
      const pct = Math.round(((n + 1) / total) * 100);
      $('animSendProgress').value = pct;
      $('animProgressText').textContent = `${pct}%`;
      if (delayMs) await sleep(delayMs);
    }
    const finalChunkMs = performance.now();
    ackWait.arm(45000);
    log('All animation chunks written; waiting up to 45000 ms for {GetPacketSuccess}', { finalChunkAtMs: Math.round(finalChunkMs - transferStartMs) });
    const ack = await ackWait.promise;
    if (state.pendingTransferAck === ackWait) state.pendingTransferAck = null;
    const ackDelayMs = Math.max(0, (ack.receivedAtMs ?? performance.now()) - finalChunkMs);
    const elapsedMs = performance.now() - transferStartMs;
    $('animAckDelay').textContent = `${Math.round(ackDelayMs).toLocaleString()} ms`;
    $('animTransferElapsed').textContent = `${(elapsedMs / 1000).toFixed(2)} s`;
    log('Animation transfer acknowledged', { opcode: ack.opcode, text: ack.text, protocol, ackDelayMs: Math.round(ackDelayMs), elapsedMs: Math.round(elapsedMs) });
    $('animTransferResult').className = 'transfer-result success';
    $('animTransferResult').textContent = `転送成功: ${protocol.label} をバッジが受理しました`; 

    if ($('animAutoDisconnect').checked) {
      log('Waiting for post-transfer device info before animation disconnect');
      try {
        const info = await waitForPostTransferDeviceInfo(3000);
        const freeAfter = Number(info.json?.freespace);
        const spaceDelta = Number.isFinite(freeBefore) && Number.isFinite(freeAfter) ? freeBefore - freeAfter : null;
        if (spaceDelta !== null) $('animSpaceDelta').textContent = `${spaceDelta >= 0 ? '-' : '+'}${Math.abs(spaceDelta)} units`;
        log('Post-transfer device info received', { ...(info.json || { text: info.text }), freeBefore: Number.isFinite(freeBefore) ? freeBefore : null, spaceDelta });
      } catch (e) {
        log('Post-transfer device info was not observed; disconnecting anyway', { message:e.message });
      }
      await sleep(150);
      if (state.device?.gatt?.connected) {
        log('Auto disconnect after successful animation transfer');
        state.device.gatt.disconnect();
      }
    }
  } catch (e) {
    if (state.pendingTransferAck === ackWait) state.pendingTransferAck = null;
    $('animTransferResult').className = 'transfer-result error';
    $('animTransferResult').textContent = `転送失敗: ${e?.message || e}`;
    throw e;
  } finally {
    state.sending = false;
    updateSendButton();
  }
}

async function sendAnimation() {
  if(state.backendFamily===DEVICE_FAMILY.F1) return sendAnimationF1();
  if(!state.e91AviPayload?.length) throw new Error('E91用MJPEG AVIが未生成です');
  if(state.e91AviPayload.length>E91_SAFE_ANIMATION_BYTES) throw new Error(`E91用AVIが${Math.round(state.e91AviPayload.length/1024)} KiBです。まず900 KiB以下で実機確認してください`);
  state.sending=true;updateSendButton();$('animSendProgress').value=0;$('animProgressText').textContent='0%';$('animTransferResult').className='transfer-result';$('animTransferResult').textContent='E91へMJPEG AVI転送中…';const t0=performance.now();
  try {await e91UploadFile(state.e91AviPayload,'video',ratio=>{const pct=Math.round(ratio*100);$('animSendProgress').value=pct;$('animProgressText').textContent=`${pct}%`;},Math.max(0,Number($('animChunkDelay').value)||0));$('animTransferElapsed').textContent=`${((performance.now()-t0)/1000).toFixed(2)} s`;$('animTransferResult').className='transfer-result success';$('animTransferResult').textContent='転送完了: E91がMJPEG AVIを受理しました。再生結果を実機で確認してください';if($('animAutoDisconnect').checked&&state.device?.gatt?.connected){await sleep(150);state.device.gatt.disconnect();}}
  catch(e){$('animTransferResult').className='transfer-result error';$('animTransferResult').textContent=`転送失敗: ${e.message||e}`;throw e;}finally{state.sending=false;updateSendButton();}
}

function resetCrop(render = true) {
  state.crop.zoom = 1;
  state.crop.offsetX = 0;
  state.crop.offsetY = 0;
  $('zoomInput').value = '1';
  $('zoomValue').textContent = '1.00×';
  if (render && state.imageBitmap) renderPreview();
}

function clampCropOffset(rw, rh, dw, dh) {
  const maxX = Math.max(0, (rw - dw) / 2);
  const maxY = Math.max(0, (rh - dh) / 2);
  state.crop.offsetX = Math.max(-maxX, Math.min(maxX, state.crop.offsetX));
  state.crop.offsetY = Math.max(-maxY, Math.min(maxY, state.crop.offsetY));
}

function renderPreview() {
  const bitmap = state.imageBitmap;
  if (!bitmap) return;
  const canvas = $('previewCanvas');
  const ctx = canvas.getContext('2d', { alpha:false });
  const dw = canvas.width, dh = canvas.height;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, dw, dh);

  const mode = $('fitMode').value;
  const sw = bitmap.width, sh = bitmap.height;
  if (mode === 'stretch') {
    ctx.drawImage(bitmap, 0, 0, dw, dh);
  } else {
    const baseScale = mode === 'cover' ? Math.max(dw / sw, dh / sh) : Math.min(dw / sw, dh / sh);
    const zoom = mode === 'cover' ? state.crop.zoom : 1;
    const scale = baseScale * zoom;
    const rw = sw * scale, rh = sh * scale;
    if (mode === 'cover') clampCropOffset(rw, rh, dw, dh);
    const ox = mode === 'cover' ? state.crop.offsetX : 0;
    const oy = mode === 'cover' ? state.crop.offsetY : 0;
    ctx.drawImage(bitmap, (dw - rw) / 2 + ox, (dh - rh) / 2 + oy, rw, rh);
  }

  const cropEnabled = mode === 'cover';
  $('zoomInput').disabled = !cropEnabled;
  $('resetCropBtn').disabled = !cropEnabled;
  $('cropHint').classList.toggle('hidden', !cropEnabled);
  canvas.style.cursor = cropEnabled ? 'grab' : 'default';
}

async function loadImageFile(file) {
  state.imageBitmap?.close?.();
  state.imageBitmap = await createImageBitmap(file);
  resetCrop(false);
  renderPreview();
  await generateJpeg();
}

async function generateJpeg() {
  const canvas = $('previewCanvas');
  const q = Number($('qualityInput').value);
  $('qualityValue').textContent = q.toFixed(2);
  const blob = await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('JPEG conversion failed')), 'image/jpeg', q));
  state.jpeg = new Uint8Array(await blob.arrayBuffer());
  state.payload = makePicturePayload(state.jpeg);
  const chunks = Math.ceil(state.payload.length / IMAGE.chunkSize);
  $('jpegSize').textContent = `${state.jpeg.length.toLocaleString()} bytes`;
  $('payloadSize').textContent = `${state.payload.length.toLocaleString()} bytes`;
  $('chunkCount').textContent = String(chunks);
  log('Image prepared', { jpegBytes:state.jpeg.length, payloadBytes:state.payload.length, chunks, quality:q });
  updateSendButton();
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function deferredWithTimeout(timeoutMs, label) {
  let timer;
  let resolveOuter, rejectOuter;
  const promise = new Promise((resolve, reject) => {
    resolveOuter = (value) => { clearTimeout(timer); resolve(value); };
    rejectOuter = (err) => { clearTimeout(timer); reject(err); };
    timer = setTimeout(() => rejectOuter(new Error(`${label} timeout (${timeoutMs} ms)`)), timeoutMs);
  });
  return { promise, resolve: resolveOuter, reject: rejectOuter };
}

function deferredAck(label = 'GetPacketSuccess') {
  let timer = null;
  let settled = false;
  let resolveOuter, rejectOuter;
  const promise = new Promise((resolve, reject) => {
    resolveOuter = (value) => { if (settled) return; settled = true; clearTimeout(timer); resolve(value); };
    rejectOuter = (err) => { if (settled) return; settled = true; clearTimeout(timer); reject(err); };
  });
  return {
    promise,
    resolve: resolveOuter,
    reject: rejectOuter,
    arm(timeoutMs) {
      if (settled || timer) return;
      timer = setTimeout(() => rejectOuter(new Error(`${label} timeout (${timeoutMs} ms after final chunk)`)), timeoutMs);
    },
    get settled() { return settled; }
  };
}

async function waitForTransferAck(timeoutMs = 5000) {
  const d = deferredWithTimeout(timeoutMs, 'GetPacketSuccess');
  state.pendingTransferAck = d;
  try { return await d.promise; }
  finally { if (state.pendingTransferAck === d) state.pendingTransferAck = null; }
}

async function waitForPostTransferDeviceInfo(timeoutMs = 3000) {
  const d = deferredWithTimeout(timeoutMs, 'post-transfer device info');
  state.postTransferInfoWaiter = d;
  try { return await d.promise; }
  finally { if (state.postTransferInfoWaiter === d) state.postTransferInfoWaiter = null; }
}

async function sendImageF1() {
  if (!state.writer || !state.payload) throw new Error('Not ready');
  const delayMs = Math.max(0, Number($('chunkDelay').value) || 0);
  const total = Math.ceil(state.payload.length / IMAGE.chunkSize);
  state.sending = true;
  updateSendButton();
  $('sendProgress').value = 0;
  $('progressText').textContent = '0%';
  $('transferResult').className = 'transfer-result';
  $('transferResult').textContent = '転送中…';
  log('Image transfer start', { total, payloadBytes:state.payload.length, chunkSize:IMAGE.chunkSize, delayMs });

  // ACK waiter must exist before the last chunk is sent, because the badge can answer quickly.
  const ackWait = deferredAck('GetPacketSuccess');
  state.pendingTransferAck = ackWait;

  try {
    for (let n = 0; n < total; n++) {
      const start = n * IMAGE.chunkSize;
      const data = state.payload.slice(start, start + IMAGE.chunkSize);
      const index = total - 1 - n;
      const frame = makeFrame(IMAGE.opcode, total, index, data);
      await state.writer.writeValueWithoutResponse(frame);
      const verbose = $('verboseTxLog').checked;
      log(
        `TX image chunk ${n+1}/${total} index=${index} payload=${data.length} frame=${frame.length}`,
        verbose ? bytesToHex(frame, frame.length) : bytesToHex(frame, 48)
      );
      const pct = Math.round(((n + 1) / total) * 100);
      $('sendProgress').value = pct;
      $('progressText').textContent = `${pct}%`;
      if (delayMs) await sleep(delayMs);
    }

    ackWait.arm(15000);
    log('All image chunks written; waiting up to 15000 ms for {GetPacketSuccess}');
    const ack = await ackWait.promise;
    if (state.pendingTransferAck === ackWait) state.pendingTransferAck = null;
    log('Image transfer acknowledged', { opcode: ack.opcode, text: ack.text });
    $('transferResult').className = 'transfer-result success';
    $('transferResult').textContent = '転送成功: バッジがデータを受理しました';

    if ($('autoDisconnect').checked) {
      log('Waiting for post-transfer device info before disconnect');
      try {
        const info = await waitForPostTransferDeviceInfo(3000);
        log('Post-transfer device info received', info.json || { text: info.text });
      } catch (e) {
        log('Post-transfer device info was not observed; disconnecting anyway', { message:e.message });
      }
      await sleep(150);
      if (state.device?.gatt?.connected) {
        log('Auto disconnect after successful image transfer');
        state.device.gatt.disconnect();
      }
    }
  } catch (e) {
    if (state.pendingTransferAck === ackWait) state.pendingTransferAck = null;
    $('transferResult').className = 'transfer-result error';
    $('transferResult').textContent = `転送失敗: ${e?.message || e}`;
    throw e;
  } finally {
    state.sending = false;
    updateSendButton();
  }
}

async function sendImage() {
  if(state.backendFamily===DEVICE_FAMILY.F1) return sendImageF1();
  if(!state.jpeg?.length) throw new Error('JPEGが未生成です');
  state.sending=true;updateSendButton();$('sendProgress').value=0;$('progressText').textContent='0%';$('transferResult').className='transfer-result';$('transferResult').textContent='E91へ転送中…';
  try {await e91UploadFile(state.jpeg,'image',ratio=>{const pct=Math.round(ratio*100);$('sendProgress').value=pct;$('progressText').textContent=`${pct}%`;},Math.max(0,Number($('chunkDelay').value)||0));$('transferResult').className='transfer-result success';$('transferResult').textContent='転送成功: E91がJPEGを受理しました';if($('autoDisconnect').checked&&state.device?.gatt?.connected){await sleep(150);state.device.gatt.disconnect();}}
  catch(e){$('transferResult').className='transfer-result error';$('transferResult').textContent=`転送失敗: ${e.message||e}`;throw e;}finally{state.sending=false;updateSendButton();}
}

async function sendHex() {
  if (!state.writer) throw new Error('Not connected');
  const clean = $('hexInput').value.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
  if (!clean || clean.length % 2) throw new Error('HEX string must contain an even number of hex digits');
  const out = new Uint8Array(clean.length / 2);
  for (let i=0; i<out.length; i++) out[i] = parseInt(clean.slice(i*2,i*2+2),16);
  log(`TX manual (${out.length} bytes)`, bytesToHex(out));
  await state.writer.writeValueWithoutResponse(out);
}

function wrapAsync(fn) {
  return async (...args) => {
    try { await fn(...args); }
    catch (e) { log(`ERROR: ${e?.message || e}`, { name:e?.name, stack:e?.stack }); alert(e?.message || String(e)); }
  };
}

for (const tab of document.querySelectorAll('.tab')) {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === tab));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab.dataset.tab}`));
  });
}

$('deviceFamily').addEventListener('change', () => {
  if(state.device?.gatt?.connected) state.device.gatt.disconnect();
  state.backendFamily=$('deviceFamily').value;
  updateBackendUi();updateAnimationSettingsUi();
});
$('e91AuthBtn').addEventListener('click', wrapAsync(e91Authenticate));
$('e91InfoBtn').addEventListener('click', wrapAsync(e91GetInfo));
$('e91BatteryBtn').addEventListener('click', wrapAsync(e91Battery));
$('macInput').value = state.preferredMac || '';
$('connectPreferredBtn').addEventListener('click', wrapAsync(connectPreferred));
$('chooseDeviceBtn').addEventListener('click', wrapAsync(chooseDevice));
$('disconnectBtn').addEventListener('click', () => state.device?.gatt?.disconnect());
$('qualityInput').addEventListener('input', () => { $('qualityValue').textContent = Number($('qualityInput').value).toFixed(2); });
$('qualityInput').addEventListener('change', wrapAsync(generateJpeg));
$('fitMode').addEventListener('change', wrapAsync(async () => {
  if (!state.imageBitmap) return;
  resetCrop(false);
  renderPreview();
  await generateJpeg();
}));
$('zoomInput').addEventListener('input', () => {
  state.crop.zoom = Number($('zoomInput').value);
  $('zoomValue').textContent = `${state.crop.zoom.toFixed(2)}×`;
  renderPreview();
});
$('zoomInput').addEventListener('change', wrapAsync(generateJpeg));
$('resetCropBtn').addEventListener('click', wrapAsync(async () => {
  if (!state.imageBitmap) return;
  resetCrop();
  await generateJpeg();
}));
$('imageInput').addEventListener('change', async () => {
  const file = $('imageInput').files?.[0];
  if (file) await wrapAsync(loadImageFile)(file);
});
$('prepareImageBtn').addEventListener('click', wrapAsync(async () => {
  if (!state.imageBitmap) {
    const file = $('imageInput').files?.[0];
    if (!file) throw new Error('画像を選択してください');
    await loadImageFile(file);
    return;
  }
  renderPreview();
  await generateJpeg();
}));

const cropCanvas = $('previewCanvas');
cropCanvas.addEventListener('pointerdown', (event) => {
  if (!state.imageBitmap || $('fitMode').value !== 'cover') return;
  event.preventDefault();
  cropCanvas.setPointerCapture(event.pointerId);
  const rect = cropCanvas.getBoundingClientRect();
  state.drag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    offsetX: state.crop.offsetX,
    offsetY: state.crop.offsetY,
    scaleX: cropCanvas.width / rect.width,
    scaleY: cropCanvas.height / rect.height,
  };
  cropCanvas.classList.add('dragging');
});
cropCanvas.addEventListener('pointermove', (event) => {
  const d = state.drag;
  if (!d || d.pointerId !== event.pointerId) return;
  event.preventDefault();
  state.crop.offsetX = d.offsetX + (event.clientX - d.startX) * d.scaleX;
  state.crop.offsetY = d.offsetY + (event.clientY - d.startY) * d.scaleY;
  renderPreview();
});
async function endCropDrag(event) {
  const d = state.drag;
  if (!d || d.pointerId !== event.pointerId) return;
  state.drag = null;
  cropCanvas.classList.remove('dragging');
  try { cropCanvas.releasePointerCapture(event.pointerId); } catch {}
  try { await generateJpeg(); } catch (e) { log(`ERROR: ${e?.message || e}`); }
}
cropCanvas.addEventListener('pointerup', endCropDrag);
cropCanvas.addEventListener('pointercancel', endCropDrag);
$('sendImageBtn').addEventListener('click', wrapAsync(sendImage));
$('animDuration').addEventListener('change', () => { state.animationPayload = null; updateAnimationSettingsUi(); updateSendButton(); });
$('animFps').addEventListener('change', () => { state.animationPayload = null; updateBackendUi();
updateAnimationSettingsUi(true); updateSendButton(); });
$('animIntervalMs').addEventListener('change', () => {
  updateAnimationSettingsUi();
  if (state.animationFrames?.length && state.animationMeta) {
    state.animationMeta.intervalMs = animationSettings().intervalMs;
    rebuildAnimationPayloadFromFrames();
  } else {
    state.animationPayload = null; updateSendButton();
  }
});
$('animProtocolMode').addEventListener('change', () => {
  updateAnimationSettingsUi();
  if (state.animationFrames?.length) rebuildAnimationPayloadFromFrames();
});
$('animSourceMode').addEventListener('change', () => {
  stopAnimationPreview();
  const isFile = $('animSourceMode').value === 'file';
  $('animMediaInput').disabled = !isFile;
  state.animationPayload = null;
  updateSendButton();
});
$('animMediaInput').addEventListener('change', wrapAsync(async () => {
  state.animationPayload = null; state.animationFrames = null; $('animPreviewToggleBtn').disabled = true; updateSendButton();
  const file = $('animMediaInput').files?.[0];
  if (file) await loadAnimationCropSource(file);
}));
$('animQuality').addEventListener('input', () => { $('animQualityValue').textContent = Number($('animQuality').value).toFixed(2); });
$('animQuality').addEventListener('change', () => { state.animationPayload = null; updateSendButton(); });
$('animFitMode').addEventListener('change', () => { state.animationPayload = null; state.animationFrames = null; $('animPreviewToggleBtn').disabled = true; resetAnimCrop(); updateSendButton(); });
$('animZoomInput').addEventListener('input', () => {
  state.animCrop.zoom = Number($('animZoomInput').value);
  $('animZoomValue').textContent = `${state.animCrop.zoom.toFixed(2)}×`;
  state.animationPayload = null; state.animationFrames = null; $('animPreviewToggleBtn').disabled = true;
  renderAnimSourcePreview(); updateSendButton();
});
$('animResetCropBtn').addEventListener('click', () => { state.animationPayload = null; state.animationFrames = null; $('animPreviewToggleBtn').disabled = true; resetAnimCrop(); updateSendButton(); });
$('animPreviewToggleBtn').addEventListener('click', wrapAsync(toggleAnimationPreview));

const animCropCanvas = $('animPreviewCanvas');
animCropCanvas.addEventListener('pointerdown', (event) => {
  if (!state.animCropSource || $('animSourceMode').value !== 'file' || $('animFitMode').value !== 'cover' || state.animPreviewPlaying) return;
  event.preventDefault(); animCropCanvas.setPointerCapture(event.pointerId);
  const rect = animCropCanvas.getBoundingClientRect();
  state.animDrag = { pointerId:event.pointerId, startX:event.clientX, startY:event.clientY, offsetX:state.animCrop.offsetX, offsetY:state.animCrop.offsetY, scaleX:animCropCanvas.width/rect.width, scaleY:animCropCanvas.height/rect.height };
  animCropCanvas.classList.add('dragging');
});
animCropCanvas.addEventListener('pointermove', (event) => {
  const d = state.animDrag; if (!d || d.pointerId !== event.pointerId) return;
  event.preventDefault();
  state.animCrop.offsetX = d.offsetX + (event.clientX-d.startX)*d.scaleX;
  state.animCrop.offsetY = d.offsetY + (event.clientY-d.startY)*d.scaleY;
  state.animationPayload = null; state.animationFrames = null; $('animPreviewToggleBtn').disabled = true;
  renderAnimSourcePreview(); updateSendButton();
});
function endAnimCropDrag(event) {
  const d = state.animDrag; if (!d || d.pointerId !== event.pointerId) return;
  state.animDrag = null; animCropCanvas.classList.remove('dragging');
  try { animCropCanvas.releasePointerCapture(event.pointerId); } catch {}
}
animCropCanvas.addEventListener('pointerup', endAnimCropDrag);
animCropCanvas.addEventListener('pointercancel', endAnimCropDrag);
$('prepareAnimBtn').addEventListener('click', wrapAsync(prepareAnimationTest));
$('sendAnimBtn').addEventListener('click', wrapAsync(sendAnimation));
$('sendHexBtn').addEventListener('click', wrapAsync(sendHex));
$('clearLogBtn').addEventListener('click', () => { $('debugLog').value=''; });
$('copyLogBtn').addEventListener('click', wrapAsync(async () => {
  await navigator.clipboard.writeText($('debugLog').value);
  log('Debug log copied to clipboard');
}));
$('downloadLogBtn').addEventListener('click', () => {
  const blob = new Blob([$('debugLog').value], { type:'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ebadge-debug-${new Date().toISOString().replace(/[:.]/g,'-')}.log`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

updateAnimationSettingsUi(true);
drawMovingColorBars($('animPreviewCanvas'), 0, animationSettings().frameCount);
$('animCropHint').classList.add('hidden');
$('animZoomInput').disabled = true;
$('animResetCropBtn').disabled = true;
$('appVersion').textContent = `E-badge Web BLE v${APP_VERSION}`;
log('JieLi self-tests', { auth:authSelfTest(), avi:aviSelfTest() });
log('App initialized', {
  version: APP_VERSION,
  href: location.href,
  preferredMac: state.preferredMac || null,
  bluetoothSupported: !!navigator.bluetooth,
  getDevicesSupported: !!navigator.bluetooth?.getDevices,
});
if (!window.isSecureContext) log('WARNING: Not a secure context. Web Bluetooth requires HTTPS or localhost.');
