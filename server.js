import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Perplexity from '@perplexity-ai/perplexity_ai';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/search", async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Missing query" });


    const client = new Perplexity({
        apiKey: process.env.PERPLEXITY_API_KEY,
    });

    try {
        console.log("Performing search for query:", query);
        console.log("Using API Key:", client.apiKey);
        const search = await client.search.create({
            query: `search "${query}" on facebook marketplace for sale items`,
            max_results: 10,
            max_tokens: 25000,
            max_tokens_per_page: 2048
        });

        for (const result of search.results) {
            console.log(`${result.title}: ${result.url}`)
        }

        res.json({ results: search.results });
    } catch (error) {
        console.error(error)
    }

});

app.get("/", (req, res) => {
    res.send("Proxy server is running");
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
