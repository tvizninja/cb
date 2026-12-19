import { encryptChallenge, authSelfTest } from './jl-auth.js';

const $ = (id) => document.getElementById(id);
const AE_SERVICE='0000ae00-0000-1000-8000-00805f9b34fb';
const AE01='0000ae01-0000-1000-8000-00805f9b34fb';
const AE02='0000ae02-0000-1000-8000-00805f9b34fb';
const FD_SERVICE='c2e6fd00-e966-1000-8000-bef9c223df6a';
const FD01='c2e6fd01-e966-1000-8000-bef9c223df6a';
const FD02='c2e6fd02-e966-1000-8000-bef9c223df6a';
const FD03='c2e6fd03-e966-1000-8000-bef9c223df6a';
const FD05='c2e6fd05-e966-1000-8000-bef9c223df6a';
const BAT_SERVICE='0000180f-0000-1000-8000-00805f9b34fb';
const BAT_CHAR='00002a19-0000-1000-8000-00805f9b34fb';

const state={device:null,server:null,aeWrite:null,fdWrite:null,notify:[],queue:[],auth:false,seq:1,battery:null};
function hex(a){return [...a].map(x=>x.toString(16).padStart(2,'0')).join(' ').toUpperCase()}
function log(msg,obj){const t=new Date().toISOString(); const line=`[${t}] ${msg}${obj!==undefined?' '+JSON.stringify(obj):''}`; $('log').textContent+=line+'\n'; $('log').scrollTop=$('log').scrollHeight; console.log(line)}
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
function parseFE(raw){if(raw.length<8||raw[0]!==0xfe||raw[1]!==0xdc||raw[2]!==0xba||raw.at(-1)!==0xef)return null;const len=(raw[5]<<8)|raw[6];if(raw.length!==8+len)return null;return{flag:raw[3],cmd:raw[4],body:raw.slice(7,-1)}}
function buildFE(flag,cmd,body){const o=new Uint8Array(8+body.length);o.set([0xfe,0xdc,0xba,flag,cmd,(body.length>>8)&255,body.length&255],0);o.set(body,7);o[o.length-1]=0xef;return o}
function parseQix(raw){if(raw.length<6||raw[0]!==0x9e)return null;const n=raw[4]|(raw[5]<<8);if(raw.length<6+n)return null;return{flag:raw[2],cmd:raw[3],payload:raw.slice(6,6+n)}}
async function write(ch,data){const a=Uint8Array.from(data); if(ch.properties.writeWithoutResponse&&ch.writeValueWithoutResponse) await ch.writeValueWithoutResponse(a); else await ch.writeValue(a);}
async function waitRaw(pred,timeout=5000,label='notification'){const st=performance.now();while(performance.now()-st<timeout){for(let i=0;i<state.queue.length;i++){const r=state.queue[i];if(pred(r)){state.queue.splice(i,1);return r}}await sleep(20)}throw new Error(`timeout waiting for ${label}`)}
async function waitFE(pred,timeout=8000,label='FE frame'){const r=await waitRaw(x=>{const f=parseFE(x);return f&&pred(f)},timeout,label);return parseFE(r)}
function onNotify(e){const v=e.target.value;const raw=new Uint8Array(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength));state.queue.push(raw);if(state.queue.length>300)state.queue.shift();const f=parseFE(raw),q=parseQix(raw); if(f)log(`RX FE flag=0x${f.flag.toString(16)} cmd=0x${f.cmd.toString(16)} body=${hex(f.body)}`); else if(q)log(`RX QIX cmd=0x${q.cmd.toString(16)} payload=${hex(q.payload)}`); else log(`RX RAW ${hex(raw)}`)}

