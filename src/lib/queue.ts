export interface ReviewJobPayload {
  deliveryId: string;
  installationId: number;
  repositoryFullName: string;
  pullRequestNumber: number;
  headSha: string;
}

export async function enqueueReviewJob(payload: ReviewJobPayload): Promise<{
  queued: boolean;
  jobId: string;
}> {
  const jobId = `review:${payload.repositoryFullName}:${payload.pullRequestNumber}:${payload.headSha.slice(0, 7)}`;
  return {
    queued: true,
    jobId,
  };
}
