import { getHealthPayload } from "../server/src/routes/health.js";

export default function handler(request, response) {
  response.status(200).json(getHealthPayload());
}
