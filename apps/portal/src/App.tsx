import { useMemo, useState } from 'react'
import './App.css'
import {
  experiments,
  graphqlOperations,
  incidents,
  jobs,
  workflowStages,
  type WorkflowStage,
} from './data'

function App() {
  const [selectedStage, setSelectedStage] = useState<WorkflowStage>(workflowStages[2])
  const activeJobs = useMemo(
    () => workflowStages.reduce((total, stage) => total + stage.activeJobs, 0),
    [],
  )
  const healthyStages = workflowStages.filter((stage) => stage.status === 'healthy').length

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Portal navigation">
        <div className="brand">
          <span className="brand-mark">N</span>
          <div>
            <strong>EncodeOps</strong>
            <span>Media observability</span>
          </div>
        </div>
        <nav>
          <a href="#overview" className="active">Overview</a>
          <a href="#workflows">Workflows</a>
          <a href="#experiments">A/B Controls</a>
          <a href="#graphql">GraphQL</a>
        </nav>
        <div className="sidebar-card">
          <span>Global SLO</span>
          <strong>97.8%</strong>
          <small>Rolling 30 day encode pipeline objective</small>
        </div>
      </aside>

      <section className="content">
        <header className="hero" id="overview">
          <div>
            <p className="eyebrow">Netflix-inspired developer portal</p>
            <h1>Media Encoding Observability Portal</h1>
            <p className="hero-copy">
              Track encoding workflows, codec experiments, queue health, GraphQL APIs, and
              operational guardrails from one React and TypeScript control plane.
            </p>
          </div>
          <div className="hero-panel" aria-label="Live health summary">
            <span>Live system posture</span>
            <strong>2.3 PB</strong>
            <small>catalog media processed this week</small>
          </div>
        </header>

        <section className="metric-grid" aria-label="Platform metrics">
          <article>
            <span>Active jobs</span>
            <strong>{activeJobs}</strong>
            <small>across 6 workflow stages</small>
          </article>
          <article>
            <span>Healthy stages</span>
            <strong>{healthyStages}/6</strong>
            <small>two stages need attention</small>
          </article>
          <article>
            <span>P95 encode time</span>
            <strong>{selectedStage.p95Minutes}m</strong>
            <small>{selectedStage.name} selected</small>
          </article>
          <article>
            <span>GraphQL error rate</span>
            <strong>0.07%</strong>
            <small>weighted across key operations</small>
          </article>
        </section>

        <section className="dashboard-grid" id="workflows">
          <article className="panel wide">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Workflow orchestration</p>
                <h2>Encoding pipeline control tower</h2>
              </div>
              <span className={`status-pill ${selectedStage.status}`}>{selectedStage.status}</span>
            </div>
            <div className="pipeline">
              {workflowStages.map((stage) => (
                <button
                  className={`pipeline-stage ${stage.status} ${
                    selectedStage.name === stage.name ? 'selected' : ''
                  }`}
                  key={stage.name}
                  onClick={() => setSelectedStage(stage)}
                  type="button"
                >
                  <span>{stage.name}</span>
                  <strong>{stage.activeJobs}</strong>
                  <small>{stage.p95Minutes}m p95</small>
                </button>
              ))}
            </div>
            <div className="stage-detail">
              <div>
                <span>Error budget</span>
                <strong>{selectedStage.errorBudget}%</strong>
              </div>
              <div>
                <span>Active jobs</span>
                <strong>{selectedStage.activeJobs}</strong>
              </div>
              <div>
                <span>Operational intent</span>
                <strong>{selectedStage.status === 'healthy' ? 'scale normally' : 'route traffic'}</strong>
              </div>
            </div>
          </article>

          <article className="panel" id="experiments">
            <div className="section-heading">
              <div>
                <p className="eyebrow">A/B testing controls</p>
                <h2>Guarded codec rollouts</h2>
              </div>
            </div>
            <div className="experiment-list">
              {experiments.map((experiment) => (
                <div className="experiment" key={experiment.name}>
                  <div>
                    <strong>{experiment.name}</strong>
                    <span>{experiment.audience}</span>
                  </div>
                  <span className={`status-pill ${experiment.status}`}>{experiment.status}</span>
                  <p>{experiment.metric}</p>
                  <small>{experiment.lift}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Real-time jobs</p>
                <h2>Encoding fleet activity</h2>
              </div>
            </div>
            <div className="job-list">
              {jobs.map((job) => (
                <div className="job" key={job.title}>
                  <div className="job-row">
                    <strong>{job.title}</strong>
                    <span>{job.state}</span>
                  </div>
                  <div className="job-meta">
                    <span>{job.region}</span>
                    <span>{job.codec}</span>
                    <span>{job.ladder}</span>
                  </div>
                  <div className="progress" aria-label={`${job.progress}% complete`}>
                    <span style={{ width: `${job.progress}%` }} />
                  </div>
                  <small>{job.throughput}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Incidents</p>
                <h2>Operational excellence queue</h2>
              </div>
            </div>
            {incidents.map((incident) => (
              <div className="incident" key={incident.id}>
                <span>{incident.severity}</span>
                <div>
                  <strong>{incident.summary}</strong>
                  <small>{incident.id} - {incident.owner} - {incident.age}</small>
                </div>
              </div>
            ))}
          </article>

          <article className="panel wide" id="graphql">
            <div className="section-heading">
              <div>
                <p className="eyebrow">GraphQL API layer</p>
                <h2>Operation telemetry</h2>
              </div>
              <code>query EncodingOverview</code>
            </div>
            <div className="operation-table">
              <div className="table-header">
                <span>Operation</span>
                <span>P95 latency</span>
                <span>Volume</span>
                <span>Error rate</span>
              </div>
              {graphqlOperations.map((operation) => (
                <div className="table-row" key={operation.name}>
                  <strong>{operation.name}</strong>
                  <span>{operation.p95}</span>
                  <span>{operation.volume}</span>
                  <span>{operation.errors}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  )
}

export default App
