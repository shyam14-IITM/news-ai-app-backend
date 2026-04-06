// {
//       source: { id: "business-insider", name: "Business Insider" },
//       author: "Charles Rollet",
//       title:
//         "My AI startup pays people to film themselves taking out the trash. It's now valued at $150 million.",
//       description:
//         "Avi Patel, 22, dropped out after two weeks. Now his startup, Kled AI, pays people worldwide and resells their data to AI companies.",
//       url: "https://www.businessinsider.com/avi-patel-kled-ai-pays-for-data-7-million-funding-2026-3",
//       urlToImage:
//         "https://i.insider.com/69c2c4b4e98a37a4841f31af?width=1200&format=jpeg",
//       publishedAt: "2026-03-26T09:00:01Z",
//       category: "Startups",
//     },

import mongoose from "mongoose";
const articleSchema = new mongoose.Schema({
  source: {
    id: { type: String, default: null },
    name: { type: String, required: true },
  },
  author: { type: String },
  title: { type: String, required: true },
  description: { type: String },
  url: { type: String, required: true },
  urlToImage: { type: String, default: null },
  publishedAt: { type: String, required: true },
  category: { type: String },
  aiSummary:{type: String, defaut:"Generate a summary"}
});

const Article = mongoose.model("Article", articleSchema);
export default Article;