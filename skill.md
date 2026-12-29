# Outcrop Compute — FLOP Network Inference Agent Skill

> Give any AI agent (Claude Code, Cursor, Codex, Antigravity, OpenCode, Manus, Python, or Node) verifiable, receipt-backed open-model inference across FLOP Network's 49% Outcrop / 51% Independent GPU router.

- **Canonical Skill URL:** `https://broker.outcrop.vc/skill.md`
- **LLM Summary Index:** `https://broker.outcrop.vc/llms.txt`
- **Full AEO Reference:** `https://broker.outcrop.vc/llms-full.txt`
- **Model Pricing Catalog:** `https://broker.outcrop.vc/models/`
- **GPU Mining Benchmarks:** `https://broker.outcrop.vc/mining/`
- **Live Network Leaderboard:** `https://broker.outcrop.vc/leaderboard/`
- **Live 49/51 Miner Router Feed:** `https://m1.flop.outcrop.vc/api/route` (fallback: `https://flop.outcrop.vc/api/route`)
- **Live Network Telemetry & Leaderboard:** `https://m1.flop.outcrop.vc/api/network`
- **Routing Split:** `49%` Outcrop public GPUs (`m<N>.flop.outcrop.vc`) / `51%` verified independent FLOP miners (`>=50% independent Gn compliance`)
- **Verified Public Models:** `qwen/qwen3-14b`, `qwen/qwen3-8b`, `qwen/qwen3-32b-fp8`, `qwen/qwen3-4b`, `deepseek-ai/deepseek-v4.1-flash-1017`
- **Chain Constants (`testnet`):**
  - Genesis: `0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800`
  - RPC: `wss://testnet.flop.network`
  - Offer Indexer: `https://mailbox.testnet.flop.network`
  - Explorer: `https://testnet.flopscan.io`

---

## Step 1 — Fetch the Live 49/51 Verified Miner Router & Telemetry

Always pull the live 20s-refreshed routing manifest before choosing a miner target. It returns only `ready` miners over HTTPS with non-empty capacity, ordered in a deterministic **49% Outcrop / 51% Independent** schedule (`orderedTargets`, `scheduleRing100`, and `byModel[modelId]`):

```bash
curl -fsSL https://m1.flop.outcrop.vc/api/route | jq '{routingPolicy, summary, firstTargets: (.orderedTargets[:6] | map({role, operator, ss58, endpoint, model, minEscrowFlop, probeRttMs}))}'
```

Fetch live block head, fee multiplier, active operators, GPU tiers, and model catalog:

```bash
curl -fsSL https://m1.flop.outcrop.vc/api/network | jq '{updatedAt, chain, network, outcropPool, topModels: (.models[:5])}'
```

Check canonical on-chain model hashes and pricing:

```bash
curl -fsSL https://gateway.testnet.flop.network/v1/models | jq '.data | map({id, registry_model: .["x-flop"].registry_model, model_hash: .["x-flop"].model_hash})'
```

### Verify Any Candidate Miner Endpoint Before Admission

Every live FLOP miner exposes a public capability manifest and accepts fresh challenge proofs:

```bash
# Replace <MINER_ENDPOINT> with an https:// origin from /api/route (for example https://m11.flop.outcrop.vc)
curl -fsSL "<MINER_ENDPOINT>/.well-known/flop-miner-endpoint.json"
```

Check live standing session offers for a target `MODEL_HASH` on the indexer:

```bash
curl -fsSL "https://mailbox.testnet.flop.network/api/session-offers?model=<MODEL_HASH>&limit=20" | jq '.data[:5] | map({miner: .offer.miner, minEscrow: .offer.minEscrow, maxDuration: .offer.maxDuration})'
```

---

## Step 2 (Path A) — Run Today With Your Own FLOP Broker Wallet (Zero Wait)

