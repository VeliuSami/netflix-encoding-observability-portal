CREATE TABLE IF NOT EXISTS workflow_runs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  region TEXT NOT NULL,
  stage TEXT NOT NULL,
  status TEXT NOT NULL,
  codec TEXT NOT NULL,
  ladder TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress BETWEEN 0 AND 100),
  throughput TEXT NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experiment_guardrails (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  audience TEXT NOT NULL,
  status TEXT NOT NULL,
  primary_metric TEXT NOT NULL,
  quality_lift TEXT NOT NULL,
  max_ramp_percent INTEGER NOT NULL CHECK (max_ramp_percent BETWEEN 0 AND 100),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS codec_ladder_telemetry (
  id BIGSERIAL PRIMARY KEY,
  codec TEXT NOT NULL,
  ladder TEXT NOT NULL,
  vmaf_per_bit NUMERIC(8, 3) NOT NULL,
  encode_cost_usd NUMERIC(10, 2) NOT NULL,
  rebuffer_rate NUMERIC(8, 5) NOT NULL,
  sample_count INTEGER NOT NULL,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS incidents (
  id TEXT PRIMARY KEY,
  summary TEXT NOT NULL,
  owner TEXT NOT NULL,
  severity TEXT NOT NULL,
  age_minutes INTEGER NOT NULL,
  acknowledged_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO workflow_runs (id, title, region, stage, status, codec, ladder, progress, throughput)
VALUES
  ('wf-901', 'The Midnight Cellar S02E04', 'us-east-1', 'QUALITY_GATE', 'HEALTHY', 'AV1', 'premium-hdr', 82, '1.8 GB/min'),
  ('wf-902', 'Formula Archive: Monaco', 'eu-west-1', 'ENCODE', 'WARNING', 'HEVC', 'sports-low-latency', 57, '2.4 GB/min'),
  ('wf-903', 'K-Drama Dailies Batch 18', 'ap-southeast-1', 'PACKAGE', 'CRITICAL', 'H264', 'global-standard', 73, '3.1 GB/min')
ON CONFLICT (id) DO NOTHING;

INSERT INTO experiment_guardrails (id, name, audience, status, primary_metric, quality_lift, max_ramp_percent)
VALUES
  ('exp-av1-mobile', 'AV1 mobile ladder v4', '8% Android', 'RAMPING', 'rebuffering -4.6%', '+11.2% VMAF/bit', 12),
  ('exp-grain-synthesis', 'Per-title grain synthesis', '2% TV devices', 'WATCHING', 'encode cost -7.8%', '+2.1 quality score', 4),
  ('exp-hdr-scene-cuts', 'HDR scene cut detector', 'Holdback', 'PAUSED', 'false positives +1.9%', 'paused at gate', 0)
ON CONFLICT (id) DO NOTHING;

INSERT INTO codec_ladder_telemetry (codec, ladder, vmaf_per_bit, encode_cost_usd, rebuffer_rate, sample_count)
VALUES
  ('AV1', 'premium-hdr', 1.420, 184.28, 0.01100, 18240),
  ('HEVC', 'sports-low-latency', 1.180, 211.04, 0.01600, 9342),
  ('H264', 'global-standard', 0.920, 96.15, 0.01900, 30118);

INSERT INTO incidents (id, summary, owner, severity, age_minutes)
VALUES
  ('ENC-4218', 'Packaging queue latency above SLO in us-east-1', 'Media Platform', 'SEV2', 18),
  ('ENC-4215', 'Quality gate retries elevated for HDR catalog', 'Encoding Quality', 'SEV3', 47)
ON CONFLICT (id) DO NOTHING;
