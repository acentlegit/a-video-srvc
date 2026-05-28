# Beam Integration Concepts

The project includes Beam-style building blocks in `shared/utils/src/beam.ts`.

## Page objects

`createBeamPageObject(id, type, payload)` constructs canonical page entities with lifecycle metadata.

## Event envelope

`createBeamEvent(topic, eventType, payload)` creates strongly structured event payloads:

- `topic`
- `eventType`
- `correlationId`
- `payload`
- `emittedAt`

These are designed to map directly to MQTT topics and widget synchronization events.
