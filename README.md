# 🔍 Race Condition Detection Tool

A web-based tool that detects race conditions in multithreaded Java applications by analyzing shared resource access patterns and suggests synchronization solutions.

## 🚀 Features
- Upload Java files via drag & drop
- Detects shared variables accessed without synchronization
- Identifies unsynchronized methods with exact line numbers
- Provides synchronization fix suggestions
- Download detailed analysis report as .txt file
- Clean and modern dark dashboard UI

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python + FastAPI |
| Java Parsing | javalang |
| Server | Uvicorn |

## 📁 Project Structure
race-condition-detector/
├── backend/
│   ├── main.py
│   ├── analyzer.py
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── App.js
│       └── App.css
└── README.md

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 18+

### Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🌐 Usage
1. Start the backend server on http://localhost:8000
2. Start the frontend on http://localhost:3000
3. Upload a Java file by dragging and dropping
4. View detected race conditions with line numbers
5. Download the full analysis report

## 📊 How It Works
1. Java source code is uploaded via the dashboard
2. Backend parses the code using javalang AST parser
3. Shared static variables are identified
4. Unsynchronized methods are detected
5. Race conditions are reported with line numbers
6. Synchronization fixes are suggested

## 👨‍💻 Author
Krishna Taneja