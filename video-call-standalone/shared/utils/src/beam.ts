export type BeamPageObject<TPayload = unknown> = {
  id: string;
  type: string;
  payload: TPayload;
  createdAt: string;
  updatedAt: string;
};

export type BeamEvent<TPayload = unknown> = {
  topic: string;
  eventType: string;
  correlationId: string;
  payload: TPayload;
  emittedAt: string;
};

export const createBeamPageObject = <TPayload>(
  id: string,
  type: string,
  payload: TPayload
): BeamPageObject<TPayload> => {
  const now = new Date().toISOString();
  return {
    id,
    type,
    payload,
    createdAt: now,
    updatedAt: now
  };
};

export const createBeamEvent = <TPayload>(
  topic: string,
  eventType: string,
  payload: TPayload
): BeamEvent<TPayload> => ({
  topic,
  eventType,
  payload,
  correlationId: crypto.randomUUID(),
  emittedAt: new Date().toISOString()
});
