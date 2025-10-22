import express from "express";
import { graphqlHTTP } from "express-graphql";
import mongoose from "mongoose";
import { schema } from "./schema.js";
import { companyLoader, usersByCompanyLoader } from "./loaders/loaders.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
// connect MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));
// GraphQL endpoint
// NOTE: here we pass loader instances in context (same style as lecture)
app.use(
  "/graphql",
  graphqlHTTP((req) => ({
    schema,
    graphiql: true,
    context: {
      // if you prefer per-request loaders, change these to factory calls
      companyLoader,
      usersByCompanyLoader,
    },
  }))
);
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
