import app from './app.js';
import { runtimeConfig } from './config/runtime.js';

app.listen(runtimeConfig.port, () => {
  console.log(`Backend listening on http://localhost:${runtimeConfig.port}`);
});
