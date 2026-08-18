import client from "prom-client";

// Create a Registry
const register = new client.Registry();

// Collect default Node.js metrics
client.collectDefaultMetrics({
  register,
});

// Export the registry
export default register;