async function connect(){const st=authSelfTest();$('selftest').textContent=st.ok?'PASS':'FAIL';if(!st.ok)throw new Error('JieLi auth self-test failed');
  const d=await navigator.bluetooth.requestDevice({filters:[{namePrefix:'E'}],optionalServices:[AE_SERVICE,FD_SERVICE,BAT_SERVICE]});state.device=d;d.addEventListener('gattserverdisconnected',()=>{state.auth=false;$('status').textContent='disconnected';log('GATT disconnected')});
  state.server=await d.gatt.connect();log('GATT connected',{name:d.name,id:d.id});
  const ae=await state.server.getPrimaryService(AE_SERVICE);state.aeWrite=await ae.getCharacteristic(AE01);const aeN=await ae.getCharacteristic(AE02);
  const fd=await state.server.getPrimaryService(FD_SERVICE);state.fdWrite=await fd.getCharacteristic(FD02);const nChars=[];for(const id of [FD01,FD03,FD05]){try{nChars.push(await fd.getCharacteristic(id))}catch{}}
  state.notify=[aeN,...nChars];for(const c of state.notify){c.addEventListener('characteristicvaluechanged',onNotify);await c.startNotifications();log('Notify enabled',{uuid:c.uuid})}
  $('status').textContent=`connected ${d.name||''}`; $('authBtn').disabled=false;$('infoBtn').disabled=false;$('batteryBtn').disabled=false;
}
async function authenticate(){if(state.auth)return;state.queue.length=0;const init=new Uint8Array(17);init[0]=0;crypto.getRandomValues(init.subarray(1));log('Auth TX init '+hex(init));await write(state.aeWrite,init);
  const r1=await waitRaw(r=>r.length===17&&r[0]===1,5000,'auth response');log('Auth RX response '+hex(r1));await write(state.aeWrite,Uint8Array.of(2,0x70,0x61,0x73,0x73));
  const ch=await waitRaw(r=>r.length===17&&r[0]===0,5000,'auth challenge');log('Auth RX challenge '+hex(ch));const enc=encryptChallenge(ch.slice(1));const out=new Uint8Array(17);out[0]=1;out.set(enc,1);log('Auth TX encrypted '+hex(out));await write(state.aeWrite,out);
  const ok=await waitRaw(r=>r.length>=5&&r[0]===2&&r[1]===0x70&&r[2]===0x61&&r[3]===0x73&&r[4]===0x73,5000,'auth pass');state.auth=true;$('authState').textContent='authenticated';log('Auth SUCCESS '+hex(ok));
}
function nextSeq(){const s=state.seq&255;state.seq=(state.seq+1)&255;if(state.seq===0)state.seq=1;return s}
async function rcsp(cmd,param){await authenticate();const seq=nextSeq(),body=new Uint8Array(1+param.length);body[0]=seq;body.set(param,1);const fr=buildFE(0xc0,cmd,body);log(`TX FE cmd=0x${cmd.toString(16)} seq=${seq} ${hex(fr)}`);await write(state.aeWrite,fr);const ack=await waitFE(f=>f.cmd===cmd&&((f.flag&0x80)===0),10000,`cmd 0x${cmd.toString(16)}`);return ack}
function attrs(payload,names){const out=[];for(let i=0;i<payload.length;){const len=payload[i];if(!len||i+1+len>payload.length)break;const type=payload[i+1],data=payload.slice(i+2,i+1+len);let dec='';if(data.length&&[...data].every(b=>b>=0x20&&b<=0x7e))dec=new TextDecoder().decode(data);else if(data.length===1)dec=String(data[0]);else if(data.length===2)dec=String((data[0]<<8)|data[1]);out.push({type,name:names[type]||`attr_${type}`,data:hex(data),decoded:dec});i+=1+len}return out}
const TARGET={0:'protocol_version',1:'power_up_sys_info',2:'edr_addr',3:'platform',4:'function_info',5:'firmware_info',6:'sdk_type',7:'uboot_version',8:'support_double_backup',9:'mandatory_upgrade_flag',10:'vid_pid',11:'auth_key',12:'project_code',13:'protocol_mtu',14:'allow_connect',16:'name',17:'connect_ble_only',18:'peripherals_support',19:'dev_support_func',20:'recode_file_transfer',21:'file_transfer',31:'custom_ver'};
const SYS={0:'battery',1:'volume',2:'music_dev_status',3:'err',4:'eq',5:'file_type',6:'cur_mode_type',7:'light'};
async function getInfo(){const a=await rcsp(0x03,Uint8Array.of(0xff,0xff,0xff,0xff,0x00));const target=attrs(a.body.slice(2),TARGET);log('TargetInfo',target);$('info').textContent=JSON.stringify({target},null,2);try{const b=await rcsp(0x07,Uint8Array.of(0xff,0xff,0xff,0xff,0xff));const sys=attrs(b.body.slice(3),SYS);log('SysInfo',sys);$('info').textContent=JSON.stringify({target,sys},null,2)}catch(e){log('SysInfo failed',{message:e.message})}}
async function battery(){try{const s=await state.server.getPrimaryService(BAT_SERVICE);const c=await s.getCharacteristic(BAT_CHAR);const v=await c.readValue();state.battery=v.getUint8(0);$('battery').textContent=`${state.battery}%`;log('Battery standard',{level:state.battery})}catch(e){log('Battery read failed',{message:e.message})}}

$('connectBtn').onclick=()=>connect().catch(e=>{log('ERROR '+e.message);alert(e.message)});
$('authBtn').onclick=()=>authenticate().catch(e=>{log('ERROR '+e.message);alert(e.message)});
$('infoBtn').onclick=()=>getInfo().catch(e=>{log('ERROR '+e.message);alert(e.message)});
$('batteryBtn').onclick=()=>battery().catch(e=>{log('ERROR '+e.message);alert(e.message)});
$('copyBtn').onclick=async()=>navigator.clipboard.writeText($('log').textContent);
const st=authSelfTest();$('selftest').textContent=st.ok?'PASS':'FAIL';log('Auth self-test',{...st});
