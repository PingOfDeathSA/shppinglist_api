import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHadler.js";
import router from "./routes/items.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/items", router);
app.use(errorHandler);
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
//# sourceMappingURL=server.js.map