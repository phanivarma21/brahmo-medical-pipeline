# BRAHMO Medical Voice Note Processing Pipeline

## Patent-Pending System USPTO #74841377

### Overview
This system processes clinical voice notes through a multi-stage AI pipeline:
1. Speech transcription (Whisper)
2. Medical Named Entity Recognition (NER)
3. Context assembly with clinical guidelines
4. LLM-based clinical analysis

### Prerequisites
- Node.js (v18+)
- npm or yarn
- OpenAI API key (optional - system works in demo mode without it)

### Installation

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your OpenAI API key (optional)
npm run dev