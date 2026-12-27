import express from "express";
import { vfxRouter } from "./routers/vfx-router.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use('/assets', express.static('./api/assets'));
app.use("/vfx", vfxRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});