# FlowMind — AI-Powered Enterprise Workflow Automation

FlowMind connects Gemini 2.0 Flash AI to Jira, Slack, and Notion. Type one sentence — AI executes the full workflow across all tools in real time.

## Features
- Real Jira integration (create tickets, fetch boards)
- Real Slack messaging (HMX2004 workspace)
- Auto Bug Fixer (polls Jira every 10s, AI analyses bugs)
- Voice input via Gemini audio transcription
- JWT authentication with SQLite database
- IP Geolocation login alerts
- AI Tech News with Slack distribution
- Premium UI with Framer Motion animations

## Tech Stack
- React 18 + Vite + Tailwind CSS
- Gemini 2.0 Flash (AI brain)
- Express.js (API server)
- SQLite (database)
- Atlassian Jira REST API v3
- Slack Web API
- Vercel (deployment)

## Setup
1. Clone the repo
2. Run: npm install
3. Create .env file with your API keys
4. Run: npm run dev:full

## Environment Variables Required
```
VITE_GEMINI_KEY=your_key
JIRA_BASE_URL=https://yoursite.atlassian.net
JIRA_EMAIL=your_email
JIRA_API_TOKEN=your_token
JIRA_PROJECT_KEY=KAN
SLACK_BOT_TOKEN=xoxb-your-token
SLACK_CHANNEL=general
IPINFO_TOKEN=your_token
NEWS_API_KEY=your_key
JWT_SECRET=your_secret
```

## Built at
Nandha Engineering College — 24 Hour Hackathon 2026
