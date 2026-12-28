export type Category = "Research" | "Vision" | "Systems" | "Data";
export type Visual = "latent" | "renderer" | "prior" | "forecast" | "git" | "allocator" | "shell" | "combine" | "tof" | "lighting" | "bridgewater" | "none";
export interface Work {
  id: string; title: string; subtitle: string; category: Category; role: string; year: string;
  visual: Visual; headline: string; detail: string[]; stack: string[];
  metrics?: {value: string; label: string}[];
  links?: {label: string; href: string}[]; evidence: string;
}
export const works: Work[] = [
  {
    id:"climate", title:"Generative emulation of rare physical events", subtitle:"University of Chicago · Geophysical Sciences", category:"Research", role:"Published research · Co-first author", year:"2024–2026", visual:"latent",
    headline:"A conditional variational autoencoder for rare transitions in a stochastic atmospheric model.",
    detail:["Developed a residual conditional variational autoencoder for a 75-dimensional stochastic Holton–Mass system. Training used 250,000 simulated days with 50,000 held out for validation.","Evaluated long-horizon statistics, transition rates and committor functions. PCA of the 32-dimensional latent means reveals four physically interpretable classes, distinguishing stable and transition-prone states.","Published with C. Daniel Boscu, Fabio Alvarez Ventura, Justin Finkel, Ashesh Chattopadhyay, Pedram Hassanzadeh and Dorian Abbot in JGR: Machine Learning and Computation (2026)."],
    stack:["PyTorch","CUDA","CVAE","PCA","Scientific ML"], metrics:[{value:"250K",label:"training days"},{value:"32D",label:"latent space"},{value:"1M",label:"days evaluated"}],
    links:[{label:"Read the paper",href:"https://doi.org/10.1029/2026JH001387"},{label:"Preprint",href:"https://arxiv.org/abs/2610.02069"}], evidence:"Exploratory portfolio PCA dataset: 756 points, balanced at 189 per category. Not class frequency or a confirmed final published dataset; axes normalized for legibility."
  },
  {
    id:"rendering",title:"Scientific volume renderer",subtitle:"Scientific Visualization · UChicago",category:"Systems",role:"Course project · C / numerical computing",year:"Fall 2026",visual:"renderer",
    headline:"A C volume renderer with cubic B-spline reconstruction, ray integration, and multithreading.",
    detail:["Implemented volume sampling, transfer functions, gradients, opacity correction and front-to-back compositing. Optimized kernel evaluation and reused separable partial sums, with direct typed voxel loads.","On the serial nine-view teddy benchmark, median time fell from 21.60 s to 13.39 s (1.61×). A separate hand-rendering workload achieved 6.16× speedup with seven threads.","Passed 14,978 of 14,978 correctness points. The gallery displays my nine actual C renderer outputs of the course-provided teddy-bear CT volume. "],
    stack:["C","Pthreads","Convolution","Ray marching","Profiling"],metrics:[{value:"1.61×",label:"serial speedup"},{value:"6.16×",label:"7-thread speedup"},{value:"14,978",label:"correctness points"}],
    evidence:"Original nine-view C renderer output (course-provided teddy CT volume; rendered December 2026, converted to WebP), and measured timings."
  },
  {
    id:"popid",title:"Depth sensing and fitted-plane geometry",subtitle:"PopID / PayPal · Machine Learning Engineering",category:"Vision",role:"Internship · Recognition algorithms",year:"2026",visual:"tof",
    headline:"Fitted-plane geometry and pose estimation using an 8 × 8 time-of-flight sensor.",
    detail:["Prototyped an 8×8 time-of-flight pipeline to estimate surface pose and range. Explored fitted planes and sparse depth visualization.","Three original no-palm baseline sensor captures from my SPAD testing workspace are shown below. Human biometric recordings, employer code and internal recognition results are excluded."],
    stack:["Python","3D geometry","Time of flight","Computer vision"],metrics:[{value:"8 × 8",label:"sensor grid"},{value:"64",label:"potential depth zones"}],
    evidence:"Original June 2026 no-palm test captures, with 47, 47 and 51 valid zones across three frames. Each valid zone is an actual recorded depth, without synthetic fill."
  },
  {
    id:"skinio",title:"Image quality for mobile skin imaging",subtitle:"SkinIO · Machine Learning Research",category:"Vision",role:"Research internship · Computer vision",year:"2026–Present",visual:"lighting",
    headline:"Evaluating whether vision-language models can give useful feedback on local lighting problems.",
    detail:["Investigated VLM-based assessment of capture quality, especially regional illumination and feedback that helps a patient retake a photo. Designed comparisons against simple image-processing baselines and considered device constraints.","This accompanying diagnostic uses my own side-lit forearm photo: manually selected skin region, linear RGB luminance, six transverse profiles and robust distribution summaries. No patient data or proprietary model output."],
    stack:["Vision-language models","Image processing","On-device ML","Evaluation"],metrics:[{value:"73.3K",label:"ROI pixels"},{value:"3.56×",label:"P95 / P05 luminance"},{value:"35.5%",label:"Luminance CV"}],evidence:"Direct pixel analysis of the self-captured image. Manual ROI; six strips; 12 spatial bins per strip. Relative image brightness, not clinical or model performance."
  },
  {
    id:"xlab",title:"Satellite imagery and infrastructure",subtitle:"XLab · Research Fellow",category:"Research",role:"Research · Geospatial ML",year:"Fall 2025",visual:"none",
    headline:"Combining remote-sensing observations and computer vision to study AI infrastructure.",
    detail:["Worked on a Python/PyTorch geospatial pipeline combining multispectral and SAR imagery, representation learning and labeled validation for detection of AI data-center infrastructure.","Detailed findings and imagery are not public."],
    stack:["Python","PyTorch","Remote sensing","Geospatial ETL"],evidence:""
  },
  {
    id:"prior",title:"Prior Systems",subtitle:"Independent project · Full-stack engineering",category:"Systems",role:"Software project",year:"2025",visual:"prior",
    headline:"An accessible quantitative research platform with market analytics and interactive portfolio views.",
    detail:["Built a full-stack platform incorporating Black–Scholes options pricing, technical indicators and portfolio tracking, with a Next.js frontend and Python API.","Explore the existing project showcase, architecture and interface screenshots."],
    stack:["Next.js","TypeScript","FastAPI","PostgreSQL"],links:[{label:"Explore full case study",href:"/projects/prior-systems"},{label:"Source code",href:"https://github.com/danyu1/relay-trader"}],
    evidence:"Existing public portfolio screenshots. No live trading or performance guarantee."
  },
  {
    id:"flightphase",title:"FlightPhase: athlete performance forecasting",subtitle:"Independent project",category:"Data",role:"Machine learning project",year:"2025",visual:"forecast",
    headline:"From NCAA results and structured athlete histories to season-level performance forecasts.",
    detail:["Built a pipeline for NCAA track and field result collection, preprocessing and a hierarchical LSTM prototype for forecasting the next comparable-season best.","The table shows archived development validation mean absolute errors by event, grouped by meters and seconds; no independent test or comparison to previous season best is shown."],
    stack:["Python","PyTorch","LSTM","pandas"],links:[{label:"Source code",href:"https://github.com/danyu1/FlightPhase"}],evidence:"Recorded validation metrics from the public repository."
  },
  {
    id:"git",title:"Git from first principles",subtitle:"Systems & software foundations",category:"Systems",role:"Course project",year:"2025",visual:"git",
    headline:"A compact version-control system with an object store, staging, commits, branches and merges.",
    detail:["Implemented a simplified Git in Java, including persistence and conflict resolution. The gallery contains original screenshots from the public project README."],
    stack:["Java","Data structures","Version control"],links:[{label:"Repository",href:"https://github.com/danyu1/GitFinalAssignment"}],evidence:"Original project screenshots, cropped to omit local file paths."
  },
  {
    id:"allocator",title:"Custom memory allocator",subtitle:"Systems programming · C",category:"Systems",role:"Course project",year:"2025",visual:"allocator",
    headline:"Managing heap memory directly with splitting, coalescing and alignment.",
    detail:["Implemented a first-fit dynamic allocator using mmap, metadata tracking and block coalescing. A test rerun of the original implementation illustrates allocation, reuse of freed memory, and coalescing."],
    stack:["C","mmap","POSIX","Memory management"],links:[{label:"Repository",href:"https://github.com/danyu1/Simple-Malloc"}],evidence:"Observed output from a new test of the original C implementation; not a performance benchmark."
  },
  {
    id:"shell",title:"Minimal Unix shell",subtitle:"Systems programming · C / POSIX",category:"Systems",role:"Course project",year:"2025",visual:"shell",
    headline:"Command parsing, process management, built-ins and stdout redirection.",
    detail:["Implemented an interactive and batch Unix-like shell in C, with built-ins, external commands and error handling. The transcript shows the output of a fixed batch of commands executed on the original implementation."],
    stack:["C","POSIX","Processes","Parsing"],links:[{label:"Repository",href:"https://github.com/danyu1/My-Shell"}],evidence:"Observed batch output from a new run of the original shell; the website executes no commands."
  },
  {
    id:"combine",title:"Predicting NFL draft outcomes from combine data",subtitle:"Introduction to Machine Learning · UChicago",category:"Data",role:"Course project · applied ML",year:"Fall 2026",visual:"combine",
    headline:"Comparing classification models on NFL combine measurements with held-out evaluation.",
    detail:["Used 5,340 records for exploratory analysis and a comparative machine-learning workflow. Held-out ROC AUC was 0.608 for logistic regression and 0.651 for a random forest in the course project.","The gallery contains plots from the original course notebook."],
    stack:["Python","scikit-learn","pandas","Model evaluation"],metrics:[{value:"5,340",label:"records"},{value:"0.651",label:"random forest AUC"}],evidence:"Original notebook figures, including held-out ROC curves and logistic-regression confusion matrix."
  },
  {
    id:"oracle",title:"Event-market research",subtitle:"Oracle Trading · Research & software",category:"Data",role:"Quantitative research",year:"2026–Present",visual:"none",
    headline:"Studying how prediction-market prices respond to related market information.",
    detail:["Analyzed gold and oil prediction-market contracts relative to futures-price movements and explored the sensitivity of observed timing patterns across samples.","Club assets under management grew from $100K to $220K (member-reported; not an investment-return figure). Private research outputs are not displayed."],
    stack:["Python","Time series","Market microstructure","Statistics"],metrics:[{value:"$100K → $220K",label:"club AUM (member-reported)"}],links:[{label:"Oracle Trading website",href:"https://oracletrading.org/"}],evidence:""
  },
  {
    id:"bridgewater",title:"Probabilistic forecasting challenge",subtitle:"Bridgewater × Metaculus",category:"Data",role:"Competition",year:"2026",visual:"bridgewater",
    headline:"Top 5% of undergraduate forecasters in a global competition with 7,000+ participants.",
    detail:["Participated in a forecasting tournament focused on making probabilistic judgments. Published standings: 67th of 1,350+ undergraduate leaderboard competitors (top 5%, approximately the 95th percentile) and 124th in the open division, with 968.8 points (December 25, 2026). Metaculus reports 7,000+ participants from 700+ schools across 93 countries; the global entrant count is not the scored open ranking denominator.","Metaculus public track record separately reports 290 predictions, 57 questions predicted and 52 scored; these profile-wide counts are not necessarily all competition forecasts."],
    stack:["Probability","Forecasting","Calibration"],metrics:[{value:"Top 5%",label:"undergraduate · ~95th percentile"},{value:"67 / 1,350+",label:"undergraduate rank"},{value:"7,000+",label:"global participants"}],links:[{label:"Official leaderboard",href:"https://www.metaculus.com/bridgewater/leaderboards/"},{label:"My public track record",href:"https://www.metaculus.com/accounts/profile/287476/track-record/"}],evidence:"Official standings and organizer-reported participation; undergraduate percentile is approximate. 7,000+ participants is the global field, not a scored open leaderboard count."
  }
];
