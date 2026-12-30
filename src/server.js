import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server listening on https://localhost:${PORT}`)
);

export default app;
