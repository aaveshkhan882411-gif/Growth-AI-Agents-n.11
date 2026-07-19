# API Integration Guide

Authorize, sync, and pull qualified leads dynamically using REST headers and payloads.

## Authentication

Every incoming request must present the corporate secret client key in the authorization header:

```http
Authorization: Bearer sk_growth_xyz123abc
```

## Endpoints

### 1. Retrieve Active Ingested Leads

- **Endpoint**: `GET /api/v1/leads`
- **Response Payload**:
  ```json
  [
    {
      "id": "lead-1",
      "name": "Sarah Jenkins",
      "email": "sjenkins@techgrowth.com",
      "status": "qualified",
      "aiScore": 92,
      "aiRecommendation": "Highly qualified buyer. Propose executive custom suite immediately."
    }
  ]
  ```

### 2. Update Lead Pipeline Stage

- **Endpoint**: `PATCH /api/v1/leads/:id`
- **Payload**:
  ```json
  {
    "pipelineStage": "won"
  }
  ```
