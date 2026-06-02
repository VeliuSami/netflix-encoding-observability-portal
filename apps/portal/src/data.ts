export type WorkflowStage = {
  name: string
  status: 'healthy' | 'warning' | 'critical'
  p95Minutes: number
  activeJobs: number
  errorBudget: number
}

export type Experiment = {
  name: string
  audience: string
  metric: string
  lift: string
  status: 'ramping' | 'watching' | 'paused'
}

export type EncodingJob = {
  title: string
  region: string
  codec: string
  ladder: string
  progress: number
  throughput: string
  state: 'encoding' | 'packaging' | 'validating'
}

export type Incident = {
  id: string
  summary: string
  owner: string
  severity: 'SEV1' | 'SEV2' | 'SEV3'
  age: string
}

export const workflowStages: WorkflowStage[] = [
  { name: 'Ingest', status: 'healthy', p95Minutes: 3.8, activeJobs: 96, errorBudget: 98.7 },
  { name: 'Probe', status: 'healthy', p95Minutes: 1.9, activeJobs: 72, errorBudget: 99.1 },
  { name: 'Encode', status: 'warning', p95Minutes: 24.4, activeJobs: 318, errorBudget: 94.2 },
  { name: 'Quality Gate', status: 'healthy', p95Minutes: 6.2, activeJobs: 112, errorBudget: 97.9 },
  { name: 'Package', status: 'critical', p95Minutes: 11.8, activeJobs: 44, errorBudget: 89.4 },
  { name: 'Publish', status: 'healthy', p95Minutes: 2.6, activeJobs: 61, errorBudget: 99.4 },
]

export const experiments: Experiment[] = [
  {
    name: 'AV1 mobile ladder v4',
    audience: '8% Android',
    metric: 'rebuffering -4.6%',
    lift: '+11.2% VMAF/bit',
    status: 'ramping',
  },
  {
    name: 'Per-title grain synthesis',
    audience: '2% TV devices',
    metric: 'encode cost -7.8%',
    lift: '+2.1 quality score',
    status: 'watching',
  },
  {
    name: 'HDR scene cut detector',
    audience: 'Holdback',
    metric: 'false positives +1.9%',
    lift: 'paused at gate',
    status: 'paused',
  },
]

export const jobs: EncodingJob[] = [
  {
    title: 'The Midnight Cellar S02E04',
    region: 'us-east-1',
    codec: 'AV1',
    ladder: 'premium-hdr',
    progress: 82,
    throughput: '1.8 GB/min',
    state: 'validating',
  },
  {
    title: 'Formula Archive: Monaco',
    region: 'eu-west-1',
    codec: 'HEVC',
    ladder: 'sports-low-latency',
    progress: 57,
    throughput: '2.4 GB/min',
    state: 'encoding',
  },
  {
    title: 'K-Drama Dailies Batch 18',
    region: 'ap-southeast-1',
    codec: 'H.264',
    ladder: 'global-standard',
    progress: 73,
    throughput: '3.1 GB/min',
    state: 'packaging',
  },
]

export const incidents: Incident[] = [
  {
    id: 'ENC-4218',
    summary: 'Packaging queue latency above SLO in us-east-1',
    owner: 'Media Platform',
    severity: 'SEV2',
    age: '18m',
  },
  {
    id: 'ENC-4215',
    summary: 'Quality gate retries elevated for HDR catalog',
    owner: 'Encoding Quality',
    severity: 'SEV3',
    age: '47m',
  },
]

export const graphqlOperations = [
  { name: 'encodingHealth', p95: '84 ms', volume: '1.8M/day', errors: '0.04%' },
  { name: 'workflowRuns', p95: '131 ms', volume: '642K/day', errors: '0.12%' },
  { name: 'experimentGuardrails', p95: '96 ms', volume: '214K/day', errors: '0.02%' },
  { name: 'codecLadderTelemetry', p95: '173 ms', volume: '388K/day', errors: '0.09%' },
]
