/* Public portfolio facts shared by the browser and optional chat server. */
(function(root){
const projects=[
 {id:'uniresolve',name:'UniResolve',kind:'Hackathon · AI application',color:'#e8c7a5',tags:['LLMs','spaCy','SentenceTransformers','FAISS'],summary:'I helped build an AI system that unifies complaints, masks personal information, and flags SLA risks and systemic issues.',detail:'As team leader, I built the ML and backend, including PII masking and duplicate-complaint clustering. My team won the all-women category of the IDEA 2.0 Hackathon. On synthetic data, we achieved 94% accuracy and search under 50 ms.',url:'https://github.com/Krishaaashah/Uniresolve'},
 {id:'niti',name:'Niti Saathi',kind:'Multi-agent · Financial inclusion',color:'#bad9cc',tags:['Python','FastAPI','Feature engineering','Multi-agent AI'],summary:'I contributed to an AI financial assistant for gig and informal workers, with agents for budgeting, schemes, fraud, accessibility and financial literacy.',detail:'I worked on the synthetic data pipeline, preprocessing and feature engineering. My pipeline prepares transaction histories and weekly features for our specialist agents.',url:'https://github.com/sahilawatramani/NitiSaathi'},
 {id:'wealthwise',name:'WealthWise',kind:'RAG · Retirement planning',color:'#d1dce0',tags:['Gemini','Pinecone','XGBoost','ARMA'],summary:'I developed a retirement planning platform that combines document-grounded pension guidance with life-expectancy and inflation forecasting.',detail:'I used Gemini and Pinecone for the RAG chatbot, with separate pension PDF namespaces for each user. I used XGBoost and ARMA for forecasting and measured RAGAS faithfulness of 0.91.',url:'https://github.com/Krishaaashah/wealthwise'},
 {id:'fraud',name:'Credit Card Fraud Detection',kind:'Machine learning · Fraud analytics',color:'#e3d4ae',tags:['XGBoost','LightGBM','CatBoost','FastAPI'],summary:'I built an end-to-end fraud detection pipeline with engineered transaction features, class-imbalance handling and tuned classifiers.',detail:'I compared boosted models with a logistic regression baseline and served real-time predictions through a FastAPI service deployed on Render.',url:'https://github.com/Krishaaashah/credit_card_frauddetection'}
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
 {title:'About me',text:'I’m Krisha Shah, an AI engineer and researcher in Pune, India. I’m pursuing a B.Tech in AI and ML at Symbiosis Institute of Technology, with graduation expected in 2027.',href:'#home'},
 {title:'Patent application',text:'My patent application, System and Method for Detecting Fraudulent Transactions in Banking Data Using Machine Learning Techniques, was published on 12 December 2025.',href:'#museum'},
 {title:'IEEE research paper',text:'I co-authored Leveraging Machine and Deep Learning to Uncover Fraud in Financial Transactions, published at IEEE AISTS 2025. We compared 11 models on a 1.3M-transaction dataset.',href:'https://ieeexplore.ieee.org/document/11233148'},
 {title:'Hackathon award',text:'I led Team Checkmates to win the all-women category at IDEA 2.0. We built UniResolve and received ₹1 lakh.',href:'#museum'},
 {title:'LeetCode',text:'I practice problem solving on LeetCode. You can visit my profile to see my activity.',href:'https://leetcode.com/u/Krisha_shahh/'},
 {title:'Certifications',text:'I hold the featured AWS AI Practitioner and McKinsey Forward Learner credentials.',href:'#certifications'},
 {title:'Contact',text:'You can email me at krisha22102005@gmail.com. My LinkedIn, GitHub and Medium links are in Connect.',href:'#contact'},
 {title:'Skills',text:'I work with Python, Java, SQL, machine learning, deep learning, NLP, computer vision, RAG, agentic AI, FastAPI, Docker and databases.',href:'#skills'}
];
root.PortfolioData={projects,skills,facts};
if(typeof module!=='undefined'&&module.exports)module.exports=root.PortfolioData;
})(typeof globalThis!=='undefined'?globalThis:this);

