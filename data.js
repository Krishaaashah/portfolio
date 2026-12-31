/* Public portfolio facts shared by the browser and optional chat server. */
(function(root){
const projects=[
 {id:'uniresolve',name:'UniResolve',kind:'Hackathon · AI application',color:'#e8c7a5',tags:['LLMs','spaCy','SentenceTransformers','FAISS'],summary:'An AI complaint-triage system that unifies omnichannel grievances, masks personal information, triages complaints and flags SLA risk or systemic issues.',detail:'As team leader, Krisha built the ML and backend, including PII masking and duplicate-complaint clustering. The team won the all-women category of the IDEA 2.0 Hackathon. The résumé reports 94% accuracy and search under 50 ms on synthetic data.',url:'https://github.com/Krishaaashah/Uniresolve'},
 {id:'niti',name:'Niti Saathi',kind:'Multi-agent · Financial inclusion',color:'#bad9cc',tags:['Python','FastAPI','Feature engineering','Multi-agent AI'],summary:'An AI-powered financial assistant for gig and informal workers, with specialist agents for budgeting, schemes, fraud, accessibility and financial literacy.',detail:'Krisha contributed the synthetic data pipeline, preprocessing and feature engineering. The pipeline prepares transaction histories and weekly features for the team’s specialist agents.',url:'https://github.com/sahilawatramani/NitiSaathi'},
 {id:'wealthwise',name:'WealthWise',kind:'RAG · Retirement planning',color:'#d1dce0',tags:['Gemini','Pinecone','XGBoost','ARMA'],summary:'An AI retirement planning platform combining document-grounded pension guidance with life-expectancy and inflation forecasting.',detail:'The RAG chatbot uses Gemini and Pinecone with per-user pension PDF namespaces. Forecasting uses XGBoost and ARMA. The résumé reports RAGAS faithfulness of 0.91.',url:'https://github.com/Krishaaashah/wealthwise'},
 {id:'fraud',name:'Credit Card Fraud Detection',kind:'Machine learning · Fraud analytics',color:'#e3d4ae',tags:['XGBoost','LightGBM','CatBoost','FastAPI'],summary:'An end-to-end fraud detection pipeline using engineered transaction features, class-imbalance handling and tuned classifiers.',detail:'The project compares boosted models with a logistic regression baseline and serves real-time predictions through a FastAPI service deployed on Render.',url:'https://github.com/Krishaaashah/credit_card_frauddetection'}
];
const skills=[
 {name:'Machine learning',description:'Predictive models, evaluation and class imbalance.',projects:['fraud','wealthwise','niti','uniresolve']},
 {name:'NLP & LLMs',description:'Language understanding, RAG and agentic workflows.',projects:['uniresolve','wealthwise','niti']},
 {name:'Data engineering',description:'Data generation, preprocessing and feature engineering.',projects:['niti','fraud']},
 {name:'APIs',description:'Serving models and connecting application services.',projects:['fraud','wealthwise','niti','uniresolve']},
 {name:'Computer vision',description:'Image understanding and multimodal AI skills.',projects:[]},
 {name:'Databases',description:'Structured and vector data platforms, including PostgreSQL, MongoDB, Neo4j and Pinecone.',projects:['wealthwise']}
];
const facts=[
 {title:'About Krisha',text:'Krisha Shah is an AI engineer and researcher in Pune, India, pursuing a B.Tech in AI and ML at Symbiosis Institute of Technology, expected 2027.',href:'#home'},
 {title:'Patent application',text:'System and Method for Detecting Fraudulent Transactions in Banking Data Using Machine Learning Techniques is a published patent application, published 12 December 2025.',href:'#museum'},
 {title:'IEEE research paper',text:'Leveraging Machine and Deep Learning to Uncover Fraud in Financial Transactions was co-authored by Krisha and published at IEEE AISTS 2025. The study compared 11 models on a 1.3M-transaction dataset.',href:'https://ieeexplore.ieee.org/document/11233148'},
 {title:'Hackathon award',text:'Krisha led an all-women team to win the all-women category at IDEA 2.0, organized by Union Bank of India, Ministry of Finance and RBI. The team built UniResolve and received ₹1 lakh.',href:'#museum'},
 {title:'LeetCode',text:'Visit Krisha’s LeetCode profile for her current problem-solving activity.',href:'https://leetcode.com/u/Krisha_shahh/'},
 {title:'Certifications',text:'The featured credentials are AWS AI Practitioner and McKinsey Forward Learner.',href:'#certifications'},
 {title:'Contact',text:'Email Krisha at krisha22102005@gmail.com. Her LinkedIn, GitHub and Medium links are in Connect.',href:'#contact'},
 {title:'Skills',text:'Krisha works with Python, Java, SQL, machine learning, deep learning, NLP, computer vision, RAG, agentic AI, FastAPI, Docker and databases.',href:'#skills'}
];
root.PortfolioData={projects,skills,facts};
if(typeof module!=='undefined'&&module.exports)module.exports=root.PortfolioData;
})(typeof globalThis!=='undefined'?globalThis:this);