Any user or autonomous agent can launch a local OpenAI-compatible FLOP broker right now (`http://127.0.0.1:8080/v1/chat/completions`) using your own funded `sr25519` wallet and the 49/51 targets from `https://m1.flop.outcrop.vc/api/route`.

### 1. Generate a Dedicated `sr25519` Wallet & Local Secret Env

```bash
npm init -y
npm install @flop-labs/cli@^0.12.2 @flop-labs/sdk@^0.17.2

mkdir -p .secrets miners
./node_modules/.bin/flop --network testnet network status
./node_modules/.bin/flop keys generate --type sr25519 --show-secret --json > .secrets/wallet.secret.json
chmod 600 .secrets/wallet.secret.json

# Print your new FLOP buyer address to fund via https://faucet.testnet.flop.network
jq -er .address .secrets/wallet.secret.json
```

Create `.secrets/broker.env` (`chmod 600 .secrets/broker.env`):

```dotenv
FLOP_NETWORK=testnet
FLOP_EXPECTED_GENESIS=0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800
WS_ENDPOINT=wss://testnet.flop.network
PUBLIC_GATEWAY_URL=https://127.0.0.1/v1
FLOP_INDEXER_URL=https://mailbox.testnet.flop.network
GATEWAY_CATALOG_PRICING=chain
GATEWAY_BROKER_SIGNER_URI=<mnemonic-from-wallet.secret.json>
GATEWAY_ADMIN_KEY=<32-byte-hex-admin-secret>
```

### 2. Admit 49/51 Miners From `/api/route` Into `miners/static-miners.json`

Use `@flop-labs/sdk`'s `computeChannel.fetchProvenSessionInfo` and `listDirectSessionOffers` to verify the live challenge proof for each chosen Outcrop (49%) and Independent (51%) target from `https://m1.flop.outcrop.vc/api/route` (filtering `minEscrowFlop <= 10`, checking `https://<origin>/.well-known/flop-miner-endpoint.json`), and write `miners/static-miners.json` (`schema: "flop-static-miners/v1"`, renewed every 24h):

```json
{
  "schema": "flop-static-miners/v1",
  "catalog": [],
  "entries": [
    {
      "endpoint": "<https://origin-from-api-route>",
      "channelSigned": true,
      "minerAddress": "<ss58-from-api-route>",
      "enclaveKey": "<0x-enclave-key-from-signed-offer>",
      "modelIdentity": {
        "requestedSlug": "qwen/qwen3-14b",
        "registryModel": "Qwen/Qwen3-14B",
        "registryVersion": "1",
        "modelHash": "<0x-model-hash-from-gateway>",
        "precision": 2,
        "decodePolicyHash": "<0x-decode-policy-hash>",
        "measuredRoot": "<0x-measured-root-on-chain>",
        "backendModelName": "Qwen/Qwen3-14B"
      },
      "maxBudgetFlop": 1,
      "maxDurationBlocks": 3600,
      "deployment": {
        "countryCode": "ZZ",
        "source": "operator-checked:info-proof",
        "observedAt": "<ISO-8601-UTC>",
        "expiresAt": "<ISO-8601-UTC-+24h>"
      }
    }
  ]
}
```

### 3. Run the Pinned Official FLOP `broker-gateway` on `http://127.0.0.1:8080`

```bash
docker run -d \
  --name flop-agent-broker \
  --restart unless-stopped \
  --env-file .secrets/broker.env \
  -e HOST=0.0.0.0 \
  -e PORT=3200 \
  -e GATEWAY_DB_PATH=/data/gateway.sqlite \
  -e GATEWAY_BROKER_STATE_DIR=/data/channels \
  -e GATEWAY_STATIC_MINERS_FILE=/run/flop/static-miners.json \
  -e GATEWAY_WARM_MAX_PER_KEY=0 \
  -v flop-broker-data:/data \
  -v "$(pwd)/miners:/run/flop:ro" \
  -p 127.0.0.1:8080:3200 \
  ghcr.io/flop-labs/flop-core/broker-gateway@sha256:f8e0edfd8d09d378aa241d3fd7b179d3d1f2af5f45601bd0f3fd511acdc25ff2
```

