# NovaNews Backend

Express + MongoDB backend for NovaNews.

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env` file

Create a `.env` file in this folder with these values:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NEWS_API_KEY=your_newsapi_key
JWT_SECRET=any_random_secret_string
GROQ_API_KEY=your_groq_api_key
```

- **MONGODB_URI** — MongoDB connection string (see below)
- **NEWS_API_KEY** — free key from [newsapi.org](https://newsapi.org/)
- **JWT_SECRET** — any random string, used for login tokens
- **GROQ_API_KEY** — get from [console.groq.com](https://console.groq.com/), powers AI summaries

### 3. Start

```bash
npm run dev
```

Runs on `http://localhost:5000`.

---

## MongoDB

### Local

Use this connection string:

```
MONGODB_URI=mongodb://localhost:27017/AI-News-App
```

If MongoDB is already installed, just make sure the service is running. Windows: check in Services app. Mac/Linux: `systemctl status mongod` or run `mongod`.

### Atlas (if local gives trouble)

Free cloud MongoDB. No installation needed. Use [Atlas](https://www.mongodb.com/atlas).

1. Create account, make a free (M0) cluster
2. **Database Access** — create a database user
3. **Network Access** — add your IP (or `0.0.0.0/0` for dev)
4. **Connect** > **Drivers** — copy connection string
5. Replace username/password, paste as `MONGODB_URI`

```
mongodb+srv://you:yourpass@cluster0.xxxxx.mongodb.net/AI-News-App?retryWrites=true&w=majority
```

---

`Server running on port 5000` + `MongoDB connected` in terminal = ready. Go set up the frontend.
