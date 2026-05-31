import app from "./app";
import "dotenv/config";
import { env } from "./config/env";

const PORT = env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
