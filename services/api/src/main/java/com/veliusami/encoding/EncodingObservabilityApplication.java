package com.veliusami.encoding;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

@SpringBootApplication
public class EncodingObservabilityApplication {
  public static void main(String[] args) {
    SpringApplication.run(EncodingObservabilityApplication.class, args);
  }
}

@Controller
class EncodingGraphqlController {
  private final Map<String, ExperimentGuardrail> experiments = new ConcurrentHashMap<>();
  private final Map<String, Incident> incidents = new ConcurrentHashMap<>();

  EncodingGraphqlController() {
    experiments.put("exp-av1-mobile", new ExperimentGuardrail(
        "exp-av1-mobile",
        "AV1 mobile ladder v4",
        "8% Android",
        ExperimentStatus.RAMPING,
        "rebuffering -4.6%",
        "+11.2% VMAF/bit",
        12));
    experiments.put("exp-hdr-scene-cuts", new ExperimentGuardrail(
        "exp-hdr-scene-cuts",
        "HDR scene cut detector",
        "Holdback",
        ExperimentStatus.PAUSED,
        "false positives +1.9%",
        "paused at gate",
        0));

    incidents.put("ENC-4218", new Incident(
        "ENC-4218",
        "Packaging queue latency above SLO in us-east-1",
        "Media Platform",
        Severity.SEV2,
        18,
        null));
  }

  @QueryMapping
  EncodingOverview encodingOverview() {
    return new EncodingOverview(703, 4, 97.8, 24.4, 0.07);
  }

  @QueryMapping
  List<WorkflowRun> workflowRuns(@Argument WorkflowStatus status) {
    var runs = List.of(
        new WorkflowRun("wf-901", "The Midnight Cellar S02E04", "us-east-1", WorkflowStage.QUALITY_GATE,
            WorkflowStatus.HEALTHY, Codec.AV1, "premium-hdr", 82, "1.8 GB/min", "2026-03-14T18:24:00Z"),
        new WorkflowRun("wf-902", "Formula Archive: Monaco", "eu-west-1", WorkflowStage.ENCODE,
            WorkflowStatus.WARNING, Codec.HEVC, "sports-low-latency", 57, "2.4 GB/min", "2026-03-14T18:28:00Z"),
        new WorkflowRun("wf-903", "K-Drama Dailies Batch 18", "ap-southeast-1", WorkflowStage.PACKAGE,
            WorkflowStatus.CRITICAL, Codec.H264, "global-standard", 73, "3.1 GB/min", "2026-03-14T18:31:00Z"));

    if (status == null) {
      return runs;
    }

    return runs.stream().filter(run -> run.status() == status).toList();
  }

  @QueryMapping
  List<ExperimentGuardrail> experimentGuardrails() {
    return experiments.values().stream().toList();
  }

  @QueryMapping
  List<CodecLadderTelemetry> codecLadderTelemetry(@Argument Codec codec) {
    var telemetry = List.of(
        new CodecLadderTelemetry(Codec.AV1, "premium-hdr", 1.42, 184.28, 0.011, 18240),
        new CodecLadderTelemetry(Codec.HEVC, "sports-low-latency", 1.18, 211.04, 0.016, 9342),
        new CodecLadderTelemetry(Codec.H264, "global-standard", 0.92, 96.15, 0.019, 30118));

    if (codec == null) {
      return telemetry;
    }

    return telemetry.stream().filter(row -> row.codec() == codec).toList();
  }

  @QueryMapping
  List<Incident> incidents(@Argument Boolean openOnly) {
    return incidents.values().stream()
        .filter(incident -> !Boolean.TRUE.equals(openOnly) || incident.acknowledgedBy() == null)
        .toList();
  }

  @MutationMapping
  ExperimentGuardrail updateExperimentRamp(@Argument ExperimentRampInput input) {
    var current = experiments.get(input.id());
    if (current == null) {
      throw new IllegalArgumentException("Unknown experiment: " + input.id());
    }

    var nextStatus = input.maxRampPercent() == 0 ? ExperimentStatus.PAUSED : ExperimentStatus.RAMPING;
    var updated = new ExperimentGuardrail(
        current.id(),
        current.name(),
        current.audience(),
        nextStatus,
        current.primaryMetric(),
        current.qualityLift(),
        input.maxRampPercent());
    experiments.put(updated.id(), updated);
    return updated;
  }

  @MutationMapping
  Incident acknowledgeIncident(@Argument String id, @Argument String acknowledgedBy) {
    var current = incidents.get(id);
    if (current == null) {
      throw new IllegalArgumentException("Unknown incident: " + id);
    }

    var updated = new Incident(
        current.id(),
        current.summary(),
        current.owner(),
        current.severity(),
        current.ageMinutes(),
        acknowledgedBy);
    incidents.put(id, updated);
    return updated;
  }
}

record EncodingOverview(int activeJobs, int healthyStages, double globalSlo, double p95EncodeMinutes,
    double graphqlErrorRate) {
}

record WorkflowRun(String id, String title, String region, WorkflowStage stage, WorkflowStatus status, Codec codec,
    String ladder, int progress, String throughput, String startedAt) {
}

record ExperimentGuardrail(String id, String name, String audience, ExperimentStatus status, String primaryMetric,
    String qualityLift, int maxRampPercent) {
}

record CodecLadderTelemetry(Codec codec, String ladder, double vmafPerBit, double encodeCostUsd, double rebufferRate,
    int sampleCount) {
}

record Incident(String id, String summary, String owner, Severity severity, int ageMinutes, String acknowledgedBy) {
}

record ExperimentRampInput(String id, int maxRampPercent, String reason) {
}

enum WorkflowStage {
  INGEST, PROBE, ENCODE, QUALITY_GATE, PACKAGE, PUBLISH
}

enum WorkflowStatus {
  HEALTHY, WARNING, CRITICAL
}

enum ExperimentStatus {
  RAMPING, WATCHING, PAUSED
}

enum Codec {
  H264, HEVC, AV1
}

enum Severity {
  SEV1, SEV2, SEV3
}
