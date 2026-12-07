const PROJECTS = [
  {
    "name": "DocuLens",
    "category": "desktop",
    "tag": "DOCUMENT INTELLIGENCE",
    "description": "Find relevant passages in PDFs and optionally generate local AI answers with source references.",
    "tech": [
      "Python",
      "Ollama",
      "TF-IDF"
    ],
    "features": [
      "Multiple PDF files",
      "Ranked lexical retrieval and page references",
      "Optional local LLM responses"
    ],
    "limit": "Text PDFs only; no live model evaluation completed.",
    "visual": "doculens.png",
    "question": "Choose a question about a fictional travel policy.",
    "options": [
      [
        "What is the cancellation policy?",
        "Example excerpt: Free cancellation up to 48 hours before arrival. Source: sample policy, p. 2 (illustrative)."
      ],
      [
        "Is breakfast included?",
        "Example excerpt: Breakfast is included in selected room packages. Source: sample policy, p. 1 (illustrative)."
      ]
    ]
  },
  {
    "name": "InvoiceFlow",
    "category": "desktop",
    "tag": "DOCUMENT AUTOMATION",
    "description": "Extract invoice data, review fields and export structured spreadsheets.",
    "tech": [
      "Python",
      "OCR",
      "OpenPyXL"
    ],
    "features": [
      "PDF and optional image OCR",
      "Editable extracted fields",
      "CSV and XLSX export"
    ],
    "limit": "Extraction requires manual review; not a fiscal invoicing tool.",
    "visual": "invoice.png",
    "question": "Select a sample invoice.",
    "options": [
      [
        "INV-104",
        "Supplier: Demo Supplies\nNet: EUR 100.00\nVAT: EUR 22.00\nTotal: EUR 122.00\nStatus: needs review"
      ],
      [
        "INV-105",
        "Supplier: Example Services\nNet: EUR 250.00\nVAT: EUR 55.00\nTotal: EUR 305.00\nStatus: needs review"
      ]
    ]
  },
  {
    "name": "InsightDesk",
    "category": "desktop",
    "tag": "BUSINESS ANALYTICS",
    "description": "Turn CSV and Excel data into charts, grouped summaries and simple trend forecasts.",
    "tech": [
      "Python",
      "Pandas",
      "Matplotlib"
    ],
    "features": [
      "CSV/XLSX imports and filters",
      "Grouped analytics and charts",
      "Linear trend forecasts and export"
    ],
    "limit": "Forecasts are illustrative, not calibrated predictions.",
    "visual": "analytics.png",
    "question": "Choose an example metric.",
    "options": [
      [
        "Revenue by region",
        "North: EUR 12,400\nSouth: EUR 8,600\nTotal: EUR 21,000"
      ],
      [
        "Monthly growth",
        "Previous month: EUR 10,000\nCurrent month: EUR 11,500\nGrowth: 15%"
      ]
    ]
  },
  {
    "name": "StockPilot",
    "category": "desktop",
    "tag": "BUSINESS OPERATIONS",
    "description": "Manage products, customers, sales and inventory in a persistent local database.",
    "tech": [
      "Python",
      "SQLite",
      "Tk/Ttk"
    ],
    "features": [
      "Product and customer management",
      "Stock-safe sales",
      "Gross margin and internal receipts"
    ],
    "limit": "Single-user prototype; no fiscal or multi-user integration.",
    "visual": "inventory.png",
    "question": "Choose a sample sale (starting stock: 12).",
    "options": [
      [
        "Sell 3 units",
        "Sale recorded in example: 3 units. Remaining stock: 9."
      ],
      [
        "Sell 15 units",
        "Rejected: insufficient stock. Remaining stock: 12."
      ]
    ]
  },
  {
    "name": "Auralis",
    "category": "desktop",
    "tag": "VOICE ASSISTANCE",
    "description": "Explore multilingual hotel FAQs with optional local speech recognition and synthesis.",
    "tech": [
      "Python",
      "Whisper",
      "Tk/Ttk"
    ],
    "features": [
      "Four-language FAQ router",
      "Editable hotel knowledge base",
      "Optional speech input and output"
    ],
    "limit": "Rule-based simulator; no live telephony, booking or generative LLM.",
    "visual": "reception.png",
    "question": "Choose a fictional hotel request.",
    "options": [
      [
        "A che ora è la colazione?",
        "La colazione viene servita dalle 7:00 alle 10:00. (Sample answer)"
      ],
      [
        "I want to change my reservation",
        "Please contact the reception team for booking changes. Human handoff recommended."
      ]
    ]
  },
  {
    "name": "QuoteCraft",
    "category": "desktop",
    "tag": "COMMERCIAL TOOLS",
    "description": "Prepare quotations with line items, tax calculations and printable HTML export.",
    "tech": [
      "Go",
      "Win32",
      "Windows EXE"
    ],
    "features": [
      "Editable quote line items",
      "Tax and totals calculation",
      "Save drafts and export HTML"
    ],
    "limit": "Windows GUI not yet validated; PDF via browser print.",
    "visual": "",
    "question": "Enter a net amount and VAT rate.",
    "options": []
  },
  {
    "name": "WorkLedger",
    "category": "desktop",
    "tag": "PRODUCTIVITY",
    "description": "Track time spent on projects, calculate billable amounts and export session history.",
    "tech": [
      "Go",
      "Win32",
      "Windows EXE"
    ],
    "features": [
      "Timer and manual sessions",
      "Hourly rates and totals",
      "CSV export"
    ],
    "limit": "Windows GUI not yet validated; timer stops when app closes.",
    "visual": "",
    "question": "Enter hours worked and hourly rate.",
    "options": []
  },
  {
    "name": "FilePilot",
    "category": "desktop",
    "tag": "FILE AUTOMATION",
    "description": "Preview and organize files by type with collision protection and an undo workflow.",
    "tech": [
      "Go",
      "Win32",
      "Windows EXE"
    ],
    "features": [
      "Preview before file moves",
      "No overwrite",
      "Undo individual moves"
    ],
    "limit": "Windows filesystem behavior not validated; test only disposable folders.",
    "visual": "",
    "question": "Choose a sample filename.",
    "options": [
      [
        "invoice.pdf",
        "Documents / invoice.pdf\nPreview only: no files moved."
      ],
      [
        "photo.png",
        "Images / photo.png\nPreview only: no files moved."
      ],
      [
        "report.xlsx",
        "Spreadsheets / report.xlsx\nPreview only: no files moved."
      ]
    ]
  },
  {
    "name": "MailAgent",
    "category": "agent",
    "tag": "INBOX AUTOMATION",
    "description": "Classify supplied emails, flag urgency and prepare reply drafts.",
    "tech": [
      "n8n",
      "Ollama",
      "Python"
    ],
    "features": [
      "Email triage",
      "Urgency flags",
      "Human review before sending"
    ],
    "limit": "No live mailbox or sending. Live n8n and Ollama integration still requires validation.",
    "visual": "",
    "question": "Inspect the recorded result from the supplied fictional example.",
    "options": [
      [
        "Run sample workflow",
        "Category: billing\n\nIncoming billing request: Urgent invoice discrepancy\n\nDraft: Hello, thank you for your message. We have received your request and will review it before confirming the next steps.\n\nHuman review required. Mode: deterministic rules."
      ]
    ],
    "sample": "{\n  \"subject\": \"Urgent invoice discrepancy\",\n  \"message\": \"Hello, invoice 104 shows EUR 420 instead of EUR 320. Please review today.\"\n}"
  },
  {
    "name": "SalesAgent",
    "category": "agent",
    "tag": "LEAD QUALIFICATION",
    "description": "Qualify supplied leads and prepare reviewable outreach drafts.",
    "tech": [
      "n8n",
      "Ollama",
      "Python"
    ],
    "features": [
      "Lead assessment",
      "Evidence-based summaries",
      "Draft outreach"
    ],
    "limit": "No scraping or automatic outreach. Live n8n and Ollama integration still requires validation.",
    "visual": "",
    "question": "Inspect the recorded result from the supplied fictional example.",
    "options": [
      [
        "Run sample workflow",
        "Category: qualified\n\nShared terms: guest, hotel, multilingual, support\n\nDraft: Hello Alpine Boutique Hotel (fictional), we provide Multilingual hotel guest support automation. Would you be interested in discussing whether this fits your needs?\n\nHuman review required. Mode: deterministic rules."
      ]
    ],
    "sample": "{\n  \"company\": \"Alpine Boutique Hotel (fictional)\",\n  \"profile\": \"Independent hotel offering multilingual guest support and direct bookings.\",\n  \"offer\": \"Multilingual hotel guest support automation\"\n}"
  },
  {
    "name": "SocialAgent",
    "category": "agent",
    "tag": "CONTENT OPERATIONS",
    "description": "Generate reviewable content ideas and brand-oriented draft posts.",
    "tech": [
      "n8n",
      "Ollama",
      "Python"
    ],
    "features": [
      "Draft posts",
      "Content planning",
      "Human review"
    ],
    "limit": "No publishing or social scheduler. Live n8n and Ollama integration still requires validation.",
    "visual": "",
    "question": "Inspect the recorded result from the supplied fictional example.",
    "options": [
      [
        "Run sample workflow",
        "Category: content\n\nDraft campaign for Alpine Studio (fictional)\n\nDraft: Alpine Studio (fictional) | Introduce our new reusable travel bag, available in blue and green. No discount claims.\n\nHuman review required. Mode: deterministic rules."
      ]
    ],
    "sample": "{\n  \"brand\": \"Alpine Studio (fictional)\",\n  \"brief\": \"Introduce our new reusable travel bag, available in blue and green. No discount claims.\"\n}"
  },
  {
    "name": "SupportAgent",
    "category": "agent",
    "tag": "CUSTOMER SUPPORT",
    "description": "Retrieve relevant supplied knowledge and prepare support responses.",
    "tech": [
      "n8n",
      "Ollama",
      "Python"
    ],
    "features": [
      "Knowledge retrieval",
      "Source references",
      "Escalation flags"
    ],
    "limit": "No live customer integration; answer accuracy not guaranteed. Live n8n and Ollama integration still requires validation.",
    "visual": "",
    "question": "Inspect the recorded result from the supplied fictional example.",
    "options": [
      [
        "Run sample workflow",
        "Category: support\n\nRelevant excerpts; independent verification required.\n\nDraft: [policy-1] Cancellation policy: guests may cancel up to 48 hours before arrival without a fee.\n\nHuman review required. Mode: deterministic rules."
      ]
    ],
    "sample": "{\n  \"question\": \"What is the cancellation policy?\",\n  \"sources\": [\n    {\n      \"id\": \"policy-1\",\n      \"text\": \"Cancellation policy: guests may cancel up to 48 hours before arrival without a fee.\"\n    },\n    {\n      \"id\": \"policy-2\",\n      \"text\": \"Breakfast is served from 07:00 to 10:00.\"\n    }\n  ]\n}"
  },
  {
    "name": "ResearchAgent",
    "category": "agent",
    "tag": "SOURCE ANALYSIS",
    "description": "Summarize supplied sources and identify gaps for human review.",
    "tech": [
      "n8n",
      "Ollama",
      "Python"
    ],
    "features": [
      "Source-based synthesis",
      "Evidence references",
      "Research limitations"
    ],
    "limit": "No live web search. Live n8n and Ollama integration still requires validation.",
    "visual": "",
    "question": "Inspect the recorded result from the supplied fictional example.",
    "options": [
      [
        "Run sample workflow",
        "Category: research\n\nRelevant excerpts; independent verification required.\n\nDraft: [study-A] Measured median response times were 1.8 seconds on 30 synthetic requests. Limitations include small sample size.\n[study-B] Measured response times were 2.4 seconds in a separate test. Hardware differed between experiments.\n\nHuman review required. Mode: deterministic rules."
      ]
    ],
    "sample": "{\n  \"question\": \"What are the measured response times and limitations?\",\n  \"sources\": [\n    {\n      \"id\": \"study-A\",\n      \"text\": \"Measured median response times were 1.8 seconds on 30 synthetic requests. Limitations include small sample size.\"\n    },\n    {\n      \"id\": \"study-B\",\n      \"text\": \"Measured response times were 2.4 seconds in a separate test. Hardware differed between experiments.\"\n    }\n  ]\n}"
  },
  {
    "name": "PocketFinance",
    "category": "mobile",
    "tag": "PERSONAL FINANCE",
    "description": "Track income and expenses, set a monthly budget and review spending categories in a local mobile workspace.",
    "tech": [
      "JavaScript",
      "PWA",
      "Android WebView"
    ],
    "features": [
      "Transaction history and monthly summaries",
      "Editable budgets and category breakdown",
      "Local storage and JSON export"
    ],
    "limit": "Hybrid mobile prototype. Browser workflows tested with storage shim; Android APK build and device validation pending.",
    "visual": "pocketfinance-mobile.jpg",
    "question": "Choose a sample budget scenario.",
    "options": [
      [
        "€1,500 budget / €894.90 spent",
        "Spent: EUR 894.90\nRemaining: EUR 605.10\nBudget usage: 60% (rounded)"
      ],
      [
        "Add €50 expense",
        "New spending: EUR 944.90\nRemaining: EUR 555.10"
      ]
    ]
  },
  {
    "name": "BeautyBook",
    "category": "mobile",
    "tag": "SALON SCHEDULING",
    "description": "Browse salon services and schedule appointments with a staff availability check.",
    "tech": [
      "JavaScript",
      "PWA",
      "Android WebView"
    ],
    "features": [
      "Treatment catalog and pricing",
      "Overlapping appointment detection",
      "Local schedule and cancellation"
    ],
    "limit": "Single-device demo; no live salon integration or payments. Android build and device validation pending.",
    "visual": "beautybook-mobile.jpg",
    "question": "Choose a fictional booking scenario.",
    "options": [
      [
        "Book Elena at 14:00 (already occupied)",
        "Rejected: the selected professional already has a confirmed appointment."
      ],
      [
        "Book Mia at 10:00",
        "Example: appointment can be recorded locally if available."
      ]
    ]
  },
  {
    "name": "NutriSnap",
    "category": "mobile",
    "tag": "NUTRITION JOURNAL",
    "description": "Record meals with optional photos, portion-based nutrient estimates and a daily target.",
    "tech": [
      "JavaScript",
      "PWA",
      "Optional Ollama"
    ],
    "features": [
      "Food reference list and portion estimates",
      "Photo attachments and daily journal",
      "Optional local PC vision suggestion with human review"
    ],
    "limit": "Nutrition estimates are illustrative, not medical advice. Android mode uses manual selection; live vision model and APK not validated.",
    "visual": "nutrisnap-mobile.jpg",
    "question": "Choose a sample portion.",
    "options": [
      [
        "200 g banana",
        "Estimated energy: 178 kcal\nProtein: 2.2 g\nCarbs: 45.6 g\nFat: 0.6 g"
      ],
      [
        "150 g cooked chicken breast",
        "Estimated energy: 248 kcal\nProtein: 46.5 g\nCarbs: 0 g\nFat: 5.4 g"
      ]
    ]
  },
  {
    "name": "LingoAI",
    "category": "mobile",
    "tag": "LANGUAGE LEARNING",
    "description": "Practice Italian, French and German using flashcards, typed exercises and progress tracking.",
    "tech": [
      "JavaScript",
      "PWA",
      "Optional Ollama"
    ],
    "features": [
      "Three beginner phrase sets",
      "Multiple-choice and typed practice",
      "Local progress; optional AI tutor on PC"
    ],
    "limit": "Fixed phrase-based feedback in offline mode. Live Ollama and Android build not validated.",
    "visual": "lingoai-mobile.jpg",
    "question": "Choose a fictional Italian practice answer.",
    "options": [
      [
        "Grazie mille → Thank you very much",
        "Correct! Meaning matches the sample phrase."
      ],
      [
        "Buongiorno → Good night",
        "Not correct. Expected meaning: Good morning."
      ]
    ]
  },
  {
    "name": "PropertyHub",
    "category": "web",
    "tag": "PROPERTY MANAGEMENT",
    "description": "Manage rental units, monthly payments and maintenance in a persistent local web workspace.",
    "tech": [
      "Python",
      "SQLite",
      "JavaScript"
    ],
    "features": [
      "Create and edit rental units and tenants",
      "Record full monthly rent and prevent duplicate payments",
      "Maintenance queue and CSV export"
    ],
    "limit": "Local single-user prototype; no lease history, authentication or payment processing.",
    "visual": "propertyhub.png",
    "question": "Choose a sample rental operation.",
    "options": [
      [
        "Record Garden Suite rent",
        "Illustrative scenario: EUR 1,100 collected for the selected month; a duplicate monthly payment is rejected."
      ],
      [
        "Resolve a task",
        "Example: entrance light marked resolved; open maintenance count decreases by one."
      ]
    ],
    "video": "propertyhub-walkthrough.mp4"
  },
  {
    "name": "ShopManager",
    "category": "web",
    "tag": "COMMERCE OPERATIONS",
    "description": "Manage product inventory and orders with transactional stock checks and fulfillment tracking.",
    "tech": [
      "Python",
      "SQLite",
      "JavaScript"
    ],
    "features": [
      "Product and inventory editing",
      "Atomic order reservation and cancellation",
      "Order value analytics and CSV export"
    ],
    "limit": "Local single-user prototype; no external store, payments, shipping or taxes.",
    "visual": "shopmanager.png",
    "question": "Select a sample order for a product with 7 units available.",
    "options": [
      [
        "Order 2 units",
        "Example: 2 units reserved. Stock falls from 7 to 5; order total EUR 178.00."
      ],
      [
        "Order 10 units",
        "Example: order rejected due to insufficient stock; stock remains 7."
      ]
    ],
    "video": "shopmanager-walkthrough.mp4"
  },
  {
    "name": "AI Benchmark Studio",
    "category": "web",
    "tag": "LLM EVALUATION",
    "description": "Run controlled exact-match evaluations of local Ollama models and compare saved results.",
    "tech": [
      "Python",
      "Ollama",
      "SQLite",
      "JavaScript"
    ],
    "features": [
      "Create up to 10 test prompts and expected answers",
      "Local Ollama execution with wall-clock latency and tokens/s",
      "Saved run history and JSON export"
    ],
    "limit": "Sample mode is illustrative; actual Ollama execution tested with a mock only. Exact-match is not a general intelligence score.",
    "visual": "benchmark.png",
    "question": "Inspect the illustrative evaluation output (no live AI).",
    "options": [
      [
        "Sample exact-match run",
        "3 cases attempted; 2 matches; 1 mismatch. No latency or throughput measurements: this is a simulated run."
      ],
      [
        "Live mode explanation",
        "The local application sends each prompt to Ollama and records its actual response, wall-clock latency and generation throughput when available."
      ]
    ],
    "video": "benchmark-walkthrough.mp4"
  }
];
