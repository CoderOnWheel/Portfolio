import CONFIG from "./config";

const PROJECTS = [
  

  {
    title: "Blinkit Sales & Operations Analytics Dashboard",
    stack: ["Power BI", "SQL", "Excel", "Data Analytics"],

    problem:
      "Business teams lacked centralized visibility into sales performance, delivery efficiency, and customer behavior across operational datasets.",

    approach:
      "Developed an interactive Power BI dashboard with KPI tracking, drill-down analysis, and operational insights. Performed data cleaning, transformation, and SQL-based analysis to identify bottlenecks and revenue trends.",

    impact:
      "Enabled data-driven decision-making through real-time operational insights, improving visibility into customer trends, delivery performance, and revenue analytics.",

    github: "https://github.com/CoderOnWheel/Blinkit-Business-Insights-Dashboard",
    color: "#00ff9d",
  },

  {
    title: "Multi-Source Sales Data Standardization Pipeline",
    stack: ["Python", "Pandas", "SQL", "ETL", "Data Processing"],

    problem:
      "Sales datasets from Blinkit, Zepto, Nykaa, and Myntra had inconsistent schemas and formats, making consolidated reporting and analysis difficult.",

    approach:
      "Engineered a modular ETL pipeline using Python and Pandas to ingest, clean, normalize, and aggregate multi-source vendor data. Implemented schema mapping, validation rules, and transformation logic for analytics-ready outputs.",

    impact:
      "Created a scalable and reusable data processing framework that streamlined reporting workflows and simplified onboarding of new vendor datasets.",

    github:"https://github.com/CoderOnWheel/Data-pipeline-for-multi-source-sales-standardization",
    color: "#ffb703",
  },
  {
    title: "Scalable Data Processing Pipeline",
    stack: ["PySpark", "AWS S3", "Spark SQL", "Redshift"],
    problem:
      "A client needed to process 300GB+ of raw structured data daily from multiple sources. Existing batch workflows were unreliable, slow, and difficult to scale for growing analytics demands.",

    approach:
      "Built distributed ETL pipelines using PySpark on AWS EMR with optimized Spark SQL transformations and partitioning strategies. Designed scalable warehouse schemas in Amazon Redshift and automated orchestration using AWS Glue workflows.",

    impact:
      "Reduced end-to-end processing time by 30%+, improved pipeline reliability, and enabled faster analytics reporting for business stakeholders.",

    github: CONFIG.github,
    color: "#00d4ff",
  },
];

export default PROJECTS;
