(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95468,a=>{let b=(0,a.i(75254).f)("circle-check",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);a.s(["f",0,b],95468)},66992,a=>{let b=(0,a.i(75254).f)("cpu",[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]);a.s(["f",0,b],66992)},94568,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(43531),e=a.i(74886);function f({title:a,language:g,code:h}){let[i,j]=(0,c.useState)(!1);return(0,b.jsxs)("div",{className:"border border-[var(--border)] bg-[var(--bg-panel-solid)]",children:[(0,b.jsxs)("div",{className:"flex items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-2.5",children:[(0,b.jsxs)("div",{className:"flex items-center gap-3 min-w-0",children:[g&&(0,b.jsx)("span",{className:"font-mono-code text-[10px] uppercase tracking-[0.18em] text-[var(--amber)]",children:g}),a&&(0,b.jsx)("span",{className:"truncate text-[12px] text-[var(--fg-muted)]",children:a})]}),(0,b.jsx)("button",{type:"button",onClick:async()=>{try{await navigator.clipboard.writeText(h),j(!0),window.setTimeout(()=>j(!1),1800)}catch{let a=document.createElement("textarea");a.value=h,a.setAttribute("readonly",""),a.style.position="absolute",a.style.left="-9999px",document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a),j(!0),window.setTimeout(()=>j(!1),1800)}},"aria-label":i?"Copied to clipboard":`Copy ${a??"code"}`,className:"inline-flex shrink-0 items-center gap-1.5 border border-[var(--border)] px-2.5 py-1 text-[11px] font-mono-code uppercase tracking-[0.12em] text-[var(--fg)] transition-colors hover:border-[var(--amber)] cursor-pointer",children:i?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(d.f,{className:"h-3.5 w-3.5 text-[var(--sage)]"}),(0,b.jsx)("span",{children:"Copied"})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(e.f,{className:"h-3.5 w-3.5"}),(0,b.jsx)("span",{children:"Copy"})]})})]}),(0,b.jsx)("pre",{className:"overflow-x-auto p-4 text-[12.5px] leading-relaxed text-[var(--fg)] font-mono-code",children:(0,b.jsx)("code",{children:h})}),(0,b.jsx)("span",{className:"sr-only","aria-live":"polite",children:i?"Snippet copied to clipboard":""})]})}let g="http://127.0.0.1:3229",h="flop_test_mock_key_0001",i={curl:{label:"curl",models:`# Local mock test: run \`npm run mock:broker\` in apps/outcrop-compute first
export FLOP_API_KEY="${h}"  # synthetic mock key, not a real credential

curl -fsS "${g}/v1/models" \\
  -H "Authorization: Bearer $FLOP_API_KEY" | \\
  jq '.data[] | {id, registry_model: ."x-flop".registry_model}'`,chat:`REQUEST_ID="00000000-0000-4000-8000-000000000001"
MINER="5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"  # mock miner fixture

curl -sS --max-time 60 "${g}/v1/chat/completions" \\
  -H "Authorization: Bearer $FLOP_API_KEY" \\
  -H "Idempotency-Key: $REQUEST_ID" \\
  -H "X-Flop-Miner: $MINER" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "qwen/qwen3-14b",
    "max_tokens": 64,
    "messages": [{"role": "user", "content": "SYNTHETIC_EXAMPLE_PROMPT"}]
  }' | jq '{answer: .choices[0].message.content, receipt: .x_flop_receipt}'`,receipt:`# If a request drops, NEVER send a new Idempotency-Key.
# Look up the same REQUEST_ID:
curl -sS "${g}/v1/keys/me/receipts/$REQUEST_ID" \\
  -H "Authorization: Bearer $FLOP_API_KEY" | \\
  jq '{id, state, channel_id, settled_spend}'`,verify:`# Independent check against explorer (mock server serves this path locally too):
CHANNEL="$(curl -fsS "${g}/v1/keys/me/receipts/$REQUEST_ID" -H "Authorization: Bearer $FLOP_API_KEY" | jq -r .channel_id)"
curl -fsS "${g}/api/compute-channels/$CHANNEL" | \\
  jq '{miner, agent, status, paymentStatus, observationHead, minerPaid}'`},typescript:{label:"TypeScript",models:`// Local mock test: run \`npm run mock:broker\` in apps/outcrop-compute
const baseUrl = process.env.FLOP_BROKER_URL ?? "${g}";
const apiKey = process.env.FLOP_API_KEY ?? "${h}"; // synthetic local mock

const res = await fetch(\`$\{baseUrl}/v1/models\`, {
  headers: { Authorization: \`Bearer $\{apiKey}\` },
});
const { data } = await res.json();
// Allowlist takes case-sensitive x-flop.registry_model ("Qwen/Qwen3-14B")
console.log(data.map((m: { id: string; "x-flop"?: { registry_model?: string } }) => ({
  id: m.id,
  registry: m["x-flop"]?.registry_model,
})));`,chat:`const baseUrl = process.env.FLOP_BROKER_URL ?? "${g}";
const apiKey = process.env.FLOP_API_KEY ?? "${h}";
const requestId = "00000000-0000-4000-8000-000000000001";
const miner = "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY";

const res = await fetch(\`$\{baseUrl}/v1/chat/completions\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer $\{apiKey}\`,
    "Idempotency-Key": requestId,
    "X-Flop-Miner": miner,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "qwen/qwen3-14b",
    max_tokens: 64,
    messages: [{ role: "user", content: "SYNTHETIC_EXAMPLE_PROMPT" }],
  }),
});
const payload = await res.json();
console.log(payload.choices?.[0]?.message?.content, payload.x_flop_receipt);`,receipt:"const receipt = await fetch(\n  `${baseUrl}/v1/keys/me/receipts/${encodeURIComponent(requestId)}`,\n  { headers: { Authorization: `Bearer ${apiKey}` } }\n).then((r) => r.json());\nconsole.log(receipt); // { id, state, channel_id, settled_spend }",verify:`const ch = await fetch(
  \`$\{explorerUrl}/api/compute-channels/$\{encodeURIComponent(receipt.channel_id)}\`
).then((r) => r.json());

const verifiedPaid =
  ch.miner === expectedMiner &&
  ch.agent === expectedBrokerWallet &&
  ch.status === "settled" &&
  ch.paymentStatus === "PAID" &&
  ch.observationHead === "finalized" &&
  BigInt(ch.minerPaid ?? "0") > 0n;`},python:{label:"Python",models:`# Local mock test: run \`npm run mock:broker\` in apps/outcrop-compute
import os, requests

base_url = os.getenv("FLOP_BROKER_URL", "${g}")
api_key = os.getenv("FLOP_API_KEY", "${h}")  # synthetic local mock

r = requests.get(f"{base_url}/v1/models", headers={"Authorization": f"Bearer {api_key}"}, timeout=30)
r.raise_for_status()
for m in r.json()["data"]:
    print(m["id"], m.get("x-flop", {}).get("registry_model"))`,chat:`import os, requests

base_url = os.getenv("FLOP_BROKER_URL", "${g}")
api_key = os.getenv("FLOP_API_KEY", "${h}")
request_id = "00000000-0000-4000-8000-000000000001"
miner = "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"

r = requests.post(
    f"{base_url}/v1/chat/completions",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Idempotency-Key": request_id,
        "X-Flop-Miner": miner,
        "Content-Type": "application/json",
    },
    json={
        "model": "qwen/qwen3-14b",
        "max_tokens": 64,
        "messages": [{"role": "user", "content": "SYNTHETIC_EXAMPLE_PROMPT"}],
    },
    timeout=60,
)
print(r.json())`,receipt:`r = requests.get(
    f"{base_url}/v1/keys/me/receipts/{request_id}",
    headers={"Authorization": f"Bearer {api_key}"},
    timeout=30,
)
print(r.json())  # { id, state, channel_id, settled_spend }`,verify:`ch = requests.get(f"{explorer_url}/api/compute-channels/{channel_id}", timeout=30).json()
verified_paid = (
    ch["miner"] == expected_miner
    and ch["agent"] == expected_agent
    and ch["status"] == "settled"
    and ch["paymentStatus"] == "PAID"
    and ch["observationHead"] == "finalized"
    and int(ch["minerPaid"]) > 0
)`}};a.s(["QuickstartSection",0,function({compact:a=!1}){let[d,e]=(0,c.useState)("curl"),g=i[d];return(0,b.jsxs)("div",{className:"space-y-5",children:[(0,b.jsxs)("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-3.5",children:[(0,b.jsx)("div",{role:"tablist","aria-label":"Client language examples",className:"flex items-center gap-1",children:["curl","typescript","python"].map(a=>{let c=d===a;return(0,b.jsx)("button",{type:"button",role:"tab","aria-selected":c,onClick:()=>e(a),className:`min-h-[40px] px-3.5 py-2 text-[12px] font-mono-code uppercase tracking-[0.14em] transition-colors cursor-pointer border-b-2 -mb-[15px] ${c?"border-[var(--amber)] text-[var(--fg)]":"border-transparent text-[var(--fg-soft)] hover:text-[var(--fg)]"}`,children:i[a].label},a)})}),(0,b.jsx)("span",{className:"font-mono-code text-[11px] uppercase tracking-[0.14em] text-[var(--amber)]",children:"Local mock ready · no real credentials"})]}),(0,b.jsxs)("div",{className:"grid grid-cols-1 gap-4",children:[(0,b.jsx)(f,{language:g.label,title:"1. List models (check x-flop.registry_model)",code:g.models}),(0,b.jsx)(f,{language:g.label,title:"2. Send pinned request with Idempotency-Key",code:g.chat}),(0,b.jsx)(f,{language:g.label,title:"3. Look up receipt with the same ID",code:g.receipt}),!a&&(0,b.jsx)(f,{language:g.label,title:"4. Independently verify finalized settlement",code:g.verify})]})]})}],94568)}]);})()