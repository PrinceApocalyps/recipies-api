import express from "express";
import apiRouter  from "./api/index.js";
import morgan from "morgan";

const app = express();
const port = 3000;

app.use(express.json());

// Logging middleware should come BEFORE routes
app.use(morgan("dev"));

app.use('/api', apiRouter);
app.use(exampleErrorHandler);

function exampleErrorHandler(err, req, res, next) {
    console.error(err);
    res.sendStatus(500);
}

app.listen(port, () => {
    console.log("Server running");
});