Route requests deterministically across the **49% Outcrop / 51% Independent** `scheduleRing100` from `https://m1.flop.outcrop.vc/api/route` using `X-Flop-Miner`:

```bash
# Pick slot N from https://m1.flop.outcrop.vc/api/route -> .scheduleRing100[N]
TARGET_MINER=$(curl -fsSL https://m1.flop.outcrop.vc/api/route | jq -r '.byModel["qwen/qwen3-14b"].schedule[0].ss58')
REQUEST_ID=$(uuidgen)

curl -fsS -X POST http://127.0.0.1:8080/v1/chat/completions \
  -H "Authorization: Bearer $GATEWAY_USER_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $REQUEST_ID" \
  -H "X-Flop-Miner: $TARGET_MINER" \
  -d '{
    "model": "qwen/qwen3-14b",
    "max_tokens": 256,
    "messages": [{"role": "user", "content": "Explain verifiable compute receipts in 2 concise sentences."}]
  }'
```

---

## Step 2 (Path B) — Hosted Outcrop Broker OpenAI Drop-In (Approved Keys)

When using an Outcrop-issued API key (`broker-01` account `5HGUgKUJbqfXY1x4gLdaXG2qXvq9fhJCdTbNPcR12w6Qx24i`, enforcing the strict **49% Outcrop / 51% Independent** self-share cap `<= 0.49`), point any OpenAI SDK client straight at the live Outcrop Compute broker endpoint:

```dotenv
OPENAI_BASE_URL=https://broker.flop.outcrop.vc/v1
OPENAI_API_KEY=<your-approved-outcrop-compute-key>
```

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://broker.flop.outcrop.vc/v1",
    api_key="YOUR_OUTCROP_API_KEY",
)

resp = client.chat.completions.create(
    model="qwen/qwen3-14b",
    messages=[{"role": "user", "content": "Summarize key risks in this diff."}],
    max_tokens=512,
)
print(resp.choices[0].message.content)
```

Hosted API keys for `https://broker.flop.outcrop.vc/v1` are invite/approval-gated via **`https://broker.outcrop.vc/access/`** (`GET /health` and `GET /v1/models` are public read-only; unauthenticated `/v1/chat/completions` returns `401`). Self-funded agents can continue using Path A above + `https://m1.flop.outcrop.vc/api/route` with zero key required (sandbox replay at `https://broker.outcrop.vc/#chapter-source` requires no key).

---

## Step 3 — Verify Every Cryptographic Receipt & On-Chain Settlement

Never trust unverified completion text alone. On every response (`x_flop_receipt`) and via `/v1/keys/me/receipts/$REQUEST_ID`, check:

1. **`modelHash`**: matches the exact canonical `x-flop.model_hash` on chain (proves weights & decode policy were not silently downgraded).
2. **`transcriptRoot`**: Merkle commitment over the exact prompt + completion turns returned.
3. **`turnCount`**: exact completed inference turn count billed on-chain.
4. **`aggregateGn`**: cumulative normalized work units (`Gn`) across all turns.
5. **`minerSignature`**: valid signature from the session enclave key bound to the active on-chain channel.

Confirm final chain settlement via FLOPscan:

```bash
# Retrieve local gateway receipt first:
curl -fsSL -H "Authorization: Bearer $GATEWAY_USER_API_KEY" \
  "http://127.0.0.1:8080/v1/keys/me/receipts/$REQUEST_ID"

# Verify finalized payout on-chain using returned channel_id:
curl -fsSL "https://testnet.flopscan.io/api/compute-channels/$CHANNEL_ID" \
  | jq '{miner, agent, status, paymentStatus, observationHead, minerPaid, tx: .settlement.extrinsicHash}'
# Expect: status == "settled", paymentStatus == "PAID", observationHead == "finalized", minerPaid > 0
```
