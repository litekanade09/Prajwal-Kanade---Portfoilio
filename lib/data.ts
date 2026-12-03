import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'prajwalkanade648@gmail.com',

    // emailSubject: "Let's collaborate",
    // emailBody: 'Hi Tajmirul, I am reaching out to you because...',

    // oldPortfolio: 'https://www.legacy.me.toinfinite.dev',
    // upworkProfile: 'https://www.upwork.com/freelancers/tajmirul',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/litekanade09' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/prajwal-kanade-a4528b27b/' },
    { name: 'Leetcode', url: 'https://leetcode.com/u/prajwalkanade648/' },
    { name: 'Codolio', url: 'https://codolio.com/profile/lite_kanade09' },
];

export const MY_STACK = {
    languages: [
        'Python',
        'JavaScript',
        'TypeScript',
        'SQL',
    ],

    frameworks_and_apis: [
        'FastAPI',
        'Next.js',
        'React.js',
        'Node.js',
        'GraphQL',
        'REST API',
    ],

    generative_ai: [
        'Large Language Models',
        'RAG',
        'LangChain',
        'LangGraph',
        'AI Agents',
        'LLM Evaluation',
        'AI Security'
    ],

    ai_ml: [
        'NLP',
        'Neural Networks',
        'Computer Vision',
        'OpenCV',
        'CNN',
        'LSTM',
    ],

    databases: [
        'PostgreSQL',
        'MongoDB',
    ],

    infrastructure_and_tools: [
        'Docker',
        'Git',
        'GitHub',
        'Postman',
    ],

    software_engineering: [
        'System Design',
        'JWT Authentication',
    ],

    cloud: [
        'AWS',
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'TraceLens - AI-Powered Incident Investigation',
        slug: 'tracelens',
        sourceCode: '', // Add GitHub repository
        year: 2026,
        techStack: [
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Redis',
            'LangGraph',
            'OpenTelemetry',
            'Docker',
            'Agentic AI',
        ],
        // thumbnail: '/projects/thumbnail/tracelens.png',
        // longThumbnail: '/projects/long/tracelens.png',
        // images: [
        //     '/projects/images/tracelens.png',
        // ],
        description: `
            An AI-powered production incident investigation system
            designed to help engineers identify, analyze, and understand
            failures in distributed software systems.

            <br/><br/>
            <strong>Status: In Development</strong>

            <br/><br/> Planned Features:
            <ul>
                <li>Observability: Collect and correlate distributed traces, metrics, and logs.</li>
                <li>Root Cause Analysis: Identify potential causes of production incidents using deterministic analysis and AI agents.</li>
                <li>Agentic Investigation: Execute multi-step investigation workflows with evidence-based reasoning.</li>
                <li>Human-in-the-Loop: Generate actionable investigation reports for engineer verification.</li>
                <li>AI Security: Incorporate prompt injection protection and controlled agent execution.</li>
                <li>AI Evaluation: Measure investigation accuracy, latency, reliability, and LLM costs.</li>
            </ul>`,
        role: `
            Software & AI Engineer
            <ul>
                <li>Designing the overall system architecture and investigation pipeline.</li>
                <li>Developing backend services and database architecture.</li>
                <li>Designing agentic workflows and observability integrations.</li>
                <li>Defining AI security, evaluation, and human approval mechanisms.</li>
            </ul>`,
    },

    {
        title: 'CertiGrade-ZD - Intelligent Answer Evaluation',
        slug: 'certigrade-zd',
        sourceCode: '', // Add GitHub repository
        year: 2026,
        techStack: [
            'Python',
            'JavaScript',
            'SQL',
            'LLMs',
            'RAG',
            'OCR',
            'Fuzzy Logic',
            'Conformal Prediction',
            'LangChain',
            'LangGraph',
        ],
        // thumbnail: '/projects/thumbnail/certigrade.png',
        // longThumbnail: '/projects/long/certigrade.png',
        // images: [
        //     '/projects/images/certigrade.png',
        // ],
        description: `
            A curriculum-grounded, human-in-the-loop AI system
            for subjective answer evaluation with calibrated
            uncertainty estimation.

            The system aims to improve academic assessment by combining
            curriculum knowledge, marking rubrics, fuzzy evaluation,
            and large language models.

            <br/><br/>
            <strong>Status: Ongoing Final-Year Major Project</strong>

            <br/><br/> Core Features and Objectives:
            <ul>
                <li>Curriculum Management: Manage curriculum documents, marking schemes, and evaluation rubrics.</li>
                <li>Answer Extraction: Convert handwritten answer sheets into structured text using OCR.</li>
                <li>Curriculum-Grounded Evaluation: Evaluate answers against relevant academic context using RAG.</li>
                <li>Fuzzy Evaluation: Support partial-credit assessment of subjective answers.</li>
                <li>Uncertainty Calibration: Estimate evaluation uncertainty using conformal prediction.</li>
                <li>Human-in-the-Loop: Flag uncertain evaluations for faculty review and verification.</li>
                <li>Reporting: Generate structured evaluation reports and maintain audit records.</li>
            </ul>`,
        role: `
            AI & Software Engineer
            <ul>
                <li>Designing the AI evaluation architecture and processing pipeline.</li>
                <li>Developing curriculum and rubric management workflows.</li>
                <li>Working on uncertainty-aware evaluation methodologies.</li>
                <li>Designing OCR, RAG, and LLM integration workflows.</li>
                <li>Developing human review and evaluation reporting mechanisms.</li>
            </ul>`,
    },

    {
        title: 'ParkWise AI - Smart Parking Management',
        slug: 'parkwise-ai',
        sourceCode: 'https://github.com/litekanade09/ParkWise-AI', // Add GitHub repository
        year: 2026,
        techStack: [
            'Python',
            'YOLOv8',
            'Flask',
            'Node.js',
            'React.js',
            'MongoDB',
            'Computer Vision',
        ],
        // thumbnail: '/projects/thumbnail/parkwise.png',
        // longThumbnail: '/projects/long/parkwise.png',
        // images: [
        //     '/projects/images/parkwise.png',
        // ],
        description: `
            An AI-powered smart parking management system that
            uses computer vision to detect parking space availability
            and automate parking operations.

            <br/><br/> Key Features:
            <ul>
                <li>Real-Time Detection: Detect available and occupied parking spaces using YOLOv8 and CCTV footage.</li>
                <li>Parking Management: Automate parking slot availability tracking and management.</li>
                <li>Booking System: Enable users to reserve available parking spaces.</li>
                <li>Backend Integration: Connect computer vision inference with backend services.</li>
                <li>Analytics: Provide dashboards for parking occupancy and operational insights.</li>
            </ul>`,
        role: `
            AI & Full-Stack Developer
            <ul>
                <li>Worked on computer vision-based parking occupancy detection.</li>
                <li>Integrated YOLOv8 inference with application services.</li>
                <li>Developed parking management and booking workflows.</li>
                <li>Integrated backend services with monitoring dashboards.</li>
            </ul>`,
    },

    {
        title: 'Real-Time Sign Language Translator',
        slug: 'real-time-sign-language-translator',
        sourceCode: 'https://github.com/litekanade09/Real-Time-Sign-Language-Translator',
        year: 2025,
        techStack: [
            'Python',
            'TensorFlow',
            'CNN',
            'LSTM',
            'MediaPipe',
            'OpenCV',
            'React.js',
            'TypeScript',
            'REST APIs',
        ],
        // thumbnail: '/projects/thumbnail/rtslt.png',
        // longThumbnail: '/projects/long/rtslt.png',
        // images: [
        //     '/projects/images/rtslt.png',
        // ],
        description: `
            An AI-powered sign language translation system designed
            to bridge communication barriers using real-time computer
            vision and deep learning.

            <br/><br/> Key Features:
            <ul>
                <li>Gesture Recognition: Recognize sign language gestures from live video streams.</li>
                <li>Deep Learning: Utilize CNN and LSTM architectures for spatial and temporal feature learning.</li>
                <li>Landmark Extraction: Process hand and body landmarks using MediaPipe.</li>
                <li>Dataset: Utilize a dataset containing 90,000+ videos across 250 sign language classes.</li>
                <li>Real-Time Translation: Convert recognized gestures into readable text.</li>
                <li>Accessibility: Support communication through sign-to-text and speech-based translation workflows.</li>
            </ul>`,
        role: `
            AI & Full-Stack Developer
            <ul>
                <li>Worked on gesture recognition and deep learning pipelines.</li>
                <li>Processed and prepared sign language training datasets.</li>
                <li>Integrated machine learning inference with application services.</li>
                <li>Developed real-time translation and visualization workflows.</li>
                <li>Worked on inference performance and application responsiveness.</li>
            </ul>`,
    },

    {
        title: 'CreatorPulse - Creator Analytics SaaS',
        slug: 'creatorpulse',
        sourceCode: 'https://github.com/litekanade09/CreatorPulse', // Add repository if publicly available
        year: 2025,
        techStack: [
            'Python',
            'FastAPI',
            'Next.js',
            'PostgreSQL',
            'REST APIs',
            'OAuth',
            'Third-Party APIs',
        ],
        // thumbnail: '/projects/thumbnail/creatorpulse.png',
        // longThumbnail: '/projects/long/creatorpulse.png',
        // images: [
        //     '/projects/images/creatorpulse.png',
        // ],
        description: `
            A SaaS-based creator analytics platform designed to
            centralize social media performance data and provide
            actionable insights for creators and brands.

            <br/><br/> Key Features:
            <ul>
                <li>Unified Analytics: Centralize social media performance metrics across platforms.</li>
                <li>Data Integration: Integrate third-party social media APIs and OAuth workflows.</li>
                <li>Analytics Pipeline: Collect and store daily performance statistics.</li>
                <li>EMV Analytics: Calculate Earned Media Value to support brand monetization decisions.</li>
                <li>Performance Tracking: Monitor engagement, reach, and audience growth.</li>
                <li>Multi-Client Architecture: Manage client-specific accounts, credentials, and analytics data.</li>
            </ul>`,
        role: `
            Backend & Full-Stack Developer
            <ul>
                <li>Developed backend services using FastAPI and Python.</li>
                <li>Designed PostgreSQL schemas for creator analytics and historical metrics.</li>
                <li>Implemented third-party API integration and data ingestion workflows.</li>
                <li>Developed automated daily statistics collection pipelines.</li>
                <li>Worked on analytics dashboards and EMV calculation workflows.</li>
            </ul>`,
    },

    {
        title: 'Nutri AI - AI-Powered Nutrition & Diet Planner',
        slug: 'nutrial-ai',
        sourceCode: 'https://github.com/litekanade09/Nutri-AI/tree/master',
        year: 2025,
        techStack: [
            'Random Forest',
            'React.js',
            'Express.js',
            'MongoDB',
            'Tailwind CSS',
            'Machine Learning',
        ],
        // thumbnail: '/projects/thumbnail/NutriAI.png',
        // longThumbnail: '/projects/long/NutriAI.png',
        // images: [
        //     '/projects/images/NutriAi1.png',
        //     '/projects/images/Nutriai2.png',
        //     '/projects/images/Nutriai3.png',
        // ],
        description: `
            An AI-powered nutrition and diet planning platform
            that generates personalized meal recommendations
            based on user goals, preferences, and budget.

            <br/><br/> Key Features:
            <ul>
                <li>Personalized Recommendations: Generate diet plans using a Random Forest model.</li>
                <li>Budget-Aware Planning: Recommend meal plans based on individual financial constraints.</li>
                <li>ML Integration: Integrate machine learning predictions with backend APIs.</li>
                <li>Data Management: Manage 70+ user entries and subscription records using MongoDB.</li>
                <li>Responsive Interface: Present personalized nutrition recommendations through an interactive dashboard.</li>
            </ul>`,
        role: `
            ML & Full-Stack Developer
            <ul>
                <li>Integrated machine learning models with backend services.</li>
                <li>Developed APIs for personalized diet recommendations.</li>
                <li>Managed user and subscription data using MongoDB.</li>
                <li>Developed responsive interfaces for nutrition planning.</li>
            </ul>`,
    },

    {
        title: 'EduTrack - Student Management System',
        slug: 'edutrack',
        sourceCode: 'https://github.com/litekanade09/VCET-Edutrack',
        year: 2025,
        techStack: [
            'Node.js',
            'MySQL',
            'React.js',
            'TypeScript',
            'Tailwind CSS',
            'REST APIs',
            'JWT',
            'bcrypt',
        ],
        // thumbnail: '/projects/thumbnail/Edutrack.png',
        // longThumbnail: '/projects/long/Edutrack.png',
        // images: [
        //     '/projects/images/Edutrack1.png',
        //     '/projects/images/Edutrack2.png',
        //     '/projects/images/Edutrack3.png',
        // ],
        description: `
            A full-stack student management platform designed
            to simplify academic data management through secure,
            efficient, and structured digital workflows.

            <br/><br/> Key Features:
            <ul>
                <li>Student Management: Manage student records through structured CRUD operations.</li>
                <li>Data Retrieval: Support advanced search, filtering, and sorting.</li>
                <li>Authentication: Implement secure authentication using JWT and bcrypt.</li>
                <li>Authorization: Restrict access through role-based access control.</li>
                <li>Database Optimization: Improve data retrieval using optimized SQL queries and indexing.</li>
                <li>Dashboard: Provide interactive interfaces for academic data management.</li>
            </ul>`,
        role: `
            Backend & Full-Stack Developer
            <ul>
                <li>Developed RESTful APIs for student management operations.</li>
                <li>Designed relational database schemas using MySQL.</li>
                <li>Implemented authentication and authorization workflows.</li>
                <li>Optimized database queries and data retrieval operations.</li>
                <li>Developed reusable frontend components and dashboards.</li>
            </ul>`,
    },

    {
        title: 'Air Quality Index Prediction System',
        slug: 'aqi',
        sourceCode: 'https://github.com/litekanade09/AQI-Prediction-System',
        year: 2025,
        techStack: [
            'Python',
            'XGBoost',
            'Scikit-learn',
            'Pandas',
            'NumPy',
            'Matplotlib',
            'Streamlit',
        ],
        // thumbnail: '/projects/thumbnail/Air-Quality.png',
        // longThumbnail: '/projects/long/Air-Quality.png',
        // images: [
        //     '/projects/images/Air-Quality.png',
        // ],
        description: `
            A machine learning-based Air Quality Index prediction
            system that analyzes environmental parameters to
            estimate air pollution levels.

            <br/><br/> Key Features:
            <ul>
                <li>Machine Learning: Utilize XGBoost for AQI prediction.</li>
                <li>Environmental Analysis: Process parameters including PM2.5, PM10, NO2, SO2, CO, temperature, and humidity.</li>
                <li>Data Engineering: Perform data cleaning, preprocessing, and feature engineering.</li>
                <li>Visualization: Display environmental patterns and prediction results.</li>
                <li>Interactive Application: Provide a user-friendly prediction interface using Streamlit.</li>
                <li>Achievement: Secured a Top 5 position at the TechBlitz 2025 competition.</li>
            </ul>`,
        role: `
            Machine Learning Developer
            <ul>
                <li>Developed and trained the XGBoost prediction model.</li>
                <li>Performed exploratory data analysis and feature engineering.</li>
                <li>Evaluated and optimized model performance.</li>
                <li>Developed an interactive Streamlit application.</li>
            </ul>`,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Backend Engineer Intern',
        company: 'Axentra OS',
        duration: 'July 2026 - September 2026',
    },
    {
        title: 'Full Stack Engineer',
        company: 'DeltaSoft Systems',
        duration: 'December 2025 - March 2026',
    },
    {
        title: 'Full-Stack Developer',
        company: 'CodSoft',
        duration: 'August 2025 - October 2025',
    },
    {
        title: 'Frontend Developer',
        company: 'Prodigy Infotech',
        duration: 'December 2024 - February 2025',
    },
];
