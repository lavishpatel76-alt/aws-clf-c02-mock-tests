import type { MockExamDefinition } from '../types/exam';

export const MOCK_EXAMS: MockExamDefinition[] = [
  {
    "id": "mock-01",
    "number": 1,
    "title": "Mock Test 01",
    "subtitle": "CLF-C02 Full Simulation — Core Foundations & Shared Responsibility",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-445",
        "sourceQuestionNumber": 445,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company runs an application on AWS that performs batch jobs. The application is fault-tolerant and can handle interruptions. The company is looking to optimize the cost to run the application. Which AWS offering addresses these requirements?",
        "options": [
          "Amazon EC2 Spot Instances",
          "Amazon EC2 On-Demand Instances",
          "Amazon Polly",
          "Amazon Timestream"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "EC2 Spot Instances: up to 90% off for workloads that can be interrupted.",
        "distractorNotes": [
          "Amazon EC2 On-Demand Instances: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale."
        ],
        "keywords": [
          "batch jobs fault-tolerant can handle interruptions"
        ]
      },
      {
        "id": "clf-q-118",
        "sourceQuestionNumber": 118,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is required to perform data processing once a week that typically takes about 5 hours to complete. Which AWS service should the enterprise use for this workload?",
        "options": [
          "Amazon EC2",
          "AWS WAF",
          "AWS Wavelength",
          "AWS Lambda"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon EC2 has no time limit, so it can run a 5-hour job.",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes."
        ],
        "keywords": [
          "once a week about 5 hours"
        ]
      },
      {
        "id": "clf-q-114",
        "sourceQuestionNumber": 114,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is planning its migration to the AWS Cloud. The department is identifying its capability gaps by using the AWS Cloud Adoption Framework (AWS CAF) perspectives. Which phase of the cloud transformation journey includes these identification activities?",
        "options": [
          "Launch",
          "Envision",
          "Scale",
          "Align"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "CAF journey phases: Envision, Align, Launch, Scale. Align = find capability gaps and create an action plan.",
        "distractorNotes": [
          "Launch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Envision: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scale: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF identifying capability gaps"
        ]
      },
      {
        "id": "clf-q-152",
        "sourceQuestionNumber": 152,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization has an application with robust hardware requirements. The application must be accessed by students who are using lightweight, low-cost laptops. Which AWS service will help the organization deploy the application without investing in backend infrastructure or high-end client hardware?",
        "options": [
          "AWS Secrets Manager",
          "Amazon WorkLink",
          "AWS AppSync",
          "Amazon AppStream 2.0"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon AppStream 2.0 runs the application on AWS and streams it to any browser.",
        "distractorNotes": [
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys.",
          "Amazon WorkLink: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS AppSync: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "powerful app low-cost laptops no backend investment"
        ]
      },
      {
        "id": "clf-q-585",
        "sourceQuestionNumber": 585,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has a workload that will run continuously for 1 year. The workload cannot tolerate service interruptions. Which Amazon EC2 purchasing option will be MOST cost-effective?",
        "options": [
          "Dedicated Instances",
          "All Upfront Reserved Instances",
          "Partial Upfront Reserved Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Partial Upfront Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "Reserved Instances"
        ]
      },
      {
        "id": "clf-q-389",
        "sourceQuestionNumber": 389,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has an application that produces unstructured data continuously. The firm has to store the data so that the data is durable and easy to query. Which AWS service can the firm use to meet these requirements?",
        "options": [
          "AWS CodeDeploy",
          "Amazon Personalize",
          "Amazon DynamoDB",
          "Amazon RDS"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon DynamoDB is a NoSQL database for flexible (non-relational) data that scales automatically.",
        "distractorNotes": [
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "unstructured data continuous durable easy to query"
        ]
      },
      {
        "id": "clf-q-411",
        "sourceQuestionNumber": 411,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group runs an on-premises contact center for customers. The architecture group must migrate to a cloud-based solution that can deliver artificial intelligence features to improve user experience. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "AWS Wavelength",
          "Amazon Connect",
          "Amazon Athena"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Connect is a cloud contact center with built-in AI features.",
        "distractorNotes": [
          "AWS IAM Identity Center (AWS Single Sign-On): Central SSO portal managing workforce access to multiple AWS accounts and SAML apps.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL."
        ],
        "keywords": [
          "contact center cloud AI features"
        ]
      },
      {
        "id": "clf-q-603",
        "sourceQuestionNumber": 603,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which workload pattern is the primary recommended fit for Amazon EC2 On-Demand Instances?",
        "options": [
          "An unpredictable workload that does not require a long-term commitment",
          "A workload that can be interrupted for a project that requires the lowest possible cost",
          "A steady-state workload that requires a particular EC2 instance configuration for a long period of time",
          "A workload that is expected to run for longer than 1 year"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: An unpredictable workload that does not require a long-term commitment.",
        "distractorNotes": [
          "A workload that can be interrupted for a project that requires the lowest possible cost: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A steady-state workload that requires a particular EC2 instance configuration for a long period of time: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A workload that is expected to run for longer than 1 year: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "An unpredictable workload that does not require a long-term commitment"
        ]
      },
      {
        "id": "clf-q-068",
        "sourceQuestionNumber": 68,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or features provide disaster recovery solutions for Amazon EC2 instances? (Select TWO.)",
        "options": [
          "Amazon Kendra",
          "Amazon Elastic Block Store (Amazon EBS) snapshots",
          "EC2 Reserved Instances",
          "EC2 Amazon Machine Images (AMIs)",
          "Amazon GuardDuty"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "AMIs (Amazon Machine Images) let you relaunch the same server, even in another Region. • EBS snapshots are point-in-time backups of volumes.",
        "distractorNotes": [
          "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents.",
          "EC2 Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "disaster recovery EC2 choose two"
        ]
      },
      {
        "id": "clf-q-208",
        "sourceQuestionNumber": 208,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or features provide high availability and low latency by enabling failover across different AWS Regions? (Select TWO.)",
        "options": [
          "AWS Global Accelerator",
          "Network Load Balancer",
          "Application Load Balancer",
          "AWS Organizations",
          "Amazon Route 53"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "Amazon Route 53 can route users to healthy Regions with health checks (failover routing). • AWS Global Accelerator routes traffic to the nearest healthy Region over the AWS network.",
        "distractorNotes": [
          "Network Load Balancer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Application Load Balancer: Layer-7 load balancer distributing HTTP/HTTPS web requests across targets.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "failover across Regions low latency choose two"
        ]
      },
      {
        "id": "clf-q-642",
        "sourceQuestionNumber": 642,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "In which scenario do Amazon EC2 On-Demand Instances deliver the most suitable cost structure?",
        "options": [
          "An instance in continual use for 1 month to conduct quality assurance tests",
          "An instance that runs a database that will run for 3 years",
          "An instance that runs a web server that will run for 1 year",
          "Compute-intensive video transcoding that can be restarted if necessary"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: An instance in continual use for 1 month to conduct quality assurance tests.",
        "distractorNotes": [
          "An instance that runs a database that will run for 3 years: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "An instance that runs a web server that will run for 1 year: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Compute-intensive video transcoding that can be restarted if necessary: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "An instance in continual use for 1 month to conduct quality assurance tests"
        ]
      },
      {
        "id": "clf-q-573",
        "sourceQuestionNumber": 573,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator must convert video files and audio files to a format that will play on smartphones. Which AWS service best addresses this need?",
        "options": [
          "Amazon Polly",
          "Amazon Elastic Transcoder",
          "Amazon Athena",
          "AWS Pricing Calculator"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Amazon Elastic Transcoder.",
        "distractorNotes": [
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills."
        ],
        "keywords": [
          "Amazon Elastic Transcoder"
        ]
      },
      {
        "id": "clf-q-443",
        "sourceQuestionNumber": 443,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS compute service gives users the ability to securely and reliably run containers at scale?",
        "options": [
          "Amazon Aurora",
          "AWS Step Functions",
          "VPC Flow Logs",
          "Amazon Elastic Container Service (Amazon ECS)"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon ECS is a fully managed container orchestration service.",
        "distractorNotes": [
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS Step Functions: Visual serverless workflow orchestrator coordinating multi-step distributed tasks.",
          "VPC Flow Logs: Captures metadata about IP traffic accepted or rejected at VPC network interfaces."
        ],
        "keywords": [
          "run containers at scale"
        ]
      },
      {
        "id": "clf-q-058",
        "sourceQuestionNumber": 58,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users the ability to discover and protect sensitive data that is stored in Amazon S3 buckets?",
        "options": [
          "Amazon Detective",
          "AWS Glue",
          "AWS IAM Access Analyzer",
          "Amazon Macie"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Macie uses ML to find sensitive data (such as PII) in S3.",
        "distractorNotes": [
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "AWS Glue: Serverless ETL and Data Catalog service that prepares, discovers, and transforms analytics data.",
          "AWS IAM Access Analyzer: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "discover and protect sensitive data S3"
        ]
      },
      {
        "id": "clf-q-486",
        "sourceQuestionNumber": 486,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which duty remains with the customer, under the AWS Shared Responsibility Model?",
        "options": [
          "Control access to AWS underlying hardware.",
          "Apply OS/security patches to a host OS software layer that is deployed on Amazon S3.",
          "Control physical access to an AWS data center.",
          "Apply OS/security patches to a EC2 guest OS that is deployed on an Amazon EC2 instance."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Patching the guest OS on EC2 is the customer's job.",
        "distractorNotes": [
          "Control access to AWS underlying hardware.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Apply OS/security patches to a host OS software layer that is deployed on Amazon S3.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Control physical access to an AWS data center.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer's responsibility"
        ]
      },
      {
        "id": "clf-q-652",
        "sourceQuestionNumber": 652,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A fintech software organization runs an uninterruptible Amazon EC2 workload on AWS 24 hours a day, 7 days a week. The organization will require the same instance family and instance type to run the workload for the next 12 months. Which combination of purchasing options should the organization choose to MOST optimize costs? (Select TWO.)",
        "options": [
          "Standard Reserved Instance",
          "Convertible Reserved Instance",
          "All Upfront payment",
          "Compute Savings Plan",
          "Spot Instance"
        ],
        "correctIndices": [
          0,
          2
        ],
        "explanation": "Correct answer: Standard Reserved Instance and All Upfront payment.",
        "distractorNotes": [
          "Convertible Reserved Instance: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Compute Savings Plan: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spot Instance: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Standard Reserved Instance",
          "All Upfront payment"
        ]
      },
      {
        "id": "clf-q-263",
        "sourceQuestionNumber": 263,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to provide access to Windows file shares in AWS from its on-premises workloads. The operator does not want to provision any additional infrastructure or applications in its data center. Which AWS service fits this workload?",
        "options": [
          "AWS Service Catalog",
          "Amazon FSx File Gateway",
          "Amazon S3",
          "AWS Snow Family"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon FSx File Gateway gives on-premises users fast, cached access to FSx for Windows File Server file shares in AWS.",
        "distractorNotes": [
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "AWS Snow Family: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Windows file shares in AWS access from on-premises"
        ]
      },
      {
        "id": "clf-q-185",
        "sourceQuestionNumber": 185,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which design principles support the reliability pillar of the AWS Well-Architected Framework? (Select TWO.)",
        "options": [
          "Perform operations as code.",
          "Automatically scale to meet demand.",
          "Automatically recover from failure.",
          "Activate traceability.",
          "Deploy resources globally to improve response time."
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "Automatically recover from failure. • Scale to meet demand (stop guessing capacity).",
        "distractorNotes": [
          "Perform operations as code.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Activate traceability.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Deploy resources globally to improve response time.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Reliability design principles choose two"
        ]
      },
      {
        "id": "clf-q-457",
        "sourceQuestionNumber": 457,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team needs a threat detection service that will continuously monitor its AWS accounts, workloads, and Amazon S3 buckets for malicious activity and unauthorized behavior. Which AWS service fits these workload requirements?",
        "options": [
          "Amazon GuardDuty",
          "AWS Firewall Manager",
          "AWS CodeCommit",
          "Amazon Inspector"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon GuardDuty continuously monitors accounts, workloads and S3 for malicious activity and unauthorized behavior.",
        "distractorNotes": [
          "AWS Firewall Manager: Centrally configures and enforces WAF, Shield, and security group policies across Organizations.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs."
        ],
        "keywords": [
          "threat detection continuously monitor accounts",
          "workloads",
          "S3 malicious activity"
        ]
      },
      {
        "id": "clf-q-344",
        "sourceQuestionNumber": 344,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to use machine learning capabilities to analyze log data from its Amazon EC2 instances and efficiently conduct security investigations. Which AWS service fits this workload?",
        "options": [
          "Amazon EventBridge",
          "Amazon QuickSight",
          "AWS Application Migration Service",
          "Amazon Detective -"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Detective uses ML and graphs on log data to help investigate security issues and find the root cause.",
        "distractorNotes": [
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "machine learning analyze logs security investigations"
        ]
      },
      {
        "id": "clf-q-397",
        "sourceQuestionNumber": 397,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team stores a large amount of data that auditors access only twice each year. Which Amazon S3 storage class should the development team use to store the data with the LOWEST cost?",
        "options": [
          "Amazon S3 Glacier Instant Retrieval",
          "Amazon S3 Outposts",
          "Amazon SQS",
          "Amazon AppStream 2.0"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "S3 Glacier Instant Retrieval: very low storage cost for rarely accessed data, still with millisecond access.",
        "distractorNotes": [
          "Amazon S3 Outposts: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Amazon SQS: Fully managed message queuing service that decouples distributed microservices reliably.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser."
        ],
        "keywords": [
          "accessed twice a year lowest cost"
        ]
      },
      {
        "id": "clf-q-510",
        "sourceQuestionNumber": 510,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which design principles are included in the reliability pillar of the AWS Well-Architected Framework? (Select TWO.)",
        "options": [
          "Stop guessing capacity.",
          "Design applications to run in a single Availability Zone.",
          "Plan to increase AWS service quotas first in a secondary AWS Region.",
          "Automatically recover from failure.",
          "Grant everyone access to increase AWS service quotas."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Correct answer: Stop guessing capacity. and Automatically recover from failure..",
        "distractorNotes": [
          "Design applications to run in a single Availability Zone.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Plan to increase AWS service quotas first in a secondary AWS Region.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Grant everyone access to increase AWS service quotas.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Stop guessing capacity.",
          "Automatically recover from failure."
        ]
      },
      {
        "id": "clf-q-286",
        "sourceQuestionNumber": 286,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which options are AWS Cloud Adoption Framework (AWS CAF) cloud transformation journey recommendations? (Select TWO.)",
        "options": [
          "Align phase",
          "Mobilize phase",
          "Assess phase",
          "Migrate and modernize phase",
          "Envision phase"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "The CAF journey has four phases: Envision, Align, Launch, Scale.",
        "distractorNotes": [
          "Mobilize phase: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Assess phase: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Migrate and modernize phase: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF transformation journey choose two"
        ]
      },
      {
        "id": "clf-q-061",
        "sourceQuestionNumber": 61,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a fully managed MySQL-compatible database?",
        "options": [
          "Amazon Aurora",
          "AWS Control Tower",
          "Amazon Rekognition",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Aurora is a fully managed relational database compatible with MySQL and PostgreSQL.",
        "distractorNotes": [
          "AWS Control Tower: Automates setting up a multi-account AWS Organizations landing zone with prebuilt guardrails.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale."
        ],
        "keywords": [
          "fully managed MySQL-compatible"
        ]
      },
      {
        "id": "clf-q-220",
        "sourceQuestionNumber": 220,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to integrate its online shopping website with social media login credentials. Which AWS service can the engineering team use to make this integration?",
        "options": [
          "AWS Directory Service",
          "AWS Identity and Access Management (IAM)",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "Amazon Cognito"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Cognito adds sign-up and sign-in to apps, including Google, Facebook, Apple and Amazon logins.",
        "distractorNotes": [
          "AWS Directory Service: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "AWS IAM Identity Center (AWS Single Sign-On): Central SSO portal managing workforce access to multiple AWS accounts and SAML apps."
        ],
        "keywords": [
          "social media login website"
        ]
      },
      {
        "id": "clf-q-606",
        "sourceQuestionNumber": 606,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "How does AWS assist customers pursuing Payment Card Industry Data Security Standard (PCI DSS) certification for cloud workloads?",
        "options": [
          "required PCI compliance certifications for any application running on AWS.",
          "physical Inspections of data centers by appointment.",
          "professional PCI compliance services.",
          "an AWS Attestation of Compliance (AOC) report for specific AWS services."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: an AWS Attestation of Compliance (AOC) report for specific AWS services..",
        "distractorNotes": [
          "required PCI compliance certifications for any application running on AWS.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "physical Inspections of data centers by appointment.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "professional PCI compliance services.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "an AWS Attestation of Compliance (AOC) report for specific AWS services."
        ]
      },
      {
        "id": "clf-q-083",
        "sourceQuestionNumber": 83,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A user intends to review all Amazon S3 buckets with ACLs and S3 bucket policies in the S3 console. Which AWS service or resource satisfies this criterion?",
        "options": [
          "Access Analyzer for S3",
          "S3 Storage Lens",
          "S3 Multi-Region Access Points",
          "AWS IAM Identity Center (AWS Single Sign-On)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "IAM Access Analyzer for S3 shows buckets that are public or shared with other accounts.",
        "distractorNotes": [
          "S3 Storage Lens: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Multi-Region Access Points: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS IAM Identity Center (AWS Single Sign-On): Central SSO portal managing workforce access to multiple AWS accounts and SAML apps."
        ],
        "keywords": [
          "review S3 buckets with ACLs and policies S3 console"
        ]
      },
      {
        "id": "clf-q-240",
        "sourceQuestionNumber": 240,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to migrate its PostgreSQL database to AWS. The engineering team does not use the database frequently. Which AWS service or resource best satisfies these criteria with the LEAST management overhead?",
        "options": [
          "AWS CloudTrail",
          "Amazon Aurora Serverless",
          "AWS Compute Optimizer",
          "Amazon Aurora PostgreSQL-Compatible Edition"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Aurora Serverless scales capacity automatically based on demand, so you pay only for what you use.",
        "distractorNotes": [
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
          "Amazon Aurora PostgreSQL-Compatible Edition: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage."
        ],
        "keywords": [
          "PostgreSQL used rarely least management"
        ]
      },
      {
        "id": "clf-q-032",
        "sourceQuestionNumber": 32,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which credential type enables a developer to interact with AWS resources programmatically via the AWS CLI or APIs?",
        "options": [
          "Amazon Inspector",
          "AWS Key Management Service (AWS KMS) keys",
          "SSH public keys",
          "Access keys"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Access keys (access key ID + secret access key) let a user access AWS through the CLI, SDKs or API.",
        "distractorNotes": [
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs.",
          "AWS Key Management Service (AWS KMS) keys: Managed cryptographic key service integrating encryption across AWS storage and databases.",
          "SSH public keys: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "programmatic access CLI or API"
        ]
      },
      {
        "id": "clf-q-640",
        "sourceQuestionNumber": 640,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which type of workload should a company run on Amazon EC2 Spot Instances?",
        "options": [
          "A workload that cannot be interrupted and can control costs",
          "A steady-state workload that requires a particular EC2 instance configuration for a long period of time",
          "A workload that can be interrupted and can control costs",
          "A steady-state workload that does not require a long-term commitment"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: A workload that can be interrupted and can control costs.",
        "distractorNotes": [
          "A workload that cannot be interrupted and can control costs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A steady-state workload that requires a particular EC2 instance configuration for a long period of time: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A steady-state workload that does not require a long-term commitment: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "A workload that can be interrupted and can control costs"
        ]
      },
      {
        "id": "clf-q-295",
        "sourceQuestionNumber": 295,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which options are AWS Cloud Adoption Framework (AWS CAF) governance perspective capabilities? (Select TWO.)",
        "options": [
          "Innovation management",
          "Product management",
          "Identity and access management",
          "Cloud financial management",
          "Application portfolio management"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Governance capabilities include cloud financial management and application portfolio management (also program management, benefits management, risk management, data governance).",
        "distractorNotes": [
          "Innovation management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Product management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Identity and access management: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "CAF Governance choose two"
        ]
      },
      {
        "id": "clf-q-146",
        "sourceQuestionNumber": 146,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which activity is owned by the customer under the AWS shared responsibility model?",
        "options": [
          "Maintenance of VPC components",
          "Physical security of data centers",
          "Maintenance of underlying hardware of EC2 compute instances",
          "Application data security"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Customers are responsible for the security of their application data.",
        "distractorNotes": [
          "Maintenance of VPC components: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Physical security of data centers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Maintenance of underlying hardware of EC2 compute instances: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer responsibility"
        ]
      },
      {
        "id": "clf-q-005",
        "sourceQuestionNumber": 5,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which activity is owned by the customer when using Amazon DynamoDB under the AWS Shared Responsibility Model?",
        "options": [
          "Access to DynamoDB tables",
          "Patching of DynamoDB",
          "Encryption of data at rest in DynamoDB",
          "Physical security of DynamoDB"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "DynamoDB is fully managed. AWS handles hardware, patching and physical security; the customer controls who can access the tables (IAM).",
        "distractorNotes": [
          "Patching of DynamoDB: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Encryption of data at rest in DynamoDB: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Physical security of DynamoDB: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer responsibility DynamoDB"
        ]
      },
      {
        "id": "clf-q-002",
        "sourceQuestionNumber": 2,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization has deployed applications on Amazon EC2 instances. The organization has to assess application vulnerabilities and must identify infrastructure deployments that do not meet best practices. Which AWS service can the organization use to meet these requirements?",
        "options": [
          "AWS Trusted Advisor",
          "Amazon Lex",
          "Amazon Comprehend",
          "Amazon Inspector"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Inspector automatically scans EC2 instances, container images and Lambda functions for software vulnerabilities and unintended network exposure.",
        "distractorNotes": [
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification."
        ],
        "keywords": [
          "application vulnerabilities EC2 best practices"
        ]
      },
      {
        "id": "clf-q-262",
        "sourceQuestionNumber": 262,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which type of AWS storage is ephemeral and is deleted when an Amazon EC2 instance is stopped or terminated?",
        "options": [
          "Amazon EventBridge",
          "AWS Compute Optimizer",
          "Amazon EC2 instance store",
          "Amazon S3"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "EC2 instance store is temporary storage physically attached to the host; data is lost when the instance stops or terminates.",
        "distractorNotes": [
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "ephemeral deleted when instance stops or terminates"
        ]
      },
      {
        "id": "clf-q-284",
        "sourceQuestionNumber": 284,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A library aims to automate the classification of electronic books based on the contents of the books. Which AWS service should the library use to meet this requirement?",
        "options": [
          "Amazon Redshift",
          "Amazon CloudSearch",
          "AWS Migration Hub",
          "Amazon Comprehend"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Comprehend uses NLP (natural language processing) to understand and classify text.",
        "distractorNotes": [
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "Amazon CloudSearch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status."
        ],
        "keywords": [
          "classify books based on contents"
        ]
      },
      {
        "id": "clf-q-055",
        "sourceQuestionNumber": 55,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "To reduce costs, a company is planning to migrate a NoSQL database to AWS. Which AWS offering should be chosen for this workload?",
        "options": [
          "AWS Transfer Family",
          "Amazon Lex",
          "Amazon RDS",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon DynamoDB is a fully managed, serverless NoSQL database that scales capacity automatically.",
        "distractorNotes": [
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "NoSQL fully managed auto-scale throughput"
        ]
      },
      {
        "id": "clf-q-135",
        "sourceQuestionNumber": 135,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is assessing its AWS Business Support plan to determine if the plan still meets the company's needs. The company is considering switching to AWS Enterprise Support. Which additional benefit will the company receive with AWS Enterprise Support?",
        "options": [
          "A full set of AWS Trusted Advisor checks",
          "A consultative review and architecture guidance for the company's applications",
          "Phone, email, and chat access to cloud support engineers 24 hours a day, 7 days a week",
          "A designated technical account manager (TAM) to assist in monitoring and optimization"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Enterprise Support adds a designated Technical Account Manager (TAM) who gives proactive guidance and helps optimize your environment.",
        "distractorNotes": [
          "A full set of AWS Trusted Advisor checks: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "A consultative review and architecture guidance for the company's applications: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Phone, email, and chat access to cloud support engineers 24 hours a day, 7 days a week: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Business vs Enterprise Support additional benefit"
        ]
      },
      {
        "id": "clf-q-243",
        "sourceQuestionNumber": 243,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which maintenance task is the customer's responsibility, based on the AWS Shared Responsibility Model?",
        "options": [
          "Amazon EC2 updates and security patches",
          "Physical connectivity among Availability Zones",
          "Network switch maintenance",
          "Hardware updates and firmware patches"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Customers apply EC2 (guest OS) updates and security patches.",
        "distractorNotes": [
          "Physical connectivity among Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Network switch maintenance: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Hardware updates and firmware patches: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer maintenance task"
        ]
      },
      {
        "id": "clf-q-572",
        "sourceQuestionNumber": 572,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "What is a benefit of using an Elastic Load Balancing (ELB) load balancer with applications running within the AWS Cloud?",
        "options": [
          "An ELB can balance traffic across multiple compute resources.",
          "An ELB can span multiple AWS Regions.",
          "An ELB can balance traffic between multiple internet gateways.",
          "An ELB will automatically scale resources to meet capacity needs."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: An ELB can balance traffic across multiple compute resources..",
        "distractorNotes": [
          "An ELB can span multiple AWS Regions.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "An ELB can balance traffic between multiple internet gateways.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "An ELB will automatically scale resources to meet capacity needs.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "An ELB can balance traffic across multiple compute resources."
        ]
      },
      {
        "id": "clf-q-087",
        "sourceQuestionNumber": 87,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers highly durable object storage?",
        "options": [
          "Amazon Elastic Block Store (Amazon EBS)",
          "Amazon SageMaker",
          "Amazon S3",
          "Amazon EventBridge"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon S3 is object storage designed for 99.999999999% (11 nines) durability.",
        "distractorNotes": [
          "Amazon Elastic Block Store (Amazon EBS): Block-level persistent storage volumes attached to individual EC2 instances within an AZ.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets."
        ],
        "keywords": [
          "highly durable object storage"
        ]
      },
      {
        "id": "clf-q-109",
        "sourceQuestionNumber": 109,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm wants a fully managed Windows file server for its Windows-based applications. Which AWS service fulfills this requirement?",
        "options": [
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon FSx",
          "Amazon Personalize",
          "Amazon Elastic Kubernetes Service (Amazon EKS)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon FSx for Windows File Server provides managed Windows file shares (SMB, Active Directory).",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS."
        ],
        "keywords": [
          "fully managed Windows file server"
        ]
      },
      {
        "id": "clf-q-593",
        "sourceQuestionNumber": 593,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "A retail platform operator is migrating to the AWS Cloud instead of running its infrastructure on premises. Which of the following are advantages of this migration? (Select TWO.)",
        "options": [
          "Redundancy by default for all compute services",
          "Elimination of the cost of IT staff members",
          "Elimination of the need to perform security auditing",
          "Increased global reach and agility",
          "Ability to deploy globally in minutes"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Correct answer: Increased global reach and agility and Ability to deploy globally in minutes.",
        "distractorNotes": [
          "Redundancy by default for all compute services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elimination of the cost of IT staff members: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elimination of the need to perform security auditing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Increased global reach and agility",
          "Ability to deploy globally in minutes"
        ]
      },
      {
        "id": "clf-q-104",
        "sourceQuestionNumber": 104,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS tool gives users the ability to plan their service usage, service costs, and instance reservations, and also allows them to set custom alerts when their costs or usage exceed established thresholds?",
        "options": [
          "AWS CodeBuild",
          "Reserved Instance reporting",
          "AWS Budgets",
          "AWS Cost and Usage Report"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Budgets sets cost, usage and reservation budgets and alerts you when they are exceeded.",
        "distractorNotes": [
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "Reserved Instance reporting: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3."
        ],
        "keywords": [
          "plan usage and costs alerts when thresholds exceeded"
        ]
      },
      {
        "id": "clf-q-130",
        "sourceQuestionNumber": 130,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a shared responsibility between AWS and its customers under the AWS shared responsibility model?",
        "options": [
          "Apply OS/security patches to management",
          "Application file system server-side encryption",
          "Configuration of Amazon EC2 instance operating systems",
          "Security of the physical infrastructure"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Shared controls: Patch management, Configuration management, Awareness and training. • Patch management: AWS patches the infrastructure; the customer patches the guest OS and applications.",
        "distractorNotes": [
          "Application file system server-side encryption: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configuration of Amazon EC2 instance operating systems: Virtual compute servers on AWS where you manage the OS and software.",
          "Security of the physical infrastructure: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "shared responsibility"
        ]
      },
      {
        "id": "clf-q-085",
        "sourceQuestionNumber": 85,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering enables companies to deploy an application close to end users?",
        "options": [
          "Amazon Rekognition",
          "AWS AppSync",
          "Amazon CloudFront",
          "Amazon Route 53"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon CloudFront delivers content from edge locations near users for low latency.",
        "distractorNotes": [
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "AWS AppSync: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "deploy application close to end users"
        ]
      },
      {
        "id": "clf-q-064",
        "sourceQuestionNumber": 64,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "A healthcare IT department aims to provide managed Windows virtual desktops and applications to its remote employees over secure network connections. Which AWS services can the department use to meet these requirements? (Select TWO.)",
        "options": [
          "Amazon AppStream 2.0",
          "AWS Site-to-Site VPN",
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon Cognito",
          "Amazon WorkSpaces"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "Amazon WorkSpaces provides virtual desktops. • Amazon AppStream 2.0 streams applications to a browser.",
        "distractorNotes": [
          "AWS Site-to-Site VPN: Encrypted IPsec tunnel over the public internet connecting on-premises networks to VPCs.",
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs."
        ],
        "keywords": [
          "managed Windows desktops and apps remote employees choose two"
        ]
      },
      {
        "id": "clf-q-157",
        "sourceQuestionNumber": 157,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is looking to automatically add and remove Amazon EC2 instances. The development team wants the EC2 instances to adjust to varying workloads dynamically. Which service or feature addresses these requirements?",
        "options": [
          "Amazon Rekognition",
          "Amazon EC2 Auto Scaling",
          "Amazon DynamoDB",
          "AWS Snow Family"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon EC2 Auto Scaling adds or removes instances automatically based on demand.",
        "distractorNotes": [
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS Snow Family: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "automatically add and remove EC2 instances"
        ]
      },
      {
        "id": "clf-q-453",
        "sourceQuestionNumber": 453,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A user is looking to invoke an AWS Lambda function when an Amazon EC2 instance enters the \"stopping\" state. Which AWS service is appropriate for this use case?",
        "options": [
          "AWS DataSync",
          "AWS Transfer Family",
          "Amazon EventBridge",
          "AWS CloudFormation"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon EventBridge reacts to events (like an EC2 state change) and triggers targets such as Lambda.",
        "distractorNotes": [
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates."
        ],
        "keywords": [
          "invoke Lambda EC2 enters \"stopping\" state"
        ]
      },
      {
        "id": "clf-q-190",
        "sourceQuestionNumber": 190,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "An enterprise engineering team plans to migrate its database to a managed AWS service that is compatible with PostgreSQL. Which AWS services addresses these requirements? (Select TWO.)",
        "options": [
          "Amazon Comprehend",
          "Amazon Aurora",
          "Amazon DynamoDB",
          "Amazon RDS",
          "AWS DataSync"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "Amazon RDS for PostgreSQL. • Amazon Aurora PostgreSQL-Compatible Edition.",
        "distractorNotes": [
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation."
        ],
        "keywords": [
          "managed PostgreSQL-compatible choose two"
        ]
      },
      {
        "id": "clf-q-424",
        "sourceQuestionNumber": 424,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows for file sharing between multiple Amazon EC2 instances?",
        "options": [
          "Amazon Inspector",
          "Amazon Elastic File System (Amazon EFS)",
          "AWS Backup",
          "AWS Snowball Edge"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon EFS is a shared file system many EC2 instances can mount at the same time.",
        "distractorNotes": [
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs.",
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services.",
          "AWS Snowball Edge: Ruggedized physical data transport and local edge-compute appliance for disconnected sites."
        ],
        "keywords": [
          "file sharing multiple EC2 instances"
        ]
      },
      {
        "id": "clf-q-376",
        "sourceQuestionNumber": 376,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering or resource can a company use to deploy AWS WAF rules?",
        "options": [
          "Application Load Balancer",
          "Amazon EC2",
          "Network Load Balancer",
          "Amazon API Gateway"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS WAF can be attached to an Application Load Balancer (also CloudFront, API Gateway, AppSync).",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Network Load Balancer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs."
        ],
        "keywords": [
          "deploy AWS WAF rules"
        ]
      },
      {
        "id": "clf-q-420",
        "sourceQuestionNumber": 420,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services can host PostgreSQL databases? (Select TWO.)",
        "options": [
          "Amazon Elastic File System (Amazon EFS)",
          "AWS Budgets",
          "Amazon EC2",
          "AWS Control Tower",
          "Amazon Aurora"
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "Amazon Aurora PostgreSQL-Compatible Edition (managed). • Amazon EC2 (install and run PostgreSQL yourself).",
        "distractorNotes": [
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS Control Tower: Automates setting up a multi-account AWS Organizations landing zone with prebuilt guardrails."
        ],
        "keywords": [
          "host PostgreSQL choose two"
        ]
      },
      {
        "id": "clf-q-324",
        "sourceQuestionNumber": 324,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering makes it easier to monitor and troubleshoot application logs and cloud resources?",
        "options": [
          "AWS CloudTrail",
          "Amazon Transcribe",
          "AWS Identity and Access Management (IAM)",
          "Amazon CloudWatch"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon CloudWatch collects metrics and logs, with alarms and dashboards.",
        "distractorNotes": [
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "monitor and troubleshoot logs and resources"
        ]
      },
      {
        "id": "clf-q-272",
        "sourceQuestionNumber": 272,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services make use of global edge locations? (Select TWO.)",
        "options": [
          "Amazon EMR",
          "AWS Global Accelerator",
          "AWS Wavelength",
          "Amazon CloudFront",
          "Amazon VPC"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "Amazon CloudFront caches content at edge locations. • AWS Global Accelerator brings traffic onto the AWS network at edge locations.",
        "distractorNotes": [
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region."
        ],
        "keywords": [
          "global edge locations choose two"
        ]
      },
      {
        "id": "clf-q-160",
        "sourceQuestionNumber": 160,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which actions are best practices for an AWS account root user? (Select TWO.)",
        "options": [
          "Share root user credentials with team members.",
          "Provision an IAM user with administrator privileges for daily administrative tasks, instead of using the root user.",
          "Use programmatic access instead of the root user and password.",
          "Provision multiple root users for the account, separated by environment.",
          "Activate multi-factor authentication (MFA) on the root user."
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Enable MFA on the root user. • Use an IAM user (or IAM Identity Center user) with admin rights for daily tasks, not the root user.",
        "distractorNotes": [
          "Share root user credentials with team members.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Use programmatic access instead of the root user and password.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision multiple root users for the account, separated by environment.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "root user best practices choose two"
        ]
      },
      {
        "id": "clf-q-515",
        "sourceQuestionNumber": 515,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which Amazon EC2 Reserved Instances term commitment will give users the MOST cost savings?",
        "options": [
          "2 years",
          "5 years",
          "1 year",
          "3 years"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: 3 years.",
        "distractorNotes": [
          "2 years: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "5 years: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "1 year: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "3 years"
        ]
      },
      {
        "id": "clf-q-140",
        "sourceQuestionNumber": 140,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services can a company use to achieve a loosely coupled architecture? (Select TWO.)",
        "options": [
          "AWS Trusted Advisor",
          "AWS DataSync",
          "AWS Step Functions",
          "AWS Artifact",
          "Amazon Simple Queue Service (Amazon SQS)"
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "Amazon SQS decouples components with a message queue. • AWS Step Functions coordinates components as workflows.",
        "distractorNotes": [
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Artifact: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports."
        ],
        "keywords": [
          "loosely coupled choose two"
        ]
      },
      {
        "id": "clf-q-222",
        "sourceQuestionNumber": 222,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "If an On-Demand Amazon Linux EC2 instance operates continuously for 3 hours, 5 minutes, and 6 seconds, what duration is billed on the invoice?",
        "options": [
          "3 hours, 5 minutes",
          "4 hours",
          "3 hours, 5 minutes, and 6 seconds",
          "3 hours, 6 minutes"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Linux EC2 instances are billed per second (60-second minimum), so you pay for exactly 3 h 5 min 6 s.",
        "distractorNotes": [
          "3 hours, 5 minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "4 hours: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "3 hours, 6 minutes: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "On-Demand Linux 3 h 5 min 6 s"
        ]
      },
      {
        "id": "clf-q-345",
        "sourceQuestionNumber": 345,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is launching a mobile app on AWS. The company wants the app's users to sign in through social media identity providers (IdPs). Which AWS service best addresses this need?",
        "options": [
          "Amazon Cognito",
          "AWS Cost Anomaly Detection",
          "Amazon Timestream",
          "AWS Lambda"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Cognito adds sign-in to apps, including social logins (Google, Facebook, Apple, Amazon).",
        "distractorNotes": [
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes."
        ],
        "keywords": [
          "mobile app sign in with social media"
        ]
      },
      {
        "id": "clf-q-281",
        "sourceQuestionNumber": 281,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services are supported by Savings Plans? (Select TWO.)",
        "options": [
          "Amazon SageMaker",
          "Amazon EC2",
          "Amazon WorkSpaces",
          "Amazon Polly",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          0,
          1
        ],
        "explanation": "Compute Savings Plans cover Amazon EC2 (plus Fargate and Lambda). • SageMaker Savings Plans cover Amazon SageMaker.",
        "distractorNotes": [
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale."
        ],
        "keywords": [
          "supported by Savings Plans choose two"
        ]
      },
      {
        "id": "clf-q-027",
        "sourceQuestionNumber": 27,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "An e-commerce development team intends to receive a notification when a specific AWS cost threshold is reached. Which AWS services or tools can the development team use to meet this requirement? (Select TWO.)",
        "options": [
          "Amazon Kinesis Data Streams",
          "Amazon Simple Queue Service (Amazon SQS)",
          "AWS Cost and Usage Report",
          "AWS Budgets",
          "Amazon CloudWatch"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "AWS Budgets sends alerts when actual or forecasted cost crosses your threshold. • Amazon CloudWatch billing alarms notify you when estimated charges cross a threshold.",
        "distractorNotes": [
          "Amazon Kinesis Data Streams: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "Amazon Simple Queue Service (Amazon SQS): Fully managed message queuing service that decouples distributed microservices reliably.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3."
        ],
        "keywords": [
          "notification cost threshold choose two"
        ]
      },
      {
        "id": "clf-q-043",
        "sourceQuestionNumber": 43,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has 5 TB of data stored in Amazon S3. The operator plans to occasionally run queries on the data for analysis. Which AWS service should the operator use to run these queries in the MOST cost-effective manner?",
        "options": [
          "Amazon CloudFront",
          "Amazon Personalize",
          "Amazon Athena",
          "Amazon Kinesis"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Athena runs SQL directly on data in S3. Serverless; you pay only for data scanned.",
        "distractorNotes": [
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds."
        ],
        "keywords": [
          "data in S3 occasional queries cost-effective"
        ]
      },
      {
        "id": "clf-q-265",
        "sourceQuestionNumber": 265,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An online retail team is looking to use Amazon EC2 Auto Scaling to add and remove EC2 instances based on CPU utilization. Which AWS service or feature can initiate an Amazon EC2 Auto Scaling action to achieve this goal?",
        "options": [
          "Amazon Simple Queue Service (Amazon SQS)",
          "Amazon CloudWatch alarm",
          "Amazon QuickSight",
          "Amazon Timestream"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "A CloudWatch alarm watches CPU utilization and triggers the Auto Scaling policy when the threshold is crossed.",
        "distractorNotes": [
          "Amazon Simple Queue Service (Amazon SQS): Fully managed message queuing service that decouples distributed microservices reliably.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale."
        ],
        "keywords": [
          "Auto Scaling CPU utilization initiate action"
        ]
      },
      {
        "id": "clf-q-456",
        "sourceQuestionNumber": 456,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud design principle is a company using when the company implements AWS CloudTrail?",
        "options": [
          "Perform operations as code.",
          "Activate traceability.",
          "Go global in minutes.",
          "Use serverless compute architectures."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Traceability (Security pillar): log and monitor all actions and changes. CloudTrail provides this.",
        "distractorNotes": [
          "Perform operations as code.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Go global in minutes.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Use serverless compute architectures.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CloudTrail design principle"
        ]
      }
    ]
  },
  {
    "id": "mock-02",
    "number": 2,
    "title": "Mock Test 02",
    "subtitle": "CLF-C02 Full Simulation — Storage Classes, VPC Networking & Cost Control",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-044",
        "sourceQuestionNumber": 44,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to be used at no additional cost?",
        "options": [
          "AWS Global Accelerator",
          "AWS Organizations",
          "Amazon CloudFront",
          "AWS Config"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Organizations is free (you pay only for resources used in the accounts).",
        "distractorNotes": [
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time."
        ],
        "keywords": [
          "no additional cost"
        ]
      },
      {
        "id": "clf-q-097",
        "sourceQuestionNumber": 97,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "How does AWS Cloud computing help businesses reduce costs? (Select TWO.)",
        "options": [
          "AWS does not charge for data sent from AWS Cloud environments to the internet.",
          "AWS offers discounts for EC2 compute instances that remain idle for more than 1 week.",
          "AWS enables capacity to be adjusted on demand.",
          "AWS eliminates many of the costs of building and maintaining local data center facilities.",
          "AWS charges the same prices for services in every AWS Region."
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Adjust capacity on demand, so you don't pay for idle resources. • No cost of building and maintaining data centers.",
        "distractorNotes": [
          "AWS does not charge for data sent from AWS Cloud environments to the internet.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS offers discounts for EC2 compute instances that remain idle for more than 1 week.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS charges the same prices for services in every AWS Region.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "reduce costs choose two"
        ]
      },
      {
        "id": "clf-q-179",
        "sourceQuestionNumber": 179,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below describes some of the core functionality of Amazon S3?",
        "options": [
          "Amazon S3 is an object storage service that provides high-level performance, security, scalability, and data availability.",
          "Amazon S3 is a high-performance block storage service that is designed for use with Amazon EC2.",
          "Amazon S3 is a fully managed, highly reliable, and scalable file storage system that is accessible over the industry-standard SMB protocol.",
          "Amazon S3 is a scalable, fully managed elastic NFS for use with AWS Cloud services and on-premises resources."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon S3 is object storage with high scalability, availability, security and performance.",
        "distractorNotes": [
          "Amazon S3 is a high-performance block storage service that is designed for use with Amazon EC2.: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon S3 is a fully managed, highly reliable, and scalable file storage system that is accessible over the industry-standard SMB protocol.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Amazon S3 is a scalable, fully managed elastic NFS for use with AWS Cloud services and on-premises resources.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "core functionality of S3"
        ]
      },
      {
        "id": "clf-q-248",
        "sourceQuestionNumber": 248,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise wants a time-series database service that makes it easier to store and analyze trillions of events each day. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon DocumentDB (with MongoDB compatibility)",
          "AWS Cost Anomaly Detection",
          "Amazon Forecast",
          "Amazon Timestream"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Timestream is a serverless time-series database.",
        "distractorNotes": [
          "Amazon DocumentDB (with MongoDB compatibility): Managed document database service with MongoDB compatibility.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "Amazon Forecast: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "time-series trillions of events per day"
        ]
      },
      {
        "id": "clf-q-071",
        "sourceQuestionNumber": 71,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group intends to assess its operational readiness. It also wants to identify and mitigate any operational risks ahead of a new product launch. Which AWS Support plan offers guidance and support for this kind of event at no additional charge?",
        "options": [
          "AWS Business Support",
          "AWS Enterprise Support",
          "AWS Developer Support",
          "AWS Basic Support"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "For the exam: AWS Enterprise Support includes Infrastructure Event Management (IEM) to help plan launches and big events.",
        "distractorNotes": [
          "AWS Business Support: Production support tier unlocking full Trusted Advisor checks, Support API access, and 24/7 engineers.",
          "AWS Developer Support: Entry paid support tier for testing environments with business-hours email support.",
          "AWS Basic Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "product launch operational readiness no additional charge"
        ]
      },
      {
        "id": "clf-q-036",
        "sourceQuestionNumber": 36,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service identifies whether an Amazon S3 bucket or an IAM role has been shared with an external entity?",
        "options": [
          "AWS Systems Manager",
          "AWS IAM Access Analyzer",
          "AWS CodeBuild",
          "Amazon ElastiCache"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "IAM Access Analyzer finds resources (S3 buckets, IAM roles, KMS keys, etc.) shared outside your account or organization.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "Amazon ElastiCache: Managed in-memory caching service supporting Redis OSS and Memcached."
        ],
        "keywords": [
          "S3 bucket or IAM role shared with external entity"
        ]
      },
      {
        "id": "clf-q-196",
        "sourceQuestionNumber": 196,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business needs fully managed, highly reliable, and scalable file storage that is accessible over the Server Message Block (SMB) protocol. Which AWS service addresses these requirements?",
        "options": [
          "Amazon FSx for Windows File Server",
          "Amazon S3",
          "Amazon RDS",
          "AWS Compute Optimizer"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon FSx for Windows File Server provides fully managed file storage over SMB.",
        "distractorNotes": [
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing."
        ],
        "keywords": [
          "managed file storage SMB protocol"
        ]
      },
      {
        "id": "clf-q-350",
        "sourceQuestionNumber": 350,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team has deployed a web application to Amazon EC2 instances. The EC2 instances have low usage. Which AWS service or feature should the engineering team use to rightsize the EC2 instances?",
        "options": [
          "AWS Cost Anomaly Detection",
          "AWS Compute Optimizer",
          "Amazon FSx",
          "Amazon Transcribe"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Compute Optimizer recommends better-sized EC2 instances based on actual usage.",
        "distractorNotes": [
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts."
        ],
        "keywords": [
          "low-usage EC2 rightsize"
        ]
      },
      {
        "id": "clf-q-203",
        "sourceQuestionNumber": 203,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has to engage third-party consultants to help maintain and support its AWS environment and the operator's business needs. Which AWS service or resource fits this workload?",
        "options": [
          "AWS Organizations",
          "AWS Partner Network (APN)",
          "Amazon Cognito",
          "AWS Support"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The AWS Partner Network (APN) is AWS's global network of consulting and technology partners.",
        "distractorNotes": [
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "third-party consultants"
        ]
      },
      {
        "id": "clf-q-183",
        "sourceQuestionNumber": 183,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which actions are examples of a company's effort to rightsize its AWS resources to control cloud costs? (Select TWO.)",
        "options": [
          "Replace existing EC2 compute instances with AWS Elastic Beanstalk.",
          "Base the selection of Amazon EC2 instance types on past utilization patterns.",
          "Switch from Amazon RDS to Amazon DynamoDB to accommodate NoSQL datasets.",
          "Utilize Multi-AZ deployments for Amazon RDS.",
          "Utilize Amazon S3 Lifecycle policies to move objects that users access infrequently to lower-cost storage tiers."
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Choose EC2 instance types based on past usage. • Use S3 Lifecycle policies to move rarely used data to cheaper storage classes.",
        "distractorNotes": [
          "Replace existing EC2 compute instances with AWS Elastic Beanstalk.: PaaS service that provisions, scales, and monitors deployed web application code.",
          "Switch from Amazon RDS to Amazon DynamoDB to accommodate NoSQL datasets.: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "Utilize Multi-AZ deployments for Amazon RDS.: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "rightsizing choose two"
        ]
      },
      {
        "id": "clf-q-255",
        "sourceQuestionNumber": 255,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to migrate unstructured data to AWS. The data must be securely moved with inflight encryption and end-to-end data validation. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon Lightsail",
          "AWS DataSync",
          "Amazon Elastic File System (Amazon EFS)",
          "VPC Flow Logs"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS DataSync moves files online to AWS, encrypting data in transit and checking data integrity end to end.",
        "distractorNotes": [
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "VPC Flow Logs: Captures metadata about IP traffic accepted or rejected at VPC network interfaces."
        ],
        "keywords": [
          "migrate unstructured data in-flight encryption data validation"
        ]
      },
      {
        "id": "clf-q-279",
        "sourceQuestionNumber": 279,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering converts text to lifelike voices?",
        "options": [
          "Amazon Polly",
          "VPC Flow Logs",
          "Amazon Textract",
          "Amazon Rekognition"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Polly converts text into lifelike speech.",
        "distractorNotes": [
          "VPC Flow Logs: Captures metadata about IP traffic accepted or rejected at VPC network interfaces.",
          "Amazon Textract: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media."
        ],
        "keywords": [
          "text to lifelike voice"
        ]
      },
      {
        "id": "clf-q-153",
        "sourceQuestionNumber": 153,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is looking to query its server logs to gain insights about its customers' experiences. Which AWS service will store this data at the lowest possible cost?",
        "options": [
          "Amazon S3",
          "Amazon Elastic File System (Amazon EFS)",
          "AWS Step Functions",
          "AWS CodeCommit"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon S3 is low-cost, durable storage for logs and can be queried with Athena.",
        "distractorNotes": [
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "AWS Step Functions: Visual serverless workflow orchestrator coordinating multi-step distributed tasks.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service."
        ],
        "keywords": [
          "store server logs query most cost-effective"
        ]
      },
      {
        "id": "clf-q-407",
        "sourceQuestionNumber": 407,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team has to store infrequently used data for data archives and long-term backups. Which AWS service or storage class fits this workload at the lowest possible cost?",
        "options": [
          "AWS WAF",
          "Amazon S3 Glacier Flexible Retrieval",
          "Amazon AppStream 2.0",
          "Amazon FSx for Lustre"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "S3 Glacier Flexible Retrieval is low-cost archive storage (retrieval in minutes to hours).",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser.",
          "Amazon FSx for Lustre: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS)."
        ],
        "keywords": [
          "archives long-term backups most cost-effective"
        ]
      },
      {
        "id": "clf-q-318",
        "sourceQuestionNumber": 318,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to integrate natural language processing (NLP) into business intelligence (BI) dashboards. The enterprise wants to ask questions and receive answers with relevant visualizations. Which AWS service or tool best satisfies these criteria?",
        "options": [
          "Amazon QuickSight Q",
          "Amazon Lex",
          "AWS Elastic Beanstalk",
          "AWS CodeDeploy"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon QuickSight Q lets users ask questions in plain language and get answers with charts.",
        "distractorNotes": [
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda."
        ],
        "keywords": [
          "natural language questions BI dashboards visualizations"
        ]
      },
      {
        "id": "clf-q-586",
        "sourceQuestionNumber": 586,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business migrated its systems to the AWS Cloud. The systems are rightsized, and a security review did not reveal any issues. The business must ensure that additional developments, integrations, changes, and system usage growth do not jeopardize this optimized AWS infrastructure. Which AWS service should the business use to report ongoing optimization and security?",
        "options": [
          "AWS Systems Manager",
          "AWS Health Dashboard",
          "AWS Trusted Advisor",
          "Amazon Lightsail"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads."
        ],
        "keywords": [
          "AWS Trusted Advisor"
        ]
      },
      {
        "id": "clf-q-132",
        "sourceQuestionNumber": 132,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which task is a responsibility of AWS, under the AWS Shared Responsibility Model?",
        "options": [
          "Apply updates to the Nitro Hypervisor.",
          "Configure IAM security policies to comply with the principle of least privilege.",
          "Activate client-side encryption for objects that are stored in Amazon S3.",
          "Apply OS/security patches to the EC2 guest OS on an Amazon EC2 instance."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS maintains the virtualization layer, including the Nitro Hypervisor.",
        "distractorNotes": [
          "Configure IAM security policies to comply with the principle of least privilege.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Activate client-side encryption for objects that are stored in Amazon S3.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Apply OS/security patches to the EC2 guest OS on an Amazon EC2 instance.: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-549",
        "sourceQuestionNumber": 549,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is looking to add a conversational chatbot to its website. Which AWS service can the firm use to meet this requirement?",
        "options": [
          "Amazon Lex",
          "Amazon Rekognition",
          "Amazon Textract",
          "Amazon RDS"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
        "distractorNotes": [
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "Amazon Textract: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "Amazon Lex"
        ]
      },
      {
        "id": "clf-q-178",
        "sourceQuestionNumber": 178,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is planning to migrate its application to the AWS Cloud. Which AWS tool or set of resources should the enterprise use to analyze and assess its readiness for migration?",
        "options": [
          "AWS Pricing Calculator",
          "AWS CodeCommit",
          "AWS Cloud Adoption Framework (AWS CAF)",
          "AWS Well-Architected Framework"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "The AWS Cloud Adoption Framework (CAF) helps assess an organization's readiness and plan the move to the cloud.",
        "distractorNotes": [
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "AWS Well-Architected Framework: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "assess readiness for migration"
        ]
      },
      {
        "id": "clf-q-227",
        "sourceQuestionNumber": 227,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team has to migrate a PostgreSQL database from on-premises to Amazon RDS. Which AWS service or tool should the development team use to meet this requirement?",
        "options": [
          "AWS Database Migration Service (AWS DMS)",
          "Cloud Adoption Readiness Tool",
          "AWS Application Migration Service",
          "AWS Backup"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Database Migration Service (DMS) moves databases to AWS with minimal downtime.",
        "distractorNotes": [
          "Cloud Adoption Readiness Tool: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services."
        ],
        "keywords": [
          "migrate PostgreSQL to RDS"
        ]
      },
      {
        "id": "clf-q-009",
        "sourceQuestionNumber": 9,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or tools can identify rightsizing opportunities for Amazon EC2 instances? (Select TWO.)",
        "options": [
          "AWS Cost Explorer",
          "AWS Billing Conductor",
          "AWS Config",
          "AWS Compute Optimizer",
          "Amazon CodeGuru"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "AWS Cost Explorer has rightsizing recommendations for idle or underused EC2 instances. • AWS Compute Optimizer uses usage metrics to recommend the best instance type and size.",
        "distractorNotes": [
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "Amazon CodeGuru: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "rightsizing EC2 choose two"
        ]
      },
      {
        "id": "clf-q-110",
        "sourceQuestionNumber": 110,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team plans to migrate its NFS on-premises workload to AWS. Which AWS Storage Gateway type should the engineering team use to meet this requirement?",
        "options": [
          "Tape Gateway",
          "Amazon S3 File Gateway",
          "Amazon Aurora",
          "Volume Gateway"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon S3 File Gateway provides NFS (and SMB) file shares that store files in S3.",
        "distractorNotes": [
          "Tape Gateway: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "Volume Gateway: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "NFS workload Storage Gateway type"
        ]
      },
      {
        "id": "clf-q-259",
        "sourceQuestionNumber": 259,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a fully managed graph database service on AWS?",
        "options": [
          "Amazon Neptune",
          "Amazon Aurora",
          "AWS Config",
          "Amazon Polly"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Neptune is a fully managed graph database (relationships, e.g., social networks, fraud detection).",
        "distractorNotes": [
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams."
        ],
        "keywords": [
          "fully managed graph database"
        ]
      },
      {
        "id": "clf-q-597",
        "sourceQuestionNumber": 597,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services are serverless? (Select TWO.)",
        "options": [
          "Amazon Managed Streaming for Apache Kafka",
          "Amazon EMR",
          "AWS Fargate",
          "Amazon S3",
          "AWS Migration Hub"
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts. Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
        "distractorNotes": [
          "Amazon Managed Streaming for Apache Kafka: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status."
        ],
        "keywords": [
          "AWS Fargate",
          "Amazon S3"
        ]
      },
      {
        "id": "clf-q-166",
        "sourceQuestionNumber": 166,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users the ability to build interactive business intelligence dashboards that include machine learning insights?",
        "options": [
          "AWS Global Accelerator",
          "AWS CodeBuild",
          "Amazon Athena",
          "Amazon QuickSight"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon QuickSight builds interactive dashboards with built-in ML insights.",
        "distractorNotes": [
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL."
        ],
        "keywords": [
          "BI dashboards ML insights"
        ]
      },
      {
        "id": "clf-q-195",
        "sourceQuestionNumber": 195,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company must use third-party software for its workload on AWS. Which AWS service or feature can the company use to purchase the software?",
        "options": [
          "AWS Managed Services",
          "AWS Marketplace",
          "AWS Resource Access Manager",
          "AWS License Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Marketplace is a catalog of third-party software you can buy and deploy on AWS.",
        "distractorNotes": [
          "AWS Managed Services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Resource Access Manager: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS License Manager: Tracks software license usage rules across AWS and on-premises environments."
        ],
        "keywords": [
          "purchase third-party software"
        ]
      },
      {
        "id": "clf-q-170",
        "sourceQuestionNumber": 170,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team needs a central user portal so that users can log in to third-party business applications that support Security Assertion Markup Language (SAML) 2.0. Which AWS service satisfies this criterion?",
        "options": [
          "AWS Identity and Access Management (IAM)",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "Amazon Cognito",
          "AWS CLI"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS IAM Identity Center (formerly AWS Single Sign-On) gives employees one portal to sign in to AWS accounts and SAML business applications.",
        "distractorNotes": [
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS CLI: Unified terminal command-line tool for automating and scripting AWS API operations."
        ],
        "keywords": [
          "central user portal third-party business apps SAML 2.0"
        ]
      },
      {
        "id": "clf-q-113",
        "sourceQuestionNumber": 113,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator wants an AWS service to provide product recommendations based on its customer data. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon FSx",
          "Amazon Kinesis Data Streams",
          "Amazon Personalize",
          "Amazon Polly"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Personalize provides ML-based personalized recommendations.",
        "distractorNotes": [
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "Amazon Kinesis Data Streams: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams."
        ],
        "keywords": [
          "product recommendations"
        ]
      },
      {
        "id": "clf-q-582",
        "sourceQuestionNumber": 582,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Shared Responsibility Model, which security duty is explicitly owned by the customer rather than AWS?",
        "options": [
          "Apply OS/security patches to the EC2 guest OS with the latest security patches.",
          "Manage and maintain security systems that provide physical monitoring of data centers.",
          "Prevent customers from gathering packets or collecting traffic at the hypervisor level.",
          "Shred disk drives before they leave a data center."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Apply OS/security patches to the EC2 guest OS with the latest security patches..",
        "distractorNotes": [
          "Manage and maintain security systems that provide physical monitoring of data centers.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Prevent customers from gathering packets or collecting traffic at the hypervisor level.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Shred disk drives before they leave a data center.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Apply OS/security patches to the EC2 guest OS with the latest security patches."
        ]
      },
      {
        "id": "clf-q-465",
        "sourceQuestionNumber": 465,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is looking to migrate all of its on-premises infrastructure to the AWS Cloud. Before migration, the company wants estimate of costs for running its as-is infrastructure. Which AWS service or principle should the company use to meet this requirement?",
        "options": [
          "AWS Cloud Adoption Framework (AWS CAF)",
          "AWS Well-Architected Framework",
          "AWS Pricing Calculator",
          "AWS shared responsibility model"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Pricing Calculator estimates costs of AWS services before you build.",
        "distractorNotes": [
          "AWS Cloud Adoption Framework (AWS CAF): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Well-Architected Framework: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS shared responsibility model: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "estimate costs before migration"
        ]
      },
      {
        "id": "clf-q-271",
        "sourceQuestionNumber": 271,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is required to search for text in documents that are stored in Amazon S3. Which AWS service addresses these requirements?",
        "options": [
          "AWS Transit Gateway",
          "Amazon Kendra",
          "Amazon Lex",
          "AWS Cost Anomaly Detection"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Kendra is an intelligent search service for documents.",
        "distractorNotes": [
          "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes."
        ],
        "keywords": [
          "search text in documents S3"
        ]
      },
      {
        "id": "clf-q-471",
        "sourceQuestionNumber": 471,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Support plan provides the full set of AWS Trusted Advisor checks at the LOWEST cost?",
        "options": [
          "AWS Enterprise Support",
          "AWS Enterprise On-Ramp Support",
          "AWS Business Support",
          "AWS Developer Support"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Business Support was the lowest-cost plan with the full set of Trusted Advisor checks.",
        "distractorNotes": [
          "AWS Enterprise Support: Highest support tier including 15-min critical SLA, designated TAM, Concierge, and IEM.",
          "AWS Enterprise On-Ramp Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Developer Support: Entry paid support tier for testing environments with business-hours email support."
        ],
        "keywords": [
          "full set of Trusted Advisor checks lowest cost"
        ]
      },
      {
        "id": "clf-q-358",
        "sourceQuestionNumber": 358,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS Support plans provide access to an AWS technical account manager (TAM)? (Select TWO.)",
        "options": [
          "AWS Developer Support",
          "AWS Business Support",
          "AWS Enterprise Support",
          "AWS Enterprise On-Ramp Support",
          "AWS Basic Support"
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Enterprise On-Ramp: access to a pool of TAMs. • Enterprise: a designated TAM.",
        "distractorNotes": [
          "AWS Developer Support: Entry paid support tier for testing environments with business-hours email support.",
          "AWS Business Support: Production support tier unlocking full Trusted Advisor checks, Support API access, and 24/7 engineers.",
          "AWS Basic Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "technical account manager (TAM) choose two"
        ]
      },
      {
        "id": "clf-q-142",
        "sourceQuestionNumber": 142,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization plans to migrate to the AWS Cloud. The organization is preparing to deploy the AWS Cloud Adoption Framework (AWS CAF) to define and track business outcomes as part of its cloud transformation journey. Which AWS CAF governance perspective capability addresses these requirements?",
        "options": [
          "Application portfolio management",
          "Cloud financial management",
          "Benefits management",
          "Risk management"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Benefits management defines and tracks the business benefits of cloud investments.",
        "distractorNotes": [
          "Application portfolio management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cloud financial management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Risk management: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Governance track business outcomes"
        ]
      },
      {
        "id": "clf-q-008",
        "sourceQuestionNumber": 8,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to run a NoSQL database on Amazon EC2 instances. Which task is the responsibility of AWS in this scenario?",
        "options": [
          "Configure the security group firewall.",
          "Update the EC2 guest OS of the EC2 instances.",
          "Manage and maintain high availability at the database layer.",
          "Apply OS/security patches to the physical infrastructure that hosts the EC2 instances."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "On EC2, AWS is responsible for the physical infrastructure (hardware, data centers, network).",
        "distractorNotes": [
          "Configure the security group firewall.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Update the EC2 guest OS of the EC2 instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Manage and maintain high availability at the database layer.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "NoSQL on EC2 AWS responsibility"
        ]
      },
      {
        "id": "clf-q-280",
        "sourceQuestionNumber": 280,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to use application stacks to run a workload within the AWS Cloud. The engineering team wants to use pre-configured instances. Which AWS service addresses these requirements?",
        "options": [
          "Amazon SNS",
          "Amazon EC2",
          "Amazon Lightsail",
          "AWS Outposts"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Lightsail offers simple virtual servers with pre-configured app stacks (e.g., WordPress, LAMP) at a fixed monthly price.",
        "distractorNotes": [
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out.",
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center."
        ],
        "keywords": [
          "application stacks pre-configured instances"
        ]
      },
      {
        "id": "clf-q-425",
        "sourceQuestionNumber": 425,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has to manage multiple logins across AWS accounts within the same organization in AWS Organizations. Which AWS service should the company use to meet this requirement?",
        "options": [
          "AWS IAM Identity Center",
          "Amazon Cognito",
          "Amazon Aurora",
          "Amazon VPC"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS IAM Identity Center gives one sign-in to all accounts in the organization.",
        "distractorNotes": [
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region."
        ],
        "keywords": [
          "multiple logins accounts in AWS Organizations"
        ]
      },
      {
        "id": "clf-q-013",
        "sourceQuestionNumber": 13,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS utility helps users visualize, understand, and manage spending and usage over time?",
        "options": [
          "AWS Batch",
          "Amazon Lightsail",
          "AWS Organizations",
          "AWS Cost Explorer"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Cost Explorer shows graphs of past costs and usage and forecasts future spend.",
        "distractorNotes": [
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "visualize spending and usage over time"
        ]
      },
      {
        "id": "clf-q-554",
        "sourceQuestionNumber": 554,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "What is the main security function of Amazon GuardDuty within an AWS environment?",
        "options": [
          "Automatic provisioning of AWS resources",
          "Automatic monitoring for threats to AWS workloads",
          "Protection against SQL injection attacks",
          "Prevention of DDoS attacks"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Automatic monitoring for threats to AWS workloads.",
        "distractorNotes": [
          "Automatic provisioning of AWS resources: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Protection against SQL injection attacks: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Prevention of DDoS attacks: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Automatic monitoring for threats to AWS workloads"
        ]
      },
      {
        "id": "clf-q-242",
        "sourceQuestionNumber": 242,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization plans to create a globally accessible ecommerce platform for its customers. The organization wants to use a highly available and scalable DNS web service to connect users to the platform. Which AWS service fits this workload?",
        "options": [
          "Amazon Polly",
          "Amazon Route 53",
          "Amazon EC2",
          "Amazon VPC"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Route 53 is the AWS DNS service (plus domain registration and health checks).",
        "distractorNotes": [
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region."
        ],
        "keywords": [
          "highly available",
          "scalable DNS"
        ]
      },
      {
        "id": "clf-q-041",
        "sourceQuestionNumber": 41,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which service enables customers to audit API calls in their AWS accounts?",
        "options": [
          "AWS X-Ray",
          "Amazon QuickSight",
          "AWS CloudTrail",
          "Amazon Redshift"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudTrail records every API call in your account: who, what, when and from where.",
        "distractorNotes": [
          "AWS X-Ray: Distributed tracing service helping developers analyze and debug microservices requests.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics."
        ],
        "keywords": [
          "audit API calls"
        ]
      },
      {
        "id": "clf-q-221",
        "sourceQuestionNumber": 221,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS service helps teams track, record, and audit configuration changes made to AWS resources?",
        "options": [
          "AWS IAM",
          "AWS Fargate",
          "Amazon Inspector",
          "AWS Config"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Config records resource configurations and their change history, and checks compliance with rules.",
        "distractorNotes": [
          "AWS IAM: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs."
        ],
        "keywords": [
          "track and audit configuration changes"
        ]
      },
      {
        "id": "clf-q-096",
        "sourceQuestionNumber": 96,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business aims to operate a data warehouse to analyze data without managing the data warehouse infrastructure. Which AWS service best addresses this need?",
        "options": [
          "Amazon Redshift Serverless",
          "AWS CodeBuild",
          "Amazon RDS",
          "AWS Application Migration Service"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Redshift Serverless runs a data warehouse without managing clusters.",
        "distractorNotes": [
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "data warehouse no infrastructure to manage"
        ]
      },
      {
        "id": "clf-q-524",
        "sourceQuestionNumber": 524,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A healthcare IT department has migrated its workload to the AWS Cloud. The department aims to optimize existing Amazon EC2 resources. Which AWS services or tools provide this functionality? (Select TWO.)",
        "options": [
          "AWS Cost Explorer",
          "AWS Compute Optimizer",
          "AWS Billing Conductor",
          "Amazon Detective",
          "AWS Snowcone"
        ],
        "correctIndices": [
          0,
          1
        ],
        "explanation": "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations. AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
        "distractorNotes": [
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations.",
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes)."
        ],
        "keywords": [
          "AWS Cost Explorer",
          "AWS Compute Optimizer"
        ]
      },
      {
        "id": "clf-q-282",
        "sourceQuestionNumber": 282,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS tool or capability can provide rightsizing recommendations for Amazon EC2 resources at no additional cost?",
        "options": [
          "AWS Cost Explorer",
          "AWS Well-Architected Tool",
          "Amazon SQS",
          "Amazon CloudWatch"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Cost Explorer includes free rightsizing recommendations for EC2.",
        "distractorNotes": [
          "AWS Well-Architected Tool: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon SQS: Fully managed message queuing service that decouples distributed microservices reliably.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "rightsizing recommendations EC2 no additional cost"
        ]
      },
      {
        "id": "clf-q-063",
        "sourceQuestionNumber": 63,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to run a managed PostgreSQL database that provides online transaction processing (OLTP)?",
        "options": [
          "Amazon EBS",
          "Amazon RDS",
          "Amazon EMR",
          "AWS Migration Hub"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon RDS is a managed relational database (PostgreSQL, MySQL, etc.) for transactional (OLTP) workloads.",
        "distractorNotes": [
          "Amazon EBS: Block-level persistent storage volumes attached to individual EC2 instances within an AZ.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status."
        ],
        "keywords": [
          "managed PostgreSQL OLTP"
        ]
      },
      {
        "id": "clf-q-436",
        "sourceQuestionNumber": 436,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers machine learning capability to detect and analyze content in images and videos?",
        "options": [
          "Amazon Rekognition",
          "AWS Transit Gateway",
          "AWS Trusted Advisor",
          "Amazon Lightsail"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Rekognition uses ML to detect objects, faces, text and content in images and videos.",
        "distractorNotes": [
          "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads."
        ],
        "keywords": [
          "ML analyze images and videos"
        ]
      },
      {
        "id": "clf-q-369",
        "sourceQuestionNumber": 369,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to a company use to manage encryption keys in the cloud?",
        "options": [
          "AWS Certificate Manager (ACM)",
          "AWS License Manager",
          "AWS Directory Service",
          "AWS CloudHSM"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CloudHSM provides dedicated hardware security modules to create and manage your encryption keys. (AWS KMS also manages keys but isn't an option.)",
        "distractorNotes": [
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "AWS License Manager: Tracks software license usage rules across AWS and on-premises environments.",
          "AWS Directory Service: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "manage encryption keys"
        ]
      },
      {
        "id": "clf-q-084",
        "sourceQuestionNumber": 84,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Where can a cloud architect self-serve official AWS compliance reports and third-party audit attestations?",
        "options": [
          "Amazon Neptune",
          "AWS Marketplace",
          "AWS Artifact",
          "AWS Support"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Artifact provides AWS compliance reports and agreements on demand.",
        "distractorNotes": [
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "AWS Marketplace: Curated digital catalog where customers procure and deploy third-party SaaS and AMI software.",
          "AWS Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "compliance information and reports"
        ]
      },
      {
        "id": "clf-q-081",
        "sourceQuestionNumber": 81,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has a set of ecommerce applications. The applications need to be able to send messages to each other. Which AWS service meets this requirement?",
        "options": [
          "Amazon Simple Queue Service (Amazon SQS)",
          "Amazon EFS",
          "Amazon Kinesis Data Streams",
          "AWS CodePipeline"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon SQS is a message queue that lets application parts send messages to each other (decoupling).",
        "distractorNotes": [
          "Amazon EFS: Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "Amazon Kinesis Data Streams: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "AWS CodePipeline: Continuous delivery orchestrator automating build, test, and release stages."
        ],
        "keywords": [
          "applications send messages to each other"
        ]
      },
      {
        "id": "clf-q-014",
        "sourceQuestionNumber": 14,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "A healthcare IT department is using a central data platform to manage multiple types of data for its customers. The department is evaluating AWS services to discover, transform, and visualize the data. Which combination of AWS services should the department use to meet these requirements? (Select TWO.)",
        "options": [
          "AWS Glue",
          "Amazon Quantum Ledger Database (Amazon QLDB)",
          "Amazon QuickSight",
          "AWS Application Discovery Service",
          "Amazon Elastic File System (Amazon EFS)"
        ],
        "correctIndices": [
          0,
          2
        ],
        "explanation": "AWS Glue discovers data (crawlers, Data Catalog) and transforms it (ETL). • Amazon QuickSight builds dashboards and visualizations (BI).",
        "distractorNotes": [
          "Amazon Quantum Ledger Database (Amazon QLDB): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration.",
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs."
        ],
        "keywords": [
          "discover",
          "transform visualize choose two"
        ]
      },
      {
        "id": "clf-q-231",
        "sourceQuestionNumber": 231,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Shared Responsibility Model, who is responsible for turning on encryption at rest for Amazon EBS volumes?",
        "options": [
          "AWS Support",
          "AWS Trusted Advisor",
          "AWS Key Management Service (AWS KMS)",
          "AWS customers"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS customers choose to enable EBS encryption (configuring data protection is the customer's job).",
        "distractorNotes": [
          "AWS Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "AWS Key Management Service (AWS KMS): Managed cryptographic key service integrating encryption across AWS storage and databases."
        ],
        "keywords": [
          "who enables EBS encryption"
        ]
      },
      {
        "id": "clf-q-583",
        "sourceQuestionNumber": 583,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering uses speech-to-text conversion to help users create meeting notes?",
        "options": [
          "Amazon Transcribe",
          "Amazon Textract",
          "Amazon Polly",
          "AWS Auto Scaling"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
        "distractorNotes": [
          "Amazon Textract: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "AWS Auto Scaling: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon Transcribe"
        ]
      },
      {
        "id": "clf-q-204",
        "sourceQuestionNumber": 204,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to create Amazon QuickSight dashboards every week by using its billing data. Which AWS feature or tool can the department use to meet these requirements?",
        "options": [
          "Amazon SageMaker",
          "Amazon SNS",
          "AWS Cost Anomaly Detection",
          "AWS Cost and Usage Report"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The AWS Cost and Usage Report (CUR) is the most detailed billing data; it can be loaded into QuickSight.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes."
        ],
        "keywords": [
          "QuickSight dashboards billing data"
        ]
      },
      {
        "id": "clf-q-335",
        "sourceQuestionNumber": 335,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a responsibility of AWS under the AWS shared responsibility model?",
        "options": [
          "Apply OS/security patches to management of the underlying infrastructure for managed services",
          "Apply OS/security patches to management for applications that run on EC2 compute instances",
          "Application identity and access management",
          "Application data security"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS patches the underlying infrastructure for managed services.",
        "distractorNotes": [
          "Apply OS/security patches to management for applications that run on EC2 compute instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Application identity and access management: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Application data security: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-031",
        "sourceQuestionNumber": 31,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is used to send both text and email messages from distributed applications?",
        "options": [
          "Amazon CloudWatch alerts",
          "Amazon CloudFront",
          "Amazon Simple Notification Service (Amazon SNS)",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon SNS (pub/sub) sends messages to many subscribers: SMS, email, mobile push, HTTP, SQS, Lambda.",
        "distractorNotes": [
          "Amazon CloudWatch alerts: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "send text AND email messages"
        ]
      },
      {
        "id": "clf-q-476",
        "sourceQuestionNumber": 476,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has to deploy a PostgreSQL database into Amazon RDS. The database must be highly available and fault tolerant. Which AWS solution should the business use to meet these requirements?",
        "options": [
          "Amazon RDS with multiple Availability Zones",
          "Amazon QuickSight",
          "Amazon CloudFront",
          "Amazon RDS snapshots"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "RDS Multi-AZ keeps a standby in another AZ with automatic failover.",
        "distractorNotes": [
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "Amazon RDS snapshots: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "RDS PostgreSQL highly available fault tolerant"
        ]
      },
      {
        "id": "clf-q-197",
        "sourceQuestionNumber": 197,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team has to centrally configure and manage Amazon VPC security groups across multiple AWS accounts within an organization in AWS Organizations. Which AWS service should the development team use to meet these requirements?",
        "options": [
          "Amazon Detective",
          "Amazon GuardDuty",
          "Amazon Lex",
          "AWS Firewall Manager"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Firewall Manager centrally manages security groups, WAF rules and other firewall rules across accounts in AWS Organizations.",
        "distractorNotes": [
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition."
        ],
        "keywords": [
          "manage security groups centrally multiple accounts"
        ]
      },
      {
        "id": "clf-q-632",
        "sourceQuestionNumber": 632,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to build, train, and deploy machine learning (ML) models. Which AWS service can the organization use to meet this requirement?",
        "options": [
          "Amazon SageMaker",
          "Amazon Forecast",
          "Amazon Comprehend",
          "Amazon SES"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
        "distractorNotes": [
          "Amazon Forecast: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "Amazon SES: Scalable cloud email sending and receiving service for transactional and bulk mail."
        ],
        "keywords": [
          "Amazon SageMaker"
        ]
      },
      {
        "id": "clf-q-485",
        "sourceQuestionNumber": 485,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A user has been granted permission to change their own IAM user password. Which AWS services can the user use to change the password? (Select TWO.)",
        "options": [
          "AWS Key Management Service (AWS KMS)",
          "AWS Secrets Manager",
          "AWS Management Console",
          "AWS Resource Access Manager (AWS RAM)",
          "AWS Command Line Interface (AWS CLI)"
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "AWS CLI (aws iam change-password). • AWS Management Console.",
        "distractorNotes": [
          "AWS Key Management Service (AWS KMS): Managed cryptographic key service integrating encryption across AWS storage and databases.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys.",
          "AWS Resource Access Manager (AWS RAM): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "change own IAM password choose two"
        ]
      },
      {
        "id": "clf-q-283",
        "sourceQuestionNumber": 283,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator operates a petabyte-scale data warehouse to analyze its data. The operator wants a solution that will not require manual hardware and software management. Which AWS service addresses these requirements?",
        "options": [
          "Amazon Redshift",
          "Amazon Neptune",
          "AWS OpsWorks",
          "AWS Budgets"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Redshift is a fully managed, petabyte-scale data warehouse.",
        "distractorNotes": [
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "AWS OpsWorks: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports."
        ],
        "keywords": [
          "petabyte-scale data warehouse no hardware/software management"
        ]
      },
      {
        "id": "clf-q-154",
        "sourceQuestionNumber": 154,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a recommended design principle for AWS Cloud architecture?",
        "options": [
          "Avoid monolithic architecture by segmenting workloads.",
          "Make large changes on fewer iterations to reduce chances of failure.",
          "Design tightly coupled components.",
          "Build a single application component that can handle all the application functionality."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Avoid monolithic architecture; split workloads into smaller, independent parts.",
        "distractorNotes": [
          "Make large changes on fewer iterations to reduce chances of failure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Design tightly coupled components.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Build a single application component that can handle all the application functionality.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "cloud design principle"
        ]
      },
      {
        "id": "clf-q-437",
        "sourceQuestionNumber": 437,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team wants its AWS usage to be more sustainable. The development team is looking to track, measure, review, and forecast polluting emissions that result from its AWS applications. Which AWS service or tool can the development team use to meet these requirements?",
        "options": [
          "AWS customer carbon footprint tool",
          "AWS Health Dashboard",
          "AWS Support Center",
          "Amazon QuickSight"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "The AWS Customer Carbon Footprint Tool shows the carbon emissions from your AWS usage, including forecasts.",
        "distractorNotes": [
          "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events.",
          "AWS Support Center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights."
        ],
        "keywords": [
          "track",
          "measure",
          "forecast emissions"
        ]
      },
      {
        "id": "clf-q-507",
        "sourceQuestionNumber": 507,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which benefit is always free of charge with AWS, regardless of a user's AWS Support plan?",
        "options": [
          "AWS Developer Forums",
          "AWS technical account manager (TAM)",
          "AWS Developer Support",
          "Programmatic case management"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: AWS Developer Forums.",
        "distractorNotes": [
          "AWS technical account manager (TAM): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Developer Support: Entry paid support tier for testing environments with business-hours email support.",
          "Programmatic case management: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Developer Forums"
        ]
      },
      {
        "id": "clf-q-449",
        "sourceQuestionNumber": 449,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A global technology firm is learning about its responsibilities that are related to the management of Amazon EC2 instances. Which tasks for EC2 instances are the firm's responsibility, based on the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Apply OS/security patches to the EC2 guest OS.",
          "Ensure physical security for security for the EC2 instances.",
          "Install the physical hardware and cabling.",
          "Install and patch the machine hypervisor.",
          "Enforce encryption for data at rest on associated storage."
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "Patch the guest operating system. • Encrypt data at rest on attached storage (e.g., EBS).",
        "distractorNotes": [
          "Ensure physical security for security for the EC2 instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Install the physical hardware and cabling.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Install and patch the machine hypervisor.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "EC2 company's responsibility choose two"
        ]
      }
    ]
  },
  {
    "id": "mock-03",
    "number": 3,
    "title": "Mock Test 03",
    "subtitle": "CLF-C02 Full Simulation — Serverless Compute, Containers & IAM Security",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-125",
        "sourceQuestionNumber": 125,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company wants a unified tool to provide a consistent method to interact with AWS services. Which AWS service or tool satisfies this criterion?",
        "options": [
          "Amazon Elastic Container Service (Amazon ECS)",
          "AWS Virtual Private Network (AWS VPN)",
          "AWS CLI",
          "AWS Cloud9"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "The AWS CLI is a single command-line tool to manage AWS services.",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "AWS Virtual Private Network (AWS VPN): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "unified tool interact with AWS services"
        ]
      },
      {
        "id": "clf-q-134",
        "sourceQuestionNumber": 134,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is an AWS Cloud Adoption Framework (AWS CAF) business perspective capability?",
        "options": [
          "Culture evolution",
          "Platform architecture",
          "Event management",
          "Data monetization"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Business perspective capabilities include strategy management, product management, strategic partnership, data monetization and data science.",
        "distractorNotes": [
          "Culture evolution: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Platform architecture: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Event management: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Business perspective"
        ]
      },
      {
        "id": "clf-q-591",
        "sourceQuestionNumber": 591,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has an AWS Business Support plan. The architecture group must gain access to the AWS DDoS Response Team (DRT) to help mitigate DDoS events. Which AWS service or resource must the architecture group use to meet these requirements?",
        "options": [
          "AWS Shield Advanced",
          "AWS WAF",
          "Amazon SES",
          "AWS Enterprise Support"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Amazon SES: Scalable cloud email sending and receiving service for transactional and bulk mail.",
          "AWS Enterprise Support: Highest support tier including 15-min critical SLA, designated TAM, Concierge, and IEM."
        ],
        "keywords": [
          "AWS Shield"
        ]
      },
      {
        "id": "clf-q-625",
        "sourceQuestionNumber": 625,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is looking to deploy a web application as a containerized application. The company wants to use a managed service that can automatically create container images from source code and deploy the containerized application. Which AWS service addresses these requirements?",
        "options": [
          "AWS App Runner",
          "Amazon EC2",
          "Amazon Elastic Container Service (Amazon ECS)",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS App Runner: Fully managed service that builds and deploys containerized web apps directly from source or images.",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "AWS App Runner"
        ]
      },
      {
        "id": "clf-q-314",
        "sourceQuestionNumber": 314,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A solutions architect has to maintain a fleet of Amazon EC2 instances so that any impaired instances are replaced with new ones. Which AWS service should the solutions architect use?",
        "options": [
          "AWS Shield",
          "Amazon Elastic Container Service (Amazon ECS)",
          "AWS Auto Scaling",
          "AWS Database Migration Service (AWS DMS)"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Auto Scaling (EC2 Auto Scaling) health checks replace unhealthy instances automatically.",
        "distractorNotes": [
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime."
        ],
        "keywords": [
          "replace impaired instances"
        ]
      },
      {
        "id": "clf-q-556",
        "sourceQuestionNumber": 556,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A developer is required to interact with AWS by using the AWS CLI. Which security feature or AWS service must be provisioned in the developer's account to meet this requirement?",
        "options": [
          "AWS access key",
          "AWS Systems Manager",
          "Root password access",
          "User name and password"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: AWS access key.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "Root password access: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "User name and password: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS access key"
        ]
      },
      {
        "id": "clf-q-526",
        "sourceQuestionNumber": 526,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business needs access to checks and recommendations that help the business follow AWS best practices for cost optimization, security, fault tolerance, performance, and service quotas. Which combination of an AWS service and AWS Support plan on the AWS account addresses these requirements?",
        "options": [
          "AWS Health Dashboard with AWS Enterprise Support",
          "AWS Trusted Advisor with AWS Business Support",
          "AWS Step Functions",
          "AWS Health Dashboard with AWS Enterprise On-Ramp Support"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
        "distractorNotes": [
          "AWS Health Dashboard with AWS Enterprise Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Step Functions: Visual serverless workflow orchestrator coordinating multi-step distributed tasks.",
          "AWS Health Dashboard with AWS Enterprise On-Ramp Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Trusted Advisor"
        ]
      },
      {
        "id": "clf-q-300",
        "sourceQuestionNumber": 300,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "How does the Amazon S3 Intelligent-Tiering storage class optimize storage expenditure automatically?",
        "options": [
          "Secure, durable, and lowest cost storage for data archival",
          "Automatic cost savings by moving objects between tiers based on access pattern changes",
          "Long-term retention of data by copying the data to an encrypted Amazon Elastic Block Store (Amazon EBS) volume",
          "Payment flexibility by reserving storage capacity"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "S3 Intelligent-Tiering automatically moves objects between tiers based on access patterns to save cost.",
        "distractorNotes": [
          "Secure, durable, and lowest cost storage for data archival: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Long-term retention of data by copying the data to an encrypted Amazon Elastic Block Store (Amazon EBS) volume: Block-level persistent storage volumes attached to individual EC2 instances within an AZ.",
          "Payment flexibility by reserving storage capacity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "S3 Intelligent-Tiering"
        ]
      },
      {
        "id": "clf-q-029",
        "sourceQuestionNumber": 29,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which tasks are customer responsibilities, based on the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Configure the AWS provided security group firewall.",
          "Select EC2 compute instances to run AWS Lambda on.",
          "Apply OS/security patches to or upgrade Amazon DynamoDB.",
          "Classify company assets in AWS Cloud environments.",
          "Determine which Availability Zones to use for Amazon S3 buckets."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "A - AWS provides security groups, but the customer configures them. • B - classifying company assets and data is always the customer's job.",
        "distractorNotes": [
          "Select EC2 compute instances to run AWS Lambda on.: Event-driven serverless compute for short code executions up to 15 minutes.",
          "Apply OS/security patches to or upgrade Amazon DynamoDB.: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "Determine which Availability Zones to use for Amazon S3 buckets.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "customer responsibilities choose two"
        ]
      },
      {
        "id": "clf-q-051",
        "sourceQuestionNumber": 51,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a software development framework that a company can use to define cloud resources as code and provision the resources through AWS CloudFormation?",
        "options": [
          "AWS Cloud Development Kit (AWS CDK)",
          "AWS CodeStar",
          "AWS Developer Center",
          "AWS CLI"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CDK lets you define infrastructure in programming languages (Python, TypeScript, Java, etc.); it creates CloudFormation templates.",
        "distractorNotes": [
          "AWS CodeStar: Unified project UI for configuring CI/CD toolchains and software development pipelines.",
          "AWS Developer Center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CLI: Unified terminal command-line tool for automating and scripting AWS API operations."
        ],
        "keywords": [
          "framework resources as code through CloudFormation"
        ]
      },
      {
        "id": "clf-q-079",
        "sourceQuestionNumber": 79,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which duty remains with the customer, based on the AWS Shared Responsibility Model?",
        "options": [
          "Manage and maintain the security of AWS Cloud environments.",
          "Apply OS/security patches to the OS software layer of Amazon RDS instances.",
          "Implement physical and environmental controls.",
          "Configure firewalls and networks."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Customers configure firewalls (security groups, NACLs) and network settings.",
        "distractorNotes": [
          "Manage and maintain the security of AWS Cloud environments.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Apply OS/security patches to the OS software layer of Amazon RDS instances.: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "Implement physical and environmental controls.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer's responsibility"
        ]
      },
      {
        "id": "clf-q-393",
        "sourceQuestionNumber": 393,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An online retail team has deployed a new web application on Amazon EC2 instances. The retail team is looking to distribute incoming HTTP traffic evenly across all running instances. Which AWS service or resource best addresses this need?",
        "options": [
          "Amazon EC2 Auto Scaling",
          "Network Load Balancer",
          "Application Load Balancer",
          "Gateway Load Balancer"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "An Application Load Balancer spreads HTTP/HTTPS traffic across instances.",
        "distractorNotes": [
          "Amazon EC2 Auto Scaling: Virtual compute servers on AWS where you manage the OS and software.",
          "Network Load Balancer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Gateway Load Balancer: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "distribute HTTP traffic evenly"
        ]
      },
      {
        "id": "clf-q-270",
        "sourceQuestionNumber": 270,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS feature provides a no-cost platform for AWS users to join community groups, ask questions, find answers, and read community-generated articles about best practices?",
        "options": [
          "AWS re:Post",
          "AWS IQ",
          "AWS Enterprise Support",
          "AWS Knowledge Center"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS re:Post is AWS's free community Q&A site.",
        "distractorNotes": [
          "AWS IQ: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Enterprise Support: Highest support tier including 15-min critical SLA, designated TAM, Concierge, and IEM.",
          "AWS Knowledge Center: Curated library of official AWS troubleshooting articles and technical FAQs."
        ],
        "keywords": [
          "free community groups questions and answers"
        ]
      },
      {
        "id": "clf-q-618",
        "sourceQuestionNumber": 618,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A logistics enterprise plans to migrate its server-based applications to the AWS Cloud. The enterprise wants to determine the total cost of ownership for its compute resources that will be hosted on the AWS Cloud. Which combination of AWS services or tools best satisfies these criteria? (Select TWO.)",
        "options": [
          "AWS Pricing Calculator",
          "AWS Database Migration Service (AWS DMS)",
          "Amazon SageMaker",
          "AWS Support Center",
          "Migration Evaluator"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills. Migration Evaluator: Business-case assessment tool estimating on-premises TCO and cloud migration savings.",
        "distractorNotes": [
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "AWS Support Center: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Pricing Calculator",
          "Migration Evaluator"
        ]
      },
      {
        "id": "clf-q-045",
        "sourceQuestionNumber": 45,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud Adoption Framework (AWS CAF) capability belongs to the people perspective?",
        "options": [
          "Cloud fluency",
          "Strategic partnership",
          "Event management",
          "Data architecture"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "People perspective capabilities include culture evolution, transformational leadership and cloud fluency (cloud skills).",
        "distractorNotes": [
          "Strategic partnership: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Event management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Data architecture: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF People perspective"
        ]
      },
      {
        "id": "clf-q-253",
        "sourceQuestionNumber": 253,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An Amazon EC2 instance previously used for development is inaccessible and no longer appears in the AWS Management Console. Which AWS offering should be chosen for this workload?",
        "options": [
          "AWS Security Hub",
          "AWS CloudTraiI",
          "Amazon CloudWatch Logs",
          "AWS Backup"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudTrail records API calls (e.g., TerminateInstances or StopInstances), showing who did it and when.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon CloudWatch Logs: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services."
        ],
        "keywords": [
          "what action made the instance inaccessible"
        ]
      },
      {
        "id": "clf-q-540",
        "sourceQuestionNumber": 540,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A company's cloud environment includes Amazon EC2 instances and Application Load Balancers. The company aims to improve protections for its cloud resources against DDoS attacks. The company also wants to have real-time visibility into any DDoS attacks. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS Firewall Manager",
          "AWS Shield Advanced",
          "Amazon GuardDuty",
          "AWS Billing Conductor"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
        "distractorNotes": [
          "AWS Firewall Manager: Centrally configures and enforces WAF, Shield, and security group policies across Organizations.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations."
        ],
        "keywords": [
          "AWS Shield"
        ]
      },
      {
        "id": "clf-q-239",
        "sourceQuestionNumber": 239,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has deployed an Amazon EC2 instance. Which option is an AWS responsibility under the AWS shared responsibility model?",
        "options": [
          "Configuration of infrastructure devices",
          "Installing updates and security patches of EC2 guest OS",
          "Configuration of security groups on each instance",
          "Managing and encrypting application data"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS configures the infrastructure devices (physical network, hosts, hardware).",
        "distractorNotes": [
          "Installing updates and security patches of EC2 guest OS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configuration of security groups on each instance: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Managing and encrypting application data: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "EC2 AWS responsibility"
        ]
      },
      {
        "id": "clf-q-072",
        "sourceQuestionNumber": 72,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to establish a schedule for rotating database user credentials. Which AWS service will support this requirement with the minimal operational effort?",
        "options": [
          "AWS Managed Services",
          "AWS License Manager",
          "AWS Secrets Manager",
          "Amazon EMR"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Secrets Manager stores secrets and rotates them automatically on a schedule.",
        "distractorNotes": [
          "AWS Managed Services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS License Manager: Tracks software license usage rules across AWS and on-premises environments.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS."
        ],
        "keywords": [
          "rotate database credentials least overhead"
        ]
      },
      {
        "id": "clf-q-003",
        "sourceQuestionNumber": 3,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has a centralized group of users with large file storage requirements that have exceeded the space available on premises. The operator intends to extend its file storage capabilities for this group while retaining the performance benefit of sharing content locally. What is the MOST operationally efficient AWS solution for this scenario?",
        "options": [
          "Move each user's working environment to Amazon WorkSpaces. Set up an Amazon WorkDocs account for each user.",
          "Deploy an Amazon EC2 instance and attach an Amazon Elastic Block Store (Amazon EBS) Provisioned IOPS volume. Share the EBS volume directly with the users.",
          "Configure and deploy an AWS Storage Gateway file gateway. Connect each user's workstation to the file gateway.",
          "Provision an Amazon S3 bucket for each user. Mount each bucket by using an S3 file system mounting utility."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Storage Gateway (File Gateway) gives on-premises users file shares backed by Amazon S3, with a local cache for fast access.",
        "distractorNotes": [
          "Move each user's working environment to Amazon WorkSpaces. Set up an Amazon WorkDocs account for each user.: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "Deploy an Amazon EC2 instance and attach an Amazon Elastic Block Store (Amazon EBS) Provisioned IOPS volume. Share the EBS volume directly with the users.: Virtual compute servers on AWS where you manage the OS and software.",
          "Provision an Amazon S3 bucket for each user. Mount each bucket by using an S3 file system mounting utility.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "extend on-premises file storage keep local performance operationally efficient"
        ]
      },
      {
        "id": "clf-q-351",
        "sourceQuestionNumber": 351,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group intends to define a central data protection policy that works across AWS services for compute, storage, and database resources. Which AWS service best addresses this need?",
        "options": [
          "AWS Billing Conductor",
          "AWS Backup",
          "Amazon FSx",
          "AWS Elastic Disaster Recovery"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Backup centrally manages and automates backups across AWS services (EC2, EBS, RDS, DynamoDB, EFS, S3 and more) using backup plans.",
        "distractorNotes": [
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations.",
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "AWS Elastic Disaster Recovery: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "central data protection policy compute",
          "storage",
          "database"
        ]
      },
      {
        "id": "clf-q-054",
        "sourceQuestionNumber": 54,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is always provided at no charge?",
        "options": [
          "Elastic Load Balancers",
          "Amazon CloudWatch",
          "AWS Identity and Access Management (IAM)",
          "Amazon S3"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS IAM is free.",
        "distractorNotes": [
          "Elastic Load Balancers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "always free"
        ]
      },
      {
        "id": "clf-q-405",
        "sourceQuestionNumber": 405,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent economic benefits of using the AWS Cloud? (Select TWO.)",
        "options": [
          "Economies of scale",
          "Perpetual licenses",
          "AWS Enterprise Support at no additional cost",
          "Consumption-based pricing",
          "Bring-your-own-hardware model"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Consumption-based pricing: pay only for what you use. • Economies of scale: AWS's size lowers prices.",
        "distractorNotes": [
          "Perpetual licenses: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Enterprise Support at no additional cost: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Bring-your-own-hardware model: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "economic benefits choose two"
        ]
      },
      {
        "id": "clf-q-211",
        "sourceQuestionNumber": 211,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS security service protects applications from distributed denial of service attacks with always-on detection and automatic inline mitigations?",
        "options": [
          "AWS Web Application Firewall (AWS WAF)",
          "AWS Shield",
          "Amazon DynamoDB",
          "Amazon EMR"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Shield protects against DDoS attacks. Shield Standard is free and automatic; Shield Advanced adds extra protection.",
        "distractorNotes": [
          "AWS Web Application Firewall (AWS WAF): Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS."
        ],
        "keywords": [
          "DDoS always-on detection automatic mitigation"
        ]
      },
      {
        "id": "clf-q-015",
        "sourceQuestionNumber": 15,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global company intends to migrate its third-party applications to the AWS Cloud. The company wants help from a global team of experts to complete the migration faster and more reliably in accordance with AWS internal best practices. Which AWS service or resource best satisfies these criteria?",
        "options": [
          "AWS Professional Services",
          "AWS Launch Wizard",
          "AWS Managed Services (AMS)",
          "AWS Support"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Professional Services is a global team of AWS experts that helps customers complete migrations and cloud projects.",
        "distractorNotes": [
          "AWS Launch Wizard: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Managed Services (AMS): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "global team of experts migration AWS best practices"
        ]
      },
      {
        "id": "clf-q-612",
        "sourceQuestionNumber": 612,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to transfer a virtual Windows Server 2022 that is currently running in its own data center to AWS. The organization wants to automatically convert the existing server to run directly on AWS infrastructure instead of virtualized hardware. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS Application Migration Service",
          "Amazon EventBridge",
          "AWS Config",
          "AWS Database Migration Service (AWS DMS)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
        "distractorNotes": [
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime."
        ],
        "keywords": [
          "AWS Application Migration Service"
        ]
      },
      {
        "id": "clf-q-587",
        "sourceQuestionNumber": 587,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering integrates with other AWS services to provide the ability to encrypt data at rest?",
        "options": [
          "AWS Security Hub",
          "AWS Certificate Manager (ACM)",
          "AWS Identity and Access Management (IAM)",
          "AWS Key Management Service (AWS KMS)"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Key Management Service (AWS KMS): Managed cryptographic key service integrating encryption across AWS storage and databases.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "AWS Key Management Service (AWS KMS)"
        ]
      },
      {
        "id": "clf-q-371",
        "sourceQuestionNumber": 371,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "How does adopting the AWS Cloud enhance organizational agility for engineering and product teams?",
        "options": [
          "Companies can expand into new geographic regions.",
          "Companies can access a range of technologies to experiment and innovate quickly.",
          "Companies can pay for IT resources only when they use the resources.",
          "Companies can avoid provisioning too much capacity when they do not know how much capacity is required."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Agility: access many technologies quickly so you can experiment and innovate faster.",
        "distractorNotes": [
          "Companies can expand into new geographic regions.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Companies can pay for IT resources only when they use the resources.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Companies can avoid provisioning too much capacity when they do not know how much capacity is required.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "agility"
        ]
      },
      {
        "id": "clf-q-035",
        "sourceQuestionNumber": 35,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has to block SQL injection attacks. Which AWS service or feature can meet this requirement?",
        "options": [
          "Security groups",
          "Amazon Personalize",
          "Network ACLs",
          "AWS WAF"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS WAF is a web application firewall that blocks attacks like SQL injection and cross-site scripting (XSS).",
        "distractorNotes": [
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules.",
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "block SQL injection"
        ]
      },
      {
        "id": "clf-q-062",
        "sourceQuestionNumber": 62,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports a hybrid architecture that gives users the ability to extend AWS infrastructure, AWS services, APIs, and tools to data centers, co-location environments, or on-premises facilities?",
        "options": [
          "AWS Snowmobile",
          "AWS Fargate",
          "AWS Local Zones",
          "AWS Outposts"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Outposts puts AWS hardware in your own data center, running AWS services with the same APIs and tools.",
        "distractorNotes": [
          "AWS Snowmobile: Exabyte-scale semi-trailer shipping container for multi-petabyte data center migrations.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Local Zones: AWS infrastructure deployments placed close to major metro areas for single-digit ms latency."
        ],
        "keywords": [
          "hybrid extend AWS to on-premises data centers"
        ]
      },
      {
        "id": "clf-q-390",
        "sourceQuestionNumber": 390,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which options are AWS Cloud Adoption Framework (AWS CAF) perspectives? (Select TWO.)",
        "options": [
          "Business",
          "Cloud fluency",
          "Architecture",
          "Change acceleration",
          "Security"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "The 6 perspectives: Business, People, Governance, Platform, Security, Operations.",
        "distractorNotes": [
          "Cloud fluency: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Architecture: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Change acceleration: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF perspectives choose two"
        ]
      },
      {
        "id": "clf-q-532",
        "sourceQuestionNumber": 532,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service allows a company to have its own logically isolated section of the AWS Cloud?",
        "options": [
          "AWS Regions",
          "Amazon Virtual Private Cloud (Amazon VPC)",
          "Availability Zones",
          "AWS VPN"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Amazon Virtual Private Cloud (Amazon VPC).",
        "distractorNotes": [
          "AWS Regions: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon Virtual Private Cloud (Amazon VPC)"
        ]
      },
      {
        "id": "clf-q-416",
        "sourceQuestionNumber": 416,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business wants a solution that will automatically adjust the number of Amazon EC2 instances that are being used based on the current load. Which AWS offering fits this workload?",
        "options": [
          "Reserved Instances",
          "Auto Scaling groups",
          "Placement groups",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Auto Scaling groups add or remove EC2 instances based on load.",
        "distractorNotes": [
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Placement groups: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "automatically adjust number of instances current load"
        ]
      },
      {
        "id": "clf-q-249",
        "sourceQuestionNumber": 249,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option is a shared control between AWS and the customer, based on the AWS Shared Responsibility Model?",
        "options": [
          "Data integrity authentication",
          "Configuration management",
          "Identity and access management",
          "Physical and environmental controls"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Configuration management is shared: AWS configures its infrastructure; customers configure their guest OS, databases and apps.",
        "distractorNotes": [
          "Data integrity authentication: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Identity and access management: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Physical and environmental controls: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "shared control"
        ]
      },
      {
        "id": "clf-q-074",
        "sourceQuestionNumber": 74,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS service helps teams provide encryption for Amazon EBS?",
        "options": [
          "AWS Certificate Manager",
          "AWS KMS",
          "AWS Config",
          "AWS CodeBuild"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS KMS creates and manages the keys used to encrypt EBS volumes and snapshots.",
        "distractorNotes": [
          "AWS Certificate Manager: Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts."
        ],
        "keywords": [
          "encryption for EBS"
        ]
      },
      {
        "id": "clf-q-053",
        "sourceQuestionNumber": 53,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a cloud security posture management (CSPM) service that aggregates alerts from various AWS services and partner products in a standardized format?",
        "options": [
          "Amazon Redshift",
          "AWS Global Accelerator",
          "AWS Security Hub",
          "AWS Trusted Advisor"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Security Hub collects findings from GuardDuty, Inspector, Macie and partners in one standard format and runs best-practice checks.",
        "distractorNotes": [
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "CSPM aggregates alerts standardized format"
        ]
      },
      {
        "id": "clf-q-101",
        "sourceQuestionNumber": 101,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is an AWS Cloud Adoption Framework (AWS CAF) platform perspective capability?",
        "options": [
          "Data governance",
          "Data science",
          "Data architecture",
          "Data protection"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Platform perspective capabilities include platform architecture, data architecture, platform engineering, data engineering and CI/CD.",
        "distractorNotes": [
          "Data governance: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Data science: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Data protection: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Platform perspective"
        ]
      },
      {
        "id": "clf-q-500",
        "sourceQuestionNumber": 500,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A company's employees are working from home. The company wants its employees to use their personal devices to connect to a managed workstation within the AWS Cloud. Which AWS service should the company use to provide the remote environment?",
        "options": [
          "AWS Cloud9",
          "Amazon WorkSpaces",
          "VPC Flow Logs",
          "AWS Outposts"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon WorkSpaces provides virtual desktops that users reach from their own devices.",
        "distractorNotes": [
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "VPC Flow Logs: Captures metadata about IP traffic accepted or rejected at VPC network interfaces.",
          "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center."
        ],
        "keywords": [
          "personal devices managed workstation in the cloud"
        ]
      },
      {
        "id": "clf-q-525",
        "sourceQuestionNumber": 525,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company with multiple accounts and teams is looking to set up a new multi-account AWS environment. Which AWS service supports this requirement?",
        "options": [
          "Amazon EC2",
          "Amazon Virtual Private Cloud (Amazon VPC)",
          "AWS CloudFormation",
          "AWS Control Tower"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Control Tower: Automates setting up a multi-account AWS Organizations landing zone with prebuilt guardrails.",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon Virtual Private Cloud (Amazon VPC): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates."
        ],
        "keywords": [
          "AWS Control Tower"
        ]
      },
      {
        "id": "clf-q-176",
        "sourceQuestionNumber": 176,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to migrate to the AWS Cloud. The business is gathering information about its on-premises infrastructure and requires information such as the hostname, IP address, and MAC address. Which AWS service fits this workload?",
        "options": [
          "AWS Budgets",
          "AWS Application Discovery Service",
          "AWS Pricing Calculator",
          "AWS Application Migration Service"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Application Discovery Service collects server details (hostname, IP, MAC) and usage to plan a migration.",
        "distractorNotes": [
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "on-premises inventory hostname",
          "IP",
          "MAC address"
        ]
      },
      {
        "id": "clf-q-019",
        "sourceQuestionNumber": 19,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers the ability to manage infrastructure as code?",
        "options": [
          "AWS CodePipeline",
          "AWS CloudFormation",
          "Amazon WorkSpaces",
          "AWS Batch"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudFormation creates AWS resources from JSON/YAML templates.",
        "distractorNotes": [
          "AWS CodePipeline: Continuous delivery orchestrator automating build, test, and release stages.",
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs."
        ],
        "keywords": [
          "infrastructure as code"
        ]
      },
      {
        "id": "clf-q-267",
        "sourceQuestionNumber": 267,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to move its on-premises databases to managed cloud database services by using a simplified migration process. Which AWS service or tool can help the development team meet this requirement?",
        "options": [
          "Amazon SageMaker",
          "AWS Database Migration Service (AWS DMS)",
          "AWS DataSync",
          "AWS Cost Explorer"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Database Migration Service (DMS) migrates databases to AWS managed databases with minimal downtime.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations."
        ],
        "keywords": [
          "move on-premises databases managed database simplified"
        ]
      },
      {
        "id": "clf-q-553",
        "sourceQuestionNumber": 553,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator runs its production workload on AWS. The operator is required to choose one of the AWS Support Plans. Which of the AWS Support Plans addresses these requirements at the LOWEST cost?",
        "options": [
          "Developer",
          "Business",
          "Enterprise On-Ramp",
          "Enterprise"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Business.",
        "distractorNotes": [
          "Developer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Enterprise On-Ramp: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Enterprise: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Business"
        ]
      },
      {
        "id": "clf-q-459",
        "sourceQuestionNumber": 459,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm intends to rightsize its Amazon EC2 instances. Which configuration change best addresses this need with the lowest operational effort?",
        "options": [
          "Convert the payment method from On-Demand to Savings Plans.",
          "Add EC2 instances in another Availability Zone.",
          "Reprovision the EC2 instances with a larger instance type.",
          "Change the size and type of the EC2 instances based on utilization."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Rightsizing = change instance size and type to match actual utilization.",
        "distractorNotes": [
          "Convert the payment method from On-Demand to Savings Plans.: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda.",
          "Add EC2 instances in another Availability Zone.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reprovision the EC2 instances with a larger instance type.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "rightsize EC2 least overhead"
        ]
      },
      {
        "id": "clf-q-150",
        "sourceQuestionNumber": 150,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is an environment that consists of one or more data centers?",
        "options": [
          "AWS Outposts",
          "Amazon CloudFront",
          "VPC",
          "Availability Zone"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "An Availability Zone is one or more data centers with redundant power and networking in a Region.",
        "distractorNotes": [
          "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "VPC: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "one or more data centers"
        ]
      },
      {
        "id": "clf-q-372",
        "sourceQuestionNumber": 372,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS tool or capability gives a company the ability to release application changes in an automated way?",
        "options": [
          "AWS CodeDeploy",
          "AWS PrivateLink",
          "Amazon EKS Distro",
          "Amazon AppFlow"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CodeDeploy automates deploying application code to EC2, Lambda, ECS and on-premises servers.",
        "distractorNotes": [
          "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet.",
          "Amazon EKS Distro: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon AppFlow: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "release changes automatically"
        ]
      },
      {
        "id": "clf-q-069",
        "sourceQuestionNumber": 69,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers command line access to AWS tools and resources directly from a web browser?",
        "options": [
          "AWS Cloud Map",
          "AWS CloudHSM",
          "AWS CloudShell",
          "Amazon WorkSpaces"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudShell is a browser-based shell, already logged in, with the AWS CLI installed.",
        "distractorNotes": [
          "AWS Cloud Map: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CloudHSM: Dedicated single-tenant hardware security module appliances under customer key control.",
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops."
        ],
        "keywords": [
          "command line from a web browser"
        ]
      },
      {
        "id": "clf-q-494",
        "sourceQuestionNumber": 494,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or features form the AWS Cloud global infrastructure? (Select TWO.)",
        "options": [
          "AWS Pricing Calculator",
          "AWS Regions",
          "Amazon S3",
          "Amazon VPC",
          "Availability Zones"
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Availability Zones. • AWS Regions.",
        "distractorNotes": [
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region."
        ],
        "keywords": [
          "global infrastructure choose two"
        ]
      },
      {
        "id": "clf-q-048",
        "sourceQuestionNumber": 48,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is exploring the use of the AWS Cloud, and must create a cost estimate for a project before the infrastructure is provisioned. Which AWS service or feature can be used to estimate costs before deployment?",
        "options": [
          "AWS Billing and Cost Management",
          "AWS Free Tier",
          "AWS Pricing Calculator",
          "AWS Cost and Usage Report"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Pricing Calculator estimates the cost of AWS services before you build anything.",
        "distractorNotes": [
          "AWS Billing and Cost Management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Free Tier: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3."
        ],
        "keywords": [
          "estimate cost before deployment"
        ]
      },
      {
        "id": "clf-q-579",
        "sourceQuestionNumber": 579,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "An online retail company intends to migrate its on-premises workload to AWS. The company must automatically handle a seasonal workload increase in a cost-effective manner. Which AWS Cloud features will help the company meet this requirement? (Select TWO.)",
        "options": [
          "Cross-Region workload deployment",
          "Centralized logging",
          "Built-in AWS CloudTrail audit capabilities",
          "Auto Scaling policies",
          "Pay-as-you-go pricing"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Correct answer: Auto Scaling policies and Pay-as-you-go pricing.",
        "distractorNotes": [
          "Cross-Region workload deployment: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Centralized logging: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Built-in AWS CloudTrail audit capabilities: Records API calls and management events across accounts for security auditing and who-did-what tracking."
        ],
        "keywords": [
          "Auto Scaling policies",
          "Pay-as-you-go pricing"
        ]
      },
      {
        "id": "clf-q-472",
        "sourceQuestionNumber": 472,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A company's application is running on Amazon EC2 instances. The company is planning a partial migration to a serverless architecture in the next year and aims to pay for resources up front. Which AWS purchasing option will optimize the company's costs?",
        "options": [
          "Compute Savings Plan",
          "Convertible Reserved Instances",
          "Spot Instances",
          "EC2 Instance Savings Plans"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Compute Savings Plans apply to EC2, Fargate and Lambda, so the discount follows the workload as it moves to serverless.",
        "distractorNotes": [
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "EC2 Instance Savings Plans: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda."
        ],
        "keywords": [
          "partial move to serverless pay up front"
        ]
      },
      {
        "id": "clf-q-257",
        "sourceQuestionNumber": 257,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is looking to quickly implement a continuous integration/continuous delivery (CI/CD) pipeline. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon Cognito",
          "Amazon Connect",
          "AWS CodeStar",
          "Amazon Lex"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CodeStar set up a complete CI/CD toolchain (code, build, deploy) in minutes.",
        "distractorNotes": [
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition."
        ],
        "keywords": [
          "quickly set up CI/CD pipeline"
        ]
      },
      {
        "id": "clf-q-237",
        "sourceQuestionNumber": 237,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to a company use to visually design and build serverless applications?",
        "options": [
          "AWS Application Composer",
          "AWS App Runner",
          "Amazon Redshift",
          "Amazon Macie"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Application Composer is a drag-and-drop tool to design serverless apps and generate templates.",
        "distractorNotes": [
          "AWS App Runner: Fully managed service that builds and deploys containerized web apps directly from source or images.",
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "Amazon Macie: ML-powered data security service that discovers PII and sensitive data stored in S3."
        ],
        "keywords": [
          "visually design serverless applications"
        ]
      },
      {
        "id": "clf-q-052",
        "sourceQuestionNumber": 52,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is developing an application that uses multiple AWS services. The application is required to use temporary, limited-privilege credentials for authentication with other AWS APIs. Which AWS service or feature should the organization use to meet these authentication requirements?",
        "options": [
          "AWS Security Token Service (AWS STS)",
          "Amazon API Gateway",
          "IAM instance profiles",
          "IAM users"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS STS (Security Token Service) issues temporary credentials that expire automatically.",
        "distractorNotes": [
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs.",
          "IAM instance profiles: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM users: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "temporary",
          "limited-privilege credentials"
        ]
      },
      {
        "id": "clf-q-202",
        "sourceQuestionNumber": 202,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering or resource can be used to identify services that have been used by a user within a specified date range?",
        "options": [
          "AWS Certificate Manager (ACM)",
          "Amazon S3 access control lists (ACLs)",
          "AWS Identity and Access Management Access Analyzer",
          "Network Access Analyzer"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "IAM Access Analyzer can review a user's CloudTrail activity for a date range to show which services were used (and generate a policy).",
        "distractorNotes": [
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "Amazon S3 access control lists (ACLs): Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Network Access Analyzer: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "services used by a user date range"
        ]
      },
      {
        "id": "clf-q-627",
        "sourceQuestionNumber": 627,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud Adoption Framework (AWS CAF) perspective focuses on real-time insights and answers questions about strategy?",
        "options": [
          "Security",
          "Business",
          "Operations",
          "Platform"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Business.",
        "distractorNotes": [
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Platform: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Business"
        ]
      },
      {
        "id": "clf-q-359",
        "sourceQuestionNumber": 359,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Where can teams browse vetted reference architectures and AWS Cloud solution blueprints?",
        "options": [
          "Amazon Aurora",
          "AWS Marketplace",
          "AWS Service Catalog",
          "AWS Architecture Center"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The AWS Architecture Center has reference architectures, diagrams and best-practice guidance.",
        "distractorNotes": [
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS Marketplace: Curated digital catalog where customers procure and deploy third-party SaaS and AMI software.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service."
        ],
        "keywords": [
          "examples of cloud solution designs"
        ]
      },
      {
        "id": "clf-q-330",
        "sourceQuestionNumber": 330,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud Adoption Framework (AWS CAF) capability belongs to the business perspective?",
        "options": [
          "Observability",
          "Change and release management",
          "Program and project management",
          "Data science"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Data science is a Business perspective capability.",
        "distractorNotes": [
          "Observability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Change and release management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Program and project management: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Business perspective"
        ]
      },
      {
        "id": "clf-q-310",
        "sourceQuestionNumber": 310,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "In which ways does the AWS Cloud offer lower total cost of ownership (TCO) of computing resources than on-premises data centers? (Select TWO.)",
        "options": [
          "AWS offers a single pricing model for EC2 compute instances.",
          "AWS replaces upfront capital expenditures with pay-as-you-go costs.",
          "AWS is designed for high availability, which eliminates user downtime.",
          "AWS eliminates the need for on-premises IT staff.",
          "AWS uses economies of scale to continually reduce prices."
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Replace upfront capital expenses with pay-as-you-go. • Economies of scale let AWS keep lowering prices.",
        "distractorNotes": [
          "AWS offers a single pricing model for EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS is designed for high availability, which eliminates user downtime.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS eliminates the need for on-premises IT staff.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "lower TCO choose two"
        ]
      },
      {
        "id": "clf-q-126",
        "sourceQuestionNumber": 126,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business must evaluate its AWS environment and provide best practice recommendations in five categories: cost, performance, service limits, fault tolerance and security. Which AWS service can the business use to meet these requirements?",
        "options": [
          "VPC Flow Logs",
          "AWS Snowcone",
          "AWS Service Catalog",
          "AWS Trusted Advisor"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Trusted Advisor checks your account in these 5 categories and recommends improvements.",
        "distractorNotes": [
          "VPC Flow Logs: Captures metadata about IP traffic accepted or rejected at VPC network interfaces.",
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes).",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service."
        ],
        "keywords": [
          "best practice recommendations cost",
          "performance",
          "service limits",
          "fault tolerance",
          "security"
        ]
      },
      {
        "id": "clf-q-065",
        "sourceQuestionNumber": 65,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is looking to monitor for misconfigured security groups that are allowing unrestricted access to specific ports. Which AWS service satisfies this criterion?",
        "options": [
          "AWS Health Dashboard",
          "AWS Trusted Advisor",
          "Amazon SageMaker",
          "Amazon CloudWatch"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Trusted Advisor's security checks flag security groups that allow unrestricted access (0.0.0.0/0) to specific ports.",
        "distractorNotes": [
          "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "misconfigured security groups unrestricted ports"
        ]
      },
      {
        "id": "clf-q-660",
        "sourceQuestionNumber": 660,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team is learning about the perspectives of the AWS Cloud Adoption Framework (AWS CAF). Which perspective of the AWS CAF addresses the strategy management capability?",
        "options": [
          "Operations perspective",
          "Governance perspective",
          "Business perspective",
          "People perspective"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Business perspective.",
        "distractorNotes": [
          "Operations perspective: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Governance perspective: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "People perspective: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Business perspective"
        ]
      },
      {
        "id": "clf-q-331",
        "sourceQuestionNumber": 331,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS resource can help a company reduce its costs in exchange for a usage commitment when using Amazon EC2 instances?",
        "options": [
          "On-Demand Instance",
          "Auto Scaling group",
          "EC2 instance store",
          "Compute Savings Plans"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Compute Savings Plans: commit to a $/hour spend for 1 or 3 years for up to 66% off.",
        "distractorNotes": [
          "On-Demand Instance: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Auto Scaling group: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "EC2 instance store: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "reduce cost usage commitment EC2"
        ]
      },
      {
        "id": "clf-q-120",
        "sourceQuestionNumber": 120,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to design a centralized storage system to manage the configuration data and passwords for its critical business applications. Which AWS service or capability best satisfies these criteria most cost-effectively?",
        "options": [
          "Amazon Rekognition",
          "AWS Direct Connect",
          "AWS Systems Manager Parameter Store",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Systems Manager Parameter Store stores configuration data and secrets; standard parameters are free.",
        "distractorNotes": [
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "configuration data and passwords most cost-effective"
        ]
      },
      {
        "id": "clf-q-207",
        "sourceQuestionNumber": 207,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team must plan, schedule, and run hundreds of thousands of computing jobs on AWS. Which AWS service can the development team use to meet this requirement?",
        "options": [
          "AWS Global Accelerator",
          "AWS Service Catalog",
          "AWS Batch",
          "Amazon RDS"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Batch plans, schedules and runs batch computing jobs at any scale.",
        "distractorNotes": [
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "run hundreds of thousands of jobs"
        ]
      }
    ]
  },
  {
    "id": "mock-04",
    "number": 4,
    "title": "Mock Test 04",
    "subtitle": "CLF-C02 Full Simulation — Database Engines, Analytics & Well-Architected",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-022",
        "sourceQuestionNumber": 22,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a physical location of the AWS global infrastructure?",
        "options": [
          "Amazon Lex",
          "AWS DataSync",
          "AWS Budgets",
          "AWS Region"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "An AWS Region is a physical geographic area made up of multiple Availability Zones.",
        "distractorNotes": [
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports."
        ],
        "keywords": [
          "physical location global infrastructure"
        ]
      },
      {
        "id": "clf-q-298",
        "sourceQuestionNumber": 298,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which architecture concept describes the ability to deploy resources on demand and release resources when they are no longer needed?",
        "options": [
          "Resilience",
          "Elasticity",
          "High availability",
          "Decoupled architecture"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Elasticity: add resources when needed and remove them when not.",
        "distractorNotes": [
          "Resilience: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "High availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Decoupled architecture: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "deploy on demand release when not needed"
        ]
      },
      {
        "id": "clf-q-352",
        "sourceQuestionNumber": 352,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is required to categorize and track AWS usage cost based on business categories. Which AWS service or feature should the organization use to meet these requirements?",
        "options": [
          "AWS Organizations",
          "Cost allocation tags",
          "AWS Cost and Usage Report",
          "AWS Security Hub"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Cost allocation tags label resources (e.g., Department, Project) so costs can be tracked by those categories.",
        "distractorNotes": [
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3.",
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format."
        ],
        "keywords": [
          "categorize and track cost business categories"
        ]
      },
      {
        "id": "clf-q-076",
        "sourceQuestionNumber": 76,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent advantages of the AWS Cloud? (Select TWO.)",
        "options": [
          "Trade pay-as-you-go variable charges for capital expenses",
          "Focus on managing hardware infrastructure",
          "High economies of scale",
          "Launch globally in minutes",
          "Overprovision to ensure capacity"
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Benefit from massive economies of scale. • Go global in minutes.",
        "distractorNotes": [
          "Trade pay-as-you-go variable charges for capital expenses: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Focus on managing hardware infrastructure: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Overprovision to ensure capacity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "advantages of AWS Cloud choose two"
        ]
      },
      {
        "id": "clf-q-080",
        "sourceQuestionNumber": 80,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering helps deliver highly available applications with fast failover for multi-Region and Multi-AZ architectures?",
        "options": [
          "AWS Global Accelerator",
          "AWS WAF",
          "AWS Budgets",
          "AWS Application Migration Service"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Global Accelerator routes traffic over the AWS network to the nearest healthy endpoint, with fast failover.",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "fast failover multi-Region",
          "Multi-AZ"
        ]
      },
      {
        "id": "clf-q-210",
        "sourceQuestionNumber": 210,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which abilities are benefits of the AWS Cloud? (Select TWO.)",
        "options": [
          "Reduce dependencies on network connectivity.",
          "Plan capacity in advance of deployments.",
          "Deploy globally in minutes.",
          "Take advantage of economies of scale.",
          "Trade pay-as-you-go variable charges for capital expenses."
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Deploy globally in minutes. • Benefit from economies of scale.",
        "distractorNotes": [
          "Reduce dependencies on network connectivity.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Plan capacity in advance of deployments.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Trade pay-as-you-go variable charges for capital expenses.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Cloud benefits choose two"
        ]
      },
      {
        "id": "clf-q-098",
        "sourceQuestionNumber": 98,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to grant users in one AWS account access to resources in another AWS account. The users do not currently have permission to access the resources. Which AWS service satisfies this criterion?",
        "options": [
          "IAM Access Analyzer",
          "IAM group",
          "IAM tag",
          "IAM role"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Create an IAM role in the other account; users assume it to get temporary access (cross-account access).",
        "distractorNotes": [
          "IAM Access Analyzer: Identifies S3 buckets, IAM roles, and keys shared outside an AWS account or zone of trust.",
          "IAM group: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM tag: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "access resources in another account"
        ]
      },
      {
        "id": "clf-q-028",
        "sourceQuestionNumber": 28,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering or resource provides answers to the most frequently asked security-related questions that AWS receives from its users?",
        "options": [
          "AWS Artifact",
          "Amazon Lightsail",
          "AWS Knowledge Center",
          "AWS Chatbot"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Knowledge Center (on AWS re:Post) has articles answering the questions customers ask most often.",
        "distractorNotes": [
          "AWS Artifact: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "AWS Chatbot: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "frequently asked questions security"
        ]
      },
      {
        "id": "clf-q-004",
        "sourceQuestionNumber": 4,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Under AWS IAM best practices, what is the recommended way to grant an Amazon EC2 instance permissions to write objects to an Amazon S3 bucket?",
        "options": [
          "Modify the S3 bucket policy so that any service can upload to it at any time.",
          "Have the EC2 instance assume a role to obtain the privileges to upload the file.",
          "Hard code an IAM user's secret key and access key directly in the application, and upload the file.",
          "Store the IAM user's secret key and access key in a text file on the EC2 instance, read the keys, then upload the file."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Attach an IAM role to the EC2 instance. It gets temporary credentials that rotate automatically, so no keys are stored.",
        "distractorNotes": [
          "Modify the S3 bucket policy so that any service can upload to it at any time.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Hard code an IAM user's secret key and access key directly in the application, and upload the file.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Store the IAM user's secret key and access key in a text file on the EC2 instance, read the keys, then upload the file.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "security best practice EC2 access to S3"
        ]
      },
      {
        "id": "clf-q-533",
        "sourceQuestionNumber": 533,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which option below actions are controlled with AWS Identity and Access Management (IAM)? (Select TWO.)",
        "options": [
          "Grant users access to AWS data centers.",
          "Provide intelligent threat detection and continuous monitoring.",
          "Provide firewall protection for applications from common web attacks.",
          "Protect the AWS environment using multi-factor authentication (MFA).",
          "Control access to AWS service APIs and to other specific resources."
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Correct answer: Protect the AWS environment using multi-factor authentication (MFA). and Control access to AWS service APIs and to other specific resources..",
        "distractorNotes": [
          "Grant users access to AWS data centers.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provide intelligent threat detection and continuous monitoring.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provide firewall protection for applications from common web attacks.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Protect the AWS environment using multi-factor authentication (MFA).",
          "Control access to AWS service APIs and to other specific resources."
        ]
      },
      {
        "id": "clf-q-559",
        "sourceQuestionNumber": 559,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm intends to set up a secure network connection from on premises to the AWS Cloud within 1 week. Which solution addresses these requirements?",
        "options": [
          "Edge location",
          "Amazon VPC",
          "AWS Direct Connect",
          "AWS Site-to-Site VPN"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Site-to-Site VPN: Encrypted IPsec tunnel over the public internet connecting on-premises networks to VPCs.",
        "distractorNotes": [
          "Edge location: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS."
        ],
        "keywords": [
          "AWS Site-to-Site VPN"
        ]
      },
      {
        "id": "clf-q-296",
        "sourceQuestionNumber": 296,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers a single location to track the progress of application migrations?",
        "options": [
          "AWS Service Catalog",
          "AWS Migration Hub",
          "AWS Transfer Family",
          "Elastic Load Balancing"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Migration Hub is one place to track the progress of migrations across AWS tools.",
        "distractorNotes": [
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "single location track migration progress"
        ]
      },
      {
        "id": "clf-q-011",
        "sourceQuestionNumber": 11,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which benefit represents an advantage that users experience when they move on-premises workloads to the AWS Cloud?",
        "options": [
          "Distribution of all operational controls to AWS",
          "Price discounts that are identical to discounts from hardware providers",
          "Elimination of expenses for running and maintaining data centers",
          "Elimination of operational expenses"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Stop spending money running and maintaining data centers. AWS owns the buildings, power, cooling and hardware.",
        "distractorNotes": [
          "Distribution of all operational controls to AWS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Price discounts that are identical to discounts from hardware providers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elimination of operational expenses: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "advantage move on-premises to AWS"
        ]
      },
      {
        "id": "clf-q-075",
        "sourceQuestionNumber": 75,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to manage its AWS Cloud resources through a web interface. Which AWS service best addresses this need?",
        "options": [
          "AWS CLI",
          "AWS Management Console",
          "AWS Cloud9",
          "AWS SDK"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The AWS Management Console is the web-based interface for AWS.",
        "distractorNotes": [
          "AWS CLI: Unified terminal command-line tool for automating and scripting AWS API operations.",
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS SDK: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "web interface"
        ]
      },
      {
        "id": "clf-q-381",
        "sourceQuestionNumber": 381,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is looking to discover, prepare, move, and integrate data from multiple sources for data analytics and machine learning. Which AWS serverless data integration service should the architecture group use to meet these requirements?",
        "options": [
          "Amazon EMR",
          "AWS Data Exchange",
          "AWS Glue",
          "AWS CodeDeploy"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Glue is a serverless data integration (ETL) service.",
        "distractorNotes": [
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "AWS Data Exchange: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda."
        ],
        "keywords": [
          "discover",
          "prepare",
          "move",
          "integrate data serverless"
        ]
      },
      {
        "id": "clf-q-353",
        "sourceQuestionNumber": 353,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to migrate data between AWS storage services?",
        "options": [
          "Amazon S3",
          "AWS Lake Formation",
          "AWS CodeBuild",
          "AWS DataSync"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS DataSync moves data between AWS storage services (S3, EFS, FSx) and from on premises.",
        "distractorNotes": [
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "AWS Lake Formation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts."
        ],
        "keywords": [
          "migrate data between AWS storage services"
        ]
      },
      {
        "id": "clf-q-131",
        "sourceQuestionNumber": 131,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A cloud architecture group intends to migrate its on-premises workloads to the AWS Cloud. The architecture group wants to separate workloads for chargeback to different departments. Which AWS services or features fits this workload? (Select TWO.)",
        "options": [
          "Placement groups",
          "Consolidated billing",
          "AWS Config",
          "Multiple AWS accounts",
          "Edge locations"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "Multiple AWS accounts separate each department's workloads and costs. • Consolidated billing gives one bill while showing each account's costs.",
        "distractorNotes": [
          "Placement groups: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "Edge locations: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "separate workloads chargeback by department choose two"
        ]
      },
      {
        "id": "clf-q-473",
        "sourceQuestionNumber": 473,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "A consumer retail organization is building a new mobile app. The organization is evaluating whether to build the app at an existing on-premises facility or on AWS. Which of the following are benefits of building this app in the AWS Cloud? (Select TWO.)",
        "options": [
          "Flexibility to scale up in minutes as the application becomes popular",
          "Ability to pick the specific data centers that will host the application servers",
          "Increased speed for trying out new projects",
          "Complete control over the physical security of the infrastructure",
          "A large, upfront capital expense and low pay-as-you-go variable charges"
        ],
        "correctIndices": [
          0,
          2
        ],
        "explanation": "Increased speed to try new projects (agility). • Scale up in minutes as the app grows (elasticity).",
        "distractorNotes": [
          "Ability to pick the specific data centers that will host the application servers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Complete control over the physical security of the infrastructure: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A large, upfront capital expense and low pay-as-you-go variable charges: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "benefits of building in AWS choose two"
        ]
      },
      {
        "id": "clf-q-461",
        "sourceQuestionNumber": 461,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which benefit of the AWS Cloud helps companies achieve lower usage costs because of the aggregate usage of all AWS users?",
        "options": [
          "No need to guess capacity",
          "Economies of scale",
          "Increased speed and agility",
          "Ability to go global in minutes"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Economies of scale: AWS's combined usage across many customers lowers pay-as-you-go prices.",
        "distractorNotes": [
          "No need to guess capacity: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Increased speed and agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Ability to go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "lower costs aggregate usage of all users"
        ]
      },
      {
        "id": "clf-q-191",
        "sourceQuestionNumber": 191,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has a fleet of cargo ships. The cargo ships have sensors that collect data at sea, where there is intermittent or no internet connectivity. The architecture group has to collect, format, and process the data at sea and move the data to AWS later. Which AWS service should the architecture group use to meet these requirements?",
        "options": [
          "AWS Storage Gateway",
          "AWS Cost Anomaly Detection",
          "AWS Snowball Edge",
          "AWS IoT Core"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Snowball Edge has built-in storage and compute to process data offline, then is shipped to AWS.",
        "distractorNotes": [
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "AWS IoT Core: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "ships at sea no internet process data move later"
        ]
      },
      {
        "id": "clf-q-226",
        "sourceQuestionNumber": 226,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "A digital media business is hosting an application within the AWS Cloud. The business plans to verify that underlying AWS services and general AWS infrastructure are operating normally. Which combination of AWS services can the business use to gather the required information? (Select TWO.)",
        "options": [
          "Amazon WorkSpaces",
          "Amazon Connect",
          "AWS Service Health Dashboard",
          "AWS Personal Health Dashboard",
          "AWS Systems Manager"
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Service Health Dashboard: public status of all AWS services. • Personal Health Dashboard: events affecting your own resources.",
        "distractorNotes": [
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks."
        ],
        "keywords": [
          "AWS services operating normally choose two"
        ]
      },
      {
        "id": "clf-q-578",
        "sourceQuestionNumber": 578,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which tasks are responsibilities of the customer, under the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Apply OS/security patches to the Amazon RDS OS software layer.",
          "Secure Availability Zones.",
          "Secure the virtualization layer.",
          "Enforce encryption for data and maintain data integrity.",
          "Manage and maintain identity and access management controls."
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
        "distractorNotes": [
          "Apply OS/security patches to the Amazon RDS OS software layer.: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "Secure Availability Zones.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Secure the virtualization layer.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Enforce encryption for data and maintain data integrity.",
          "AWS Identity and Access Management (IAM)"
        ]
      },
      {
        "id": "clf-q-108",
        "sourceQuestionNumber": 108,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A user aims to allow applications running on an Amazon EC2 instance to make calls to other AWS services. The access granted must be secure. Which AWS service or feature should be used?",
        "options": [
          "IAM user SSH keys",
          "IAM roles",
          "Security groups",
          "AWS Firewall Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "IAM roles give EC2 temporary credentials, with no stored keys.",
        "distractorNotes": [
          "IAM user SSH keys: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules.",
          "AWS Firewall Manager: Centrally configures and enforces WAF, Shield, and security group policies across Organizations."
        ],
        "keywords": [
          "EC2 apps call other AWS services securely"
        ]
      },
      {
        "id": "clf-q-151",
        "sourceQuestionNumber": 151,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is moving an existing on-premises facility to the AWS Cloud. The architecture group must migrate 50 petabytes of file storage data to AWS with the least possible operational overhead. Which AWS service or resource should the architecture group use to meet these requirements?",
        "options": [
          "AWS Data Exchange",
          "AWS Snowball Edge",
          "AWS Snowmobile",
          "AWS Database Migration Service (AWS DMS)"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Snowmobile was a truck that could move up to 100 PB. It was the answer for very large (10 PB+) offline transfers.",
        "distractorNotes": [
          "AWS Data Exchange: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Snowball Edge: Ruggedized physical data transport and local edge-compute appliance for disconnected sites.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime."
        ],
        "keywords": [
          "50 petabytes least operational overhead"
        ]
      },
      {
        "id": "clf-q-165",
        "sourceQuestionNumber": 165,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is looking to identify Amazon S3 buckets that are shared with another AWS account. Which AWS service or feature best satisfies these criteria?",
        "options": [
          "Amazon CloudWatch",
          "AWS Lake Formation",
          "IAM Access Analyzer",
          "IAM credential report"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "IAM Access Analyzer finds resources shared with other accounts.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Lake Formation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM credential report: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "S3 buckets shared with another account"
        ]
      },
      {
        "id": "clf-q-426",
        "sourceQuestionNumber": 426,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business uses Amazon WorkSpaces. Which task is the responsibility of AWS, under the AWS Shared Responsibility Model?",
        "options": [
          "Ensure the environmental safety and security of the AWS infrastructure that hosts WorkSpaces.",
          "Administer security for WorkSpaces user accounts through AWS Identity and Access Management (IAM).",
          "Configure AWS CloudTrail to log API calls and user activity.",
          "Set up multi-factor authentication (MFA) for each WorkSpaces user account."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS secures the physical infrastructure (environment, facilities) that hosts WorkSpaces.",
        "distractorNotes": [
          "Administer security for WorkSpaces user accounts through AWS Identity and Access Management (IAM).: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Configure AWS CloudTrail to log API calls and user activity.: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "Set up multi-factor authentication (MFA) for each WorkSpaces user account.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "WorkSpaces AWS responsibility"
        ]
      },
      {
        "id": "clf-q-492",
        "sourceQuestionNumber": 492,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is requesting Payment Card Industry (PCI) reports that validate the operating effectiveness of AWS security controls. How should the organization obtain these reports?",
        "options": [
          "Download reports from AWS Security Hub.",
          "Contact AWS Support.",
          "Contact an AWS technical account manager (TAM).",
          "Download reports from AWS Artifact."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Artifact provides AWS compliance reports such as PCI, SOC and ISO on demand.",
        "distractorNotes": [
          "Download reports from AWS Security Hub.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Contact AWS Support.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Contact an AWS technical account manager (TAM).: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "PCI reports AWS security controls"
        ]
      },
      {
        "id": "clf-q-092",
        "sourceQuestionNumber": 92,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which tool should a developer use to integrate AWS service features directly into an application?",
        "options": [
          "AWS Application Migration Service",
          "AWS Software Development Kit",
          "Amazon EMR",
          "AWS Batch"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS SDKs let developers call AWS services from their code (Python, Java, JavaScript, etc.).",
        "distractorNotes": [
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs."
        ],
        "keywords": [
          "integrate AWS into an application"
        ]
      },
      {
        "id": "clf-q-006",
        "sourceQuestionNumber": 6,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a perspective that includes foundational capabilities of the AWS Cloud Adoption Framework (AWS CAF)?",
        "options": [
          "Sustainability",
          "Governance",
          "Reliability",
          "Performance efficiency"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The AWS CAF has 6 perspectives: Business, People, Governance, Platform, Security, Operations. Governance is one of them.",
        "distractorNotes": [
          "Sustainability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF perspective foundational capabilities"
        ]
      },
      {
        "id": "clf-q-312",
        "sourceQuestionNumber": 312,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which option below AWS services are serverless? (Select TWO.)",
        "options": [
          "AWS Lambda",
          "AWS Fargate",
          "Amazon Neptune",
          "AWS Outposts",
          "Amazon Elastic Kubernetes Service (Amazon EKS)"
        ],
        "correctIndices": [
          0,
          1
        ],
        "explanation": "AWS Fargate: serverless containers. • AWS Lambda: serverless functions.",
        "distractorNotes": [
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS."
        ],
        "keywords": [
          "serverless choose two"
        ]
      },
      {
        "id": "clf-q-434",
        "sourceQuestionNumber": 434,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is AWS responsible for under the AWS shared responsibility model?",
        "options": [
          "Network and firewall configuration",
          "Hardware and infrastructure",
          "Management of user permissions",
          "Client-side data encryption"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS is responsible for hardware and infrastructure.",
        "distractorNotes": [
          "Network and firewall configuration: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Management of user permissions: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Client-side data encryption: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-171",
        "sourceQuestionNumber": 171,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service should users use to learn about AWS service availability and operations?",
        "options": [
          "AWS Transfer Family",
          "AWS Health Dashboard",
          "AWS Fargate",
          "AWS Service Catalog"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The AWS Health Dashboard shows the status of AWS services and events that affect your account.",
        "distractorNotes": [
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service."
        ],
        "keywords": [
          "service availability and operations"
        ]
      },
      {
        "id": "clf-q-415",
        "sourceQuestionNumber": 415,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to use a serverless compute service for an application. Which AWS service fulfills this requirement?",
        "options": [
          "Amazon Aurora",
          "AWS Lambda",
          "AWS CloudFormation",
          "Amazon QuickSight"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Lambda runs code without servers; you pay only when it runs.",
        "distractorNotes": [
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights."
        ],
        "keywords": [
          "serverless compute"
        ]
      },
      {
        "id": "clf-q-313",
        "sourceQuestionNumber": 313,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "When a user is looking to utilize their existing per-socket, per-core, or per-virtual machine software licenses for a Microsoft Windows server running on AWS, which Amazon EC2 instance type is required?",
        "options": [
          "Spot Instances",
          "Dedicated Instances",
          "Reserved Instances",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Dedicated Hosts give you a physical server with visible sockets and cores, so you can bring your own licenses (BYOL).",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "existing per-socket",
          "per-core licenses"
        ]
      },
      {
        "id": "clf-q-629",
        "sourceQuestionNumber": 629,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Well-Architected Framework concept represents a system's ability to remain functional when the system encounters operational problems?",
        "options": [
          "Consistency",
          "Elasticity",
          "Latency",
          "Durability"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Durability.",
        "distractorNotes": [
          "Consistency: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elasticity: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Latency: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Durability"
        ]
      },
      {
        "id": "clf-q-433",
        "sourceQuestionNumber": 433,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent AWS best practice recommendations for the use of AWS Identity and Access Management (IAM)? (Select TWO.)",
        "options": [
          "Utilize access keys and secret access keys on Amazon EC2.",
          "Configure multi-factor authentication (MFA).",
          "Utilize the AWS account root user for daily access.",
          "Provision a shared set of access keys for system administrators.",
          "Rotate credentials on a regular basis."
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Rotate credentials regularly. • Turn on MFA.",
        "distractorNotes": [
          "Utilize access keys and secret access keys on Amazon EC2.: Virtual compute servers on AWS where you manage the OS and software.",
          "Utilize the AWS account root user for daily access.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision a shared set of access keys for system administrators.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "IAM best practices choose two"
        ]
      },
      {
        "id": "clf-q-186",
        "sourceQuestionNumber": 186,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business that uses AWS must transfer 2 TB of data. Which type of transfer of that data would result in no cost for the company?",
        "options": [
          "Data transfer between Availability Zones",
          "Data transfer between AWS Regions",
          "Inbound data transfer from the internet",
          "Outbound data transfer to the internet"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Data transfer IN from the internet to AWS is free.",
        "distractorNotes": [
          "Data transfer between Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Data transfer between AWS Regions: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Outbound data transfer to the internet: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "transfer 2 TB no cost"
        ]
      },
      {
        "id": "clf-q-592",
        "sourceQuestionNumber": 592,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS tool or capability provides a visualization of historical AWS spending patterns and projections of future AWS costs?",
        "options": [
          "Cost Explorer",
          "Amazon Cloud Watch",
          "AWS CloudFormation",
          "AWS Cost and Usage Report"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
        "distractorNotes": [
          "Amazon Cloud Watch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3."
        ],
        "keywords": [
          "AWS Cost Explorer"
        ]
      },
      {
        "id": "clf-q-145",
        "sourceQuestionNumber": 145,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which cloud transformation journey phase of the AWS Cloud Adoption Framework (AWS CAF) focuses on demonstrating how the cloud helps accelerate business outcomes?",
        "options": [
          "Launch",
          "Align",
          "Envision",
          "Scale"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Envision phase: identify opportunities and show how the cloud speeds up business outcomes.",
        "distractorNotes": [
          "Launch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Align: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scale: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF phase show how cloud accelerates business outcomes"
        ]
      },
      {
        "id": "clf-q-181",
        "sourceQuestionNumber": 181,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or features enable users to connect on-premises networks to a VPC? (Select TWO.)",
        "options": [
          "VPC peering",
          "Elastic Load Balancing",
          "AWS Application Discovery Service",
          "AWS Direct Connect",
          "AWS VPN"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "AWS VPN: encrypted tunnel over the internet. • AWS Direct Connect: dedicated private connection.",
        "distractorNotes": [
          "VPC peering: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration."
        ],
        "keywords": [
          "connect on-premises to a VPC choose two"
        ]
      },
      {
        "id": "clf-q-305",
        "sourceQuestionNumber": 305,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which guideline is a well-architected design principle for building cloud applications?",
        "options": [
          "Use tightly coupled components.",
          "Keep static data closer to compute resources.",
          "Provision resources for peak capacity.",
          "Design for automated recovery from failure."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Automatically recover from failure (Reliability pillar).",
        "distractorNotes": [
          "Use tightly coupled components.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Keep static data closer to compute resources.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision resources for peak capacity.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "well-architected design principle"
        ]
      },
      {
        "id": "clf-q-010",
        "sourceQuestionNumber": 10,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent benefits of using AWS Trusted Advisor? (Select TWO.)",
        "options": [
          "Creating and rotating encryption keys",
          "Implementing enforced tagging across AWS resources",
          "Providing high-performance container orchestration",
          "Improving security by proactively monitoring the AWS environment",
          "Detecting underutilized resources to save costs"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Trusted Advisor checks your account against best practices: cost optimization, performance, security, fault tolerance and service limits (AWS later added an operational excellence category). • It finds underused resources (save cost) and security risks such as open ports or no MFA on root.",
        "distractorNotes": [
          "Creating and rotating encryption keys: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Implementing enforced tagging across AWS resources: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Providing high-performance container orchestration: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Trusted Advisor benefits choose two"
        ]
      },
      {
        "id": "clf-q-173",
        "sourceQuestionNumber": 173,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "What is the customer ALWAYS responsible for managing, based on the AWS Shared Responsibility Model?",
        "options": [
          "Networking",
          "Customer data",
          "Encryption keys",
          "Software licenses"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Customer data is always the customer's responsibility, for every service type.",
        "distractorNotes": [
          "Networking: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Encryption keys: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Software licenses: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer ALWAYS responsible"
        ]
      },
      {
        "id": "clf-q-007",
        "sourceQuestionNumber": 7,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is running and managing its own Docker environment on Amazon EC2 instances. The development team wants an alternative to help manage cluster size, scheduling, and environment maintenance. Which AWS service fits these workload requirements?",
        "options": [
          "AWS Fargate",
          "Amazon Inspector",
          "AWS Lambda",
          "AWS Config"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Fargate is serverless compute for containers (with ECS or EKS). No servers or clusters to manage.",
        "distractorNotes": [
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time."
        ],
        "keywords": [
          "Docker on EC2 manage cluster size",
          "scheduling",
          "maintenance"
        ]
      },
      {
        "id": "clf-q-021",
        "sourceQuestionNumber": 21,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a user to establish a dedicated network connection between a company's existing on-premises facility and the AWS Cloud?",
        "options": [
          "AWS Resource Explorer",
          "AWS Direct Connect",
          "VPC peering",
          "AWS VPN"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Direct Connect is a dedicated, private physical connection between your data center and AWS (does not use the public internet).",
        "distractorNotes": [
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "VPC peering: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "dedicated network connection on-premises to AWS"
        ]
      },
      {
        "id": "clf-q-399",
        "sourceQuestionNumber": 399,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent ways to improve security on AWS? (Select TWO.)",
        "options": [
          "Running application code with AWS Cloud",
          "Using AWS Trusted Advisor security checks",
          "Enabling multi-factor authentication (MFA) with Amazon Cognito",
          "AWS Fargate",
          "Granting the broadest permissions to all IAM roles"
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "Enable MFA for app users with Amazon Cognito. • Use Trusted Advisor security checks to find risks.",
        "distractorNotes": [
          "Running application code with AWS Cloud: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "Granting the broadest permissions to all IAM roles: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "improve security choose two"
        ]
      },
      {
        "id": "clf-q-429",
        "sourceQuestionNumber": 429,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which combination of AWS services can be used to move a commercial relational database to an Amazon-managed open-source database? (Select TWO.)",
        "options": [
          "AWS Systems Manager",
          "AWS Schema Conversion Tool",
          "AWS Config",
          "AWS software development kits (SDKs)",
          "AWS Database Migration Service (AWS DMS)"
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "AWS Schema Conversion Tool (SCT) converts the database schema (e.g., Oracle to PostgreSQL). • AWS DMS moves the data.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "AWS software development kits (SDKs): Language-specific software libraries enabling applications to call AWS service APIs directly."
        ],
        "keywords": [
          "commercial database to open-source choose two"
        ]
      },
      {
        "id": "clf-q-026",
        "sourceQuestionNumber": 26,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has an AWS account. The business plans to audit its password and access key rotation details for compliance purposes. Which AWS service or tool satisfies this criterion?",
        "options": [
          "IAM Access Analyzer",
          "IAM credential report",
          "AWS Artifact",
          "Amazon EC2"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The IAM credential report is a CSV listing every IAM user and the status of their passwords, access keys (last rotated/used) and MFA.",
        "distractorNotes": [
          "IAM Access Analyzer: Identifies S3 buckets, IAM roles, and keys shared outside an AWS account or zone of trust.",
          "AWS Artifact: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports.",
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "audit password and access key rotation"
        ]
      },
      {
        "id": "clf-q-090",
        "sourceQuestionNumber": 90,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a hybrid cloud storage service that provides on-premises users access to virtually unlimited cloud storage?",
        "options": [
          "AWS Storage Gateway",
          "Amazon S3 Glacier",
          "AWS Application Discovery Service",
          "AWS Cost Anomaly Detection"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Storage Gateway connects on-premises apps to virtually unlimited AWS storage.",
        "distractorNotes": [
          "Amazon S3 Glacier: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes."
        ],
        "keywords": [
          "hybrid storage on-premises access unlimited cloud storage"
        ]
      },
      {
        "id": "clf-q-047",
        "sourceQuestionNumber": 47,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to migrate its on-premises relational databases to the AWS Cloud. The development team wants to use infrastructure as close to its current geographical location as possible. Which AWS service or resource should the development team use to select its Amazon RDS deployment area?",
        "options": [
          "AWS CloudFormation",
          "AWS Direct Connect",
          "AWS Wavelength",
          "AWS Regions"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Choose the AWS Region closest to you to reduce latency and meet data location needs.",
        "distractorNotes": [
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks."
        ],
        "keywords": [
          "close to geographic location RDS deployment area"
        ]
      },
      {
        "id": "clf-q-106",
        "sourceQuestionNumber": 106,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A developer has been hired by a large company and needs AWS credentials. Which are security best practices that should be followed? (Select TWO.)",
        "options": [
          "Add the developer to the administrator's group in AWS IAM.",
          "Share the AWS account root user credentials with the developer.",
          "Configure a password policy that ensures the developer's password cannot be changed.",
          "Grant the developer access to only the AWS resources needed to perform the job.",
          "Ensure the account password policy requires a minimum length."
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Grant only the access needed (least privilege). • Require a minimum password length (password policy).",
        "distractorNotes": [
          "Add the developer to the administrator's group in AWS IAM.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Share the AWS account root user credentials with the developer.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configure a password policy that ensures the developer's password cannot be changed.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "new developer credentials best practices choose two"
        ]
      },
      {
        "id": "clf-q-037",
        "sourceQuestionNumber": 37,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud practitioner is required to obtain AWS compliance reports before migrating an environment to the AWS Cloud. How can these reports be generated?",
        "options": [
          "Generate the reports with Amazon Macie.",
          "Contact the AWS Compliance team.",
          "Download the reports from AWS Artifact.",
          "Open a case with AWS Support."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Artifact is a free, self-service portal to download AWS compliance reports (SOC, PCI, ISO) and agreements.",
        "distractorNotes": [
          "Generate the reports with Amazon Macie.: ML-powered data security service that discovers PII and sensitive data stored in S3.",
          "Contact the AWS Compliance team.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Open a case with AWS Support.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS compliance reports"
        ]
      },
      {
        "id": "clf-q-323",
        "sourceQuestionNumber": 323,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which benefit of cloud computing gives a company the ability to deploy applications to users all over the world through a network of AWS Regions, Availability Zones, and edge locations?",
        "options": [
          "Agility",
          "High availability",
          "Economy of scale",
          "Global reach"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Global reach: deploy apps around the world in minutes.",
        "distractorNotes": [
          "Agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "High availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Economy of scale: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "deploy to users worldwide Regions",
          "AZs",
          "edge locations"
        ]
      },
      {
        "id": "clf-q-107",
        "sourceQuestionNumber": 107,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team has multiple AWS accounts that include compute workloads that cannot be interrupted. The development team intends to obtain billing discounts that are based on the development team's use of AWS services. Which AWS feature or purchasing option fits this workload?",
        "options": [
          "Consolidated billing",
          "Pay-as-you-go pricing",
          "Spot Instances",
          "Resource tagging"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Consolidated billing combines usage across accounts to reach volume discounts.",
        "distractorNotes": [
          "Pay-as-you-go pricing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Resource tagging: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "multiple accounts billing discounts cannot be interrupted"
        ]
      },
      {
        "id": "clf-q-012",
        "sourceQuestionNumber": 12,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to manage deployed IT services and govern its infrastructure as code (IaC) templates. Which AWS service best addresses this need?",
        "options": [
          "Amazon Transcribe",
          "AWS CloudTrail",
          "AWS Systems Manager",
          "AWS Service Catalog"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Service Catalog lets admins publish approved products (built from CloudFormation templates) that users can launch on their own.",
        "distractorNotes": [
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks."
        ],
        "keywords": [
          "manage IT services govern IaC templates"
        ]
      },
      {
        "id": "clf-q-017",
        "sourceQuestionNumber": 17,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A developer is looking to deploy an application quickly on AWS without manually creating the required resources. Which AWS service fits this workload?",
        "options": [
          "AWS DataSync",
          "Amazon FSx",
          "AWS Elastic Beanstalk",
          "Amazon EC2"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Elastic Beanstalk: upload your code and it automatically creates EC2, load balancing, Auto Scaling and monitoring.",
        "distractorNotes": [
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "deploy quickly no manual resource creation"
        ]
      },
      {
        "id": "clf-q-343",
        "sourceQuestionNumber": 343,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator wants a report that lists the status of multi-factor authentication (MFA) devices that all users in the operator's AWS account use. Which AWS feature or service fulfills this requirement?",
        "options": [
          "Detailed Billing Reports -",
          "AWS Cost Explorer reports",
          "IAM credential reports",
          "AWS Cost and Usage Reports"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "The IAM credential report shows the MFA status of every IAM user.",
        "distractorNotes": [
          "Detailed Billing Reports -: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cost Explorer reports: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
          "AWS Cost and Usage Reports: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "MFA device status for all users"
        ]
      },
      {
        "id": "clf-q-484",
        "sourceQuestionNumber": 484,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS solution gives companies the ability to use protocols such as NFS to store and retrieve objects in Amazon S3?",
        "options": [
          "AWS Storage Gateway volume gateway",
          "AWS Auto Scaling",
          "AWS Trusted Advisor",
          "AWS Storage Gateway file gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Storage Gateway File Gateway (S3 File Gateway) gives NFS/SMB file shares backed by S3.",
        "distractorNotes": [
          "AWS Storage Gateway volume gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "AWS Auto Scaling: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "NFS store objects in S3"
        ]
      },
      {
        "id": "clf-q-666",
        "sourceQuestionNumber": 666,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to connect its supported AWS services and VPCs. The business does not want to expose its internal traffic to the public internet. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon Connect",
          "AWS Internet Gateway",
          "Amazon AppStream 2.0",
          "AWS PrivateLink"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS Internet Gateway: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser."
        ],
        "keywords": [
          "AWS PrivateLink"
        ]
      },
      {
        "id": "clf-q-016",
        "sourceQuestionNumber": 16,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-learning platform is required to run an application for 2 months each year. The application will be deployed on Amazon EC2 instances. Any application downtime during those 2 months must be avoided. Which EC2 purchasing option addresses these requirements most cost-effectively?",
        "options": [
          "Reserved Instances",
          "Spot Instances",
          "On-Demand Instances",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "On-Demand Instances: no commitment and no interruption. Best for short or occasional workloads.",
        "distractorNotes": [
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "2 months each year no downtime cost-effective"
        ]
      },
      {
        "id": "clf-q-349",
        "sourceQuestionNumber": 349,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS utility gives users the ability to connect with AWS and deploy resources programmatically?",
        "options": [
          "AWS SDKs",
          "Amazon SageMaker",
          "Amazon QuickSight",
          "AWS PrivateLink"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS SDKs let you connect to AWS and create resources from code.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet."
        ],
        "keywords": [
          "deploy resources programmatically"
        ]
      },
      {
        "id": "clf-q-105",
        "sourceQuestionNumber": 105,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which tasks are the customer's responsibility, based on the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Configure IAM credentials.",
          "Establish the global infrastructure.",
          "Secure edge locations.",
          "Perform client-side data encryption.",
          "Apply OS/security patches to Amazon RDS DB instances."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Client-side encryption of data (customer's job). • Configuring IAM credentials (customer's job).",
        "distractorNotes": [
          "Establish the global infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Secure edge locations.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Apply OS/security patches to Amazon RDS DB instances.: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "customer's responsibility choose two"
        ]
      },
      {
        "id": "clf-q-138",
        "sourceQuestionNumber": 138,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to run its workload on Amazon EC2 instances for more than 1 year. This workload will run continuously. Which option offers a discounted hourly rate compared to the hourly rate of On-Demand Instances?",
        "options": [
          "AWS Graviton processor",
          "Amazon EC2 Auto Scaling instances",
          "Dedicated Hosts",
          "EC2 Instance Savings Plans"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "EC2 Instance Savings Plans give up to 72% off for a 1- or 3-year commitment.",
        "distractorNotes": [
          "AWS Graviton processor: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon EC2 Auto Scaling instances: Virtual compute servers on AWS where you manage the OS and software.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "more than 1 year continuous discount vs On-Demand"
        ]
      },
      {
        "id": "clf-q-236",
        "sourceQuestionNumber": 236,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS Support tier includes access to a dedicated Billing and Account Concierge?",
        "options": [
          "Developer Support",
          "Business Support",
          "Enterprise Support",
          "Basic Support"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Enterprise Support includes the Concierge Support Team for billing and account help.",
        "distractorNotes": [
          "Developer Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Business Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Basic Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "support concierge"
        ]
      },
      {
        "id": "clf-q-339",
        "sourceQuestionNumber": 339,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm intends to use AWS Managed Services (AMS) for operational support and wants to understand the scope of AMS. Which AMS feature best satisfies these criteria?",
        "options": [
          "Customer application development",
          "DevSecOps pipeline configuration",
          "Application log monitoring",
          "Landing zone and network management"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AMS operates your AWS infrastructure, including landing zone and network management, patching, backup and monitoring.",
        "distractorNotes": [
          "Customer application development: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "DevSecOps pipeline configuration: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Application log monitoring: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Managed Services (AMS) scope"
        ]
      }
    ]
  },
  {
    "id": "mock-05",
    "number": 5,
    "title": "Mock Test 05",
    "subtitle": "CLF-C02 Full Simulation — Enterprise Governance, Hybrid & Migration 6Rs",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-033",
        "sourceQuestionNumber": 33,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator runs thousands of simultaneous simulations using AWS Batch. Each simulation is stateless, is fault tolerant, and runs for up to 3 hours. Which pricing model enables the operator to optimize costs and meet these requirements?",
        "options": [
          "Spot Instances",
          "Dedicated Instances",
          "On-Demand Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Spot Instances: up to 90% off, can be interrupted. Ideal for fault-tolerant, stateless batch jobs.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "AWS Batch stateless fault tolerant optimize cost"
        ]
      },
      {
        "id": "clf-q-093",
        "sourceQuestionNumber": 93,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a recommended design principle of the AWS Well-Architected Framework?",
        "options": [
          "Learn to improve from operational failures.",
          "Use monolithic application design for centralization.",
          "Invest the time to configure infrastructure manually.",
          "Reduce downtime by making infrastructure changes infrequently and in large increments."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Learning from operational failures is an Operational Excellence design principle. AWS's current wording is \"Learn from all operational events and metrics\".",
        "distractorNotes": [
          "Use monolithic application design for centralization.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Invest the time to configure infrastructure manually.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reduce downtime by making infrastructure changes infrequently and in large increments.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Well-Architected design principle"
        ]
      },
      {
        "id": "clf-q-561",
        "sourceQuestionNumber": 561,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which tasks are the responsibility of AWS based on the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Secure the access of physical AWS facilities.",
          "Configure AWS Identity and Access Management (IAM).",
          "Configure security groups on EC2 compute instances.",
          "Apply OS/security patches to applications that run on EC2 compute instances.",
          "Perform infrastructure patching and maintenance."
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "Correct answer: Secure the access of physical AWS facilities. and Perform infrastructure patching and maintenance..",
        "distractorNotes": [
          "Configure AWS Identity and Access Management (IAM).: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Configure security groups on EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Apply OS/security patches to applications that run on EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Secure the access of physical AWS facilities.",
          "Perform infrastructure patching and maintenance."
        ]
      },
      {
        "id": "clf-q-620",
        "sourceQuestionNumber": 620,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which benefits does a company gain when the company moves from on-premises IT architecture to the AWS Cloud? (Select TWO.)",
        "options": [
          "Elimination of the need for trained IT staff",
          "Elimination of the need for disaster recovery planning",
          "Reduced or eliminated tasks for hardware troubleshooting, capacity planning, and procurement",
          "Automatic security configuration of all applications that are migrated to the cloud",
          "Faster deployment of new features and applications"
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "Correct answer: Reduced or eliminated tasks for hardware troubleshooting, capacity planning, and procurement and Faster deployment of new features and applications.",
        "distractorNotes": [
          "Elimination of the need for trained IT staff: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elimination of the need for disaster recovery planning: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Automatic security configuration of all applications that are migrated to the cloud: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Reduced or eliminated tasks for hardware troubleshooting, capacity planning, and procurement",
          "Faster deployment of new features and applications"
        ]
      },
      {
        "id": "clf-q-341",
        "sourceQuestionNumber": 341,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is in the process of finding correct Amazon EC2 instance types and sizes to meet its performance and capacity requirements. The architecture group is looking to find the lowest possible cost. Which option accurately characterizes the architecture group's actions?",
        "options": [
          "Instance scheduling",
          "Auto Scaling",
          "Storage tiering",
          "Rightsizing"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Rightsizing = matching instance type and size to actual needs at the lowest cost.",
        "distractorNotes": [
          "Instance scheduling: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Auto Scaling: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Storage tiering: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "correct instance types and sizes lowest cost"
        ]
      },
      {
        "id": "clf-q-025",
        "sourceQuestionNumber": 25,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is running a monolithic on-premises application that does not scale and is difficult to maintain. The company has a plan to migrate the application to AWS and divide the application into microservices. Which best practice of the AWS Well-Architected Framework is the company following with this plan?",
        "options": [
          "Implement loosely coupled dependencies.",
          "Distribute application deployments across multiple geographic locations.",
          "Utilize automation to deploy changes.",
          "Integrate functional testing as part of AWS deployment."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Microservices = loosely coupled components, so one part can change or fail without breaking the others.",
        "distractorNotes": [
          "Distribute application deployments across multiple geographic locations.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize automation to deploy changes.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Integrate functional testing as part of AWS deployment.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "monolith split into microservices"
        ]
      },
      {
        "id": "clf-q-260",
        "sourceQuestionNumber": 260,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering could an administrator use to provide desktop environments for several employees?",
        "options": [
          "AWS WorkSpaces",
          "AWS Fargate",
          "AWS Budgets",
          "Amazon DocumentDB"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon WorkSpaces provides managed virtual desktops (Windows or Linux).",
        "distractorNotes": [
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "Amazon DocumentDB: Managed document database service with MongoDB compatibility."
        ],
        "keywords": [
          "desktop environments for employees"
        ]
      },
      {
        "id": "clf-q-599",
        "sourceQuestionNumber": 599,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a customer responsibility based on the AWS Shared Responsibility Model?",
        "options": [
          "Apply security patches for Amazon S3 infrastructure devices.",
          "Install OS software layer updates on Lambda@Edge.",
          "Implement multi-factor authentication (MFA) for IAM user accounts.",
          "Ensure physical security for security for AWS datacenters."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Implement multi-factor authentication (MFA) for IAM user accounts..",
        "distractorNotes": [
          "Apply security patches for Amazon S3 infrastructure devices.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Install OS software layer updates on Lambda@Edge.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Ensure physical security for security for AWS datacenters.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Implement multi-factor authentication (MFA) for IAM user accounts."
        ]
      },
      {
        "id": "clf-q-309",
        "sourceQuestionNumber": 309,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which design principles should a company apply to AWS Cloud workloads to maximize sustainability and minimize environmental impact? (Select TWO.)",
        "options": [
          "Minimize usage of managed services.",
          "Reduce the need for users to reinstall applications.",
          "Minimize utilization of EC2 compute instances.",
          "Maximize utilization of EC2 compute instances.",
          "Force frequent application reinstallations by users."
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "Maximize utilization of resources (fewer, busier instances waste less energy). • Reduce the need for users to reinstall or upgrade, lowering downstream impact.",
        "distractorNotes": [
          "Minimize usage of managed services.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Minimize utilization of EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Force frequent application reinstallations by users.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "sustainability choose two"
        ]
      },
      {
        "id": "clf-q-365",
        "sourceQuestionNumber": 365,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which option below can be components of a VPC on AWS? (Select TWO.)",
        "options": [
          "AWS Config",
          "Internet gateway",
          "AWS Storage Gateway",
          "Subnet",
          "Amazon Lightsail"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "An internet gateway is attached to a VPC. • Subnets are ranges of IP addresses inside a VPC.",
        "distractorNotes": [
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads."
        ],
        "keywords": [
          "components of a VPC choose two"
        ]
      },
      {
        "id": "clf-q-635",
        "sourceQuestionNumber": 635,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has to run an application on Amazon EC2 instances without interruption. Which EC2 instance purchasing option satisfies this criterion at the lowest possible cost?",
        "options": [
          "On-Demand Instances",
          "Convertible Reserved Instances",
          "Spot Instances",
          "Standard Reserved Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
        "distractorNotes": [
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice."
        ],
        "keywords": [
          "Reserved Instances"
        ]
      },
      {
        "id": "clf-q-137",
        "sourceQuestionNumber": 137,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which options are AWS Cloud Adoption Framework (AWS CAF) security perspective capabilities? (Select TWO.)",
        "options": [
          "Infrastructure protection",
          "Availability and continuity",
          "Incident and problem management",
          "Incident response",
          "Observability"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Security perspective capabilities include IAM, threat detection, infrastructure protection, data protection and incident response.",
        "distractorNotes": [
          "Availability and continuity: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Incident and problem management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Observability: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Security perspective choose two"
        ]
      },
      {
        "id": "clf-q-099",
        "sourceQuestionNumber": 99,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which operational duty falls under AWS when using AWS services?",
        "options": [
          "Management of IAM user permissions",
          "Application of Amazon EC2 OS software layer patches",
          "Creation of security group rules for outbound access",
          "Maintenance of physical and environmental controls"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS maintains physical and environmental controls (data center security, power, cooling).",
        "distractorNotes": [
          "Management of IAM user permissions: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Application of Amazon EC2 OS software layer patches: Virtual compute servers on AWS where you manage the OS and software.",
          "Creation of security group rules for outbound access: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-128",
        "sourceQuestionNumber": 128,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A logistics enterprise has a compute workload that is steady, predictable, and uninterruptible. Which Amazon EC2 instance purchasing options meet these requirements most cost-effectively? (Select TWO.)",
        "options": [
          "Dedicated Hosts",
          "Saving Plans",
          "Reserved Instances",
          "On-Demand Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "Reserved Instances and Savings Plans both give up to 72% discount for steady workloads.",
        "distractorNotes": [
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice."
        ],
        "keywords": [
          "steady",
          "predictable",
          "uninterruptible choose two"
        ]
      },
      {
        "id": "clf-q-216",
        "sourceQuestionNumber": 216,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has teams that have different job roles and responsibilities. The business's employees often change teams. The business must manage permissions for the employees so that the permissions are appropriate for the job responsibilities. Which IAM resource should the business use to meet this requirement with the minimal administrative overhead?",
        "options": [
          "IAM roles",
          "IAM instance profiles",
          "IAM user groups",
          "IAM policies for individual users"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "IAM user groups: attach permissions to a group per job function. When someone changes teams, just move them to the new group.",
        "distractorNotes": [
          "IAM roles: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM instance profiles: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM policies for individual users: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "different job roles employees change teams least overhead"
        ]
      },
      {
        "id": "clf-q-156",
        "sourceQuestionNumber": 156,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which operational task must the customer manage, under the AWS Shared Responsibility Model?",
        "options": [
          "Maintenance of the configuration of infrastructure devices",
          "Management of the guest operating systems",
          "Management of the host operating systems and virtualization",
          "Maintenance of the software that powers Availability Zones"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Customers manage the guest operating system on EC2.",
        "distractorNotes": [
          "Maintenance of the configuration of infrastructure devices: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Management of the host operating systems and virtualization: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Maintenance of the software that powers Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer's responsibility"
        ]
      },
      {
        "id": "clf-q-200",
        "sourceQuestionNumber": 200,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which actions are the responsibility of AWS, under the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Configuring security groups and network ACLs",
          "Patching the operating system on Amazon RDS instances",
          "Enforcing a strict password policy for IAM users",
          "Securing the virtualization layer",
          "Amazon Kendra"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "Securing the virtualization layer. • Patching the OS on Amazon RDS instances (RDS is a managed service).",
        "distractorNotes": [
          "Configuring security groups and network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Enforcing a strict password policy for IAM users: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents."
        ],
        "keywords": [
          "AWS responsibility choose two"
        ]
      },
      {
        "id": "clf-q-649",
        "sourceQuestionNumber": 649,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is releasing a business-critical application. Before the release, the firm needs strategic planning assistance from AWS. During the release, the firm needs AWS infrastructure event management and real-time support. What should the firm do to meet these requirements?",
        "options": [
          "Sign up for AWS Enterprise Support",
          "Contact the AWS Partner Network (APN)",
          "Contact AWS Professional Services",
          "Access AWS Trusted Advisor"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Sign up for AWS Enterprise Support.",
        "distractorNotes": [
          "Contact the AWS Partner Network (APN): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Contact AWS Professional Services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Access AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "Sign up for AWS Enterprise Support"
        ]
      },
      {
        "id": "clf-q-139",
        "sourceQuestionNumber": 139,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which characteristic of the AWS Cloud helps users eliminate underutilized CPU capacity?",
        "options": [
          "Reliability",
          "Durability",
          "Elasticity",
          "Agility"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Elasticity: resources scale in and out with demand, so you don't pay for idle capacity.",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Durability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Agility: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "eliminate underused CPU capacity"
        ]
      },
      {
        "id": "clf-q-480",
        "sourceQuestionNumber": 480,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team must host an application in a specific geographic area to comply with regulations. Which feature of the AWS global infrastructure will help the engineering team meet this requirement?",
        "options": [
          "Global footprint",
          "Availability",
          "Scalability",
          "Performance"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS's global footprint lets you choose a Region in the required location (data residency).",
        "distractorNotes": [
          "Availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Performance: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "specific geographic area regulations"
        ]
      },
      {
        "id": "clf-q-082",
        "sourceQuestionNumber": 82,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "What are the benefits of consolidated billing for AWS Cloud services? (Select TWO.)",
        "options": [
          "Volume discounts",
          "A minimal additional fee for use",
          "Custom cost and usage budget creation",
          "Installment payment options",
          "One bill for multiple accounts"
        ],
        "correctIndices": [
          0,
          4
        ],
        "explanation": "One bill for all accounts in AWS Organizations. • Usage is combined for volume discounts.",
        "distractorNotes": [
          "A minimal additional fee for use: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Custom cost and usage budget creation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Installment payment options: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "consolidated billing choose two"
        ]
      },
      {
        "id": "clf-q-303",
        "sourceQuestionNumber": 303,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering or component allows inbound traffic from the internet to access a VPC?",
        "options": [
          "VPC peering",
          "AWS WAF",
          "Internet gateway",
          "NAT gateway"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "An internet gateway allows traffic between the internet and a VPC.",
        "distractorNotes": [
          "VPC peering: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates."
        ],
        "keywords": [
          "inbound internet traffic VPC"
        ]
      },
      {
        "id": "clf-q-056",
        "sourceQuestionNumber": 56,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is using Amazon DynamoDB. Which task is the business's responsibility, under the AWS Shared Responsibility Model?",
        "options": [
          "Apply OS/security patches to the OS software layer.",
          "Provision hosts.",
          "Secure the OS software layer.",
          "Manage database access permissions."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The customer manages database access permissions (IAM).",
        "distractorNotes": [
          "Apply OS/security patches to the OS software layer.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision hosts.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Secure the OS software layer.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "DynamoDB company's responsibility"
        ]
      },
      {
        "id": "clf-q-536",
        "sourceQuestionNumber": 536,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which group shares responsibility with AWS for security and compliance of AWS accounts and resources?",
        "options": [
          "Internet providers",
          "Third-party vendors",
          "Reseller partners",
          "Customers"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Customers.",
        "distractorNotes": [
          "Internet providers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Third-party vendors: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reseller partners: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Customers"
        ]
      },
      {
        "id": "clf-q-198",
        "sourceQuestionNumber": 198,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which task is a responsibility of AWS, under the AWS Shared Responsibility Model?",
        "options": [
          "Manage encryption options for data that is stored on AWS.",
          "Manage and maintain the physical hardware of the infrastructure.",
          "Configure security groups for EC2 compute instances.",
          "Configure identity and access management for applications."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS maintains the physical hardware of the infrastructure.",
        "distractorNotes": [
          "Manage encryption options for data that is stored on AWS.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configure security groups for EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configure identity and access management for applications.: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-042",
        "sourceQuestionNumber": 42,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "What is a customer responsibility when using AWS Lambda under the AWS Shared Responsibility Model?",
        "options": [
          "Patching the OS software layer",
          "Shutting down Lambda functions when they are no longer in use",
          "Managing the code within the Lambda function",
          "Confirming that the hardware is working in the data center"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Lambda is serverless. AWS manages servers and OS; the customer manages the function code.",
        "distractorNotes": [
          "Patching the OS software layer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Shutting down Lambda functions when they are no longer in use: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Confirming that the hardware is working in the data center: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "customer responsibility Lambda"
        ]
      },
      {
        "id": "clf-q-362",
        "sourceQuestionNumber": 362,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which feature of Amazon RDS provides the ability to automatically create a primary database instance and to synchronously replicate data to an instance in another Availability Zone?",
        "options": [
          "Reserved Instances",
          "Blue/green deployment",
          "Read replicas",
          "Multi-AZ deployment"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "RDS Multi-AZ deployment keeps a synchronous standby copy in another AZ with automatic failover.",
        "distractorNotes": [
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Blue/green deployment: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Read replicas: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "RDS synchronous replication another AZ"
        ]
      },
      {
        "id": "clf-q-477",
        "sourceQuestionNumber": 477,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS service offers the strongest security controls for storing and rotating database or application passwords?",
        "options": [
          "Maintain credentials in AWS Secrets Manager.",
          "Maintain credentials in an Amazon S3 bucket.",
          "Maintain credentials as AWS CloudFormation parameters.",
          "Maintain credentials in AWS Storage Gateway."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Secrets Manager stores passwords encrypted with KMS, controls access with IAM and can rotate them.",
        "distractorNotes": [
          "Maintain credentials in an Amazon S3 bucket.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Maintain credentials as AWS CloudFormation parameters.: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "Maintain credentials in AWS Storage Gateway.: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups."
        ],
        "keywords": [
          "most secure store passwords"
        ]
      },
      {
        "id": "clf-q-322",
        "sourceQuestionNumber": 322,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which architecture design principle describes the need to isolate failures between dependent components within the AWS Cloud?",
        "options": [
          "Design for single points of failure.",
          "Loosely couple components.",
          "Utilize a monolithic design.",
          "Design for automation."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Loosely coupled components: a failure in one doesn't break the others.",
        "distractorNotes": [
          "Design for single points of failure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize a monolithic design.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Design for automation.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "isolate failures between components"
        ]
      },
      {
        "id": "clf-q-258",
        "sourceQuestionNumber": 258,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud deployment model uses AWS Outposts as part of the application deployment infrastructure?",
        "options": [
          "Serverless",
          "On-premises",
          "Hybrid",
          "Cloud-native"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Outposts runs AWS in your own data center, connected to an AWS Region = hybrid deployment.",
        "distractorNotes": [
          "Serverless: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "On-premises: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cloud-native: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Outposts deployment model"
        ]
      },
      {
        "id": "clf-q-292",
        "sourceQuestionNumber": 292,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to use the AWS Cloud to deploy an application globally. Which architecture deployment model should the organization use to meet this requirement?",
        "options": [
          "Multi-AZ",
          "Single-AZ",
          "Single-Region",
          "Multi-Region"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Multi-Region deployment puts the application in Regions around the world.",
        "distractorNotes": [
          "Multi-AZ: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Single-AZ: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Single-Region: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "deploy globally"
        ]
      },
      {
        "id": "clf-q-495",
        "sourceQuestionNumber": 495,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Within the AWS Shared Responsibility Framework, which of the following are AWS responsibilities? (Select TWO.)",
        "options": [
          "Credentials and policies",
          "Physical security of hardware",
          "Network infrastructure and virtualization of infrastructure",
          "Security of application data",
          "Guest operating systems"
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "Network infrastructure and virtualization. • Physical security of hardware.",
        "distractorNotes": [
          "Credentials and policies: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security of application data: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Guest operating systems: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS responsibilities choose two"
        ]
      },
      {
        "id": "clf-q-161",
        "sourceQuestionNumber": 161,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is running a critical workload on an Amazon RDS DB instance. The architecture group needs the DB instance to be highly available with a recovery time of less than 5 minutes. Which solution fits this workload?",
        "options": [
          "Provision a template of the DB instance by using AWS CloudFormation.",
          "Take frequent snapshots of the DB instance. Store the snapshots in Amazon S3.",
          "Modify the DB instance to be a Multi-AZ deployment.",
          "Provision a read replica of the DB instance."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "RDS Multi-AZ keeps a standby copy in another AZ and fails over automatically (usually 1-2 minutes).",
        "distractorNotes": [
          "Provision a template of the DB instance by using AWS CloudFormation.: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "Take frequent snapshots of the DB instance. Store the snapshots in Amazon S3.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Provision a read replica of the DB instance.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "RDS highly available recovery under 5 minutes"
        ]
      },
      {
        "id": "clf-q-406",
        "sourceQuestionNumber": 406,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise shifts parts of an on-premises workload to AWS while keeping remaining components linked in its local data center. How is this deployment model classified?",
        "options": [
          "Hybrid to cloud native",
          "On-premises to hybrid",
          "Cloud native to hybrid",
          "On-premises to cloud native"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Moving from on premises to a mix of on premises and cloud = on-premises to hybrid.",
        "distractorNotes": [
          "Hybrid to cloud native: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cloud native to hybrid: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "On-premises to cloud native: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "local data center + AWS"
        ]
      },
      {
        "id": "clf-q-481",
        "sourceQuestionNumber": 481,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "An online retail team plans to move its data center workload to the AWS Cloud to support highly dynamic usage patterns. Which benefits make the AWS Cloud cost-effective for the migration of this type of workload? (Select TWO.)",
        "options": [
          "High availability",
          "Pay-as-you-go resource",
          "Reliability",
          "Security",
          "Elasticity"
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Elasticity: scale resources up and down with demand. • Pay-as-you-go: pay only for what you use.",
        "distractorNotes": [
          "High availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "dynamic usage cost-effective choose two"
        ]
      },
      {
        "id": "clf-q-512",
        "sourceQuestionNumber": 512,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which recommendation can AWS Cost Explorer provide to help reduce cost?",
        "options": [
          "Deploy a specific OS software layer.",
          "Change the programming language for an application.",
          "Terminate an idle instance.",
          "Utilize a specific database engine."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Terminate an idle instance..",
        "distractorNotes": [
          "Deploy a specific OS software layer.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Change the programming language for an application.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize a specific database engine.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Terminate an idle instance."
        ]
      },
      {
        "id": "clf-q-038",
        "sourceQuestionNumber": 38,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An online retail team has migrated its IT infrastructure from an local corporate data center to the AWS Cloud. Which cost is the retail team's direct responsibility?",
        "options": [
          "Cost of physical security for the AWS data center",
          "Cost of the hardware infrastructure on AWS",
          "Cost of power for the AWS servers",
          "Cost of application software licenses"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The customer still pays for its own application software licenses.",
        "distractorNotes": [
          "Cost of physical security for the AWS data center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost of the hardware infrastructure on AWS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost of power for the AWS servers: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "migrated to AWS company's direct cost"
        ]
      },
      {
        "id": "clf-q-077",
        "sourceQuestionNumber": 77,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud benefit is shown by an architecture's ability to withstand failures with minimal downtime?",
        "options": [
          "Scalability",
          "High availability",
          "Agility",
          "Elasticity"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "High availability = the system keeps running with little downtime when parts fail (e.g., multiple AZs).",
        "distractorNotes": [
          "Scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elasticity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "withstand failures minimal downtime"
        ]
      },
      {
        "id": "clf-q-050",
        "sourceQuestionNumber": 50,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a benefit of the economies of scale based on the advantages of cloud computing?",
        "options": [
          "Increased speed and agility",
          "Lower variable costs over fixed costs",
          "Increased operational costs across data centers",
          "The ability to trade pay-as-you-go variable charges for upfront capital outlays"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS's huge scale lets it charge lower pay-as-you-go prices, so customers get lower variable costs.",
        "distractorNotes": [
          "Increased speed and agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Increased operational costs across data centers: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The ability to trade pay-as-you-go variable charges for upfront capital outlays: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "economies of scale"
        ]
      },
      {
        "id": "clf-q-565",
        "sourceQuestionNumber": 565,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS network services or features allow CIDR block notation when providing an IP address range? (Select TWO.)",
        "options": [
          "Amazon Elastic Block Store (Amazon EBS)",
          "Amazon Machine Image (AMI)",
          "Amazon API Gateway",
          "Network access control list (network ACL)",
          "Security groups"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Security groups: Stateful instance-level virtual firewalls supporting allow rules.",
        "distractorNotes": [
          "Amazon Elastic Block Store (Amazon EBS): Block-level persistent storage volumes attached to individual EC2 instances within an AZ.",
          "Amazon Machine Image (AMI): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs."
        ],
        "keywords": [
          "Network access control list (network ACL)",
          "Security groups"
        ]
      },
      {
        "id": "clf-q-616",
        "sourceQuestionNumber": 616,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business needs stateless network filtering for its VPC. Which AWS service, tool, or feature fulfills this requirement?",
        "options": [
          "Network access control list (ACL)",
          "AWS PrivateLink",
          "Security group",
          "AWS WAF"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Network access control list (ACL).",
        "distractorNotes": [
          "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet.",
          "Security group: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns."
        ],
        "keywords": [
          "Network access control list (ACL)"
        ]
      },
      {
        "id": "clf-q-112",
        "sourceQuestionNumber": 112,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization has an uninterruptible application that runs on Amazon EC2 instances. The application constantly processes a backlog of files in an Amazon Simple Queue Service (Amazon SQS) queue. This usage is expected to continue to grow for years. What is the MOST cost-effective EC2 instance purchasing model to meet these requirements?",
        "options": [
          "Savings Plans",
          "Dedicated Hosts",
          "Spot Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Savings Plans: commit to a $/hour spend for 1 or 3 years (up to 72% off) and keep flexibility as usage grows.",
        "distractorNotes": [
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "uninterruptible grows for years cost-effective"
        ]
      },
      {
        "id": "clf-q-020",
        "sourceQuestionNumber": 20,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An online gaming company has to choose a purchasing option to run its Amazon EC2 instances for 1 year. The web traffic is consistent, and any increases in traffic are predictable. The EC2 instances must be online and available without any disruption. Which EC2 instance purchasing option fits this workload most cost-effectively?",
        "options": [
          "Reserved Instances",
          "Spot Fleet",
          "Spot Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Reserved Instances give up to 72% discount for a 1- or 3-year commitment on steady workloads.",
        "distractorNotes": [
          "Spot Fleet: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "1 year steady",
          "predictable traffic no disruption"
        ]
      },
      {
        "id": "clf-q-094",
        "sourceQuestionNumber": 94,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "In AWS IAM, what security principle restricts identities strictly to the minimum permissions needed for their assigned tasks?",
        "options": [
          "token access.",
          "as-needed access.",
          "restricted access.",
          "least privilege access."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Least privilege: give only the permissions needed to do the task.",
        "distractorNotes": [
          "token access.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "as-needed access.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "restricted access.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "access only to what is needed"
        ]
      },
      {
        "id": "clf-q-395",
        "sourceQuestionNumber": 395,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to run CPU-intensive workload across multiple Amazon EC2 instances. Which EC2 instance type should the company use to meet this requirement?",
        "options": [
          "Memory optimized instances",
          "General purpose instances",
          "Storage optimized instances",
          "Compute optimized instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Compute optimized instances (C family) have high-performance processors.",
        "distractorNotes": [
          "Memory optimized instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "General purpose instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Storage optimized instances: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CPU-intensive"
        ]
      },
      {
        "id": "clf-q-215",
        "sourceQuestionNumber": 215,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company must be able to develop, test, and launch an application on AWS quickly. Which advantage of cloud computing fits this workload?",
        "options": [
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Achieve economies of scale",
          "Increase speed and agility",
          "Stop guessing capacity"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Increase speed and agility: resources are available in minutes.",
        "distractorNotes": [
          "Trade upfront capital outlays for pay-as-you-go variable charges: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Achieve economies of scale: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Stop guessing capacity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "develop",
          "test",
          "launch quickly"
        ]
      },
      {
        "id": "clf-q-489",
        "sourceQuestionNumber": 489,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm must host a web server on Amazon EC2 instances for at least 1 year. The web server cannot tolerate interruption. Which EC2 instance purchasing option best satisfies these criteria at the lowest possible cost?",
        "options": [
          "Spot Instances",
          "On-Demand Instances",
          "Partial Upfront Reserved Instances",
          "No Upfront Reserved Instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Partial Upfront Reserved Instances: bigger discount than No Upfront, no interruptions.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "No Upfront Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "at least 1 year no interruption most cost-effective"
        ]
      },
      {
        "id": "clf-q-482",
        "sourceQuestionNumber": 482,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which architectural best practice ensures AWS workloads remain operational during hardware or Availability Zone disruptions?",
        "options": [
          "Place the main component on the us-east-1 Region.",
          "Perform quarterly disaster recovery tests.",
          "Design workloads to fit on a single Amazon EC2 instance.",
          "Design for automatic failover to healthy resources."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Design for automatic failover to healthy resources (Reliability: automatically recover from failure).",
        "distractorNotes": [
          "Place the main component on the us-east-1 Region.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Perform quarterly disaster recovery tests.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Design workloads to fit on a single Amazon EC2 instance.: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "operational despite component failures"
        ]
      },
      {
        "id": "clf-q-366",
        "sourceQuestionNumber": 366,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is building a new application on AWS. The business needs the application to remain available if an individual application component fails. Which design principle should the business use to meet this requirement?",
        "options": [
          "Automation",
          "Loose coupling",
          "Disposable resources",
          "Rightsizing"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Loose coupling: components are independent, so one failure doesn't take down the whole app.",
        "distractorNotes": [
          "Automation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Disposable resources: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Rightsizing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "stay available if a component fails"
        ]
      },
      {
        "id": "clf-q-241",
        "sourceQuestionNumber": 241,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A cloud architecture group is using Amazon DynamoDB for its application database. Which tasks are the responsibility of AWS, based on the AWS Shared Responsibility Model? (Select TWO.)",
        "options": [
          "Manage encryption options.",
          "Manage the infrastructure layer and the OS software layer.",
          "Classify data.",
          "Configure access permissions.",
          "Provide public endpoints to store and retrieve data."
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "AWS provides the public endpoints to store and retrieve data. • AWS manages the infrastructure layer and operating system.",
        "distractorNotes": [
          "Manage encryption options.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Classify data.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configure access permissions.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "DynamoDB AWS responsibility choose two"
        ]
      },
      {
        "id": "clf-q-116",
        "sourceQuestionNumber": 116,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which fully managed AWS service assists with the creation, testing, and management of custom Amazon EC2 images?",
        "options": [
          "AWS Launch Wizard",
          "EC2 Image Builder",
          "AWS Elastic Beanstalk",
          "Amazon Machine Image (AMI)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "EC2 Image Builder automates creating, testing and distributing AMIs.",
        "distractorNotes": [
          "AWS Launch Wizard: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "Amazon Machine Image (AMI): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "create",
          "test",
          "manage custom EC2 images"
        ]
      },
      {
        "id": "clf-q-506",
        "sourceQuestionNumber": 506,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is planning to use the Amazon EC2 instances as web servers. Customers from around the world will use the web servers. Most customers will use the web servers only during certain hours of the day. How should the business deploy the EC2 instances to achieve the LOWEST operational cost?",
        "options": [
          "In multiple Availability Zones",
          "In private subnets",
          "In a placement group",
          "In an Auto Scaling group"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: In an Auto Scaling group.",
        "distractorNotes": [
          "In multiple Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "In private subnets: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "In a placement group: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "In an Auto Scaling group"
        ]
      },
      {
        "id": "clf-q-089",
        "sourceQuestionNumber": 89,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent advantages of moving to the AWS Cloud? (Select TWO.)",
        "options": [
          "No longer having to guess what capacity will be required.",
          "The ability to have full control over the physical infrastructure.",
          "No longer worrying about users access controls.",
          "The ability to use the pay-as-you-go model.",
          "The ability to turn over the responsibility for all security to AWS."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Pay-as-you-go: pay only for what you use. • Stop guessing capacity: scale up or down as needed.",
        "distractorNotes": [
          "The ability to have full control over the physical infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "No longer worrying about users access controls.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The ability to turn over the responsibility for all security to AWS.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "advantages of AWS choose two"
        ]
      },
      {
        "id": "clf-q-199",
        "sourceQuestionNumber": 199,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has an Amazon EC2 instance in a private subnet. The firm intends to initiate a connection to the internet to pull operating system updates while preventing traffic from the internet from accessing the EC2 instance. Which AWS managed service allows this?",
        "options": [
          "VPC endpoint",
          "Amazon PrivateLink",
          "VPC peering",
          "NAT gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "A NAT gateway lets private instances reach the internet (for updates) but blocks connections started from the internet.",
        "distractorNotes": [
          "VPC endpoint: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet.",
          "VPC peering: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "private subnet outbound to internet only"
        ]
      },
      {
        "id": "clf-q-059",
        "sourceQuestionNumber": 59,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which option below services can be used to block network traffic to an instance? (Select TWO.)",
        "options": [
          "Amazon Virtual Private Cloud (Amazon VPC) flow logs",
          "AWS Transfer Family",
          "Amazon CloudWatch",
          "Security groups",
          "Network ACLs"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Security groups: instance-level firewall (allow rules, stateful). • Network ACLs: subnet-level firewall (allow and deny rules, stateless).",
        "distractorNotes": [
          "Amazon Virtual Private Cloud (Amazon VPC) flow logs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "block traffic to an instance choose two"
        ]
      },
      {
        "id": "clf-q-543",
        "sourceQuestionNumber": 543,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which operational duty falls under AWS, based on the AWS Shared Responsibility Model?",
        "options": [
          "Perform automated backups of Amazon RDS instances.",
          "Optimize the costs of running AWS services.",
          "Apply EC2 guest OS patches to EC2 compute instances.",
          "Provide monitoring of human resources information management (HRIM) systems."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "Optimize the costs of running AWS services.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Apply EC2 guest OS patches to EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provide monitoring of human resources information management (HRIM) systems.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-070",
        "sourceQuestionNumber": 70,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A network engineer is required to build a hybrid cloud architecture connecting on-premises networks to the AWS Cloud using AWS Direct Connect. The company has a few VPCs in a single AWS Region and expects to increase the number of VPCs to hundreds over time. Which AWS service or feature should the engineer use to simplify and scale this connectivity as the VPCs increase in number?",
        "options": [
          "VPC endpoints",
          "AWS Resource Explorer",
          "AWS Secrets Manager",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Transit Gateway is a central hub that connects many VPCs and on-premises networks.",
        "distractorNotes": [
          "VPC endpoints: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "hundreds of VPCs simplify connectivity Direct Connect"
        ]
      },
      {
        "id": "clf-q-639",
        "sourceQuestionNumber": 639,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm intends to provide low latency to its users around the world. Which feature of the AWS Cloud meet this requirement?",
        "options": [
          "Economy of scale",
          "Pay as-you-go pricing",
          "Managed services",
          "Global infrastructure"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Global infrastructure.",
        "distractorNotes": [
          "Economy of scale: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Pay as-you-go pricing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Managed services: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Global infrastructure"
        ]
      },
      {
        "id": "clf-q-278",
        "sourceQuestionNumber": 278,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS services or features give users the ability to create a network connection between two VPCs? (Select TWO.)",
        "options": [
          "VPC endpoints",
          "VPC peering",
          "Amazon Kinesis",
          "AWS Direct Connect",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "VPC peering connects two VPCs directly. • AWS Transit Gateway is a hub that connects many VPCs.",
        "distractorNotes": [
          "VPC endpoints: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS."
        ],
        "keywords": [
          "connect two VPCs choose two"
        ]
      },
      {
        "id": "clf-q-040",
        "sourceQuestionNumber": 40,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Elasticity within the AWS Cloud refers to which of the following? (Select TWO.)",
        "options": [
          "How easily resources can be procured when they are needed",
          "The pay-as-you-go billing model",
          "The maximum amount of RAM an Amazon EC2 instance can use",
          "The ability to rightsize resources as demand shifts",
          "How quickly an Amazon EC2 instance can be restarted"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Elasticity = automatically add or remove resources as demand changes, and get resources easily when needed.",
        "distractorNotes": [
          "The pay-as-you-go billing model: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The maximum amount of RAM an Amazon EC2 instance can use: Virtual compute servers on AWS where you manage the OS and software.",
          "How quickly an Amazon EC2 instance can be restarted: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "elasticity choose two"
        ]
      },
      {
        "id": "clf-q-273",
        "sourceQuestionNumber": 273,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A user needs a relational database but does not have the resources to manage the hardware, resiliency, and replication. What AWS capability addresses this scenario?",
        "options": [
          "Choose Amazon ElastiCache for Redis.",
          "Choose Amazon RDS for MySQL.",
          "Run MySQL on Amazon EC2.",
          "Run MySQL on Amazon Elastic Container Service (Amazon ECS)."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon RDS for MySQL is managed: AWS handles hardware, backups, Multi-AZ and replication.",
        "distractorNotes": [
          "Choose Amazon ElastiCache for Redis.: Managed in-memory caching service supporting Redis OSS and Memcached.",
          "Run MySQL on Amazon EC2.: Virtual compute servers on AWS where you manage the OS and software.",
          "Run MySQL on Amazon Elastic Container Service (Amazon ECS).: AWS-native container orchestration service for Docker containers."
        ],
        "keywords": [
          "relational no managing hardware",
          "resiliency",
          "replication"
        ]
      },
      {
        "id": "clf-q-046",
        "sourceQuestionNumber": 46,
        "domain": "billing-pricing",
        "type": "multiple",
        "selectCount": 2,
        "question": "A digital media business plans to make an upfront commitment for continued use of its production Amazon EC2 instances in exchange for a reduced overall cost. Which pricing options meet these requirements with the LOWEST cost? (Select TWO.)",
        "options": [
          "Savings Plans",
          "Reserved Instances",
          "Dedicated Hosts",
          "On-Demand Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          0,
          1
        ],
        "explanation": "Reserved Instances and Savings Plans both give up to 72% discount for a 1- or 3-year commitment.",
        "distractorNotes": [
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice."
        ],
        "keywords": [
          "upfront commitment production EC2 lowest cost choose two"
        ]
      },
      {
        "id": "clf-q-095",
        "sourceQuestionNumber": 95,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS utility can be used to set up a firewall to control traffic going into and coming out of an Amazon VPC subnet?",
        "options": [
          "Security group",
          "Network ACL",
          "AWS WAF",
          "AWS Firewall Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Network ACLs control traffic in and out of a subnet (allow and deny rules, stateless).",
        "distractorNotes": [
          "Security group: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS Firewall Manager: Centrally configures and enforces WAF, Shield, and security group policies across Organizations."
        ],
        "keywords": [
          "firewall VPC subnet"
        ]
      },
      {
        "id": "clf-q-224",
        "sourceQuestionNumber": 224,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department wants a customized assessment of its current on-premises environment. The department aims to understand its projected running costs within the AWS Cloud. Which AWS service or tool fits this workload?",
        "options": [
          "Migration Evaluator",
          "AWS Trusted Advisor",
          "Amazon Lightsail",
          "Amazon Aurora"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Migration Evaluator analyzes your current environment and builds a business case with projected AWS costs.",
        "distractorNotes": [
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage."
        ],
        "keywords": [
          "assess on-premises environment projected AWS costs"
        ]
      },
      {
        "id": "clf-q-049",
        "sourceQuestionNumber": 49,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is building an application that is required to deliver images and videos globally with minimal latency. Which approach can the firm use to accomplish this in a cost effective manner?",
        "options": [
          "Store the content on Amazon S3 and enable S3 cross-region replication.",
          "Implement a VPN across multiple AWS Regions.",
          "Deliver the content through AWS PrivateLink.",
          "Deliver the content through Amazon CloudFront."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon CloudFront is the AWS CDN. It caches content at edge locations close to users.",
        "distractorNotes": [
          "Store the content on Amazon S3 and enable S3 cross-region replication.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Implement a VPN across multiple AWS Regions.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Deliver the content through AWS PrivateLink.: Private connectivity between VPCs and AWS/partner services without traversing the public internet."
        ],
        "keywords": [
          "deliver images and videos globally low latency"
        ]
      }
    ]
  },
  {
    "id": "mock-06",
    "number": 6,
    "title": "Mock Test 06",
    "subtitle": "CLF-C02 Full Simulation — Edge Caching, DDoS Mitigation & Support Plans",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-609",
        "sourceQuestionNumber": 609,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What storage capacity limit applies to the total amount of data stored inside Amazon S3?",
        "options": [
          "10 PB",
          "100 PB",
          "Virtually unlimited",
          "50 PB"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Virtually unlimited.",
        "distractorNotes": [
          "10 PB: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "100 PB: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "50 PB: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Virtually unlimited"
        ]
      },
      {
        "id": "clf-q-307",
        "sourceQuestionNumber": 307,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent pillars of the AWS Well-Architected Framework? (Select TWO.)",
        "options": [
          "Performance efficiency",
          "Resource scalability",
          "Operational excellence",
          "Agile development",
          "System elasticity"
        ],
        "correctIndices": [
          0,
          2
        ],
        "explanation": "The 6 pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability.",
        "distractorNotes": [
          "Resource scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Agile development: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "System elasticity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Well-Architected pillars choose two"
        ]
      },
      {
        "id": "clf-q-201",
        "sourceQuestionNumber": 201,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is storing data that will not be frequently accessed on AWS. If the architecture group must access the data, the data needs to be retrieved within 12 hours. The architecture group wants a solution that is cost-effective for storage costs for each gigabyte. Which Amazon S3 storage class best satisfies these criteria?",
        "options": [
          "S3 Glacier Flexible Retrieval",
          "S3 Standard",
          "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
          "S3 Standard-Infrequent Access (S3 Standard-IA)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "S3 Glacier Flexible Retrieval is low-cost archive storage; retrieval takes minutes to 12 hours.",
        "distractorNotes": [
          "S3 Standard: Default general-purpose S3 storage tier for frequently accessed data.",
          "S3 One Zone-Infrequent Access (S3 One Zone-IA): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Standard-Infrequent Access (S3 Standard-IA): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "rarely accessed retrieve within 12 hours low cost per GB"
        ]
      },
      {
        "id": "clf-q-245",
        "sourceQuestionNumber": 245,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is migrating to the AWS Cloud and plans to run experimental workloads for 3 to 6 months on AWS. Which pricing model fits this workload?",
        "options": [
          "Buy Reserved Instances.",
          "Utilize Dedicated Hosts.",
          "Utilize On-Demand Instances.",
          "Utilize Savings Plans for a 3-year term."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "On-Demand Instances: no commitment, so they fit short experiments.",
        "distractorNotes": [
          "Buy Reserved Instances.: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Utilize Dedicated Hosts.: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "Utilize Savings Plans for a 3-year term.: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda."
        ],
        "keywords": [
          "experimental 3 to 6 months"
        ]
      },
      {
        "id": "clf-q-432",
        "sourceQuestionNumber": 432,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A fintech software organization is planning to migrate applications to the AWS Cloud. During a system audit, the organization finds that its content management system (CMS) application is incompatible with cloud environments. Which migration strategies will help the organization to migrate the CMS application with the LEAST effort? (Select TWO.)",
        "options": [
          "Retire",
          "Rehost",
          "Refactor",
          "Retain",
          "Repurchase"
        ],
        "correctIndices": [
          1,
          4
        ],
        "explanation": "Rehost: move it as it is (lift and shift) to EC2, with no code changes. • Repurchase: replace it with a ready-made SaaS CMS product.",
        "distractorNotes": [
          "Retire: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Refactor: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Retain: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CMS incompatible with cloud least effort choose two"
        ]
      },
      {
        "id": "clf-q-266",
        "sourceQuestionNumber": 266,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to transform its workforce by attracting and developing a digitally fluent high-performance workforce. The business wants to attract a diverse and inclusive workforce with appropriate mix of technical and non-technical skills. Which AWS Cloud Adoption Framework (AWS CAF) perspective fits this workload?",
        "options": [
          "Operations",
          "Platform",
          "Security",
          "People"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The People perspective covers culture, leadership, skills and workforce transformation.",
        "distractorNotes": [
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Platform: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "workforce digitally fluent diverse and inclusive"
        ]
      },
      {
        "id": "clf-q-177",
        "sourceQuestionNumber": 177,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which action will help increase security on AWS?",
        "options": [
          "Rotate access keys on a reoccurring basis.",
          "Use inline policies instead of customer managed policies.",
          "Activate programmatic access for all IAM users.",
          "Utilize IAM users instead of IAM roles to delegate permissions."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Rotate access keys regularly.",
        "distractorNotes": [
          "Use inline policies instead of customer managed policies.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Activate programmatic access for all IAM users.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize IAM users instead of IAM roles to delegate permissions.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "increase security"
        ]
      },
      {
        "id": "clf-q-558",
        "sourceQuestionNumber": 558,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise must use Amazon S3 to store audio files that are each 5 megabytes in size. The enterprise will rarely access the files, but the enterprise must be able to retrieve the files immediately. Which S3 storage class best satisfies these criteria most cost-effectively?",
        "options": [
          "S3 Glacier Flexible Retrieval",
          "S3 Glacier Deep Archive",
          "S3 Standard",
          "S3 Standard-Infrequent Access (S3 Standard-IA)"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: S3 Standard-Infrequent Access (S3 Standard-IA).",
        "distractorNotes": [
          "S3 Glacier Flexible Retrieval: Archive storage tier with minutes-to-hours retrieval times (up to 12 hours bulk).",
          "S3 Glacier Deep Archive: Lowest-cost S3 cold archive with 12-to-48 hour retrieval times.",
          "S3 Standard: Default general-purpose S3 storage tier for frequently accessed data."
        ],
        "keywords": [
          "S3 Standard-Infrequent Access (S3 Standard-IA)"
        ]
      },
      {
        "id": "clf-q-102",
        "sourceQuestionNumber": 102,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is running a workload within the AWS Cloud. Which AWS best practice ensures the MOST cost-effective architecture for the workload?",
        "options": [
          "Redundancy",
          "Loose coupling",
          "Caching",
          "Rightsizing"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Rightsizing = choose the right instance type and size for the actual workload, so you don't pay for unused capacity.",
        "distractorNotes": [
          "Redundancy: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Loose coupling: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Caching: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "most cost-effective architecture"
        ]
      },
      {
        "id": "clf-q-338",
        "sourceQuestionNumber": 338,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which AWS Cloud Adoption Framework (AWS CAF) capabilities belong to the governance perspective? (Select TWO.)",
        "options": [
          "Product management",
          "Event management",
          "Program and project management",
          "Portfolio management",
          "Risk management"
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "Governance capabilities include program and project management and risk management.",
        "distractorNotes": [
          "Product management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Event management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Portfolio management: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Governance choose two"
        ]
      },
      {
        "id": "clf-q-511",
        "sourceQuestionNumber": 511,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is required to use AWS technology to deploy a static website. Which solution meets this requirement with the least operational management?",
        "options": [
          "Deploy the site through AWS Elastic Beanstalk.",
          "Serve the static site directly from an Amazon S3 bucket.",
          "Run the web server manually on EC2 compute instances.",
          "Publish the web app using an Amazon Lightsail instance."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
        "distractorNotes": [
          "Deploy the site through AWS Elastic Beanstalk.: PaaS service that provisions, scales, and monitors deployed web application code.",
          "Run the web server manually on EC2 compute instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Publish the web app using an Amazon Lightsail instance.: Simplified fixed-price VPS hosting for straightforward web apps and small workloads."
        ],
        "keywords": [
          "Amazon S3"
        ]
      },
      {
        "id": "clf-q-332",
        "sourceQuestionNumber": 332,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which perspective within the AWS Cloud Adoption Framework (AWS CAF) includes a capability for well-designed data and analytics architecture?",
        "options": [
          "People",
          "Platform",
          "Security",
          "Operations"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The Platform perspective includes data architecture.",
        "distractorNotes": [
          "People: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF data and analytics architecture"
        ]
      },
      {
        "id": "clf-q-505",
        "sourceQuestionNumber": 505,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company needs a firewall that will control network connections to and from a single Amazon EC2 instance. This firewall will not control network connections to and from other instances that are in the same subnet. Which AWS service or feature can the company use to meet these requirements?",
        "options": [
          "Security group",
          "AWS WAF",
          "Route table",
          "Network ACL"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Security group.",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Route table: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Network ACL: Stateless subnet-level VPC firewalls supporting explicit allow and deny rules."
        ],
        "keywords": [
          "Security group"
        ]
      },
      {
        "id": "clf-q-379",
        "sourceQuestionNumber": 379,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A global technology firm intends to provide one of its employees with access to Amazon RDS. The firm also wants to limit the interaction to only the AWS CLI and AWS software development kits (SDKs). Which combination of actions should the firm take to meet these requirements while following the principles of least privilege? (Select TWO.)",
        "options": [
          "Provision an IAM policy with Amazon RDS access and attach it to the IAM user.",
          "Provision an IAM user and provide programmatic access only.",
          "Provision an IAM role and provide AWS Management Console access only.",
          "Provision an IAM policy with administrator access and attach it to the IAM user.",
          "Provision an IAM user and provide AWS Management Console access only."
        ],
        "correctIndices": [
          0,
          1
        ],
        "explanation": "Create an IAM user with programmatic access only (access keys). • Attach an IAM policy that allows only Amazon RDS access.",
        "distractorNotes": [
          "Provision an IAM role and provide AWS Management Console access only.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision an IAM policy with administrator access and attach it to the IAM user.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision an IAM user and provide AWS Management Console access only.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CLI and SDK only least privilege choose two"
        ]
      },
      {
        "id": "clf-q-643",
        "sourceQuestionNumber": 643,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has developed a new in-house application. The operator does not have a way to determine or predict the usage demand that the application will create. Which AWS Cloud computing benefit is the operator seeking?",
        "options": [
          "Secure",
          "Cost-effective",
          "Scalable and high performance",
          "Easy to use"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Scalable and high performance.",
        "distractorNotes": [
          "Secure: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost-effective: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Easy to use: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Scalable and high performance"
        ]
      },
      {
        "id": "clf-q-535",
        "sourceQuestionNumber": 535,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is using AWS Identity and Access Management (IAM). Who can manage the access keys of the AWS account root user?",
        "options": [
          "IAM users and roles that have been granted permission",
          "IAM roles in any account that have been granted permission",
          "The AWS account owner",
          "IAM users in the same account that have been granted permission"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: The AWS account owner.",
        "distractorNotes": [
          "IAM users and roles that have been granted permission: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM roles in any account that have been granted permission: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "IAM users in the same account that have been granted permission: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "The AWS account owner"
        ]
      },
      {
        "id": "clf-q-360",
        "sourceQuestionNumber": 360,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which operational duty falls under a company that is using Amazon RDS?",
        "options": [
          "Provision IAM policies to control administrative access to the service.",
          "Provision the underlying infrastructure.",
          "Install the cables to connect the hardware for compute and storage.",
          "Install and patch the RDS OS software layer."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "The customer creates IAM policies to control who can manage the database.",
        "distractorNotes": [
          "Provision the underlying infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Install the cables to connect the hardware for compute and storage.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Install and patch the RDS OS software layer.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon RDS company's responsibility"
        ]
      },
      {
        "id": "clf-q-657",
        "sourceQuestionNumber": 657,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team plans to launch an ecommerce website that contains many images for a product catalog. The development team is looking to keep the cost of running the website within a specific budget. Which AWS service or tool should the development team use to monitor the ongoing costs of the website?",
        "options": [
          "AWS Direct Connect",
          "EC2 Image Builder",
          "AWS SDKs",
          "AWS Cost Explorer"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
        "distractorNotes": [
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "EC2 Image Builder: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS SDKs: Language-specific software libraries enabling applications to call AWS service APIs directly."
        ],
        "keywords": [
          "AWS Cost Explorer"
        ]
      },
      {
        "id": "clf-q-414",
        "sourceQuestionNumber": 414,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department plans to log in securely to Linux Amazon EC2 instances. How can the department accomplish this goal?",
        "options": [
          "Use end-to-end encryption.",
          "Utilize Amazon Route 53.",
          "Utilize SSH keys.",
          "Utilize a VPN."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Use SSH key pairs to log in to Linux instances securely.",
        "distractorNotes": [
          "Use end-to-end encryption.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize Amazon Route 53.: Highly available authoritative DNS web service with domain registration and health routing.",
          "Utilize a VPN.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "log in securely Linux EC2"
        ]
      },
      {
        "id": "clf-q-141",
        "sourceQuestionNumber": 141,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud service can send alerts to customers if custom spending thresholds are exceeded?",
        "options": [
          "AWS Cost Allocation Tags",
          "AWS Cost Explorer",
          "Amazon Aurora",
          "AWS Budgets"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Budgets alerts you when cost goes over your threshold.",
        "distractorNotes": [
          "AWS Cost Allocation Tags: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage."
        ],
        "keywords": [
          "alerts spending thresholds"
        ]
      },
      {
        "id": "clf-q-091",
        "sourceQuestionNumber": 91,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group plans to migrate to AWS and intends to create cost estimates for its AWS use cases. Which AWS service or tool can the architecture group use to meet these requirements?",
        "options": [
          "AWS Cost Explorer",
          "AWS Fargate",
          "AWS Pricing Calculator",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Pricing Calculator estimates costs for planned workloads.",
        "distractorNotes": [
          "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links."
        ],
        "keywords": [
          "cost estimates before migration"
        ]
      },
      {
        "id": "clf-q-143",
        "sourceQuestionNumber": 143,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has to quickly and securely move files over long distances between its client and an Amazon S3 bucket. Which S3 feature satisfies this criterion?",
        "options": [
          "S3 Versioning",
          "S3ACLs",
          "S3 Transfer Acceleration",
          "S3 Intelligent-Tiering"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "S3 Transfer Acceleration speeds up long-distance uploads using CloudFront edge locations and the AWS network.",
        "distractorNotes": [
          "S3 Versioning: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Intelligent-Tiering: Automatically moves S3 objects across access tiers without retrieval fees when patterns shift."
        ],
        "keywords": [
          "move files fast over long distances S3"
        ]
      },
      {
        "id": "clf-q-288",
        "sourceQuestionNumber": 288,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is designing its AWS workloads so that components can be updated regularly and so that changes can be made in small, reversible increments. Which pillar of the AWS Well-Architected Framework does this design support?",
        "options": [
          "Operational excellence",
          "Performance efficiency",
          "Sustainability",
          "Security"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "\"Make frequent, small, reversible changes\" is a design principle of Operational Excellence.",
        "distractorNotes": [
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Sustainability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "small",
          "reversible changes update regularly"
        ]
      },
      {
        "id": "clf-q-651",
        "sourceQuestionNumber": 651,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group wants an Amazon S3 solution that provides access to object storage within single-digit milliseconds. Which solution best satisfies these criteria?",
        "options": [
          "S3 Standard",
          "S3 Glacier Instant Retrieval",
          "S3 Glacier Flexible Retrieval",
          "S3 Express One Zone"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "S3 Express One Zone: High-performance single-AZ S3 class delivering consistent single-digit millisecond latency.",
        "distractorNotes": [
          "S3 Standard: Default general-purpose S3 storage tier for frequently accessed data.",
          "S3 Glacier Instant Retrieval: Low-cost archive tier with millisecond access for data read once a quarter or less.",
          "S3 Glacier Flexible Retrieval: Archive storage tier with minutes-to-hours retrieval times (up to 12 hours bulk)."
        ],
        "keywords": [
          "S3 Express One Zone"
        ]
      },
      {
        "id": "clf-q-122",
        "sourceQuestionNumber": 122,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service allows users to create new AWS accounts, group multiple accounts to organize workflows, and apply policies to groups of accounts?",
        "options": [
          "AWS Organizations",
          "AWS Identity and Access Management (IAM)",
          "AWS Glue",
          "AWS CloudFormation"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Organizations creates accounts, groups them into OUs and applies service control policies (SCPs).",
        "distractorNotes": [
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "AWS Glue: Serverless ETL and Data Catalog service that prepares, discovers, and transforms analytics data.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates."
        ],
        "keywords": [
          "create accounts group accounts apply policies"
        ]
      },
      {
        "id": "clf-q-147",
        "sourceQuestionNumber": 147,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team wants its Amazon EC2 instances to operate in a highly available environment, even if there is a natural disaster in a particular geographic area.",
        "options": [
          "Utilize EC2 instances in AWS Local Zones.",
          "Utilize EC2 instances in multiple Amazon CloudFront locations.",
          "Utilize EC2 instances in multiple edge locations.",
          "Utilize EC2 instances in multiple AWS Regions."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Use EC2 in multiple AWS Regions; Regions are far apart geographically.",
        "distractorNotes": [
          "Utilize EC2 instances in AWS Local Zones.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize EC2 instances in multiple Amazon CloudFront locations.: Global content delivery network caching static and dynamic assets across edge locations.",
          "Utilize EC2 instances in multiple edge locations.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "highly available natural disaster in an area"
        ]
      },
      {
        "id": "clf-q-247",
        "sourceQuestionNumber": 247,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to launch multiple workloads on AWS. Each workload is related to a different business unit. The development team wants to separate and track costs for each business unit. Which solution addresses these requirements with the lowest operational effort?",
        "options": [
          "Utilize an Amazon DynamoDB table to record costs for each business unit.",
          "Utilize the AWS Billing console to assign owners to resources and track costs.",
          "Utilize AWS Organizations and create one account for each business unit.",
          "Utilize a spreadsheet to control the owners and cost of each resource."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Use AWS Organizations with one account per business unit; each account's costs show separately.",
        "distractorNotes": [
          "Utilize an Amazon DynamoDB table to record costs for each business unit.: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "Utilize the AWS Billing console to assign owners to resources and track costs.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize a spreadsheet to control the owners and cost of each resource.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "separate costs per business unit least overhead"
        ]
      },
      {
        "id": "clf-q-018",
        "sourceQuestionNumber": 18,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is storing sensitive customer data in an Amazon S3 bucket. The enterprise plans to protect the data from accidental deletion or overwriting. Which S3 feature should the enterprise use to meet these requirements?",
        "options": [
          "S3 Versioning",
          "S3 Lifecycle rules",
          "S3 bucket policies",
          "S3 server-side encryption"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "S3 Versioning keeps every version of an object, so you can restore after a delete or overwrite.",
        "distractorNotes": [
          "S3 Lifecycle rules: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 bucket policies: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 server-side encryption: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "accidental deletion or overwriting S3"
        ]
      },
      {
        "id": "clf-q-483",
        "sourceQuestionNumber": 483,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below can the AWS Pricing Calculator do?",
        "options": [
          "Calculate historical AWS costs.",
          "Provide users with access to their monthly bills.",
          "Project monthly AWS costs.",
          "Provide in-depth information about AWS pricing strategies."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Pricing Calculator estimates (projects) monthly AWS costs.",
        "distractorNotes": [
          "Calculate historical AWS costs.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provide users with access to their monthly bills.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provide in-depth information about AWS pricing strategies.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Pricing Calculator"
        ]
      },
      {
        "id": "clf-q-133",
        "sourceQuestionNumber": 133,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is a benefit of using AWS for cloud computing?",
        "options": [
          "Pay-as-you-go pricing",
          "Decreased speed and agility",
          "Trade pay-as-you-go variable charges for upfront capital outlays",
          "Spending money running and maintaining data centers"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Pay-as-you-go pricing: pay only for what you use.",
        "distractorNotes": [
          "Decreased speed and agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Trade pay-as-you-go variable charges for upfront capital outlays: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spending money running and maintaining data centers: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "benefit of AWS"
        ]
      },
      {
        "id": "clf-q-354",
        "sourceQuestionNumber": 354,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which statements represent the cost-effectiveness of the AWS Cloud? (Select TWO.)",
        "options": [
          "AWS is responsible for patching the infrastructure.",
          "AWS offers increased speed and agility.",
          "Users benefit from economies of scale.",
          "Users can deploy all over the world in minutes.",
          "Users can trade upfront capital outlays for pay-as-you-go variable charges."
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "Trade fixed expenses for variable expenses (pay-as-you-go). • Benefit from economies of scale (lower prices).",
        "distractorNotes": [
          "AWS is responsible for patching the infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS offers increased speed and agility.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Users can deploy all over the world in minutes.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "cost-effectiveness choose two"
        ]
      },
      {
        "id": "clf-q-285",
        "sourceQuestionNumber": 285,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which task is a responsibility of AWS, based on the AWS Shared Responsibility Model?",
        "options": [
          "Protection of physical network infrastructure",
          "Encryption of application data",
          "Configuration of firewalls",
          "Authentication of application users"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS protects the physical network infrastructure.",
        "distractorNotes": [
          "Encryption of application data: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configuration of firewalls: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Authentication of application users: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS responsibility"
        ]
      },
      {
        "id": "clf-q-184",
        "sourceQuestionNumber": 184,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service can a company use to apply security rules to specific Amazon EC2 instances?",
        "options": [
          "Network ACLs",
          "AWS WAF",
          "AWS Auto Scaling",
          "Security groups"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Security groups are firewalls attached to individual instances.",
        "distractorNotes": [
          "Network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS Auto Scaling: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "security rules for specific EC2 instances"
        ]
      },
      {
        "id": "clf-q-337",
        "sourceQuestionNumber": 337,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Well-Architected Framework pillar focuses on structured and streamlined allocation of computing resources?",
        "options": [
          "Operational excellence",
          "Performance efficiency",
          "Security",
          "Sustainability"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The Performance Efficiency pillar focuses on using computing resources efficiently.",
        "distractorNotes": [
          "Operational excellence: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Sustainability: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "structured",
          "streamlined allocation of computing resources"
        ]
      },
      {
        "id": "clf-q-024",
        "sourceQuestionNumber": 24,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What primary function does an internet gateway perform inside an Amazon VPC?",
        "options": [
          "To allow communication between the VPC and the internet",
          "To impose bandwidth constraints on public internet traffic",
          "To load balance traffic from the internet across EC2 compute instances",
          "To create a VPN connection to the VPC"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "An internet gateway allows communication between resources in a VPC and the internet.",
        "distractorNotes": [
          "To impose bandwidth constraints on public internet traffic: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To load balance traffic from the internet across EC2 compute instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To create a VPN connection to the VPC: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "internet gateway purpose"
        ]
      },
      {
        "id": "clf-q-246",
        "sourceQuestionNumber": 246,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business that has AWS Enterprise Support is launching a new version of a popular product in 2 months. The business expects a large increase in traffic to its website. The website is hosted on Amazon EC2 instances. Which action should the business take to assess its readiness to scale for this launch?",
        "options": [
          "Utilize AWS Infrastructure Event Management (IEM) support.",
          "Review the coverage reports in the AWS Cost Management console.",
          "Submit a request on AWS Marketplace to monitor the event.",
          "Replace the EC2 instances with AWS Lambda functions."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Infrastructure Event Management (IEM) helps plan and support big events such as launches; for the exam, it is included with Enterprise Support.",
        "distractorNotes": [
          "Review the coverage reports in the AWS Cost Management console.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Submit a request on AWS Marketplace to monitor the event.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Replace the EC2 instances with AWS Lambda functions.: Event-driven serverless compute for short code executions up to 15 minutes."
        ],
        "keywords": [
          "Enterprise Support product launch readiness to scale"
        ]
      },
      {
        "id": "clf-q-595",
        "sourceQuestionNumber": 595,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to securely access an Amazon S3 bucket from an Amazon EC2 instance without accessing the internet. What should the company use to accomplish this goal?",
        "options": [
          "Internet gateway",
          "VPC endpoint",
          "NAT gateway",
          "VPN connection"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: VPC endpoint.",
        "distractorNotes": [
          "Internet gateway: Horizontally scaled VPC component enabling public internet ingress and egress.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates.",
          "VPN connection: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "VPC endpoint"
        ]
      },
      {
        "id": "clf-q-088",
        "sourceQuestionNumber": 88,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which responsibility belongs to AWS when a company hosts its databases on Amazon EC2 instances?",
        "options": [
          "Operating system installations",
          "Database backups",
          "Operating system patches",
          "Database software patches"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "On EC2, the customer handles backups, database patches and OS patches. AWS provides the infrastructure and the AMIs used to install the operating system.",
        "distractorNotes": [
          "Database backups: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operating system patches: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Database software patches: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "databases on EC2 AWS responsibility"
        ]
      },
      {
        "id": "clf-q-478",
        "sourceQuestionNumber": 478,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which statements accurately describe the relationships among components of AWS global infrastructure? (Select TWO.)",
        "options": [
          "An edge location is an Availability Zone.",
          "There are more AWS Regions than Availability Zones.",
          "There are more edge locations than AWS Regions.",
          "There are more AWS Regions than edge locations.",
          "There are more Availability Zones than AWS Regions."
        ],
        "correctIndices": [
          2,
          4
        ],
        "explanation": "There are more edge locations than Regions. • There are more Availability Zones than Regions (each Region has multiple AZs).",
        "distractorNotes": [
          "An edge location is an Availability Zone.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "There are more AWS Regions than Availability Zones.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "There are more AWS Regions than edge locations.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "global infrastructure relationships choose two"
        ]
      },
      {
        "id": "clf-q-030",
        "sourceQuestionNumber": 30,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent pillars of the AWS Well-Architected Framework? (Select TWO.)",
        "options": [
          "Availability",
          "Operational excellence",
          "Reliability",
          "Scalability",
          "Responsive design"
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "6 pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability.",
        "distractorNotes": [
          "Availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Responsive design: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Well-Architected pillars choose two"
        ]
      },
      {
        "id": "clf-q-238",
        "sourceQuestionNumber": 238,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to migrate to AWS and use the same security software it uses on premises. The security software vendor offers its security software as a service on AWS. Where can the enterprise purchase the security solution?",
        "options": [
          "AWS Marketplace",
          "AWS Management Console",
          "AWS Support Center",
          "AWS Partner Solutions Finder"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Marketplace lets you buy third-party software and SaaS, billed through AWS.",
        "distractorNotes": [
          "AWS Management Console: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Support Center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Partner Solutions Finder: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "buy vendor's security software as a service"
        ]
      },
      {
        "id": "clf-q-404",
        "sourceQuestionNumber": 404,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud engineer aims to store data in Amazon S3. The engineer will access some of the data yearly and some of the data daily. Which S3 storage class fits this workload most cost-effectively?",
        "options": [
          "S3 Intelligent-Tiering",
          "S3 Glacier Deep Archive",
          "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
          "S3 Standard"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "S3 Intelligent-Tiering moves each object automatically to the right tier based on how often it is accessed.",
        "distractorNotes": [
          "S3 Glacier Deep Archive: Lowest-cost S3 cold archive with 12-to-48 hour retrieval times.",
          "S3 One Zone-Infrequent Access (S3 One Zone-IA): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Standard: Default general-purpose S3 storage tier for frequently accessed data."
        ],
        "keywords": [
          "some data yearly",
          "some daily most cost-effective"
        ]
      },
      {
        "id": "clf-q-534",
        "sourceQuestionNumber": 534,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What is the primary operational benefit of authoring AWS CloudFormation templates?",
        "options": [
          "To reuse on-premises infrastructure in AWS Cloud environments.",
          "To reduce provisioning time by using automation.",
          "To deploy large infrastructure with no cost implications.",
          "To transfer existing infrastructure to another company."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: To reduce provisioning time by using automation..",
        "distractorNotes": [
          "To reuse on-premises infrastructure in AWS Cloud environments.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To deploy large infrastructure with no cost implications.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To transfer existing infrastructure to another company.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "To reduce provisioning time by using automation."
        ]
      },
      {
        "id": "clf-q-518",
        "sourceQuestionNumber": 518,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A new AWS user has to interact with AWS Support by using API calls. Which AWS Support plan satisfies this criterion most cost-effectively?",
        "options": [
          "AWS Enterprise Support",
          "AWS Developer Support",
          "AWS Basic Support",
          "AWS Business Support"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Business Support: Production support tier unlocking full Trusted Advisor checks, Support API access, and 24/7 engineers.",
        "distractorNotes": [
          "AWS Enterprise Support: Highest support tier including 15-min critical SLA, designated TAM, Concierge, and IEM.",
          "AWS Developer Support: Entry paid support tier for testing environments with business-hours email support.",
          "AWS Basic Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Business Support"
        ]
      },
      {
        "id": "clf-q-127",
        "sourceQuestionNumber": 127,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which perspective on AWS Adoption Framework (AWS CAF) includes capabilities for configuration management and patch management?",
        "options": [
          "Security",
          "Business",
          "Operations",
          "Governance"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Operations perspective capabilities include observability, event management, incident management, configuration management and patch management.",
        "distractorNotes": [
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Business: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Governance: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF configuration and patch management"
        ]
      },
      {
        "id": "clf-q-163",
        "sourceQuestionNumber": 163,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is required to transfer data between an Amazon S3 bucket and an on-premises application. Who is responsible for the security of this data, based on the AWS Shared Responsibility Model?",
        "options": [
          "AWS",
          "Firewall vendor",
          "AWS Marketplace partner",
          "The company"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Customer data is always the customer's responsibility, including protecting it in transit.",
        "distractorNotes": [
          "AWS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Firewall vendor: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Marketplace partner: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "data between S3 and on-premises who secures the data"
        ]
      },
      {
        "id": "clf-q-316",
        "sourceQuestionNumber": 316,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What core delivery capability does Amazon CloudFront provide for global web workloads?",
        "options": [
          "Secure delivery of data, videos, applications, and APIs to users globally with low latency",
          "Ability to directly manage traffic globally through a variety of routing types, including latency-based routing, geo DNS, geoproximity, and weighted round robin",
          "Automatic scaling for all resources to power an application from a single unified interface",
          "Automatic distribution of incoming application traffic across multiple targets, such as EC2 compute instances, containers, IP addresses, and AWS Lambda functions"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon CloudFront securely delivers data, videos, apps and APIs globally with low latency (CDN).",
        "distractorNotes": [
          "Ability to directly manage traffic globally through a variety of routing types, including latency-based routing, geo DNS, geoproximity, and weighted round robin: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Automatic scaling for all resources to power an application from a single unified interface: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Automatic distribution of incoming application traffic across multiple targets, such as EC2 compute instances, containers, IP addresses, and AWS Lambda functions: Event-driven serverless compute for short code executions up to 15 minutes."
        ],
        "keywords": [
          "CloudFront"
        ]
      },
      {
        "id": "clf-q-001",
        "sourceQuestionNumber": 1,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is preparing to deploy an Amazon Snowball Edge device to transfer files to the AWS Cloud. Which activities related to a Snowball Edge device are available to the architecture group at no cost?",
        "options": [
          "Daily use of the Snowball Edge appliance after 10 days",
          "The transfer of data from the Snowball Edge appliance into Amazon S3",
          "Use of the Snowball Edge appliance for a 10-day period",
          "The transfer of data out of Amazon S3 and to the Snowball Edge appliance"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Data transfer INTO Amazon S3 is free. You pay a job fee, extra days on site, and data transfer OUT of S3.",
        "distractorNotes": [
          "Daily use of the Snowball Edge appliance after 10 days: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Use of the Snowball Edge appliance for a 10-day period: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The transfer of data out of Amazon S3 and to the Snowball Edge appliance: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "Snowball Edge transfer files TO AWS no cost"
        ]
      },
      {
        "id": "clf-q-251",
        "sourceQuestionNumber": 251,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is entirely the responsibility of AWS, based on the AWS Shared Responsibility Model?",
        "options": [
          "Physical and environmental controls",
          "Patching of the EC2 guest OS",
          "Security awareness and training",
          "Development of an IAM password policy"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Physical and environmental controls (data center security, power, cooling) are fully handled by AWS. Customers \"inherit\" these controls.",
        "distractorNotes": [
          "Patching of the EC2 guest OS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security awareness and training: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Development of an IAM password policy: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "entirely the responsibility of AWS"
        ]
      },
      {
        "id": "clf-q-474",
        "sourceQuestionNumber": 474,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department must archive its documents by using a write-once, read-many (WORM) model to meet legal and compliance obligations. Which feature of Amazon S3 can the department use to meet this requirement?",
        "options": [
          "S3 multi-factor authentication (MFA) delete",
          "S3 Glacier Vault Lock",
          "S3 Versioning",
          "S3 bucket policy"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "S3 Glacier Vault Lock enforces write-once-read-many (WORM) rules with a policy that can't be changed once locked.",
        "distractorNotes": [
          "S3 multi-factor authentication (MFA) delete: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Versioning: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 bucket policy: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "WORM archive documents compliance"
        ]
      },
      {
        "id": "clf-q-333",
        "sourceQuestionNumber": 333,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which options are AWS Cloud Adoption Framework (AWS CAF) people perspective capabilities? (Select TWO.)",
        "options": [
          "Organization design",
          "Risk management",
          "Portfolio management",
          "Organizational alignment",
          "Modern application development"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "People capabilities include organizational alignment and organization design (also culture evolution, leadership, cloud fluency).",
        "distractorNotes": [
          "Risk management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Portfolio management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Modern application development: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF People perspective choose two"
        ]
      },
      {
        "id": "clf-q-560",
        "sourceQuestionNumber": 560,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "When running serverless code on AWS Lambda, which operational responsibility remains with the customer under the Shared Responsibility Model?",
        "options": [
          "Maintenance of the Lambda networking infrastructure.",
          "Maintenance of the underlying Lambda hardware.",
          "The Lambda server software.",
          "The code and libraries that run in the Lambda functions."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: The code and libraries that run in the Lambda functions..",
        "distractorNotes": [
          "Maintenance of the Lambda networking infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Maintenance of the underlying Lambda hardware.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The Lambda server software.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "The code and libraries that run in the Lambda functions."
        ]
      },
      {
        "id": "clf-q-232",
        "sourceQuestionNumber": 232,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which governance and auditing capability is delivered by AWS CloudTrail?",
        "options": [
          "Generate an IAM user credentials report.",
          "Ensure that EC2 compute instances are patched with the latest security updates.",
          "Record API calls made to AWS services.",
          "Assess the compliance of AWS resource configurations with policies and guidelines."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudTrail records API calls made to AWS services.",
        "distractorNotes": [
          "Generate an IAM user credentials report.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Ensure that EC2 compute instances are patched with the latest security updates.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Assess the compliance of AWS resource configurations with policies and guidelines.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CloudTrail"
        ]
      },
      {
        "id": "clf-q-513",
        "sourceQuestionNumber": 513,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is looking to deploy an application in multiple Availability Zones in a single AWS Region. Which benefit will this deployment provide to the company?",
        "options": [
          "Reduced overall data storage costs",
          "Ability to shut down an Availability Zone during periods of low demand",
          "Resilient architecture and a highly available solution",
          "Improved connection performance for global customers"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Resilient architecture and a highly available solution.",
        "distractorNotes": [
          "Reduced overall data storage costs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Ability to shut down an Availability Zone during periods of low demand: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Improved connection performance for global customers: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Resilient architecture and a highly available solution"
        ]
      },
      {
        "id": "clf-q-385",
        "sourceQuestionNumber": 385,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "A SaaS product company is looking to build an application that uses AWS Lambda to run Python code. Under the AWS shared responsibility model, which tasks will be the company's responsibility? (Select TWO.)",
        "options": [
          "Installation of the computer language runtime.",
          "Providing AWS Identity and Access Management (IAM) access to the Lambda service.",
          "Writing the business logic code.",
          "Management of the OS software layer.",
          "Management of the underlying infrastructure."
        ],
        "correctIndices": [
          1,
          2
        ],
        "explanation": "Writing the business logic (function code). • Configuring IAM permissions for the Lambda function.",
        "distractorNotes": [
          "Installation of the computer language runtime.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Management of the OS software layer.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Management of the underlying infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Lambda company's responsibility choose two"
        ]
      },
      {
        "id": "clf-q-611",
        "sourceQuestionNumber": 611,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group stores data in an Amazon S3 bucket. Which task is the responsibility of AWS?",
        "options": [
          "Configure S3 bucket policies.",
          "Protect the infrastructure that supports S3 storage.",
          "Activate S3 Versioning.",
          "Configure an S3 Lifecycle policy."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Protect the infrastructure that supports S3 storage..",
        "distractorNotes": [
          "Configure S3 bucket policies.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Activate S3 Versioning.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Configure an S3 Lifecycle policy.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Protect the infrastructure that supports S3 storage."
        ]
      },
      {
        "id": "clf-q-289",
        "sourceQuestionNumber": 289,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is looking to track tags, buckets, and prefixes for its Amazon S3 objects. Which S3 feature fulfills this requirement?",
        "options": [
          "S3 ACLs",
          "S3 Lifecycle",
          "S3 Inventory report",
          "S3 Versioning"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "S3 Inventory provides a scheduled report (CSV, ORC or Parquet) listing objects and their metadata.",
        "distractorNotes": [
          "S3 ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Lifecycle: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Versioning: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "track tags",
          "buckets",
          "prefixes S3"
        ]
      },
      {
        "id": "clf-q-530",
        "sourceQuestionNumber": 530,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which programming languages does AWS Cloud Development Kit (AWS CDK) currently support? (Select TWO.)",
        "options": [
          "Swift",
          "Ruby",
          "PHP",
          "Python",
          "TypeScript"
        ],
        "correctIndices": [
          3,
          4
        ],
        "explanation": "Correct answer: Python and TypeScript.",
        "distractorNotes": [
          "Swift: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Ruby: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "PHP: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Python",
          "TypeScript"
        ]
      },
      {
        "id": "clf-q-398",
        "sourceQuestionNumber": 398,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which action should a company take to improve security in its AWS account?",
        "options": [
          "Provision an access key for the AWS account root user.",
          "Provision an access key for each privileged user.",
          "Require multi-factor authentication (MFA) for privileged users.",
          "Remove the root user account."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Require MFA for privileged users.",
        "distractorNotes": [
          "Provision an access key for the AWS account root user.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision an access key for each privileged user.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Remove the root user account.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "improve security"
        ]
      },
      {
        "id": "clf-q-392",
        "sourceQuestionNumber": 392,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization wants its Amazon EC2 instances to be in different locations but share the same geographic area. The organization also aims to use multiple power grids and independent networking connectivity for the EC2 instances. Which solution satisfies these criteria?",
        "options": [
          "Utilize EC2 instances in multiple Amazon Connect locations in the same AWS Region.",
          "Utilize EC2 instances in multiple edge locations in the same AWS Region.",
          "Utilize EC2 instances in multiple Availability Zones in the same AWS Region.",
          "Utilize EC2 instances in multiple AWS Artifact locations in the same AWS Region."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Availability Zones are separate data centers in one Region, each with independent power and networking.",
        "distractorNotes": [
          "Utilize EC2 instances in multiple Amazon Connect locations in the same AWS Region.: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "Utilize EC2 instances in multiple edge locations in the same AWS Region.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize EC2 instances in multiple AWS Artifact locations in the same AWS Region.: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports."
        ],
        "keywords": [
          "different locations same area separate power and networking"
        ]
      },
      {
        "id": "clf-q-490",
        "sourceQuestionNumber": 490,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which guidelines are best practices for using AWS Identity and Access Management (IAM)? (Select TWO.)",
        "options": [
          "Share access keys.",
          "Use inline policies instead of customer managed policies.",
          "Use groups to assign permissions to IAM users.",
          "Provision individual IAM users.",
          "Grant maximum privileges to IAM users."
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "Create individual IAM users (no shared logins). • Use groups to assign permissions.",
        "distractorNotes": [
          "Share access keys.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Use inline policies instead of customer managed policies.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Grant maximum privileges to IAM users.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "IAM best practices choose two"
        ]
      },
      {
        "id": "clf-q-297",
        "sourceQuestionNumber": 297,
        "domain": "technology-services",
        "type": "multiple",
        "selectCount": 2,
        "question": "An e-commerce development team launched an Amazon EC2 instance with the latest Amazon Linux 2 Amazon Machine Image (AMI). Which actions can a system administrator take to connect to the EC2 instance? (Select TWO.)",
        "options": [
          "Utilize AWS Batch.",
          "Utilize Amazon Connect.",
          "Utilize AWS Systems Manager Session Manager.",
          "Utilize Amazon EC2 Instance Connect.",
          "Utilize a Remote Desktop Protocol (RDP) connection."
        ],
        "correctIndices": [
          2,
          3
        ],
        "explanation": "EC2 Instance Connect: browser-based SSH from the console. • Systems Manager Session Manager: secure shell access without opening SSH ports.",
        "distractorNotes": [
          "Utilize AWS Batch.: Managed batch computing service that schedules large-scale parallel jobs.",
          "Utilize Amazon Connect.: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "Utilize a Remote Desktop Protocol (RDP) connection.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "connect to Amazon Linux EC2 choose two"
        ]
      },
      {
        "id": "clf-q-219",
        "sourceQuestionNumber": 219,
        "domain": "security-compliance",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which encryption types can be used to protect objects at rest in Amazon S3? (Select TWO.)",
        "options": [
          "TLS",
          "Server-side encryption with Amazon S3 managed encryption keys (SSE-S3)",
          "Transparent Data Encryption (TDE)",
          "Server-side encryption with AWS KMS managed keys (SSE-KMS)",
          "SSL"
        ],
        "correctIndices": [
          1,
          3
        ],
        "explanation": "SSE-S3: S3 manages the keys (default for new objects). • SSE-KMS: keys managed in AWS KMS.",
        "distractorNotes": [
          "TLS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Transparent Data Encryption (TDE): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "SSL: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "encrypt S3 objects at rest choose two"
        ]
      },
      {
        "id": "clf-q-209",
        "sourceQuestionNumber": 209,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a way to use Amazon EC2 Auto Scaling groups to scale capacity on AWS?",
        "options": [
          "Use serverless EC2 instances.",
          "Scale the size of EC2 instances up or down automatically, based on demand.",
          "Scale the number of EC2 instances in or out automatically, based on demand.",
          "Transfer unused CPU resources between EC2 instances."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Scale the number of EC2 instances out or in automatically based on demand.",
        "distractorNotes": [
          "Use serverless EC2 instances.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scale the size of EC2 instances up or down automatically, based on demand.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Transfer unused CPU resources between EC2 instances.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Auto Scaling groups"
        ]
      },
      {
        "id": "clf-q-388",
        "sourceQuestionNumber": 388,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "In an AWS environment, what does \"security of the cloud\" refer to in the AWS shared responsibility model?",
        "options": [
          "Availability of AWS services such as Amazon EC2",
          "Security of customer environments by using AWS Network Firewall partners",
          "Security of the cloud infrastructure that runs all the AWS services",
          "Implementation of password policies for IAM users"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS protects the infrastructure that runs all AWS services (hardware, software, networking, facilities).",
        "distractorNotes": [
          "Availability of AWS services such as Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Security of customer environments by using AWS Network Firewall partners: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Implementation of password policies for IAM users: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "security OF the cloud"
        ]
      }
    ]
  },
  {
    "id": "mock-07",
    "number": 7,
    "title": "Mock Test 07",
    "subtitle": "CLF-C02 Full Simulation — Cloud Adoption Framework & Automated Operations",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-439",
        "sourceQuestionNumber": 439,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is required to provide customer service by using voice calls and web chat features. Which AWS service should the firm use to meet these requirements?",
        "options": [
          "AWS Cost Explorer",
          "Amazon Aurora",
          "AWS Cost Anomaly Detection",
          "Amazon Connect"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Connect is a cloud contact center with voice and chat.",
        "distractorNotes": [
          "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes."
        ],
        "keywords": [
          "voice calls and web chat customer service"
        ]
      },
      {
        "id": "clf-q-057",
        "sourceQuestionNumber": 57,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team has a test AWS environment. A company is planning on testing an application within AWS. The application testing can be interrupted and does not need to run continuously. Which Amazon EC2 purchasing option best satisfies these criteria at the lowest possible cost?",
        "options": [
          "Dedicated Instances",
          "Spot Instances",
          "On-Demand Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Spot Instances: up to 90% off; good for workloads that can be interrupted.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "testing can be interrupted cost-effective"
        ]
      },
      {
        "id": "clf-q-148",
        "sourceQuestionNumber": 148,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to modernize and convert a monolithic application into microservices. The enterprise wants to move the application to AWS. Which migration strategy should the enterprise use?",
        "options": [
          "Repurchase",
          "Refactor",
          "Replatform",
          "Retire"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Refactor (re-architect) = redesign the app using cloud-native features such as microservices.",
        "distractorNotes": [
          "Repurchase: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Replatform: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Retire: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "monolith to microservices migration strategy"
        ]
      },
      {
        "id": "clf-q-460",
        "sourceQuestionNumber": 460,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports user sign-up functionality and authentication to mobile and web applications?",
        "options": [
          "AWS Database Migration Service (AWS DMS)",
          "AWS Backup",
          "Amazon GuardDuty",
          "Amazon Cognito"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Cognito adds sign-up, sign-in and access control to web and mobile apps.",
        "distractorNotes": [
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "sign-up and authentication mobile and web apps"
        ]
      },
      {
        "id": "clf-q-326",
        "sourceQuestionNumber": 326,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering will help a company plan a migration to AWS by collecting the configuration, usage, and behavior data of on-premises data centers?",
        "options": [
          "Amazon Redshift",
          "AWS Resource Groups",
          "AWS Service Catalog",
          "AWS Application Discovery Service"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Application Discovery Service collects server configuration, usage and dependency data.",
        "distractorNotes": [
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "AWS Resource Groups: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service."
        ],
        "keywords": [
          "plan migration collect on-premises configuration and usage data"
        ]
      },
      {
        "id": "clf-q-329",
        "sourceQuestionNumber": 329,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS utility will monitor AWS resources and applications in real time?",
        "options": [
          "Amazon CloudWatch",
          "Amazon SageMaker",
          "AWS Database Migration Service (AWS DMS)",
          "AWS Trusted Advisor"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon CloudWatch monitors AWS resources and applications in real time.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "monitor in real time"
        ]
      },
      {
        "id": "clf-q-528",
        "sourceQuestionNumber": 528,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS team or offering helps users accelerate cloud adoption through paid engagements in any of several specialty practice areas?",
        "options": [
          "AWS Enterprise Support",
          "AWS Professional Services",
          "AWS solutions architects",
          "AWS account managers"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Professional Services: AWS global consulting organization guiding enterprise cloud migrations and adoption.",
        "distractorNotes": [
          "AWS Enterprise Support: Highest support tier including 15-min critical SLA, designated TAM, Concierge, and IEM.",
          "AWS solutions architects: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS account managers: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Professional Services"
        ]
      },
      {
        "id": "clf-q-194",
        "sourceQuestionNumber": 194,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department needs a content delivery network that provides secure delivery of data, videos, applications, and APIs to users globally with low latency and high transfer speeds. Which AWS service satisfies these criteria?",
        "options": [
          "Amazon OpenSearch Service",
          "Amazon Elastic Transcoder",
          "Amazon S3",
          "Amazon CloudFront"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon CloudFront is the AWS CDN for fast, secure delivery of data, video, apps and APIs.",
        "distractorNotes": [
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "Amazon Elastic Transcoder: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "content delivery network low latency global"
        ]
      },
      {
        "id": "clf-q-454",
        "sourceQuestionNumber": 454,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department has a MariaDB database on premises. The department plans to move the data to the AWS Cloud. Which AWS service will host this database with the minimal operational effort?",
        "options": [
          "Amazon DynamoDB",
          "AWS Trusted Advisor",
          "Amazon RDS",
          "AWS Pricing Calculator"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon RDS is a managed relational database that supports MariaDB (plus MySQL, PostgreSQL, Oracle, SQL Server, Db2).",
        "distractorNotes": [
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills."
        ],
        "keywords": [
          "MariaDB least operational overhead"
        ]
      },
      {
        "id": "clf-q-488",
        "sourceQuestionNumber": 488,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to use automated video analysis to identify employees that are accessing its offices. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon WorkSpaces",
          "AWS Systems Manager",
          "Amazon Rekognition",
          "AWS Lambda"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Rekognition analyzes images and video, including face recognition.",
        "distractorNotes": [
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes."
        ],
        "keywords": [
          "automated video analysis identify people"
        ]
      },
      {
        "id": "clf-q-435",
        "sourceQuestionNumber": 435,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to run a graph query that provides credit card users' names, addresses, and transactions. The company wants the graph to show if the names, addresses, and transactions indicates possible fraud. Which AWS database service best satisfies these criteria?",
        "options": [
          "Amazon EBS",
          "Amazon Polly",
          "Amazon Neptune",
          "Amazon Timestream"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Neptune is a graph database, ideal for finding relationships such as fraud patterns.",
        "distractorNotes": [
          "Amazon EBS: Block-level persistent storage volumes attached to individual EC2 instances within an AZ.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale."
        ],
        "keywords": [
          "graph query fraud detection relationships"
        ]
      },
      {
        "id": "clf-q-269",
        "sourceQuestionNumber": 269,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has been storing monthly reports in an Amazon S3 bucket. The firm exports the report data into comma-separated values (.csv) files. A developer is looking to write a simple query that can read all of these files and generate a summary report. Which AWS service or feature should the developer use to meet these requirements with the least operational management?",
        "options": [
          "Amazon EC2",
          "Amazon SNS",
          "Amazon Athena",
          "AWS Global Accelerator"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Athena runs SQL over all the files in S3 with no servers to manage.",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs."
        ],
        "keywords": [
          "query CSV files in S3 summary report least overhead"
        ]
      },
      {
        "id": "clf-q-400",
        "sourceQuestionNumber": 400,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to a company use to manage encryption keys in the cloud?",
        "options": [
          "AWS Directory Service",
          "AWS CloudHSM",
          "AWS Certificate Manager (ACM)",
          "AWS License Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudHSM provides dedicated hardware to create and manage encryption keys.",
        "distractorNotes": [
          "AWS Directory Service: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "AWS License Manager: Tracks software license usage rules across AWS and on-premises environments."
        ],
        "keywords": [
          "manage encryption keys"
        ]
      },
      {
        "id": "clf-q-159",
        "sourceQuestionNumber": 159,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which security service automatically recognizes and classifies sensitive data or intellectual property on AWS?",
        "options": [
          "Amazon API Gateway",
          "Amazon Polly",
          "AWS Shield",
          "Amazon Macie"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Macie uses ML to find and classify sensitive data in S3.",
        "distractorNotes": [
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry)."
        ],
        "keywords": [
          "recognize and classify sensitive data"
        ]
      },
      {
        "id": "clf-q-544",
        "sourceQuestionNumber": 544,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A user is required to perform a one-time backup of an Amazon Elastic Block Store (Amazon EBS) volume that is attached to an Amazon EC2 instance. What is the MOST operationally efficient way to perform this backup?",
        "options": [
          "Provision an EBS snapshot of the volume.",
          "Copy the EBS volume to a server that is running outside AWS and is connected with AWS Direct Connect.",
          "Attach another EBS volume to the EC2 instance, and copy the contents.",
          "Provision a custom script to copy the EBS file contents to Amazon S3."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Provision an EBS snapshot of the volume..",
        "distractorNotes": [
          "Copy the EBS volume to a server that is running outside AWS and is connected with AWS Direct Connect.: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "Attach another EBS volume to the EC2 instance, and copy the contents.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision a custom script to copy the EBS file contents to Amazon S3.: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "Provision an EBS snapshot of the volume."
        ]
      },
      {
        "id": "clf-q-121",
        "sourceQuestionNumber": 121,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group plans to deploy containers on AWS. The architecture group wants full control of the compute resources that host the containers. Which AWS service addresses these requirements?",
        "options": [
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon Kendra",
          "Amazon Elastic Kubernetes Service (Amazon EKS)",
          "Amazon EC2"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Running containers on Amazon EC2 gives full control of the servers (OS, instance type, patching).",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents.",
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS."
        ],
        "keywords": [
          "containers full control of compute"
        ]
      },
      {
        "id": "clf-q-060",
        "sourceQuestionNumber": 60,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to identify when an Amazon EC2 instance was terminated?",
        "options": [
          "AWS CloudTrail",
          "Amazon Lex",
          "AWS Identity and Access Management (IAM)",
          "Amazon EventBridge"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudTrail records the TerminateInstances API call with time and user.",
        "distractorNotes": [
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets."
        ],
        "keywords": [
          "when EC2 was terminated"
        ]
      },
      {
        "id": "clf-q-117",
        "sourceQuestionNumber": 117,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team wants an automated process to continuously scan its Amazon EC2 instances for software vulnerabilities. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon Inspector",
          "Amazon Connect",
          "Amazon GuardDuty",
          "Amazon Detective"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Inspector continuously scans EC2 for software vulnerabilities.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents."
        ],
        "keywords": [
          "continuously scan EC2 software vulnerabilities"
        ]
      },
      {
        "id": "clf-q-462",
        "sourceQuestionNumber": 462,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which operational duty falls under the customer, under the AWS Shared Responsibility Model?",
        "options": [
          "Apply OS/security patches to the Amazon DynamoDB OS software layer.",
          "Protect the hardware that runs AWS services.",
          "Utilize AWS Identity and Access Management (IAM) according to the principle of least privilege.",
          "Secure Amazon CloudFront edge locations by allowing physical access according to the principle of least privilege."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Using IAM with least privilege is the customer's job.",
        "distractorNotes": [
          "Apply OS/security patches to the Amazon DynamoDB OS software layer.: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "Protect the hardware that runs AWS services.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Secure Amazon CloudFront edge locations by allowing physical access according to the principle of least privilege.: Global content delivery network caching static and dynamic assets across edge locations."
        ],
        "keywords": [
          "customer responsibility"
        ]
      },
      {
        "id": "clf-q-458",
        "sourceQuestionNumber": 458,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is planning to migrate to the AWS Cloud. The enterprise is conducting organizational transformation and plans to become more responsive to customer inquiries and feedback. Which task should the enterprise perform to meet these requirements, according to the AWS Cloud Adoption Framework (AWS CAF)?",
        "options": [
          "Utilize a new data and analytics platform to create actionable insights.",
          "Provision new value propositions with new products and services.",
          "Migrate and modernize legacy infrastructure.",
          "Realign teams to focus on products and value streams."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Organizational transformation = realign teams around products and value streams so they can respond faster.",
        "distractorNotes": [
          "Utilize a new data and analytics platform to create actionable insights.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision new value propositions with new products and services.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Migrate and modernize legacy infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF organizational transformation responsive to customers"
        ]
      },
      {
        "id": "clf-q-421",
        "sourceQuestionNumber": 421,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to generate information that can be used by external auditors?",
        "options": [
          "AWS Config",
          "AWS Cost Anomaly Detection",
          "Amazon API Gateway",
          "Amazon Cognito"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Config records resource configurations and change history and checks compliance; auditors can use this evidence.",
        "distractorNotes": [
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs."
        ],
        "keywords": [
          "information for external auditors"
        ]
      },
      {
        "id": "clf-q-149",
        "sourceQuestionNumber": 149,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An administrator provisioned an IAM user with access keys instead of console password credentials. How are these access keys intended to be used?",
        "options": [
          "To access the AWS account through a CLI",
          "To access the AWS account through the AWS Management Console",
          "To access all of a company's AWS accounts",
          "To access the AWS account as the AWS account root user"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Access keys are used for programmatic access through the AWS CLI, SDKs or API.",
        "distractorNotes": [
          "To access the AWS account through the AWS Management Console: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To access all of a company's AWS accounts: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "To access the AWS account as the AWS account root user: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "access key"
        ]
      },
      {
        "id": "clf-q-607",
        "sourceQuestionNumber": 607,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "In which scenario is creating an IAM user appropriate rather than using an IAM role?",
        "options": [
          "When the company creates an application that runs on a mobile phone that makes requests to AWS",
          "When an application that runs on EC2 compute instances requires access to other AWS services",
          "When users are authenticated in the corporate network and want to be able to use AWS without having to sign in a second time",
          "When the company needs to add users to IAM groups"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: When the company needs to add users to IAM groups.",
        "distractorNotes": [
          "When the company creates an application that runs on a mobile phone that makes requests to AWS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "When an application that runs on EC2 compute instances requires access to other AWS services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "When users are authenticated in the corporate network and want to be able to use AWS without having to sign in a second time: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "When the company needs to add users to IAM groups"
        ]
      },
      {
        "id": "clf-q-450",
        "sourceQuestionNumber": 450,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team runs MySQL database workloads on self-managed servers in an local corporate data center. The engineering team plans to migrate the database workloads to an AWS managed service. Which migration strategy should the engineering team use?",
        "options": [
          "Replatform",
          "Repurchase",
          "Retain",
          "Refactor"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Replatform (\"lift, tinker and shift\"): move MySQL to Amazon RDS with small changes.",
        "distractorNotes": [
          "Repurchase: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Retain: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Refactor: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "self-managed MySQL move to managed service"
        ]
      },
      {
        "id": "clf-q-123",
        "sourceQuestionNumber": 123,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to store and retrieve files in Amazon S3 for its existing on-premises applications by using industry-standard file system protocols. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon S3 File Gateway",
          "AWS CodeBuild",
          "AWS Snowball Edge",
          "AWS DataSync"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon S3 File Gateway lets on-premises apps use S3 through NFS/SMB file shares.",
        "distractorNotes": [
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "AWS Snowball Edge: Ruggedized physical data transport and local edge-compute appliance for disconnected sites.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation."
        ],
        "keywords": [
          "on-premises apps S3 file system protocols"
        ]
      },
      {
        "id": "clf-q-225",
        "sourceQuestionNumber": 225,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company that has multiple business units is looking to centrally manage and govern its AWS Cloud environments. The company wants to automate the creation of AWS accounts, apply service control policies (SCPs), and simplify billing processes. Which AWS service or tool should the company use to meet these requirements?",
        "options": [
          "Amazon Redshift",
          "AWS Glue",
          "Cost Explorer",
          "AWS Organizations"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Organizations creates accounts, applies service control policies and provides consolidated billing.",
        "distractorNotes": [
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "AWS Glue: Serverless ETL and Data Catalog service that prepares, discovers, and transforms analytics data.",
          "Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations."
        ],
        "keywords": [
          "create accounts SCPs simplify billing"
        ]
      },
      {
        "id": "clf-q-645",
        "sourceQuestionNumber": 645,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company plans to onboard new employees that will be working remotely. The company must set up Windows virtual desktops to create a working environment for the new employees. The employees must be able access the working environment from anywhere and by using their computer or a web browser. Which AWS service or feature best satisfies these criteria?",
        "options": [
          "Amazon Connect",
          "AWS Global Accelerator",
          "Dedicated Hosts",
          "Amazon WorkSpaces"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "Amazon WorkSpaces"
        ]
      },
      {
        "id": "clf-q-119",
        "sourceQuestionNumber": 119,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering provides log information of the inbound and outbound traffic on network interfaces in a VPC?",
        "options": [
          "AWS Snowcone",
          "VPC Flow Logs",
          "AWS Identity and Access Management (IAM)",
          "Amazon CloudWatch Logs"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "VPC Flow Logs record IP traffic going to and from network interfaces in a VPC.",
        "distractorNotes": [
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes).",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Amazon CloudWatch Logs: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "inbound and outbound traffic network interfaces"
        ]
      },
      {
        "id": "clf-q-370",
        "sourceQuestionNumber": 370,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team plans to enhance security by launching a third-party ISP intrusion detection system from its AWS account. Which AWS service or resource should the engineering team use to meet this requirement?",
        "options": [
          "AWS Security Hub",
          "AWS Security Center",
          "AWS Marketplace",
          "AWS Quick Starts"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Marketplace lets you find, buy and launch third-party software, such as security tools.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "AWS Security Center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Quick Starts: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "third-party intrusion detection system"
        ]
      },
      {
        "id": "clf-q-452",
        "sourceQuestionNumber": 452,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization aims to implement detailed tracking of its cloud costs by department and project. Which AWS feature or service should the organization use?",
        "options": [
          "AWS Marketplace",
          "AWS Budgets",
          "Consolidated billing",
          "Cost allocation tags"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Cost allocation tags label resources (e.g., Department, Project) so costs can be tracked by those tags.",
        "distractorNotes": [
          "AWS Marketplace: Curated digital catalog where customers procure and deploy third-party SaaS and AMI software.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "Consolidated billing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "track costs by department and project"
        ]
      },
      {
        "id": "clf-q-440",
        "sourceQuestionNumber": 440,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is designed to help users handle large amounts of data in a data warehouse environment?",
        "options": [
          "Amazon Redshift",
          "Amazon DynamoDB",
          "AWS Cost Anomaly Detection",
          "AWS Elastic Beanstalk"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Redshift is a petabyte-scale data warehouse.",
        "distractorNotes": [
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code."
        ],
        "keywords": [
          "data warehouse large amounts of data"
        ]
      },
      {
        "id": "clf-q-357",
        "sourceQuestionNumber": 357,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is moving some of its on-premises IT services to the AWS Cloud. The finance department is looking to see the entire bill so it can forecast spending limits. Which AWS service can the development team use to set spending limits and receive notifications if those limits are exceeded?",
        "options": [
          "AWS Cost and Usage Reports",
          "Amazon AppStream 2.0",
          "AWS Budgets",
          "AWS Organizations consolidated billing"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Budgets sets budgets and alerts you when costs exceed them.",
        "distractorNotes": [
          "AWS Cost and Usage Reports: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser.",
          "AWS Organizations consolidated billing: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "set spending limits notifications when exceeded"
        ]
      },
      {
        "id": "clf-q-650",
        "sourceQuestionNumber": 650,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team plans to improve employee productivity by providing a way for employees to search for questions and retrieve specific answers. The engineering team wants to use a single intelligent search interface. Which AWS service fits this workload?",
        "options": [
          "Amazon Connect",
          "AWS Systems Manager",
          "AWS OpsWorks",
          "Amazon Kendra"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS OpsWorks: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon Kendra"
        ]
      },
      {
        "id": "clf-q-545",
        "sourceQuestionNumber": 545,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A developer who has no AWS Cloud experience is looking to use AWS technology to build a web application. Which AWS service should the developer use to start building the application?",
        "options": [
          "AWS Lambda",
          "Amazon Lightsail",
          "AWS Control Tower",
          "Amazon Elastic Container Service (Amazon ECS)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "AWS Control Tower: Automates setting up a multi-account AWS Organizations landing zone with prebuilt guardrails.",
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers."
        ],
        "keywords": [
          "Amazon Lightsail"
        ]
      },
      {
        "id": "clf-q-066",
        "sourceQuestionNumber": 66,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a key-value database that provides sub-millisecond latency on a large scale?",
        "options": [
          "Amazon Comprehend",
          "Amazon DynamoDB",
          "AWS Resource Explorer",
          "Amazon DocumentDB (with MongoDB compatibility)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon DynamoDB is a key-value database with very low latency at any scale (microseconds with DAX cache).",
        "distractorNotes": [
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "Amazon DocumentDB (with MongoDB compatibility): Managed document database service with MongoDB compatibility."
        ],
        "keywords": [
          "key-value sub-millisecond latency large scale"
        ]
      },
      {
        "id": "clf-q-228",
        "sourceQuestionNumber": 228,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which cloud concept is demonstrated by using AWS Compute Optimizer?",
        "options": [
          "Security validation",
          "Global reach",
          "Elasticity",
          "Rightsizing"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Compute Optimizer recommends the right size of resources = rightsizing.",
        "distractorNotes": [
          "Security validation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Global reach: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Elasticity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Compute Optimizer concept"
        ]
      },
      {
        "id": "clf-q-164",
        "sourceQuestionNumber": 164,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Well-Architected Framework, which pillar refers to the ability of a system to recover from infrastructure or service disruptions and dynamically acquire computing resources to meet demand?",
        "options": [
          "Reliability",
          "Security",
          "Operational excellence",
          "Performance efficiency"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "The Reliability pillar: recover from failures and scale to meet demand.",
        "distractorNotes": [
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operational excellence: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "recover from disruptions acquire resources to meet demand"
        ]
      },
      {
        "id": "clf-q-327",
        "sourceQuestionNumber": 327,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering uses a combination of publishers and subscribers?",
        "options": [
          "Amazon Simple Notification Service (Amazon SNS)",
          "Amazon CloudWatch",
          "AWS Database Migration Service (AWS DMS)",
          "Amazon RDS"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon SNS is a pub/sub service: publishers send to a topic, subscribers receive.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "publishers and subscribers"
        ]
      },
      {
        "id": "clf-q-663",
        "sourceQuestionNumber": 663,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to migrate Amazon EC2 instances from one AWS Region to another?",
        "options": [
          "AWS Database Migration Service (AWS DMS)",
          "Amazon API Gateway",
          "AWS Application Migration Service",
          "AWS CodePipeline"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
        "distractorNotes": [
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "Amazon API Gateway: Fully managed service for creating, publishing, securing, and monitoring REST/WebSocket APIs.",
          "AWS CodePipeline: Continuous delivery orchestrator automating build, test, and release stages."
        ],
        "keywords": [
          "AWS Application Migration Service"
        ]
      },
      {
        "id": "clf-q-168",
        "sourceQuestionNumber": 168,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which action is a security best practice for access to sensitive data that is stored in an Amazon S3 bucket?",
        "options": [
          "Configure AWS WAF to prevent unauthorized access to the S3 bucket.",
          "Configure Amazon GuardDuty to prevent unauthorized access to the S3 bucket.",
          "Activate S3 Cross-Region Replication (CRR) on the S3 bucket.",
          "Utilize IAM roles for applications that require access to the S3 bucket."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Use IAM roles for applications that need S3 access (temporary credentials, least privilege).",
        "distractorNotes": [
          "Configure AWS WAF to prevent unauthorized access to the S3 bucket.: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Configure Amazon GuardDuty to prevent unauthorized access to the S3 bucket.: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Activate S3 Cross-Region Replication (CRR) on the S3 bucket.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "access to sensitive S3 data best practice"
        ]
      },
      {
        "id": "clf-q-234",
        "sourceQuestionNumber": 234,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service will search for and identify AWS resources that are shared externally?",
        "options": [
          "AWS Fargate",
          "AWS IAM Access Analyzer",
          "AWS Budgets",
          "AWS Step Functions"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "IAM Access Analyzer finds resources shared outside your account or organization.",
        "distractorNotes": [
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS Step Functions: Visual serverless workflow orchestrator coordinating multi-step distributed tasks."
        ],
        "keywords": [
          "resources shared externally"
        ]
      },
      {
        "id": "clf-q-206",
        "sourceQuestionNumber": 206,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has to organize its resources and track AWS costs on a detailed level. The business needs to categorize costs by business department, environment, and application. Which solution fits this workload?",
        "options": [
          "Provision Amazon CloudWatch dashboards to visually organize and track costs individually.",
          "Access the AWS Billing and Cost Management dashboard to organize and track resource consumption on a detailed level.",
          "Use tags to organize the resources. Activate cost allocation tags to track AWS costs on a detailed level.",
          "Access the AWS Cost Management console to organize resources, set an AWS budget, and receive notifications of unintentional usage."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Tag your resources, then activate cost allocation tags to see costs by those tags.",
        "distractorNotes": [
          "Provision Amazon CloudWatch dashboards to visually organize and track costs individually.: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Access the AWS Billing and Cost Management dashboard to organize and track resource consumption on a detailed level.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Access the AWS Cost Management console to organize resources, set an AWS budget, and receive notifications of unintentional usage.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "track costs by department",
          "environment",
          "application"
        ]
      },
      {
        "id": "clf-q-470",
        "sourceQuestionNumber": 470,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An AWS user plans to proactively detect when an instance or account might be compromised or if there are threats from attacks. Which AWS service should the user choose?",
        "options": [
          "AWS WAF",
          "Amazon GuardDuty",
          "Amazon QuickSight",
          "AWS Fargate"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon GuardDuty detects threats such as compromised instances and accounts using ML on logs.",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts."
        ],
        "keywords": [
          "detect compromised instance or account threats"
        ]
      },
      {
        "id": "clf-q-493",
        "sourceQuestionNumber": 493,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An online retail team is looking to distribute traffic between the Amazon EC2 instances that host its website. Which AWS service or resource addresses these requirements?",
        "options": [
          "Amazon Kendra",
          "AWS WAF",
          "AWS CloudHSM",
          "Application Load Balancer"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "An Application Load Balancer spreads HTTP/HTTPS traffic across instances.",
        "distractorNotes": [
          "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS CloudHSM: Dedicated single-tenant hardware security module appliances under customer key control."
        ],
        "keywords": [
          "distribute traffic EC2 web servers"
        ]
      },
      {
        "id": "clf-q-129",
        "sourceQuestionNumber": 129,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which Amazon EC2 pricing model is the MOST cost efficient for an uninterruptible workload that runs once a year for 24 hours?",
        "options": [
          "Reserved Instances",
          "Spot Instances",
          "Dedicated Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "On-Demand Instances: no commitment and no interruption; best for short, occasional use.",
        "distractorNotes": [
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility."
        ],
        "keywords": [
          "uninterruptible once a year for 24 hours"
        ]
      },
      {
        "id": "clf-q-656",
        "sourceQuestionNumber": 656,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business aims to test a new application. Which AWS principle will help the business test the application?",
        "options": [
          "Make long-term commitments in exchange for a cost discount.",
          "Have total control over the application infrastructure.",
          "Scale up and down when needed without any long-term commitments.",
          "Manage all of the maintenance tasks associated with the cloud."
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Scale up and down when needed without any long-term commitments..",
        "distractorNotes": [
          "Make long-term commitments in exchange for a cost discount.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Have total control over the application infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Manage all of the maintenance tasks associated with the cloud.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Scale up and down when needed without any long-term commitments."
        ]
      },
      {
        "id": "clf-q-520",
        "sourceQuestionNumber": 520,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team will run a predictable compute workload on Amazon EC2 instances for the next 3 years. The workload is critical for the company. The engineering team aims to optimize costs to run the workload. Which solution addresses these requirements?",
        "options": [
          "Spot Instances",
          "On-Demand Instances",
          "Dedicated Hosts",
          "Savings Plans"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Savings Plans: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "Savings Plans"
        ]
      },
      {
        "id": "clf-q-039",
        "sourceQuestionNumber": 39,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is setting up AWS Identity and Access Management (IAM) on an AWS account. Which recommendation complies with IAM security best practices?",
        "options": [
          "Turn on multi-factor authentication (MFA) for added security during the login process.",
          "Utilize the account root user access keys for administrative tasks.",
          "Grant broad permissions so that all company employees can access the resources they need.",
          "Avoid rotating credentials to prevent issues in production applications."
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Turn on MFA (multi-factor authentication) for the root user and IAM users.",
        "distractorNotes": [
          "Utilize the account root user access keys for administrative tasks.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Grant broad permissions so that all company employees can access the resources they need.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Avoid rotating credentials to prevent issues in production applications.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "IAM security best practices"
        ]
      },
      {
        "id": "clf-q-427",
        "sourceQuestionNumber": 427,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is migrating its public website to AWS. The development team intends to host the domain name for the website on AWS. Which AWS service should the development team use to meet this requirement?",
        "options": [
          "Amazon Route 53",
          "Amazon RDS",
          "AWS Direct Connect",
          "Amazon Comprehend"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Route 53 is AWS's DNS service; it registers domains and hosts DNS records.",
        "distractorNotes": [
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification."
        ],
        "keywords": [
          "host domain name"
        ]
      },
      {
        "id": "clf-q-401",
        "sourceQuestionNumber": 401,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is looking to store its files on AWS. Users need to be able to download these files directly using a public URL. Which AWS service or feature satisfies this criterion?",
        "options": [
          "Amazon S3",
          "AWS OpsWorks",
          "Amazon Elastic File System (Amazon EFS)",
          "AWS Budgets"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon S3 stores objects that can be downloaded over HTTPS using a URL (public or pre-signed).",
        "distractorNotes": [
          "AWS OpsWorks: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports."
        ],
        "keywords": [
          "store files download with a public URL"
        ]
      },
      {
        "id": "clf-q-621",
        "sourceQuestionNumber": 621,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "A cloud architecture group is planning to migrate to the AWS Cloud. The architecture group is conducting organizational transformation and is looking to become more responsive to customer inquiries and feedback. Which task should the architecture group perform to meet these requirements, according to the AWS Cloud Adoption Framework (AWS CAF)? (Select TWO.)",
        "options": [
          "Utilize agile methods to rapidly iterate and evolve.",
          "Migrate and modernize legacy infrastructure.",
          "Utilize a new data and analytics platform to create actionable insights.",
          "Realign teams to focus on products and value streams.",
          "Provision new value propositions with new products and services."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Correct answer: Utilize agile methods to rapidly iterate and evolve. and Realign teams to focus on products and value streams..",
        "distractorNotes": [
          "Migrate and modernize legacy infrastructure.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize a new data and analytics platform to create actionable insights.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Provision new value propositions with new products and services.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Utilize agile methods to rapidly iterate and evolve.",
          "Realign teams to focus on products and value streams."
        ]
      },
      {
        "id": "clf-q-174",
        "sourceQuestionNumber": 174,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to be used to retrieve compliance reports on demand?",
        "options": [
          "AWS Certificate Manager",
          "AWS Security Hub",
          "AWS Artifact",
          "Amazon OpenSearch Service"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Artifact gives on-demand access to AWS compliance reports.",
        "distractorNotes": [
          "AWS Certificate Manager: Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine."
        ],
        "keywords": [
          "compliance reports on demand"
        ]
      },
      {
        "id": "clf-q-566",
        "sourceQuestionNumber": 566,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to develop an accessibility application that will convert text into audible speech. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon MQ",
          "Amazon Timestream",
          "AWS Direct Connect",
          "Amazon Polly"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
        "distractorNotes": [
          "Amazon MQ: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS."
        ],
        "keywords": [
          "Amazon Polly"
        ]
      },
      {
        "id": "clf-q-646",
        "sourceQuestionNumber": 646,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to visualize and manage AWS Cloud costs and usage for a specific period of time. Which AWS service or feature addresses these requirements?",
        "options": [
          "AWS Global Accelerator",
          "Consolidated billing",
          "AWS Organizations",
          "Cost Explorer"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations.",
        "distractorNotes": [
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "Consolidated billing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "AWS Cost Explorer"
        ]
      },
      {
        "id": "clf-q-268",
        "sourceQuestionNumber": 268,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise needs a fully managed file server that natively supports Microsoft workloads and file systems. The file server must also support the SMB protocol. Which AWS service should the enterprise use to meet these requirements?",
        "options": [
          "Amazon FSx for Lustre",
          "Amazon FSx for Windows File Server",
          "Amazon GuardDuty",
          "Amazon QuickSight"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon FSx for Windows File Server is a managed Windows file server with SMB and Active Directory support.",
        "distractorNotes": [
          "Amazon FSx for Lustre: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights."
        ],
        "keywords": [
          "fully managed Microsoft workloads SMB"
        ]
      },
      {
        "id": "clf-q-576",
        "sourceQuestionNumber": 576,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business needs a managed NFS file system that the business can use with its AWS compute resources. Which AWS service or feature best satisfies these criteria?",
        "options": [
          "AWS Config",
          "Amazon Neptune",
          "Amazon Elastic File System (Amazon EFS)",
          "AWS Storage Gateway Tape Gateway"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon EFS: Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
        "distractorNotes": [
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "AWS Storage Gateway Tape Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups."
        ],
        "keywords": [
          "Amazon EFS"
        ]
      },
      {
        "id": "clf-q-299",
        "sourceQuestionNumber": 299,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which task requires a user to sign in as the AWS account root user?",
        "options": [
          "The deletion of IAM users",
          "Amazon Polly",
          "The creation of an organization in AWS Organizations",
          "The deletion of an AWS account"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Closing (deleting) a standalone AWS account requires the root user.",
        "distractorNotes": [
          "The deletion of IAM users: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "The creation of an organization in AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "requires root user"
        ]
      },
      {
        "id": "clf-q-403",
        "sourceQuestionNumber": 403,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to gain insights from its data and build interactive data visualization dashboards. Which AWS service addresses these requirements?",
        "options": [
          "Amazon Connect",
          "Amazon QuickSight",
          "AWS Lambda",
          "Amazon Rekognition"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon QuickSight is a BI service for interactive dashboards and visualizations.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media."
        ],
        "keywords": [
          "insights interactive dashboards"
        ]
      },
      {
        "id": "clf-q-252",
        "sourceQuestionNumber": 252,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is a characteristic of the AWS account root user?",
        "options": [
          "The root user is the only user that can access the AWS Management Console.",
          "The root user is the first sign-in identity that is available when an AWS account is created.",
          "The root user has a password that cannot be changed.",
          "The root user is the only user that can be configured with multi-factor authentication (MFA)."
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The root user is the first identity created with the account (signs in with the account email and password).",
        "distractorNotes": [
          "The root user is the only user that can access the AWS Management Console.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The root user has a password that cannot be changed.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The root user is the only user that can be configured with multi-factor authentication (MFA).: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "root user characteristic"
        ]
      },
      {
        "id": "clf-q-448",
        "sourceQuestionNumber": 448,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Shared Responsibility Model, which task is the customer's responsibility?",
        "options": [
          "AWS Systems Manager",
          "Updating the guest operating system on Amazon EC2 instances",
          "Amazon Polly",
          "Maintaining Amazon S3 infrastructure"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Updating the guest OS on EC2 is the customer's job.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Maintaining Amazon S3 infrastructure: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "customer's responsibility"
        ]
      },
      {
        "id": "clf-q-321",
        "sourceQuestionNumber": 321,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a relational database compatible with MySQL and PostgreSQL?",
        "options": [
          "Amazon Lightsail",
          "Amazon Aurora",
          "Amazon Neptune",
          "Amazon SageMaker"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Aurora is compatible with MySQL and PostgreSQL.",
        "distractorNotes": [
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models."
        ],
        "keywords": [
          "relational MySQL and PostgreSQL compatible"
        ]
      },
      {
        "id": "clf-q-188",
        "sourceQuestionNumber": 188,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is building an application that requires the ability to send, store, and receive messages between application components. The enterprise has another requirement to process messages in first-in, first-out (FIFO) order. Which AWS service should the enterprise use?",
        "options": [
          "AWS Resource Explorer",
          "Amazon Simple Queue Service (Amazon SQS)",
          "AWS Direct Connect",
          "Amazon Simple Notification Service (Amazon SNS)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon SQS FIFO queues store messages and deliver them in first-in, first-out order.",
        "distractorNotes": [
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "Amazon Simple Notification Service (Amazon SNS): Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out."
        ],
        "keywords": [
          "send",
          "store",
          "receive messages FIFO order"
        ]
      },
      {
        "id": "clf-q-167",
        "sourceQuestionNumber": 167,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below is an AWS value proposition that describes a user's ability to scale infrastructure based on demand?",
        "options": [
          "Speed of innovation",
          "Decoupled architecture",
          "Resource elasticity",
          "Global deployment"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Resource elasticity: scale resources up and down with demand.",
        "distractorNotes": [
          "Speed of innovation: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Decoupled architecture: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Global deployment: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "scale based on demand"
        ]
      },
      {
        "id": "clf-q-162",
        "sourceQuestionNumber": 162,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization plans to migrate its application to AWS and run the application on Amazon EC2 instances. The application will have continuous usage for 1 year. Which EC2 instance purchasing option best satisfies these criteria most cost-effectively?",
        "options": [
          "Dedicated Hosts",
          "Reserved Instances",
          "On-Demand Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Reserved Instances: up to 72% off for a 1- or 3-year commitment.",
        "distractorNotes": [
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice."
        ],
        "keywords": [
          "continuous use for 1 year"
        ]
      },
      {
        "id": "clf-q-431",
        "sourceQuestionNumber": 431,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group runs a legacy workload in an existing on-premises facility. The architecture group intends to migrate the workload to AWS. The architecture group does not want to make any changes to the workload. Which migration strategy should the architecture group use?",
        "options": [
          "Rehost",
          "Refactor",
          "Retain",
          "Repurchase"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Rehost (lift and shift): move the application as it is.",
        "distractorNotes": [
          "Refactor: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Retain: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Repurchase: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "legacy workload no changes"
        ]
      }
    ]
  },
  {
    "id": "mock-08",
    "number": 8,
    "title": "Mock Test 08",
    "subtitle": "CLF-C02 Full Simulation — AI/ML Services, DevTools & Purchasing Models",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-442",
        "sourceQuestionNumber": 442,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "Which TWO options accurately represent advantages of moving to the AWS Cloud? (Select TWO.)",
        "options": [
          "Users benefit from massive economies of scale.",
          "Users can implement all AWS services in seconds.",
          "AWS assumes all responsibility for the security of infrastructure and applications.",
          "Users experience increased speed and agility.",
          "Users can move hardware from their data center to AWS Cloud environments."
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Increased speed and agility. • Massive economies of scale.",
        "distractorNotes": [
          "Users can implement all AWS services in seconds.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS assumes all responsibility for the security of infrastructure and applications.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Users can move hardware from their data center to AWS Cloud environments.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "advantages of AWS choose two"
        ]
      },
      {
        "id": "clf-q-514",
        "sourceQuestionNumber": 514,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to companies use to subscribe to RSS feeds for updates about all AWS service issues?",
        "options": [
          "Amazon CloudFront",
          "AWS Cost Anomaly Detection",
          "AWS CodeCommit",
          "AWS Health Dashboard"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events.",
        "distractorNotes": [
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service."
        ],
        "keywords": [
          "AWS Health Dashboard"
        ]
      },
      {
        "id": "clf-q-653",
        "sourceQuestionNumber": 653,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is looking to run its application's code without having to provision and manage servers. Which AWS service satisfies this criterion?",
        "options": [
          "AWS Lambda",
          "Amazon CodeGuru",
          "AWS CodeDeploy",
          "AWS Organizations"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
        "distractorNotes": [
          "Amazon CodeGuru: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing."
        ],
        "keywords": [
          "AWS Lambda"
        ]
      },
      {
        "id": "clf-q-391",
        "sourceQuestionNumber": 391,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group intends to migrate a company's on-premises container infrastructure to the AWS Cloud. The architecture group wants to prevent unplanned administration and operation cost and adapt to a serverless architecture. Which AWS service addresses these requirements?",
        "options": [
          "AWS Fargate",
          "Amazon OpenSearch Service",
          "Amazon Connect",
          "AWS CloudFormation"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Fargate runs containers without managing servers.",
        "distractorNotes": [
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates."
        ],
        "keywords": [
          "containers serverless no admin cost"
        ]
      },
      {
        "id": "clf-q-527",
        "sourceQuestionNumber": 527,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering helps users plan and track their server and application inventory migration data to AWS?",
        "options": [
          "AWS Application Migration Service",
          "AWS Migration Hub",
          "AWS CodeDeploy",
          "Amazon EMR"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status.",
        "distractorNotes": [
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS."
        ],
        "keywords": [
          "AWS Migration Hub"
        ]
      },
      {
        "id": "clf-q-189",
        "sourceQuestionNumber": 189,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a browser-based, pre-authenticated service that can be launched directly from the AWS Management Console?",
        "options": [
          "AWS CloudShell",
          "AWS Lightsail",
          "AWS API",
          "AWS Cloud9"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudShell opens a shell in the browser, already logged in, with the AWS CLI installed.",
        "distractorNotes": [
          "AWS Lightsail: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS API: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "browser-based pre-authenticated from the console"
        ]
      },
      {
        "id": "clf-q-383",
        "sourceQuestionNumber": 383,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator deploys its application on Amazon EC2 instances. The application occasionally experiences sudden increases in demand. The operator intends to ensure that its application can respond to changes in demand at the lowest possible cost. Which AWS service or concept fits this workload?",
        "options": [
          "Amazon Lex",
          "AWS Well-Architected Framework",
          "AWS Compute Optimizer",
          "AWS Auto Scaling"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Auto Scaling adds capacity when demand rises and removes it when demand falls.",
        "distractorNotes": [
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS Well-Architected Framework: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing."
        ],
        "keywords": [
          "sudden demand lowest cost"
        ]
      },
      {
        "id": "clf-q-413",
        "sourceQuestionNumber": 413,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is looking to use Amazon EC2 instances for a stable production workload that will run for 1 year. Which instance purchasing option fits these workload requirements at the lowest possible cost?",
        "options": [
          "Reserved Instances",
          "Spot Instances",
          "On-Demand Instances",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Reserved Instances give up to 72% off for a 1- or 3-year commitment.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "stable production 1 year"
        ]
      },
      {
        "id": "clf-q-380",
        "sourceQuestionNumber": 380,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team is running a reporting web server application on Amazon EC2 instances. The application runs once every week and once again at the end of the month. The EC2 instances can be shut down when they are not in use. What is the MOST cost-effective billing model for this use case?",
        "options": [
          "On-Demand Instances",
          "On-Demand Capacity Reservations",
          "Standard Reserved Instances",
          "Convertible Reserved Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "On-Demand Instances: pay only while running, no commitment.",
        "distractorNotes": [
          "On-Demand Capacity Reservations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Standard Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "runs weekly and month-end shut down when not used"
        ]
      },
      {
        "id": "clf-q-192",
        "sourceQuestionNumber": 192,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization hosts an application on multiple Amazon EC2 instances. The application uses Amazon Simple Notification Service (Amazon SNS) to send messages. Which AWS service or feature will give the application permission to access required AWS services?",
        "options": [
          "IAM roles",
          "AWS Security Hub",
          "Amazon GuardDuty",
          "AWS Certificate Manager (ACM)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "IAM roles give the application temporary permissions to call AWS services.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates."
        ],
        "keywords": [
          "EC2 app permission to access SNS"
        ]
      },
      {
        "id": "clf-q-382",
        "sourceQuestionNumber": 382,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is moving its development and test environments to AWS to increase agility and reduce cost. Because these are not production workloads and the servers are not fully utilized, occasional unavailability is acceptable. What is the MOST cost-effective Amazon EC2 pricing model that addresses these requirements?",
        "options": [
          "Dedicated Hosts",
          "Spot Instances",
          "Reserved Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Spot Instances: up to 90% off; can be interrupted.",
        "distractorNotes": [
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "dev and test occasional unavailability OK"
        ]
      },
      {
        "id": "clf-q-115",
        "sourceQuestionNumber": 115,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A social media company intends to protect its web application from common web exploits such as SQL injections and cross-site scripting. Which AWS service addresses these requirements?",
        "options": [
          "Amazon CloudWatch",
          "Amazon EventBridge",
          "AWS WAF",
          "AWS Storage Gateway"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS WAF blocks common web exploits such as SQL injection and XSS.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups."
        ],
        "keywords": [
          "SQL injection cross-site scripting"
        ]
      },
      {
        "id": "clf-q-254",
        "sourceQuestionNumber": 254,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Developers want to automate provisioning and management of AWS infrastructure directly from shell scripts. Which AWS tool fits this workflow?",
        "options": [
          "AWS Systems Manager Session Manager",
          "Elastic Load Balancing",
          "AWS Cloud Adoption Framework (AWS CAF)",
          "AWS CLI"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The AWS CLI lets you manage AWS services with commands and scripts.",
        "distractorNotes": [
          "AWS Systems Manager Session Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cloud Adoption Framework (AWS CAF): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "provision and manage AWS services scripts"
        ]
      },
      {
        "id": "clf-q-336",
        "sourceQuestionNumber": 336,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering or resource can identify and provide reports on IAM resources in one AWS account that is shared with another AWS account?",
        "options": [
          "IAM credential report",
          "AWS Identity and Access Management Access Analyzer",
          "Amazon Cognito user pool",
          "AWS IAM Identity Center (AWS Single Sign-On)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "IAM Access Analyzer finds resources shared with other accounts.",
        "distractorNotes": [
          "IAM credential report: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Cognito user pool: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS IAM Identity Center (AWS Single Sign-On): Central SSO portal managing workforce access to multiple AWS accounts and SAML apps."
        ],
        "keywords": [
          "IAM resources shared with another account reports"
        ]
      },
      {
        "id": "clf-q-306",
        "sourceQuestionNumber": 306,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business must move 75 petabytes of data from its on-premises data centers to AWS. Which AWS service should the business use to meet these requirements most cost-effectively?",
        "options": [
          "AWS Snowball Edge Storage Optimized",
          "Amazon Kinesis",
          "AWS Snowmobile",
          "AWS Direct Connect"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Snowmobile was a truck holding up to 100 PB, the answer for 10 PB+ offline transfers.",
        "distractorNotes": [
          "AWS Snowball Edge Storage Optimized: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS."
        ],
        "keywords": [
          "75 petabytes most cost-effective"
        ]
      },
      {
        "id": "clf-q-363",
        "sourceQuestionNumber": 363,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator must check for IAM access keys that have not been rotated recently. Which AWS service should the operator use to meet this requirement?",
        "options": [
          "AWS CodeDeploy",
          "AWS CodeBuild",
          "AWS Trusted Advisor",
          "AWS WAF"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Trusted Advisor has a security check for IAM access keys that haven't been rotated.",
        "distractorNotes": [
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns."
        ],
        "keywords": [
          "access keys not rotated"
        ]
      },
      {
        "id": "clf-q-387",
        "sourceQuestionNumber": 387,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to use a centralized AWS service to enforce compliance with the organizational business standards. The development team wants to use an AWS service that can govern and control who can deploy, manage, and decommission AWS resources. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS Security Hub",
          "Amazon EventBridge",
          "Amazon CloudWatch",
          "AWS Service Catalog"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Service Catalog lets admins publish approved products and control who can launch and manage them.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "enforce standards control who deploys and manages resources"
        ]
      },
      {
        "id": "clf-q-368",
        "sourceQuestionNumber": 368,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service can a user configure to limit network access at the subnet level?",
        "options": [
          "Security group",
          "Network ACL",
          "AWS Shield",
          "AWS Elastic Beanstalk"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Network ACLs control traffic in and out of subnets.",
        "distractorNotes": [
          "Security group: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code."
        ],
        "keywords": [
          "subnet level"
        ]
      },
      {
        "id": "clf-q-144",
        "sourceQuestionNumber": 144,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department must continuously run an experimental workload on an Amazon EC2 instance and stop the instance after 12 hours. Which instance purchasing option best addresses this need most cost-effectively?",
        "options": [
          "Spot Instances",
          "On-Demand Instances",
          "Dedicated Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "On-Demand Instances: no commitment, no interruption; good for short jobs.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "run continuously stop after 12 hours"
        ]
      },
      {
        "id": "clf-q-293",
        "sourceQuestionNumber": 293,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator wants a web application to interact with various AWS services. Which AWS service or resource satisfies this criterion?",
        "options": [
          "AWS Marketplace",
          "AWS Management Console",
          "AWS CloudShell",
          "AWS CLI"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "The AWS Management Console is the web interface for working with AWS services.",
        "distractorNotes": [
          "AWS Marketplace: Curated digital catalog where customers procure and deploy third-party SaaS and AMI software.",
          "AWS CloudShell: Browser-based pre-authenticated shell inside the Management Console.",
          "AWS CLI: Unified terminal command-line tool for automating and scripting AWS API operations."
        ],
        "keywords": [
          "interact with AWS services web"
        ]
      },
      {
        "id": "clf-q-223",
        "sourceQuestionNumber": 223,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator website is experiencing DDoS attacks. Which AWS service can help protect the operator website against these attacks?",
        "options": [
          "Amazon GuardDuty",
          "AWS Shield",
          "AWS Resource Access Manager",
          "AWS Application Discovery Service"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Shield protects websites and applications against DDoS attacks.",
        "distractorNotes": [
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "AWS Resource Access Manager: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration."
        ],
        "keywords": [
          "DDoS attacks website"
        ]
      },
      {
        "id": "clf-q-648",
        "sourceQuestionNumber": 648,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise purchased Amazon EC2 Standard Reserved Instances (RIs) for a workload within the AWS Cloud. The enterprise must move part of the workload to an instance family that does not match the instance family of these Standard RIs. How can the enterprise take advantage of the Standard RIs that it no longer needs?",
        "options": [
          "Convert the Standard RIs to Savings Plans",
          "Sell the Standard RIs as a third-party seller on the AWS Marketplace",
          "Sell the Standard RIs on the Amazon EC2 Reserved Instance Marketplace",
          "Contact the AWS Support team, and ask the team to sell the Standard RIs"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
        "distractorNotes": [
          "Convert the Standard RIs to Savings Plans: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda.",
          "Sell the Standard RIs as a third-party seller on the AWS Marketplace: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Contact the AWS Support team, and ask the team to sell the Standard RIs: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon EC2"
        ]
      },
      {
        "id": "clf-q-290",
        "sourceQuestionNumber": 290,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team plans to allow users to authenticate and authorize multiple AWS accounts by using a single set of credentials. Which AWS service or resource satisfies this criterion?",
        "options": [
          "IAM user",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "Amazon Rekognition",
          "AWS Control Tower"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS IAM Identity Center provides single sign-on to multiple AWS accounts and applications.",
        "distractorNotes": [
          "IAM user: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "AWS Control Tower: Automates setting up a multi-account AWS Organizations landing zone with prebuilt guardrails."
        ],
        "keywords": [
          "multiple AWS accounts single set of credentials"
        ]
      },
      {
        "id": "clf-q-034",
        "sourceQuestionNumber": 34,
        "domain": "cloud-concepts",
        "type": "multiple",
        "selectCount": 2,
        "question": "What does the concept of agility mean in AWS Cloud computing? (Select TWO.)",
        "options": [
          "The speed at which AWS resources are implemented",
          "The speed at which AWS creates new AWS Regions",
          "The elimination of wasted capacity",
          "The ability to experiment quickly",
          "The low cost of entry into cloud computing"
        ],
        "correctIndices": [
          0,
          3
        ],
        "explanation": "Agility = get resources in minutes instead of weeks, so you can experiment and innovate quickly.",
        "distractorNotes": [
          "The speed at which AWS creates new AWS Regions: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The elimination of wasted capacity: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The low cost of entry into cloud computing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "agility choose two"
        ]
      },
      {
        "id": "clf-q-328",
        "sourceQuestionNumber": 328,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is in the early stages of planning a migration to AWS. The enterprise aims to obtain the monthly predicted total AWS cost of ownership for future Amazon EC2 instances and associated storage. Which AWS service or tool should the enterprise use to meet these requirements?",
        "options": [
          "Amazon Athena",
          "AWS Pricing Calculator",
          "Amazon QuickSight",
          "AWS Application Migration Service"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Pricing Calculator estimates the cost of planned resources before you build.",
        "distractorNotes": [
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "predicted monthly cost future EC2 and storage"
        ]
      },
      {
        "id": "clf-q-596",
        "sourceQuestionNumber": 596,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business wants an AWS service that can automate software deployment in Amazon EC2 instances and on-premises instances. Which AWS service satisfies this criterion?",
        "options": [
          "AWS CodeCommit",
          "Amazon Lex",
          "AWS CloudTrail",
          "AWS CodeDeploy"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
        "distractorNotes": [
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking."
        ],
        "keywords": [
          "AWS CodeDeploy"
        ]
      },
      {
        "id": "clf-q-086",
        "sourceQuestionNumber": 86,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service improves network performance by sending traffic through the AWS worldwide network infrastructure?",
        "options": [
          "Route table",
          "Amazon VPC",
          "AWS App Runner",
          "AWS Global Accelerator"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Global Accelerator sends user traffic over the AWS global network instead of the public internet.",
        "distractorNotes": [
          "Route table: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region.",
          "AWS App Runner: Fully managed service that builds and deploys containerized web apps directly from source or images."
        ],
        "keywords": [
          "improve performance AWS global network"
        ]
      },
      {
        "id": "clf-q-428",
        "sourceQuestionNumber": 428,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise uses a third-party identity provider (IdP). The enterprise aims to provide its employees with access to AWS accounts and services without requiring another set of login credentials. Which AWS service satisfies this criterion?",
        "options": [
          "AWS IAM Identity Center",
          "Amazon Cognito",
          "AWS Resource Access Manager (AWS RAM)",
          "AWS Directory Service"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS IAM Identity Center connects to your existing identity provider (e.g., Okta, Microsoft Entra ID) for single sign-on to AWS accounts.",
        "distractorNotes": [
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS Resource Access Manager (AWS RAM): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Directory Service: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "third-party IdP no extra login"
        ]
      },
      {
        "id": "clf-q-523",
        "sourceQuestionNumber": 523,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A university receives a grant to conduct research by using AWS services. The research team is required to make sure the grant money lasts for the entire school year. The team has decided on a monthly allocation that adds up to the total grant amount. Which AWS service or feature will notify the team if spending exceeds the planned amount?",
        "options": [
          "Cost allocation tags",
          "AWS Budgets",
          "Cost categories",
          "Amazon Connect"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
        "distractorNotes": [
          "Cost allocation tags: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost categories: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows."
        ],
        "keywords": [
          "AWS Budgets"
        ]
      },
      {
        "id": "clf-q-610",
        "sourceQuestionNumber": 610,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which design principle is related to the reliability pillar according to the AWS Well-Architected Framework?",
        "options": [
          "Go global in minutes",
          "Analyze and attribute to expenditure",
          "Test recovery procedures",
          "Experiment more often"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Test recovery procedures.",
        "distractorNotes": [
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Analyze and attribute to expenditure: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Experiment more often: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Test recovery procedures"
        ]
      },
      {
        "id": "clf-q-023",
        "sourceQuestionNumber": 23,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to protect its AWS Cloud information, systems, and assets while performing risk assessment and mitigation tasks. Which pillar of the AWS Well-Architected Framework is supported by these goals?",
        "options": [
          "Security",
          "Reliability",
          "Operational excellence",
          "Cost optimization"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "The Security pillar is about protecting data, systems and assets.",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operational excellence: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "protect information and assets risk assessment"
        ]
      },
      {
        "id": "clf-q-502",
        "sourceQuestionNumber": 502,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization uses Amazon RDS for a product database. The organization plans to ensure the database is highly available. Which feature of Amazon RDS fulfills this requirement?",
        "options": [
          "Multi-AZ deployment",
          "Read replicas",
          "Reserved Instances",
          "Blue/green deployment"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Multi-AZ deployment.",
        "distractorNotes": [
          "Read replicas: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Blue/green deployment: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Multi-AZ deployment"
        ]
      },
      {
        "id": "clf-q-521",
        "sourceQuestionNumber": 521,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is looking to estimate the cost for its AWS architecture solution before migration. Which AWS service or feature satisfies this criterion?",
        "options": [
          "AWS Resource Explorer",
          "AWS Pricing Calculator",
          "Amazon Detective",
          "AWS CodeBuild"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills.",
        "distractorNotes": [
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts."
        ],
        "keywords": [
          "AWS Pricing Calculator"
        ]
      },
      {
        "id": "clf-q-319",
        "sourceQuestionNumber": 319,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which Amazon S3 feature or storage class uses the AWS backbone network and edge locations to reduce latencies from the end user to Amazon S3?",
        "options": [
          "S3 Cross-Region Replication",
          "S3 Event Notifications",
          "S3 Standard-Infrequent Access (S3 Standard-IA)",
          "S3 Transfer Acceleration"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "S3 Transfer Acceleration routes uploads and downloads through edge locations and the AWS network.",
        "distractorNotes": [
          "S3 Cross-Region Replication: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Event Notifications: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "S3 Standard-Infrequent Access (S3 Standard-IA): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS backbone edge locations reduce latency to S3"
        ]
      },
      {
        "id": "clf-q-078",
        "sourceQuestionNumber": 78,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A developer must maintain a development environment infrastructure and a production environment infrastructure in a repeatable fashion. Which AWS service should the developer use to meet these requirements?",
        "options": [
          "Amazon EC2",
          "AWS CloudFormation",
          "AWS IoT Device Defender",
          "AWS Ground Station"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudFormation templates create identical environments again and again.",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "AWS IoT Device Defender: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Ground Station: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "dev and prod environments repeatable"
        ]
      },
      {
        "id": "clf-q-311",
        "sourceQuestionNumber": 311,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group intends to deploy some of its resources on AWS. To meet regulatory requirements, the data must remain local and on premises. There must be low latency between AWS and the architecture group resources. Which AWS service or feature can be used to meet these requirements?",
        "options": [
          "Availability Zones",
          "AWS Wavelength Zones",
          "AWS Local Zones",
          "AWS Outposts"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Outposts puts AWS infrastructure in your data center, so data stays local.",
        "distractorNotes": [
          "Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Wavelength Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Local Zones: AWS infrastructure deployments placed close to major metro areas for single-digit ms latency."
        ],
        "keywords": [
          "data must stay on premises low latency"
        ]
      },
      {
        "id": "clf-q-491",
        "sourceQuestionNumber": 491,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which advantage of cloud computing allows users to scale resources up and down based on the amount of load that an application supports?",
        "options": [
          "Stop guessing capacity",
          "Go global in minutes",
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Benefit from massive economies of scale"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Stop guessing capacity: scale as needed instead of predicting.",
        "distractorNotes": [
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Trade upfront capital outlays for pay-as-you-go variable charges: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Benefit from massive economies of scale: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "scale up and down based on load"
        ]
      },
      {
        "id": "clf-q-356",
        "sourceQuestionNumber": 356,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has to consolidate the billing for multiple AWS accounts. The business needs to use one account to pay on behalf of all the other accounts. Which AWS service or tool should the business use to meet this requirement?",
        "options": [
          "Amazon SES",
          "AWS Trusted Advisor",
          "Amazon S3",
          "AWS Organizations"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Organizations provides consolidated billing: the management account pays for all member accounts.",
        "distractorNotes": [
          "Amazon SES: Scalable cloud email sending and receiving service for transactional and bulk mail.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs."
        ],
        "keywords": [
          "consolidate billing one account pays for all"
        ]
      },
      {
        "id": "clf-q-287",
        "sourceQuestionNumber": 287,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to generate a list of IAM users. The development team also wants to view the status of various credentials that are associated with the users, such as password, access keys, and multi-factor authentication (MFA) devices. Which AWS service or feature fits this workload?",
        "options": [
          "AWS Cost and Usage Report",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "AWS Identity and Access Management Access Analyzer",
          "IAM credential report"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The IAM credential report lists all users and the status of their credentials.",
        "distractorNotes": [
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3.",
          "AWS IAM Identity Center (AWS Single Sign-On): Central SSO portal managing workforce access to multiple AWS accounts and SAML apps.",
          "AWS Identity and Access Management Access Analyzer: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "list IAM users status of passwords",
          "access keys",
          "MFA"
        ]
      },
      {
        "id": "clf-q-636",
        "sourceQuestionNumber": 636,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business wants a fully managed service that centralizes and automates data protection across AWS services and hybrid workloads. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS Shield",
          "AWS Compute Optimizer",
          "AWS Global Accelerator",
          "AWS Backup"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services.",
        "distractorNotes": [
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs."
        ],
        "keywords": [
          "AWS Backup"
        ]
      },
      {
        "id": "clf-q-103",
        "sourceQuestionNumber": 103,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is using a third-party service to back up 10 TB of data to a tape library. The on-premises backup server is running out of space. The operator intends to use AWS services for the backups without changing its existing backup workflows. Which AWS service should the operator use to meet these requirements?",
        "options": [
          "AWS Storage Gateway",
          "AWS X-Ray",
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon Elastic Block Store (Amazon EBS)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Storage Gateway (Tape Gateway) acts as a virtual tape library, so existing backup software works unchanged; tapes are stored in S3/Glacier.",
        "distractorNotes": [
          "AWS X-Ray: Distributed tracing service helping developers analyze and debug microservices requests.",
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon Elastic Block Store (Amazon EBS): Block-level persistent storage volumes attached to individual EC2 instances within an AZ."
        ],
        "keywords": [
          "tape backup keep existing backup workflow"
        ]
      },
      {
        "id": "clf-q-212",
        "sourceQuestionNumber": 212,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows users to model and provision AWS resources using common programming languages?",
        "options": [
          "AWS Cloud Development Kit (AWS CDK)",
          "AWS Direct Connect",
          "Amazon Transcribe",
          "AWS CodePipeline"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CDK lets you define infrastructure in languages such as Python and TypeScript.",
        "distractorNotes": [
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "AWS CodePipeline: Continuous delivery orchestrator automating build, test, and release stages."
        ],
        "keywords": [
          "provision resources programming languages"
        ]
      },
      {
        "id": "clf-q-519",
        "sourceQuestionNumber": 519,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm migrated to the AWS Cloud. Now the firm pays for services on an as-needed basis. Which advantage of cloud computing is the firm benefiting from?",
        "options": [
          "Increase speed and agility",
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Go global in minutes",
          "Stop spending money running and maintaining data centers"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Trade upfront capital outlays for pay-as-you-go variable charges.",
        "distractorNotes": [
          "Increase speed and agility: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Stop spending money running and maintaining data centers: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Trade upfront capital outlays for pay-as-you-go variable charges"
        ]
      },
      {
        "id": "clf-q-193",
        "sourceQuestionNumber": 193,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A user has limited knowledge of AWS services, but is looking to quickly deploy a scalable Node.js application on AWS. Which service should be used to deploy the application?",
        "options": [
          "Amazon DynamoDB",
          "AWS CloudFormation",
          "Amazon Transcribe",
          "AWS Elastic Beanstalk"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Elastic Beanstalk deploys the app and handles servers, scaling and load balancing for you.",
        "distractorNotes": [
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts."
        ],
        "keywords": [
          "limited AWS knowledge deploy Node.js app quickly"
        ]
      },
      {
        "id": "clf-q-276",
        "sourceQuestionNumber": 276,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is migrating to the AWS Cloud. The business aims to understand and identify potential security misconfigurations or unexpected behaviors. The business wants to prioritize any protective controls it might need. Which AWS Cloud Adoption Framework (AWS CAF) security perspective capability best satisfies these criteria?",
        "options": [
          "Threat detection",
          "Identity and access management",
          "Availability and continuity management",
          "Platform engineering"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Threat detection: understand and identify security misconfigurations, threats and unexpected behavior.",
        "distractorNotes": [
          "Identity and access management: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Availability and continuity management: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Platform engineering: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF Security misconfigurations or unexpected behavior prioritize controls"
        ]
      },
      {
        "id": "clf-q-340",
        "sourceQuestionNumber": 340,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to migrate its on-premises NoSQL workload to Amazon DynamoDB. Which AWS service fulfills this requirement?",
        "options": [
          "AWS Snowcone",
          "AWS Migration Hub",
          "Migration Evaluator",
          "AWS Database Migration Service (AWS DMS)"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS DMS migrates databases, including NoSQL sources (e.g., MongoDB) to DynamoDB.",
        "distractorNotes": [
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes).",
          "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status.",
          "Migration Evaluator: Business-case assessment tool estimating on-premises TCO and cloud migration savings."
        ],
        "keywords": [
          "NoSQL to DynamoDB"
        ]
      },
      {
        "id": "clf-q-067",
        "sourceQuestionNumber": 67,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is deploying a machine learning (ML) research project that will require a lot of compute power over several months. The ML processing jobs do not need to run at specific times. Which Amazon EC2 instance purchasing option addresses these requirements at the lowest cost?",
        "options": [
          "Spot Instances",
          "Dedicated Instances",
          "On-Demand Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Spot Instances are the cheapest (up to 90% off) for jobs that can run anytime and tolerate interruption.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "ML jobs flexible timing lowest cost"
        ]
      },
      {
        "id": "clf-q-394",
        "sourceQuestionNumber": 394,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service gives users the ability to connect VPCs and on-premises networks to a central hub?",
        "options": [
          "Customer gateway",
          "Internet gateway",
          "Virtual private gateway",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Transit Gateway is a central hub connecting VPCs and on-premises networks.",
        "distractorNotes": [
          "Customer gateway: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Internet gateway: Horizontally scaled VPC component enabling public internet ingress and egress.",
          "Virtual private gateway: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "connect VPCs and on-premises central hub"
        ]
      },
      {
        "id": "clf-q-158",
        "sourceQuestionNumber": 158,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A user plans to securely automate the management and rotation of credentials that are shared between applications, while spending the least amount of time on managing tasks. Which AWS service or feature can be used to accomplish this?",
        "options": [
          "AWS Secrets Manager",
          "AWS Key Management Service (AWS KMS)",
          "Server-side encryption",
          "AWS CloudHSM"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Secrets Manager stores credentials and rotates them automatically.",
        "distractorNotes": [
          "AWS Key Management Service (AWS KMS): Managed cryptographic key service integrating encryption across AWS storage and databases.",
          "Server-side encryption: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CloudHSM: Dedicated single-tenant hardware security module appliances under customer key control."
        ],
        "keywords": [
          "rotate credentials automatically least effort"
        ]
      },
      {
        "id": "clf-q-214",
        "sourceQuestionNumber": 214,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which option below acts as an instance-level firewall to control inbound and outbound access?",
        "options": [
          "Virtual private gateways",
          "Network access control list",
          "Security groups",
          "AWS Trusted Advisor"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Security groups are firewalls at the instance level for inbound and outbound traffic.",
        "distractorNotes": [
          "Virtual private gateways: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Network access control list: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "instance-level firewall"
        ]
      },
      {
        "id": "clf-q-619",
        "sourceQuestionNumber": 619,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has data lakes designed for high performance computing (HPC) workloads. Which Amazon EC2 instance type should the firm use to meet these requirements?",
        "options": [
          "General purpose instances",
          "Memory optimized instances",
          "Compute optimized instances",
          "Storage optimized instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Compute optimized instances.",
        "distractorNotes": [
          "General purpose instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Memory optimized instances: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Storage optimized instances: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Compute optimized instances"
        ]
      },
      {
        "id": "clf-q-230",
        "sourceQuestionNumber": 230,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An organization expects a continuous, stateful EC2 production workload to run uninterrupted for 3 years. Which purchasing model maximizes cost savings?",
        "options": [
          "Spot Instances",
          "Dedicated Instances",
          "Reserved Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Reserved Instances (3-year term) give the biggest discount for steady, long-running workloads.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "stateful 3 years cost-effective"
        ]
      },
      {
        "id": "clf-q-467",
        "sourceQuestionNumber": 467,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which component must be attached to a VPC to enable inbound internet access?",
        "options": [
          "VPC endpoint",
          "Internet gateway",
          "NAT gateway",
          "VPN connection"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "An internet gateway lets traffic flow between the internet and the VPC.",
        "distractorNotes": [
          "VPC endpoint: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates.",
          "VPN connection: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "VPC inbound internet access"
        ]
      },
      {
        "id": "clf-q-555",
        "sourceQuestionNumber": 555,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which VPC component can a company use to set up a virtual firewall at the Amazon EC2 instance level?",
        "options": [
          "Security group",
          "Network ACL",
          "Route table",
          "NAT gateway"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Security group.",
        "distractorNotes": [
          "Network ACL: Stateless subnet-level VPC firewalls supporting explicit allow and deny rules.",
          "Route table: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates."
        ],
        "keywords": [
          "Security group"
        ]
      },
      {
        "id": "clf-q-275",
        "sourceQuestionNumber": 275,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which mechanism allows developers to access AWS services from application code?",
        "options": [
          "AWS Management Console",
          "Amazon CloudFront",
          "AWS CodePipeline",
          "AWS Software Development Kit"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS SDKs let developers call AWS services from code.",
        "distractorNotes": [
          "AWS Management Console: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS CodePipeline: Continuous delivery orchestrator automating build, test, and release stages."
        ],
        "keywords": [
          "access AWS from application code"
        ]
      },
      {
        "id": "clf-q-175",
        "sourceQuestionNumber": 175,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering enables users to check for vulnerabilities on Amazon EC2 instances by using predefined assessment templates?",
        "options": [
          "AWS Shield",
          "Amazon Inspector",
          "AWS Storage Gateway",
          "AWS Global Accelerator"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Inspector checks EC2 instances for vulnerabilities (it now scans automatically and continuously).",
        "distractorNotes": [
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs."
        ],
        "keywords": [
          "vulnerabilities on EC2"
        ]
      },
      {
        "id": "clf-q-294",
        "sourceQuestionNumber": 294,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is migrating its applications from on-premises to the AWS Cloud. The department plans to ensure that the applications are assigned only the minimum permissions that are needed to perform all operations. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon AppStream 2.0",
          "AWS Identity and Access Management (IAM)",
          "Amazon Macie",
          "Amazon Transcribe"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS IAM lets you grant least-privilege permissions to applications (roles and policies).",
        "distractorNotes": [
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser.",
          "Amazon Macie: ML-powered data security service that discovers PII and sensitive data stored in S3.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts."
        ],
        "keywords": [
          "minimum permissions"
        ]
      },
      {
        "id": "clf-q-622",
        "sourceQuestionNumber": 622,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization that is planning to migrate to the AWS Cloud is based in an isolated area that has limited internet connectivity. The organization is required to perform local data processing on premises. The organization needs a solution that can operate without a stable internet connection. Which AWS service addresses these requirements?",
        "options": [
          "AWS Storage Gateway",
          "Amazon OpenSearch Service",
          "AWS Resource Explorer",
          "AWS Snowball Edge"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Snowball Edge: Ruggedized physical data transport and local edge-compute appliance for disconnected sites.",
        "distractorNotes": [
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "AWS Resource Explorer: Cross-Region resource search and discovery console."
        ],
        "keywords": [
          "AWS Snowball Edge"
        ]
      },
      {
        "id": "clf-q-564",
        "sourceQuestionNumber": 564,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department plans to perform a one-time migration of a large dataset with millions of files from its local corporate data center to the AWS Cloud. Which AWS service should the department use for the migration?",
        "options": [
          "AWS Batch",
          "AWS Database Migration Service (AWS DMS)",
          "AWS DataSync",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
        "distractorNotes": [
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "AWS DataSync"
        ]
      },
      {
        "id": "clf-q-073",
        "sourceQuestionNumber": 73,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering can be used to create a private connection between an on-premises workload and an AWS Cloud workload?",
        "options": [
          "AWS PrivateLink",
          "AWS Amplify",
          "Amazon Route 53",
          "AWS Direct Connect"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Direct Connect is a private, dedicated connection from your data center to AWS.",
        "distractorNotes": [
          "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet.",
          "AWS Amplify: Toolchain and hosting platform for building scalable web and mobile frontends.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "private connection on-premises to AWS"
        ]
      },
      {
        "id": "clf-q-496",
        "sourceQuestionNumber": 496,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business uses Amazon Aurora as its database service. The business aims to encrypt its databases and database backups. Which party manages the encryption of the database clusters and database snapshots, under the AWS Shared Responsibility Model?",
        "options": [
          "AWS Marketplace partners",
          "AWS",
          "The company",
          "Third-party partners"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "The customer chooses and manages encryption of its data (enabling encryption and choosing keys).",
        "distractorNotes": [
          "AWS Marketplace partners: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Third-party partners: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Aurora encrypt databases and snapshots"
        ]
      },
      {
        "id": "clf-q-169",
        "sourceQuestionNumber": 169,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is looking to know more about the benefits offered by cloud computing. The firm wants to understand the operational advantage of agility. How does AWS provide agility for users?",
        "options": [
          "The ability to transfer infrastructure management to AWS Cloud environments",
          "A pay-as-you-go model for many services and resources",
          "The ability to provision and deprovision resources quickly with minimal effort",
          "The ability the ensure high availability by deploying workloads to multiple regions"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Provision and remove resources quickly with little effort.",
        "distractorNotes": [
          "The ability to transfer infrastructure management to AWS Cloud environments: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "A pay-as-you-go model for many services and resources: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "The ability the ensure high availability by deploying workloads to multiple regions: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "agility how AWS provides it"
        ]
      },
      {
        "id": "clf-q-466",
        "sourceQuestionNumber": 466,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An independent software vendor plans to deliver and share its custom Amazon Machine Images (AMIs) to prospective customers. Which AWS service addresses these requirements?",
        "options": [
          "Amazon EC2",
          "AWS Data Exchange",
          "AWS Snowcone",
          "AWS Marketplace"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Marketplace lets vendors list and sell software, including AMIs, to AWS customers.",
        "distractorNotes": [
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software.",
          "AWS Data Exchange: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes)."
        ],
        "keywords": [
          "software vendor share custom AMIs with customers"
        ]
      },
      {
        "id": "clf-q-571",
        "sourceQuestionNumber": 571,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS service helps teams temporarily provide federated security credentials to access AWS resources?",
        "options": [
          "AWS Certificate Manager",
          "Amazon Athena",
          "AWS Security Token Service (AWS STS)",
          "Amazon GuardDuty"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Security Token Service (AWS STS): Issues short-lived temporary security credentials for federated users and IAM roles.",
        "distractorNotes": [
          "AWS Certificate Manager: Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "AWS Security Token Service (AWS STS)"
        ]
      },
      {
        "id": "clf-q-346",
        "sourceQuestionNumber": 346,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Select which complimentary AWS service or tool creates data-driven business cases for cloud planning?",
        "options": [
          "Amazon Forecast",
          "AWS Billing Console",
          "AWS Billing Conductor",
          "Migration Evaluator"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Migration Evaluator is a free tool that builds a data-driven business case for moving to AWS.",
        "distractorNotes": [
          "Amazon Forecast: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Billing Console: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations."
        ],
        "keywords": [
          "free data-driven business case cloud planning"
        ]
      }
    ]
  },
  {
    "id": "mock-09",
    "number": 9,
    "title": "Mock Test 09",
    "subtitle": "CLF-C02 Full Simulation — Resilience Patterns, Auditing & FinOps Controls",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-423",
        "sourceQuestionNumber": 423,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator wants its Amazon EC2 instances to operate in a highly available environment, even if there is a natural disaster in a particular geographic area. Which solution achieves this goal?",
        "options": [
          "Utilize EC2 instances in multiple edge locations.",
          "Utilize EC2 instances in the same Availability Zone but in different AWS Regions.",
          "Utilize Amazon CloudFront with the EC2 instances configured as the source.",
          "Utilize EC2 instances in multiple AWS Regions."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Use EC2 instances in multiple AWS Regions, which are far apart geographically.",
        "distractorNotes": [
          "Utilize EC2 instances in multiple edge locations.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize EC2 instances in the same Availability Zone but in different AWS Regions.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Utilize Amazon CloudFront with the EC2 instances configured as the source.: Global content delivery network caching static and dynamic assets across edge locations."
        ],
        "keywords": [
          "highly available natural disaster in an area"
        ]
      },
      {
        "id": "clf-q-588",
        "sourceQuestionNumber": 588,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to track the monthly cost and usage of all Amazon EC2 instances in a specific AWS environment. Which AWS service or tool best satisfies these criteria?",
        "options": [
          "AWS Budgets",
          "Amazon Neptune",
          "Amazon CloudFront",
          "AWS Trusted Advisor"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
        "distractorNotes": [
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas."
        ],
        "keywords": [
          "AWS Budgets"
        ]
      },
      {
        "id": "clf-q-463",
        "sourceQuestionNumber": 463,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to manage its cloud resources by using infrastructure as code (IaC) templates. The operator is required to meet compliance requirements. Which AWS service should the operator use to meet these requirements?",
        "options": [
          "AWS Service Catalog",
          "AWS License Manager",
          "AWS Resource Explorer",
          "Amazon WorkSpaces"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Service Catalog lets admins publish approved products (from IaC templates) so users launch only compliant resources.",
        "distractorNotes": [
          "AWS License Manager: Tracks software license usage rules across AWS and on-premises environments.",
          "AWS Resource Explorer: Cross-Region resource search and discovery console.",
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops."
        ],
        "keywords": [
          "IaC templates compliance"
        ]
      },
      {
        "id": "clf-q-408",
        "sourceQuestionNumber": 408,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers users with AWS issued reports, certifications, accreditations, and third-party attestations?",
        "options": [
          "AWS CodeCommit",
          "AWS Health Dashboard",
          "AWS Config",
          "AWS Artifact"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Artifact provides AWS compliance reports, certifications and third-party attestations.",
        "distractorNotes": [
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time."
        ],
        "keywords": [
          "reports",
          "certifications",
          "attestations"
        ]
      },
      {
        "id": "clf-q-100",
        "sourceQuestionNumber": 100,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team aims to automate infrastructure deployment by using infrastructure as code (IaC). The engineering team wants to scale production stacks so the stacks can be deployed in multiple AWS Regions. Which AWS service addresses these requirements?",
        "options": [
          "AWS CloudFormation",
          "Amazon CloudWatch",
          "AWS Transfer Family",
          "Amazon SNS"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudFormation (with StackSets) deploys the same stack to multiple Regions and accounts.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out."
        ],
        "keywords": [
          "IaC deploy in multiple Regions"
        ]
      },
      {
        "id": "clf-q-641",
        "sourceQuestionNumber": 641,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has multiple AWS accounts. The architecture group has to receive a consolidated bill from AWS and must centrally manage security and compliance. Which AWS service or feature should the architecture group use to meet these requirements?",
        "options": [
          "AWS Organizations",
          "AWS Security Hub",
          "Amazon DynamoDB",
          "AWS Cost and Usage Report"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS Cost and Usage Report: Delivers comprehensive line-item billing CSV/Parquet datasets directly to Amazon S3."
        ],
        "keywords": [
          "AWS Organizations"
        ]
      },
      {
        "id": "clf-q-575",
        "sourceQuestionNumber": 575,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has to have the ability to set up infrastructure for new applications in minutes. Which advantage of cloud computing will help the company meet this requirement?",
        "options": [
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Go global in minutes",
          "Stop guessing capacity",
          "Increase speed and agility"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Increase speed and agility.",
        "distractorNotes": [
          "Trade upfront capital outlays for pay-as-you-go variable charges: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Stop guessing capacity: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Increase speed and agility"
        ]
      },
      {
        "id": "clf-q-563",
        "sourceQuestionNumber": 563,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator has a compliance requirement to record and evaluate configuration changes, as well as perform remediation actions on AWS resources. Which AWS service should the operator use?",
        "options": [
          "AWS Trusted Advisor",
          "AWS Config",
          "AWS Storage Gateway",
          "Amazon ElastiCache"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
        "distractorNotes": [
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "Amazon ElastiCache: Managed in-memory caching service supporting Redis OSS and Memcached."
        ],
        "keywords": [
          "AWS Config"
        ]
      },
      {
        "id": "clf-q-531",
        "sourceQuestionNumber": 531,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users the ability to provision AWS infrastructure programmatically?",
        "options": [
          "AWS Database Migration Service (AWS DMS)",
          "Amazon CodeGuru",
          "AWS Cloud Development Kit (AWS CDK)",
          "AWS CodeCommit"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Cloud Development Kit (AWS CDK): Software framework letting developers define cloud infrastructure using TypeScript, Python, Java, etc.",
        "distractorNotes": [
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime.",
          "Amazon CodeGuru: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service."
        ],
        "keywords": [
          "AWS Cloud Development Kit (AWS CDK)"
        ]
      },
      {
        "id": "clf-q-155",
        "sourceQuestionNumber": 155,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering helps users audit API activity across their AWS account?",
        "options": [
          "Amazon Transcribe",
          "AWS CloudTrail",
          "Amazon Rekognition",
          "AWS WAF"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudTrail records API activity in your account.",
        "distractorNotes": [
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns."
        ],
        "keywords": [
          "audit API activity"
        ]
      },
      {
        "id": "clf-q-342",
        "sourceQuestionNumber": 342,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization plans to manage sign-in security for workforce users. The organization must create workforce users and centrally manage their access across all the organization's AWS accounts and applications. Which AWS service best satisfies these criteria?",
        "options": [
          "AWS Security Hub",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "Amazon Cognito",
          "Amazon Comprehend"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS IAM Identity Center centrally manages employee sign-in to all AWS accounts and applications.",
        "distractorNotes": [
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification."
        ],
        "keywords": [
          "workforce users central access all accounts and apps"
        ]
      },
      {
        "id": "clf-q-655",
        "sourceQuestionNumber": 655,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to allow its employees to work remotely from home. The company's employees use Windows or Linux desktops. The company's employees need access from anywhere and at anytime by using any supported devices. Which AWS service addresses these requirements?",
        "options": [
          "Amazon Keyspaces (for Apache Cassandra)",
          "Amazon WorkSpaces",
          "AWS Cloud9",
          "Amazon Connect"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
        "distractorNotes": [
          "Amazon Keyspaces (for Apache Cassandra): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows."
        ],
        "keywords": [
          "Amazon WorkSpaces"
        ]
      },
      {
        "id": "clf-q-577",
        "sourceQuestionNumber": 577,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team plans to migrate to the AWS Cloud. The development team is looking to gather information about its existing on-premises facility. Which AWS service should the development team use to meet these requirements?",
        "options": [
          "AWS Storage Gateway",
          "Elastic Load Balancing",
          "AWS Application Discovery Service",
          "Amazon EMR"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration.",
        "distractorNotes": [
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS."
        ],
        "keywords": [
          "AWS Application Discovery Service"
        ]
      },
      {
        "id": "clf-q-600",
        "sourceQuestionNumber": 600,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service should a company use to organize, characterize, and search large numbers of images?",
        "options": [
          "Amazon Rekognition",
          "AWS DataSync",
          "AWS Lambda",
          "Amazon Transcribe"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
        "distractorNotes": [
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts."
        ],
        "keywords": [
          "Amazon Rekognition"
        ]
      },
      {
        "id": "clf-q-538",
        "sourceQuestionNumber": 538,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to run relationship databases within the AWS Cloud. The enterprise wants to use a managed service that will install the database and run regular software updates. Which AWS service addresses these requirements?",
        "options": [
          "AWS Config",
          "Amazon S3",
          "Amazon RDS",
          "AWS WAF"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-124",
        "sourceQuestionNumber": 124,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to block SQL injection attacks. Which AWS service or feature should the department use to meet this requirement?",
        "options": [
          "Security groups",
          "AWS Certificate Manager (ACM)",
          "AWS WAF",
          "Network ACLs"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS WAF blocks SQL injection by inspecting web requests.",
        "distractorNotes": [
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules.",
          "AWS Certificate Manager (ACM): Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "Network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "block SQL injection"
        ]
      },
      {
        "id": "clf-q-661",
        "sourceQuestionNumber": 661,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is looking to consolidate its call centers to improve the customer voice and chat experience with call center agents. Which AWS service or tool addresses these requirements?",
        "options": [
          "AWS Support Center",
          "Amazon Connect",
          "AWS Transfer Family",
          "Amazon Simple Notification Service (Amazon SNS)"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
        "distractorNotes": [
          "AWS Support Center: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Transfer Family: Fully managed SFTP, FTPS, and FTP file transfer endpoints directly backed by S3/EFS.",
          "Amazon Simple Notification Service (Amazon SNS): Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out."
        ],
        "keywords": [
          "Amazon Connect"
        ]
      },
      {
        "id": "clf-q-444",
        "sourceQuestionNumber": 444,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS tool or feature acts as a VPC firewall at the subnet level?",
        "options": [
          "Internet gateway",
          "Traffic Mirroring",
          "Network ACL",
          "Security group"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Network ACLs control traffic at the subnet level.",
        "distractorNotes": [
          "Internet gateway: Horizontally scaled VPC component enabling public internet ingress and egress.",
          "Traffic Mirroring: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security group: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "VPC firewall subnet level"
        ]
      },
      {
        "id": "clf-q-499",
        "sourceQuestionNumber": 499,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has temporary workload that is also variable. The firm is required to use Amazon EC2 instances for the workload. The EC2 instances need to handle short bursts of work that cannot stop before finishing. Which purchase option addresses these requirements?",
        "options": [
          "On-Demand Instances",
          "Savings Plan",
          "Reserved Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "On-Demand Instances: no commitment and no interruption.",
        "distractorNotes": [
          "Savings Plan: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice."
        ],
        "keywords": [
          "temporary",
          "variable cannot stop before finishing"
        ]
      },
      {
        "id": "clf-q-136",
        "sourceQuestionNumber": 136,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which pricing model will interrupt a running Amazon EC2 instance if capacity becomes temporarily unavailable?",
        "options": [
          "On-Demand Instances",
          "Standard Reserved Instances",
          "Convertible Reserved Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Spot Instances can be reclaimed by AWS with a 2-minute warning.",
        "distractorNotes": [
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Standard Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "interrupted when capacity is unavailable"
        ]
      },
      {
        "id": "clf-q-274",
        "sourceQuestionNumber": 274,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is required to deploy applications within the AWS Cloud as quickly as possible. The department also needs to minimize the complexity that is related to the management of AWS resources. Which AWS service should the department use to meet these requirements?",
        "options": [
          "AWS Elastic Beanstalk",
          "AWS Config",
          "AWS Organizations",
          "Amazon Connect"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Elastic Beanstalk deploys your app and manages servers, scaling and load balancing for you.",
        "distractorNotes": [
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows."
        ],
        "keywords": [
          "deploy quickly minimize resource management"
        ]
      },
      {
        "id": "clf-q-217",
        "sourceQuestionNumber": 217,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to a company use to securely store and encrypt passwords for a database?",
        "options": [
          "AWS Step Functions",
          "Amazon Cognito",
          "AWS Secrets Manager",
          "AWS Identity and Access Management (IAM)"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Secrets Manager stores database passwords encrypted (with KMS) and can rotate them.",
        "distractorNotes": [
          "AWS Step Functions: Visual serverless workflow orchestrator coordinating multi-step distributed tasks.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies."
        ],
        "keywords": [
          "store and encrypt database passwords"
        ]
      },
      {
        "id": "clf-q-501",
        "sourceQuestionNumber": 501,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group must use SQL syntax to perform a direct query of objects in an Amazon S3 bucket. Which AWS service can the architecture group use to meet this requirement?",
        "options": [
          "Amazon GuardDuty",
          "Amazon Kinesis",
          "Elastic Load Balancing",
          "Amazon Athena"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
        "distractorNotes": [
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Amazon Athena"
        ]
      },
      {
        "id": "clf-q-302",
        "sourceQuestionNumber": 302,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is planning to migrate to the AWS Cloud. The organization plans to identify measurable business outcomes that will explain the value of the organization's decision to migrate. Which phase of the cloud transformation journey includes these activities?",
        "options": [
          "Launch",
          "Envision",
          "Align",
          "Scale"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Envision phase: identify business outcomes and show how the cloud creates value.",
        "distractorNotes": [
          "Launch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Align: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scale: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "measurable business outcomes value of migrating"
        ]
      },
      {
        "id": "clf-q-504",
        "sourceQuestionNumber": 504,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is using multiple AWS accounts for different business teams. The finance team aims to receive one bill for all of the department's accounts. Which AWS service or tool should the finance team use to meet this requirement?",
        "options": [
          "AWS Lambda",
          "AWS Organizations",
          "AWS Budgets",
          "AWS Global Accelerator"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs."
        ],
        "keywords": [
          "AWS Organizations"
        ]
      },
      {
        "id": "clf-q-626",
        "sourceQuestionNumber": 626,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has moved all its infrastructure to the AWS Cloud. To plan ahead for each quarter, the finance team plans to track the cost and usage data of all resources from previous months. The finance team wants to automatically generate reports that contains the data. Which AWS service or feature should the finance team use to meet these requirements?",
        "options": [
          "AWS Budgets",
          "Amazon Detective",
          "AWS AppStream 2.0",
          "AWS Savings Plans"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
        "distractorNotes": [
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "AWS AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser.",
          "AWS Savings Plans: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda."
        ],
        "keywords": [
          "AWS Budgets"
        ]
      },
      {
        "id": "clf-q-617",
        "sourceQuestionNumber": 617,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which option is an advantage of AWS Cloud computing that minimizes variable costs?",
        "options": [
          "Economies of scale",
          "High availability",
          "Global reach",
          "Agility"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Correct answer: Economies of scale.",
        "distractorNotes": [
          "High availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Global reach: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Agility: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Economies of scale"
        ]
      },
      {
        "id": "clf-q-508",
        "sourceQuestionNumber": 508,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise uses Amazon EC2 instances to run its application. The application is required to be available and running continuously for three or more years. What type of EC2 instance should the enterprise purchase for a discount on the EC2 pricing?",
        "options": [
          "EC2 Fleet",
          "Spot Instances",
          "Reserved Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
        "distractorNotes": [
          "EC2 Fleet: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "Reserved Instances"
        ]
      },
      {
        "id": "clf-q-412",
        "sourceQuestionNumber": 412,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization needs the ability to acquire resources when the resources are needed. The organization also needs the ability to release the resources when the resources are no longer needed. Which AWS concept represents the organization's goals?",
        "options": [
          "Sustainability",
          "Elasticity",
          "Scalability",
          "Operational excellence"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Elasticity: add and remove resources as demand changes.",
        "distractorNotes": [
          "Sustainability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operational excellence: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "acquire when needed release when not needed"
        ]
      },
      {
        "id": "clf-q-529",
        "sourceQuestionNumber": 529,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is required to purchase Amazon EC2 instances to support an application that will run continuously for more than 1 year. Which EC2 instance purchasing option fits these workload requirements at the lowest possible cost?",
        "options": [
          "Spot Instances",
          "Dedicated Instances",
          "On-Demand Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "Reserved Instances"
        ]
      },
      {
        "id": "clf-q-517",
        "sourceQuestionNumber": 517,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team runs Amazon EC2 instances in a research lab. The instances run for 3 hours each week and cannot be interrupted. What is the MOST cost-effective instance purchasing option to meet these requirements?",
        "options": [
          "Compute Savings Plan",
          "Spot Instances",
          "Convertible Reserved Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
        "distractorNotes": [
          "Compute Savings Plan: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "On-Demand Instances"
        ]
      },
      {
        "id": "clf-q-218",
        "sourceQuestionNumber": 218,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS portal allows compliance officers to download security certifications and audit artifacts on demand for regulators?",
        "options": [
          "AWS Certificate Manager",
          "AWS Artifact",
          "Amazon EventBridge",
          "AWS Systems Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Artifact provides AWS security and compliance documents to share with auditors.",
        "distractorNotes": [
          "AWS Certificate Manager: Provisions, deploys, and auto-renews public and private SSL/TLS certificates.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks."
        ],
        "keywords": [
          "compliance documents for auditors"
        ]
      },
      {
        "id": "clf-q-410",
        "sourceQuestionNumber": 410,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team is evaluating AWS. The engineering team has stringent requirements about low-latency access to on-premises systems and data residency. Which AWS service should the engineering team use to design a solution that satisfies these criteria?",
        "options": [
          "AWS Ground Station",
          "AWS Outposts",
          "AWS Transit Gateway",
          "AWS Wavelength"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Outposts runs AWS infrastructure in your own data center, so data stays local.",
        "distractorNotes": [
          "AWS Ground Station: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks."
        ],
        "keywords": [
          "low latency to on-premises data residency"
        ]
      },
      {
        "id": "clf-q-608",
        "sourceQuestionNumber": 608,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise hosts a web application on AWS. The enterprise has improved the availability of its application by provisioning multiple Amazon EC2 instances. The enterprise aims to distribute its traffic across the EC2 instances while providing a single point of contact to the web clients. Which AWS service can distribute the traffic to multiple EC2 instances as targets?",
        "options": [
          "Internet gateway",
          "NAT gateway",
          "Application Load Balancer",
          "VPC endpoints"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Application Load Balancer: Layer-7 load balancer distributing HTTP/HTTPS web requests across targets.",
        "distractorNotes": [
          "Internet gateway: Horizontally scaled VPC component enabling public internet ingress and egress.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates.",
          "VPC endpoints: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Application Load Balancer"
        ]
      },
      {
        "id": "clf-q-172",
        "sourceQuestionNumber": 172,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS tool or capability can be used to capture information about inbound and outbound traffic in an Amazon VPC?",
        "options": [
          "Amazon Aurora",
          "VPC endpoint services",
          "VPC Flow Logs",
          "NAT gateway"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "VPC Flow Logs capture information about IP traffic in a VPC.",
        "distractorNotes": [
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "VPC endpoint services: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "NAT gateway: Managed gateway letting private subnet resources reach the internet while blocking inbound initiates."
        ],
        "keywords": [
          "inbound and outbound traffic VPC"
        ]
      },
      {
        "id": "clf-q-446",
        "sourceQuestionNumber": 446,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to be used to send alerts when a specific Amazon CloudWatch alarm is invoked?",
        "options": [
          "Amazon Simple Notification Service (Amazon SNS)",
          "Amazon EventBridge",
          "Amazon Transcribe",
          "Amazon Route 53"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon SNS sends notifications (email, SMS) when a CloudWatch alarm goes off.",
        "distractorNotes": [
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "send alerts CloudWatch alarm"
        ]
      },
      {
        "id": "clf-q-367",
        "sourceQuestionNumber": 367,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to use a managed service to identify and protect sensitive data that is stored in Amazon S3. Which AWS service addresses these requirements?",
        "options": [
          "AWS CloudFormation",
          "Amazon Macie",
          "AWS IAM Access Analyzer",
          "Amazon Inspector"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Macie uses ML to find and protect sensitive data in S3.",
        "distractorNotes": [
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
          "AWS IAM Access Analyzer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs."
        ],
        "keywords": [
          "identify and protect sensitive data S3"
        ]
      },
      {
        "id": "clf-q-614",
        "sourceQuestionNumber": 614,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department deployed an application in multiple AWS Regions around the world. The department plans to improve the application's performance and availability. Which AWS service fits this workload?",
        "options": [
          "AWS Cloud Map",
          "Amazon SageMaker",
          "AWS Global Accelerator",
          "Amazon DataZone"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
        "distractorNotes": [
          "AWS Cloud Map: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon DataZone: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Global Accelerator"
        ]
      },
      {
        "id": "clf-q-233",
        "sourceQuestionNumber": 233,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator is planning to host its workloads on AWS. Which AWS service requires the operator to update and patch the guest operating system?",
        "options": [
          "Amazon EC2",
          "Amazon Macie",
          "AWS Shield",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon EC2: the customer updates and patches the guest operating system.",
        "distractorNotes": [
          "Amazon Macie: ML-powered data security service that discovers PII and sensitive data stored in S3.",
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale."
        ],
        "keywords": [
          "customer patches guest OS"
        ]
      },
      {
        "id": "clf-q-377",
        "sourceQuestionNumber": 377,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team hosts its website on Amazon EC2 instances. The development team has to ensure that the website reaches a global audience and provides minimum latency to users. Which AWS service should the development team use to meet these requirements?",
        "options": [
          "Amazon CloudFront",
          "AWS Lambda",
          "Amazon ElastiCache",
          "Amazon SageMaker"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon CloudFront caches content at edge locations close to users worldwide.",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "Amazon ElastiCache: Managed in-memory caching service supporting Redis OSS and Memcached.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models."
        ],
        "keywords": [
          "global audience minimum latency"
        ]
      },
      {
        "id": "clf-q-213",
        "sourceQuestionNumber": 213,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "Select which Amazon EC2 instance pricing model can provide discounts of up to 90%?",
        "options": [
          "Spot Instances",
          "Reserved Instances",
          "On-Demand",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Spot Instances give up to 90% off On-Demand prices.",
        "distractorNotes": [
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "On-Demand: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "discount up to 90%"
        ]
      },
      {
        "id": "clf-q-659",
        "sourceQuestionNumber": 659,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has an on-premises application. The application has processing times of less than 5 minutes and is invoked only a few times each day. The firm intends to move the application to the AWS Cloud. Which AWS service will support this application at the lowest possible cost?",
        "options": [
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon Elastic Kubernetes Service (Amazon EKS)",
          "AWS Lambda",
          "Amazon OpenSearch Service"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS.",
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine."
        ],
        "keywords": [
          "AWS Lambda"
        ]
      },
      {
        "id": "clf-q-396",
        "sourceQuestionNumber": 396,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is connecting multiple VPCs and on-premises networks. The business must use an AWS service as a cloud router to simplify peering relationships. Which AWS service can the business use to meet this requirement?",
        "options": [
          "AWS Glue",
          "Amazon Neptune",
          "Amazon Route 53",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Transit Gateway acts as a cloud router connecting VPCs and on-premises networks.",
        "distractorNotes": [
          "AWS Glue: Serverless ETL and Data Catalog service that prepares, discovers, and transforms analytics data.",
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "cloud router simplify peering"
        ]
      },
      {
        "id": "clf-q-464",
        "sourceQuestionNumber": 464,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A systems administrator aims to monitor the CPU utilization of a company's Amazon EC2 instances. Which AWS service can provide this information?",
        "options": [
          "Amazon SNS",
          "Amazon CloudWatch",
          "AWS Trusted Advisor",
          "Amazon Route 53"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon CloudWatch collects metrics such as CPU utilization.",
        "distractorNotes": [
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "monitor CPU utilization EC2"
        ]
      },
      {
        "id": "clf-q-229",
        "sourceQuestionNumber": 229,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm hosts a large amount of data in AWS. The firm is looking to identify if any of the data should be considered sensitive. Which AWS service will meet the requirement?",
        "options": [
          "Amazon OpenSearch Service",
          "AWS Identity and Access Management (IAM)",
          "Amazon Macie",
          "Amazon CloudWatch"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Macie finds and classifies sensitive data in S3.",
        "distractorNotes": [
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization."
        ],
        "keywords": [
          "identify sensitive data"
        ]
      },
      {
        "id": "clf-q-264",
        "sourceQuestionNumber": 264,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department wants durable storage for static content and infinitely scalable data storage infrastructure at the lowest cost. Which AWS service should the department choose?",
        "options": [
          "Amazon EMR",
          "Amazon Elastic File System (Amazon EFS)",
          "Amazon S3",
          "Amazon Redshift"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon S3 is low-cost, highly durable object storage that scales without limits.",
        "distractorNotes": [
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "Amazon Elastic File System (Amazon EFS): Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics."
        ],
        "keywords": [
          "durable static content infinitely scalable lowest cost"
        ]
      },
      {
        "id": "clf-q-522",
        "sourceQuestionNumber": 522,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization plans to centrally manage its employee's access to multiple AWS accounts. Which AWS service or feature should the organization use to meet this requirement?",
        "options": [
          "AWS Identity and Access Management Access Analyzer",
          "AWS IAM Identity Center",
          "AWS Security Token Service (AWS STS)",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS IAM Identity Center: Central SSO portal managing workforce access to multiple AWS accounts and SAML apps.",
        "distractorNotes": [
          "AWS Identity and Access Management Access Analyzer: Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "AWS Security Token Service (AWS STS): Issues short-lived temporary security credentials for federated users and IAM roles.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "AWS IAM Identity Center"
        ]
      },
      {
        "id": "clf-q-384",
        "sourceQuestionNumber": 384,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to organize its users so that the department can grant permissions to the users as a group. Which AWS service or tool can the department use to meet this requirement?",
        "options": [
          "Resource groups",
          "AWS Security Hub",
          "AWS Identity and Access Management (IAM)",
          "Security groups"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS IAM user groups let you attach permissions to many users at once.",
        "distractorNotes": [
          "Resource groups: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules."
        ],
        "keywords": [
          "grant permissions as a group"
        ]
      },
      {
        "id": "clf-q-205",
        "sourceQuestionNumber": 205,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is planning to move data backups to the AWS Cloud. The company is required to replace on-premises storage with storage that is cloud-based but locally cached. Which AWS service fits these workload requirements?",
        "options": [
          "Amazon Transcribe",
          "AWS Storage Gateway",
          "Elastic Load Balancing",
          "AWS Backup"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Storage Gateway stores data in AWS while keeping a local cache on premises.",
        "distractorNotes": [
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts.",
          "Elastic Load Balancing: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services."
        ],
        "keywords": [
          "cloud storage locally cached"
        ]
      },
      {
        "id": "clf-q-291",
        "sourceQuestionNumber": 291,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group created an Amazon EC2 instance. The architecture group intends to control the incoming and outgoing network traffic at the instance level. Which AWS resource or service best addresses this need?",
        "options": [
          "AWS Shield",
          "Network Access Analyzer",
          "Security groups",
          "VPC endpoints"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Security groups are firewalls at the instance level for inbound and outbound traffic.",
        "distractorNotes": [
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "Network Access Analyzer: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "VPC endpoints: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "instance-level traffic control"
        ]
      },
      {
        "id": "clf-q-503",
        "sourceQuestionNumber": 503,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers serverless compute for use with containers?",
        "options": [
          "Amazon QuickSight",
          "AWS CodeBuild",
          "AWS Elastic Beanstalk",
          "AWS Fargate"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
        "distractorNotes": [
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "AWS CodeBuild: Managed build service that compiles source code, runs unit tests, and produces artifacts.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code."
        ],
        "keywords": [
          "AWS Fargate"
        ]
      },
      {
        "id": "clf-q-361",
        "sourceQuestionNumber": 361,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which benefit represents an advantage that the AWS Cloud provides to users?",
        "options": [
          "Users decrease their variable costs by maintaining sole ownership of IT hardware.",
          "Users maintain control of operating systems for managed services.",
          "Users maintain control of underlying IT infrastructure hardware.",
          "Users eliminate the need to guess about infrastructure capacity requirements."
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Stop guessing capacity: scale up or down as needed.",
        "distractorNotes": [
          "Users decrease their variable costs by maintaining sole ownership of IT hardware.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Users maintain control of operating systems for managed services.: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Users maintain control of underlying IT infrastructure hardware.: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "advantage of AWS"
        ]
      },
      {
        "id": "clf-q-447",
        "sourceQuestionNumber": 447,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud practitioner intends to use a highly available and scalable DNS service for its AWS workload. Which AWS service best addresses this need?",
        "options": [
          "Amazon Lightsail",
          "Amazon Route 53",
          "AWS Service Catalog",
          "Amazon Kendra"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Route 53 is AWS's DNS service.",
        "distractorNotes": [
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service.",
          "Amazon Kendra: Enterprise intelligent search index answering natural-language queries across documents."
        ],
        "keywords": [
          "highly available",
          "scalable DNS"
        ]
      },
      {
        "id": "clf-q-111",
        "sourceQuestionNumber": 111,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group must track the activity in its AWS accounts, and needs to know when an API call is made against its AWS resources. Which AWS tool or service can be used to meet these requirements?",
        "options": [
          "Amazon Inspector",
          "AWS IAM",
          "Amazon AppStream 2.0",
          "AWS CloudTrail"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CloudTrail records API calls made in your account.",
        "distractorNotes": [
          "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs.",
          "AWS IAM: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser."
        ],
        "keywords": [
          "track activity API calls"
        ]
      },
      {
        "id": "clf-q-638",
        "sourceQuestionNumber": 638,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which design principle aligns with performance efficiency pillar of the AWS Well-Architected Framework?",
        "options": [
          "Scaling horizontally",
          "Measuring the cost of workloads",
          "Using managed services",
          "Using serverless architectures"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Using serverless architectures.",
        "distractorNotes": [
          "Scaling horizontally: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Measuring the cost of workloads: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Using managed services: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Using serverless architectures"
        ]
      },
      {
        "id": "clf-q-441",
        "sourceQuestionNumber": 441,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is building a web application using AWS. Which AWS service will help prevent network layer DDoS attacks against the web application?",
        "options": [
          "AWS Lambda",
          "AWS WAF",
          "AWS Shield",
          "AWS Firewall Manager"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Shield protects against DDoS attacks (Standard is free and automatic).",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "AWS Firewall Manager: Centrally configures and enforces WAF, Shield, and security group policies across Organizations."
        ],
        "keywords": [
          "network layer DDoS"
        ]
      },
      {
        "id": "clf-q-552",
        "sourceQuestionNumber": 552,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud Adoption Framework (AWS CAF) perspective focuses on organizing an inventory of data products in a data catalog?",
        "options": [
          "Operations",
          "People",
          "Business",
          "Governance"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Governance.",
        "distractorNotes": [
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "People: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Business: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Governance"
        ]
      },
      {
        "id": "clf-q-539",
        "sourceQuestionNumber": 539,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers a fully managed graph database for highly connected datasets?",
        "options": [
          "AWS Compute Optimizer",
          "Amazon Neptune",
          "Amazon Polly",
          "Amazon Aurora"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
        "distractorNotes": [
          "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage."
        ],
        "keywords": [
          "Amazon Neptune"
        ]
      },
      {
        "id": "clf-q-633",
        "sourceQuestionNumber": 633,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS utility provides recommendations to help users get rightsized Amazon EC2 instances based on historical workload usage data?",
        "options": [
          "Amazon Neptune",
          "Amazon RDS",
          "AWS Pricing Calculator",
          "AWS Compute Optimizer"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Compute Optimizer: Analyzes utilization metrics using ML to recommend optimal EC2/Lambda sizing.",
        "distractorNotes": [
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills."
        ],
        "keywords": [
          "AWS Compute Optimizer"
        ]
      },
      {
        "id": "clf-q-409",
        "sourceQuestionNumber": 409,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is required to create and publish interactive business intelligence dashboards. The dashboards require insights that are powered by machine learning. Which AWS service or tool addresses these requirements?",
        "options": [
          "Amazon QuickSight",
          "AWS Glue Studio",
          "AWS Storage Gateway",
          "Amazon Athena"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon QuickSight builds and publishes BI dashboards with built-in ML insights.",
        "distractorNotes": [
          "AWS Glue Studio: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL."
        ],
        "keywords": [
          "interactive BI dashboards ML insights"
        ]
      },
      {
        "id": "clf-q-584",
        "sourceQuestionNumber": 584,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS tool or capability provides users with a graphical interface that they can use to manage AWS services?",
        "options": [
          "AWS software development kits (SDKs)",
          "AWS Management Console",
          "AWS Copilot",
          "AWS CLI"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: AWS Management Console.",
        "distractorNotes": [
          "AWS software development kits (SDKs): Language-specific software libraries enabling applications to call AWS service APIs directly.",
          "AWS Copilot: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CLI: Unified terminal command-line tool for automating and scripting AWS API operations."
        ],
        "keywords": [
          "AWS Management Console"
        ]
      },
      {
        "id": "clf-q-182",
        "sourceQuestionNumber": 182,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A user has to quickly deploy a nonrelational database on AWS. The user does not want to manage the underlying hardware or the database software. Which AWS service can be used to accomplish this?",
        "options": [
          "Amazon DynamoDB",
          "Amazon Personalize",
          "Amazon RDS",
          "AWS Application Migration Service"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon DynamoDB is a fully managed, serverless NoSQL database.",
        "distractorNotes": [
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "nonrelational no hardware or software to manage"
        ]
      },
      {
        "id": "clf-q-644",
        "sourceQuestionNumber": 644,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS offering can analyze a company's AWS environment to discover security vulnerabilities on Amazon EC2 instances?",
        "options": [
          "AWS Audit Manager",
          "Security groups",
          "Amazon Macie",
          "Amazon Inspector"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Inspector: Automated vulnerability scanner checking EC2 instances and container images for CVEs.",
        "distractorNotes": [
          "AWS Audit Manager: Continuously maps AWS usage data into auditor-ready compliance evidence packages.",
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules.",
          "Amazon Macie: ML-powered data security service that discovers PII and sensitive data stored in S3."
        ],
        "keywords": [
          "Amazon Inspector"
        ]
      },
      {
        "id": "clf-q-277",
        "sourceQuestionNumber": 277,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is looking to establish a private network connection between AWS and its corporate network. Which AWS service or feature fulfills this requirement?",
        "options": [
          "Amazon Rekognition",
          "AWS Direct Connect",
          "Amazon Route 53",
          "VPC peering"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Direct Connect is a dedicated private connection between your network and AWS.",
        "distractorNotes": [
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing.",
          "VPC peering: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "private connection AWS and corporate network"
        ]
      },
      {
        "id": "clf-q-378",
        "sourceQuestionNumber": 378,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS design principle emphasizes the reduction of interdependencies between components of an application?",
        "options": [
          "Loose coupling",
          "Scalability",
          "Caching",
          "Automation"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Loose coupling: components depend on each other as little as possible.",
        "distractorNotes": [
          "Scalability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Caching: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Automation: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "reduce interdependencies"
        ]
      }
    ]
  },
  {
    "id": "mock-10",
    "number": 10,
    "title": "Mock Test 10",
    "subtitle": "CLF-C02 Full Simulation — Final Capstone Comprehensive Practice Exam",
    "durationMinutes": 90,
    "questionCount": 65,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-548",
        "sourceQuestionNumber": 548,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise has a website on AWS. The enterprise aims to deliver the website to a worldwide audience and provide low-latency response times for global users. Which AWS service fits this workload?",
        "options": [
          "AWS Batch",
          "Amazon Comprehend",
          "Amazon CloudFront",
          "AWS CloudFormation"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
        "distractorNotes": [
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates."
        ],
        "keywords": [
          "Amazon CloudFront"
        ]
      },
      {
        "id": "clf-q-670",
        "sourceQuestionNumber": 670,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team that operates on-premises servers decides to start a new line of business. The engineering team determines that additional servers are required for the new workloads. Which advantage of cloud computing can help the engineering team to provision additional infrastructure as quickly as possible?",
        "options": [
          "Go global in minutes",
          "Benefit from massive economies of scale",
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Increase speed and agility"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Increase speed and agility.",
        "distractorNotes": [
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Benefit from massive economies of scale: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Trade upfront capital outlays for pay-as-you-go variable charges: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Increase speed and agility"
        ]
      },
      {
        "id": "clf-q-419",
        "sourceQuestionNumber": 419,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm intends to monitor and block malicious HTTP and HTTPS requests that its Amazon CloudFront distributions receive. Which AWS service should the firm use to meet these requirements?",
        "options": [
          "Amazon EMR",
          "AWS WAF",
          "Amazon GuardDuty",
          "Amazon Detective"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS WAF filters and blocks malicious web requests on CloudFront.",
        "distractorNotes": [
          "Amazon EMR: Managed Apache Spark and Hadoop big-data cluster framework on EC2/EKS.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents."
        ],
        "keywords": [
          "block malicious HTTP/HTTPS CloudFront"
        ]
      },
      {
        "id": "clf-q-422",
        "sourceQuestionNumber": 422,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service requires an internet service provider (ISP) and a colocation facility to be implemented?",
        "options": [
          "AWS Direct Connect",
          "Internet gateway",
          "AWS VPN",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Direct Connect is set up at a Direct Connect location (colocation facility), often with help from a network provider.",
        "distractorNotes": [
          "Internet gateway: Horizontally scaled VPC component enabling public internet ingress and egress.",
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "needs ISP and colocation facility"
        ]
      },
      {
        "id": "clf-q-497",
        "sourceQuestionNumber": 497,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is hosting a web application on Amazon EC2 instances. The development team is looking to implement custom conditions to filter and control inbound web traffic. Which AWS service fits this workload?",
        "options": [
          "AWS Systems Manager",
          "Amazon Macie",
          "AWS CodeCommit",
          "AWS WAF"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS WAF lets you write custom rules (IP, headers, strings, rate) to filter web requests.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "Amazon Macie: ML-powered data security service that discovers PII and sensitive data stored in S3.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service."
        ],
        "keywords": [
          "custom conditions filter inbound web traffic"
        ]
      },
      {
        "id": "clf-q-256",
        "sourceQuestionNumber": 256,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A development team aims to deploy multiple test environments for an application in a fast, repeatable manner. Which AWS service should the team use?",
        "options": [
          "AWS CloudFormation",
          "Amazon Elastic Container Service (Amazon ECS)",
          "AWS Global Accelerator",
          "Amazon EC2"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudFormation builds identical environments from templates (infrastructure as code).",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "Amazon EC2: Virtual compute servers on AWS where you manage the OS and software."
        ],
        "keywords": [
          "multiple test environments fast",
          "repeatable"
        ]
      },
      {
        "id": "clf-q-304",
        "sourceQuestionNumber": 304,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to companies use to create infrastructure from code?",
        "options": [
          "AWS CloudFormation",
          "Amazon Elastic Kubernetes Service (Amazon EKS)",
          "Amazon SES",
          "AWS Outposts"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudFormation creates infrastructure from code templates.",
        "distractorNotes": [
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS.",
          "Amazon SES: Scalable cloud email sending and receiving service for transactional and bulk mail.",
          "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center."
        ],
        "keywords": [
          "infrastructure from code"
        ]
      },
      {
        "id": "clf-q-551",
        "sourceQuestionNumber": 551,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has applications that control on-premises factory equipment. Which AWS service should the architecture group use to run these applications with the LEAST latency?",
        "options": [
          "AWS Lambda",
          "AWS Outposts",
          "Amazon Polly",
          "Amazon EBS"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "Amazon Polly: Text-to-speech neural service generating lifelike spoken audio streams.",
          "Amazon EBS: Block-level persistent storage volumes attached to individual EC2 instances within an AZ."
        ],
        "keywords": [
          "AWS Outposts"
        ]
      },
      {
        "id": "clf-q-451",
        "sourceQuestionNumber": 451,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is planning to migrate a monolithic application to AWS. The architecture group intends to modernize the application by splitting it into microservices. The architecture group will deploy the microservices on AWS. Which migration strategy should the architecture group use?",
        "options": [
          "Repurchase",
          "Refactor",
          "Replatform",
          "Retire"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Refactor (re-architect): redesign the application using cloud-native features such as microservices.",
        "distractorNotes": [
          "Repurchase: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Replatform: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Retire: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "monolithic split into microservices"
        ]
      },
      {
        "id": "clf-q-631",
        "sourceQuestionNumber": 631,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group has multiple SQL-based databases located in a data center. The architecture group is required to migrate all database servers to the AWS Cloud to reduce the cost of operating physical servers. Which AWS service or resource addresses these requirements with the lowest operational effort?",
        "options": [
          "OpenSearch",
          "AWS Audit Manager",
          "Amazon RDS",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "OpenSearch: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Audit Manager: Continuously maps AWS usage data into auditor-ready compliance evidence packages.",
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-325",
        "sourceQuestionNumber": 325,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering uses AWS Compute Optimizer to provide sizing recommendations based on workload metrics?",
        "options": [
          "Amazon Lightsail",
          "AWS Budgets",
          "Amazon EC2",
          "AWS OpsWorks"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Compute Optimizer recommends the best Amazon EC2 instance types and sizes from usage metrics.",
        "distractorNotes": [
          "Amazon Lightsail: Simplified fixed-price VPS hosting for straightforward web apps and small workloads.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "AWS OpsWorks: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Compute Optimizer sizing recommendations"
        ]
      },
      {
        "id": "clf-q-317",
        "sourceQuestionNumber": 317,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports the deployment and management of applications on AWS?",
        "options": [
          "Amazon CodeGuru",
          "AWS Elastic Beanstalk",
          "Amazon Athena",
          "AWS Fargate"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Elastic Beanstalk deploys and manages applications for you.",
        "distractorNotes": [
          "Amazon CodeGuru: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts."
        ],
        "keywords": [
          "deploy and manage applications"
        ]
      },
      {
        "id": "clf-q-594",
        "sourceQuestionNumber": 594,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering uses edge locations to cache content?",
        "options": [
          "AWS X-Ray",
          "Amazon CloudFront",
          "AWS Service Catalog",
          "Amazon Route 53"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
        "distractorNotes": [
          "AWS X-Ray: Distributed tracing service helping developers analyze and debug microservices requests.",
          "AWS Service Catalog: Enables admins to publish vetted IT portfolios and CloudFormation products for compliant self-service.",
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing."
        ],
        "keywords": [
          "Amazon CloudFront"
        ]
      },
      {
        "id": "clf-q-541",
        "sourceQuestionNumber": 541,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group is looking to update its online data processing application by implementing container-based services that run for 4 hours at a time. The architecture group does not want to provision or manage server instances. Which AWS service addresses these requirements?",
        "options": [
          "Amazon Lex",
          "AWS Elastic Beanstalk",
          "AWS Cost Explorer",
          "AWS Fargate"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
        "distractorNotes": [
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "AWS Cost Explorer: Interactive cost visualizer analyzing historical spend and rightsizing recommendations."
        ],
        "keywords": [
          "AWS Fargate"
        ]
      },
      {
        "id": "clf-q-569",
        "sourceQuestionNumber": 569,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is looking to migrate its on-premises infrastructure to the AWS Cloud. Which advantage of cloud computing will help the firm reduce upfront costs?",
        "options": [
          "Benefit from massive economies of scale",
          "Trade upfront capital outlays for pay-as-you-go variable charges",
          "Go global in minutes",
          "Increase speed and agility"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Trade upfront capital outlays for pay-as-you-go variable charges.",
        "distractorNotes": [
          "Benefit from massive economies of scale: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Go global in minutes: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Increase speed and agility: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Trade upfront capital outlays for pay-as-you-go variable charges"
        ]
      },
      {
        "id": "clf-q-417",
        "sourceQuestionNumber": 417,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team is building AWS architecture to deliver real-time data feeds from an existing on-premises facility into an application that runs on AWS. The development team needs a consistent network connection with minimal latency. What should the development team use to connect the application and the data center to meet these requirements?",
        "options": [
          "AWS VPN",
          "AWS Direct Connect",
          "AWS Organizations",
          "Public internet"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Direct Connect is a dedicated private connection with consistent performance.",
        "distractorNotes": [
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
          "Public internet: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "consistent connection minimal latency data center to AWS"
        ]
      },
      {
        "id": "clf-q-665",
        "sourceQuestionNumber": 665,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is looking to run its application on Amazon EC2 instances. The company has to keep the application on-premises to meet a compliance requirement. Which AWS offering fits this workload?",
        "options": [
          "AWS Outposts",
          "Dedicated Instances",
          "Amazon Connect",
          "Amazon CloudFront"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations."
        ],
        "keywords": [
          "AWS Outposts"
        ]
      },
      {
        "id": "clf-q-418",
        "sourceQuestionNumber": 418,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to migrate its custom marketing application and order-processing application to AWS. The enterprise is required to deploy the applications on different types of instances with various configurations of CPU, memory, storage, and networking capacity. Which AWS service should the enterprise use to meet these requirements?",
        "options": [
          "Amazon EC2",
          "Amazon Cognito",
          "Amazon EventBridge",
          "Amazon AppStream 2.0"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon EC2 offers many instance types with different mixes of CPU, memory, storage and networking.",
        "distractorNotes": [
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser."
        ],
        "keywords": [
          "different instance types CPU",
          "memory",
          "storage",
          "networking"
        ]
      },
      {
        "id": "clf-q-180",
        "sourceQuestionNumber": 180,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS benefit is demonstrated by on-demand technology services that enable companies to replace upfront fixed expenses with variable expenses?",
        "options": [
          "Economies of scale",
          "Pay-as-you-go pricing",
          "High availability",
          "Global reach"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Pay-as-you-go pricing: pay only for what you use instead of buying upfront.",
        "distractorNotes": [
          "Economies of scale: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "High availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Global reach: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "replace fixed expenses with variable expenses"
        ]
      },
      {
        "id": "clf-q-355",
        "sourceQuestionNumber": 355,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to design its cloud architecture so that it can support development innovations, and continuously improve processes and procedures. This is an example of which pillar of the AWS Well-Architected Framework?",
        "options": [
          "Reliability",
          "Security",
          "Cost optimization",
          "Operational excellence"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "The Operational Excellence pillar is about running workloads well and continuously improving processes.",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "support development continuously improve processes and procedures"
        ]
      },
      {
        "id": "clf-q-628",
        "sourceQuestionNumber": 628,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to migrate critical on-premises production systems to Amazon EC2 instances. The production instances will be used for at least 3 years. The enterprise wants a pricing option that will minimize cost. Which solution addresses these requirements?",
        "options": [
          "Spot Instances",
          "On-Demand Instances",
          "Reserved Instances",
          "AWS Free Tier"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "AWS Free Tier: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Reserved Instances"
        ]
      },
      {
        "id": "clf-q-430",
        "sourceQuestionNumber": 430,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users on-demand, self-service access to AWS compliance control reports?",
        "options": [
          "Amazon EFS",
          "Amazon WorkSpaces",
          "AWS Artifact",
          "Amazon GuardDuty"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Artifact gives self-service access to AWS compliance reports.",
        "distractorNotes": [
          "Amazon EFS: Fully managed elastic NFS shared file system for Linux compute workloads across AZs.",
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "on-demand self-service compliance reports"
        ]
      },
      {
        "id": "clf-q-315",
        "sourceQuestionNumber": 315,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers on-premises applications with low-latency access to data that is stored on AWS?",
        "options": [
          "AWS DataSync",
          "AWS Fargate",
          "AWS Storage Gateway",
          "Amazon RDS"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Storage Gateway gives on-premises apps cached, low-latency access to data stored in AWS.",
        "distractorNotes": [
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "on-premises low-latency access to cloud data"
        ]
      },
      {
        "id": "clf-q-615",
        "sourceQuestionNumber": 615,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company intends to migrate its on-premises SQL Server database to the AWS Cloud. The company wants AWS to handle the day-to-day administration of the database. Which AWS service will meet the company's requirements?",
        "options": [
          "Amazon EC2 for Microsoft SQL Server",
          "Amazon Personalize",
          "Amazon FSx",
          "Amazon RDS"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "Amazon EC2 for Microsoft SQL Server: Virtual compute servers on AWS where you manage the OS and software.",
          "Amazon Personalize: Managed recommendation engine generating real-time product suggestions like Amazon.com.",
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS)."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-658",
        "sourceQuestionNumber": 658,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise has deployed several public applications behind Application Load Balancers. The enterprise plans to improve the performance of the applications. Which AWS service addresses these requirements?",
        "options": [
          "AWS Billing Conductor",
          "Amazon CloudWatch",
          "AWS Global Accelerator",
          "Amazon Rekognition"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
        "distractorNotes": [
          "AWS Billing Conductor: Customizes pro forma pricing rates and showback bills across Organizations.",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media."
        ],
        "keywords": [
          "AWS Global Accelerator"
        ]
      },
      {
        "id": "clf-q-634",
        "sourceQuestionNumber": 634,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A data team plans to query and analyze structured datasets in Amazon S3 interactively using standard SQL queries. Which AWS service fits this use case?",
        "options": [
          "Amazon Comprehend",
          "AWS Pricing Calculator",
          "Amazon Athena",
          "AWS Audit Manager"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL.",
        "distractorNotes": [
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "AWS Pricing Calculator: Pre-deployment web estimator modeling projected monthly AWS service bills.",
          "AWS Audit Manager: Continuously maps AWS usage data into auditor-ready compliance evidence packages."
        ],
        "keywords": [
          "Amazon Athena"
        ]
      },
      {
        "id": "clf-q-589",
        "sourceQuestionNumber": 589,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm wants the ability to automatically acquire resources as needed and release the resources when they are no longer needed. Which cloud concept describes this functionality?",
        "options": [
          "Reliability",
          "Availability",
          "Elasticity",
          "Durability"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Elasticity.",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Durability: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Elasticity"
        ]
      },
      {
        "id": "clf-q-479",
        "sourceQuestionNumber": 479,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers DNS resolution?",
        "options": [
          "Amazon CloudFront",
          "AWS Elastic Beanstalk",
          "Amazon VPC",
          "Amazon Route 53"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Route 53 is AWS's DNS service.",
        "distractorNotes": [
          "Amazon CloudFront: Global content delivery network caching static and dynamic assets across edge locations.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "Amazon VPC: Logically isolated private virtual network you control inside an AWS Region."
        ],
        "keywords": [
          "DNS resolution"
        ]
      },
      {
        "id": "clf-q-557",
        "sourceQuestionNumber": 557,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A food delivery company has to block users in certain countries from accessing its website. Which AWS service should the company use to meet this requirement?",
        "options": [
          "Amazon Fraud Detector",
          "AWS Global Accelerator",
          "Amazon Pinpoint",
          "AWS WAF"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
        "distractorNotes": [
          "Amazon Fraud Detector: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "Amazon Pinpoint: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS WAF"
        ]
      },
      {
        "id": "clf-q-568",
        "sourceQuestionNumber": 568,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise is required to use dashboards and charts to analyze insights from business data. Which AWS service will provide the dashboards and charts for these insights?",
        "options": [
          "Amazon QuickSight",
          "AWS CloudTrail",
          "AWS Fargate",
          "AWS Storage Gateway"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
        "distractorNotes": [
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "AWS Fargate: Serverless compute engine that runs ECS or EKS containers without managing EC2 hosts.",
          "AWS Storage Gateway: Hybrid storage appliance connecting on-premises environments to S3 and cloud backups."
        ],
        "keywords": [
          "Amazon QuickSight"
        ]
      },
      {
        "id": "clf-q-546",
        "sourceQuestionNumber": 546,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business plans to manage access and permissions for its third-party software as a service (SaaS) applications. The business wants to use a portal where end users can access assigned AWS accounts and AWS Cloud applications. Which AWS service should the business use to meet these requirements?",
        "options": [
          "AWS Identity and Access Management (IAM)",
          "Amazon Cognito",
          "AWS IAM Identity Center (AWS Single Sign-On)",
          "AWS Directory Service for Microsoft Active Directory"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS IAM Identity Center: Central SSO portal managing workforce access to multiple AWS accounts and SAML apps.",
        "distractorNotes": [
          "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
          "Amazon Cognito: Customer identity pool providing web/mobile user sign-up, sign-in, MFA, and social IdPs.",
          "AWS Directory Service for Microsoft Active Directory: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS IAM Identity Center"
        ]
      },
      {
        "id": "clf-q-647",
        "sourceQuestionNumber": 647,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports MySQL database engines?",
        "options": [
          "AWS Shield",
          "Amazon DocumentDB (with MongoDB compatibility)",
          "Amazon GuardDuty",
          "Amazon RDS"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "AWS Shield: Managed DDoS protection service (Standard automatic; Advanced adds 24/7 DRT and telemetry).",
          "Amazon DocumentDB (with MongoDB compatibility): Managed document database service with MongoDB compatibility.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-261",
        "sourceQuestionNumber": 261,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users the ability to capture information about network traffic in a VPC?",
        "options": [
          "AWS CloudTrail",
          "Amazon S3",
          "VPC route tables",
          "VPC Flow Logs"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "VPC Flow Logs record IP traffic going to and from network interfaces in a VPC.",
        "distractorNotes": [
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "VPC route tables: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "capture network traffic info VPC"
        ]
      },
      {
        "id": "clf-q-550",
        "sourceQuestionNumber": 550,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service can be used to monitor for potential disk write spikes on a system that is running on Amazon EC2?",
        "options": [
          "AWS CloudTrail",
          "Amazon CloudWatch",
          "AWS Global Accelerator",
          "AWS Health Dashboard"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
        "distractorNotes": [
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "AWS Health Dashboard: Displays real-time status of AWS service availability and account-specific maintenance events."
        ],
        "keywords": [
          "Amazon CloudWatch"
        ]
      },
      {
        "id": "clf-q-301",
        "sourceQuestionNumber": 301,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A cloud architecture group needs Amazon EC2 instances for a workload that can tolerate interruptions. Which EC2 instance purchasing option meets this requirement with the LARGEST discount compared to On- Demand prices?",
        "options": [
          "Convertible Reserved Instances",
          "Standard Reserved Instances",
          "Dedicated Hosts",
          "Spot Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Spot Instances: up to 90% off On-Demand, but can be interrupted.",
        "distractorNotes": [
          "Convertible Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Standard Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "tolerate interruptions largest discount"
        ]
      },
      {
        "id": "clf-q-348",
        "sourceQuestionNumber": 348,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise aims to deploy a non-containerized Java-based web application on AWS. The enterprise wants to use a managed service to quickly deploy the application. The enterprise wants the service to automatically provision capacity, load balance, scale, and monitor application health. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon Elastic Container Service (Amazon ECS)",
          "Amazon SQS",
          "AWS Elastic Beanstalk",
          "Amazon Elastic Kubernetes Service (Amazon EKS)"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Elastic Beanstalk deploys the app and handles capacity, load balancing, scaling and health monitoring.",
        "distractorNotes": [
          "Amazon Elastic Container Service (Amazon ECS): AWS-native container orchestration service for Docker containers.",
          "Amazon SQS: Fully managed message queuing service that decouples distributed microservices reliably.",
          "Amazon Elastic Kubernetes Service (Amazon EKS): Managed Kubernetes control plane for orchestrating Kubernetes clusters on AWS."
        ],
        "keywords": [
          "Java web app non-containerized auto provision",
          "load balance",
          "scale",
          "monitor"
        ]
      },
      {
        "id": "clf-q-235",
        "sourceQuestionNumber": 235,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company is migrating its workloads to the AWS Cloud. The company must retain full control of patch management for the guest operating systems that host its applications. Which AWS service should the company use to meet these requirements?",
        "options": [
          "Amazon DynamoDB",
          "AWS Organizations",
          "AWS Application Migration Service",
          "Amazon EC2"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon EC2 gives full control of the guest OS, including patching.",
        "distractorNotes": [
          "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
          "AWS Organizations: Central governance tool grouping multiple AWS accounts for SCPs and consolidated billing.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS."
        ],
        "keywords": [
          "full control of guest OS patching"
        ]
      },
      {
        "id": "clf-q-654",
        "sourceQuestionNumber": 654,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is planning to migrate to the AWS Cloud. The department must understand the existing on-premises usage and configuration. The department does not want to replicate its workloads to AWS, yet. Which AWS service or tool best satisfies these criteria?",
        "options": [
          "Cloud Migration Factory",
          "AWS Application Migration Service",
          "Amazon SageMaker",
          "AWS Application Discovery Service"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration.",
        "distractorNotes": [
          "Cloud Migration Factory: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Application Migration Service: Rehost tool replicating physical or virtual servers to run natively on AWS.",
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models."
        ],
        "keywords": [
          "AWS Application Discovery Service"
        ]
      },
      {
        "id": "clf-q-244",
        "sourceQuestionNumber": 244,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to improve its security posture by reviewing user activity through API calls. Which AWS service fulfills this requirement?",
        "options": [
          "AWS Snowcone",
          "AWS CloudTrail",
          "Amazon CloudWatch",
          "Amazon Detective"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS CloudTrail records user activity and API calls.",
        "distractorNotes": [
          "AWS Snowcone: Ultra-portable rugged edge computing and offline data transfer device (terabytes).",
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents."
        ],
        "keywords": [
          "review user activity through API calls"
        ]
      },
      {
        "id": "clf-q-590",
        "sourceQuestionNumber": 590,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team wants a cost-effective option when running its applications in an Amazon EC2 instance for short time periods. The applications can be interrupted. Which EC2 instance type fits this workload?",
        "options": [
          "Dedicated Instances",
          "Reserved Instances",
          "Spot Instances",
          "On-Demand Instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
        "distractorNotes": [
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "Spot Instances"
        ]
      },
      {
        "id": "clf-q-487",
        "sourceQuestionNumber": 487,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering provides a firewall at the subnet level within a VPC?",
        "options": [
          "AWS WAF",
          "Elastic network interface",
          "Network ACL",
          "Security group"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Network ACLs act as a firewall for subnets (stateless, allow and deny rules).",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Elastic network interface: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security group: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "firewall subnet level"
        ]
      },
      {
        "id": "clf-q-364",
        "sourceQuestionNumber": 364,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department runs many Amazon EC2 instances in its VPC. The department aims to use a native AWS security resource to control network traffic between certain EC2 instances. Which AWS service or feature fulfills this requirement?",
        "options": [
          "Security groups",
          "AWS WAF",
          "Amazon Rekognition",
          "Network ACLs"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "Security groups are instance-level firewalls; you can allow traffic only from specific instances' security groups.",
        "distractorNotes": [
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
          "Amazon Rekognition: Pretrained computer vision service identifying objects, text, faces, and labels in media.",
          "Network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "control traffic between EC2 instances"
        ]
      },
      {
        "id": "clf-q-601",
        "sourceQuestionNumber": 601,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is always available free of charge to users?",
        "options": [
          "AWS Identity and Access Management (IAM)",
          "AWS Backup",
          "AWS CodeCommit",
          "AWS Secrets Manager"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
        "distractorNotes": [
          "AWS Backup: Centralized service that automates backup schedules and retention policies across AWS services.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys."
        ],
        "keywords": [
          "AWS Identity and Access Management (IAM)"
        ]
      },
      {
        "id": "clf-q-386",
        "sourceQuestionNumber": 386,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business has to identify who accessed an AWS service and what action was performed for a given time period. Which AWS service should the business use to meet this requirement?",
        "options": [
          "AWS CloudTrail",
          "Amazon CloudWatch",
          "AWS Security Hub",
          "Amazon AppStream 2.0"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudTrail records who did what, and when, through API calls.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format.",
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser."
        ],
        "keywords": [
          "who accessed what action time period"
        ]
      },
      {
        "id": "clf-q-547",
        "sourceQuestionNumber": 547,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is designed for users running workloads that include a NoSQL database?",
        "options": [
          "Amazon S3",
          "Amazon QuickSight",
          "Amazon DynamoDB",
          "Amazon Connect"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
        "distractorNotes": [
          "Amazon S3: Highly durable (11 9s) object storage accessed via HTTP/HTTPS and S3 APIs.",
          "Amazon QuickSight: Serverless BI dashboard service offering interactive charts and ML-driven insights.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows."
        ],
        "keywords": [
          "Amazon DynamoDB"
        ]
      },
      {
        "id": "clf-q-475",
        "sourceQuestionNumber": 475,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A SaaS product company has batch workloads that need to run for short periods of time on Amazon EC2. The workloads can handle interruptions and can start again from where they ended. What is the MOST cost-effective EC2 instance purchasing option to meet these requirements?",
        "options": [
          "On-Demand Instances",
          "Reserved Instances",
          "Spot Instances",
          "Dedicated Instances"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Spot Instances: up to 90% off; good for interruptible batch work.",
        "distractorNotes": [
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility."
        ],
        "keywords": [
          "batch short can handle interruptions"
        ]
      },
      {
        "id": "clf-q-623",
        "sourceQuestionNumber": 623,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A retail platform operator intends to build graph queries for real-time fraud pattern detection. Which AWS service satisfies this criterion?",
        "options": [
          "Amazon Timestream",
          "Amazon Forecast",
          "AWS WAF",
          "Amazon Neptune"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
        "distractorNotes": [
          "Amazon Timestream: Serverless time-series database designed for IoT and operational telemetry at scale.",
          "Amazon Forecast: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns."
        ],
        "keywords": [
          "Amazon Neptune"
        ]
      },
      {
        "id": "clf-q-602",
        "sourceQuestionNumber": 602,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization has to run some of its workloads on premises to comply with regulatory guidelines. The organization is evaluating the AWS Cloud to run workloads that are not required to be on premises. The organization also wants to be able to use the same API calls for the on-premises workloads and the cloud workloads. Which AWS service or feature should the organization use to meet these requirements?",
        "options": [
          "AWS Outposts",
          "Availability Zones",
          "AWS Wavelength",
          "Dedicated Hosts"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
        "distractorNotes": [
          "Availability Zones: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Wavelength: AWS compute embedded inside 5G telecommunications carrier networks.",
          "Dedicated Hosts: Physical EC2 servers dedicated exclusively to your account for BYOL socket/core licensing."
        ],
        "keywords": [
          "AWS Outposts"
        ]
      },
      {
        "id": "clf-q-374",
        "sourceQuestionNumber": 374,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS capability or service allows users to securely store encrypted credentials and retrieve these credentials when required?",
        "options": [
          "AWS Secrets Manager",
          "Amazon CloudWatch",
          "AWS Encryption SDK",
          "AWS Security Hub"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Secrets Manager stores credentials encrypted and lets apps retrieve them securely.",
        "distractorNotes": [
          "Amazon CloudWatch: Collects operational metrics, logs, and alarms to monitor resource health and utilization.",
          "AWS Encryption SDK: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Security Hub: Centralized Cloud Security Posture Management aggregating alerts into a standard format."
        ],
        "keywords": [
          "store encrypted credentials retrieve when needed"
        ]
      },
      {
        "id": "clf-q-637",
        "sourceQuestionNumber": 637,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team plans to migrate its application from on premises to the AWS Cloud. The development team is required to gather usage and configuration data for the application components. Which AWS service addresses these requirements?",
        "options": [
          "AWS CodeCommit",
          "Amazon Comprehend",
          "AWS Database Migration Service (AWS DMS)",
          "AWS Application Discovery Service"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Application Discovery Service: Inventories on-premises servers, configurations, and dependencies prior to migration.",
        "distractorNotes": [
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification.",
          "AWS Database Migration Service (AWS DMS): Migrates databases to AWS continuously with minimal downtime."
        ],
        "keywords": [
          "AWS Application Discovery Service"
        ]
      },
      {
        "id": "clf-q-347",
        "sourceQuestionNumber": 347,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which cloud concept is demonstrated by using AWS Cost Explorer?",
        "options": [
          "Reliability",
          "Resilience",
          "Modernization",
          "Rightsizing"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Cost Explorer helps with rightsizing (it shows rightsizing recommendations).",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Resilience: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Modernization: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Cost Explorer concept"
        ]
      },
      {
        "id": "clf-q-662",
        "sourceQuestionNumber": 662,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization has to provision uninterruptible Amazon EC2 instances, when needed, and pay for compute capacity by the second. Which EC2 instance purchasing option fits this workload?",
        "options": [
          "Spot Instances",
          "On-Demand Instances",
          "Dedicated Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
        "distractorNotes": [
          "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "On-Demand Instances"
        ]
      },
      {
        "id": "clf-q-562",
        "sourceQuestionNumber": 562,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A company's compliance officer plans to review the AWS Service Organization Control (SOC) reports. Which AWS service or feature should the compliance officer use to complete this task?",
        "options": [
          "AWS Lambda",
          "AWS Concierge Support",
          "AWS Artifact",
          "AWS Support"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Artifact: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports.",
        "distractorNotes": [
          "AWS Lambda: Event-driven serverless compute for short code executions up to 15 minutes.",
          "AWS Concierge Support: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Support: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Artifact"
        ]
      },
      {
        "id": "clf-q-373",
        "sourceQuestionNumber": 373,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Select which AWS Cloud Adoption Framework (AWS CAF) perspective focuses on managing identities and permissions at scale?",
        "options": [
          "Security",
          "Operations",
          "Business",
          "Governance"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "The Security perspective includes identity and access management.",
        "distractorNotes": [
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Business: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Governance: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "CAF identities and permissions at scale"
        ]
      },
      {
        "id": "clf-q-250",
        "sourceQuestionNumber": 250,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team often does not use all of its current Amazon EC2 capacity to run stateless workloads. The engineering team plans to optimize its EC2 costs. Which EC2 instance type addresses these requirements?",
        "options": [
          "On-Demand Instances",
          "Spot Instances",
          "Dedicated Instances",
          "Reserved Instances"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Spot Instances (up to 90% off) suit stateless workloads that can handle interruption.",
        "distractorNotes": [
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment.",
          "Dedicated Instances: Virtual EC2 instances isolated on single-tenant hardware without physical host visibility.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings."
        ],
        "keywords": [
          "unused capacity stateless optimize cost"
        ]
      },
      {
        "id": "clf-q-308",
        "sourceQuestionNumber": 308,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise has to connect its local corporate data center to the AWS Cloud. The enterprise needs a dedicated, low-latency connection with consistent network performance. Which AWS service fits this workload?",
        "options": [
          "AWS Direct Connect",
          "AWS Global Accelerator",
          "AWS Artifact",
          "AWS Managed VPN"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS Direct Connect is a dedicated private connection with consistent network performance.",
        "distractorNotes": [
          "AWS Global Accelerator: Networking service routing global traffic over the AWS backbone to static Anycast IPs.",
          "AWS Artifact: Self-service portal providing on-demand AWS SOC, PCI DSS, and ISO compliance reports.",
          "AWS Managed VPN: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "dedicated low latency consistent performance"
        ]
      },
      {
        "id": "clf-q-469",
        "sourceQuestionNumber": 469,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is building an application that will receive millions of database queries each second. The firm needs the data store for the application to scale to meet these needs. Which AWS service fulfills this requirement?",
        "options": [
          "Amazon SNS",
          "Amazon DynamoDB",
          "AWS Cloud9",
          "Amazon ElastiCache for Memcached"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Amazon DynamoDB scales to millions of requests per second with single-digit millisecond performance.",
        "distractorNotes": [
          "Amazon SNS: Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out.",
          "AWS Cloud9: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon ElastiCache for Memcached: Managed in-memory caching service supporting Redis OSS and Memcached."
        ],
        "keywords": [
          "millions of queries per second scale"
        ]
      },
      {
        "id": "clf-q-667",
        "sourceQuestionNumber": 667,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to manage permissions for AWS resources by using policies?",
        "options": [
          "Amazon Detective",
          "Amazon GuardDuty",
          "AWS Elastic Beanstalk",
          "AWS Identity and Access Management (IAM)"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Identity and Access Management (IAM): Manages AWS identities, users, groups, roles, and least-privilege JSON permission policies.",
        "distractorNotes": [
          "Amazon Detective: Helps security teams investigate and analyze root causes of potential security incidents.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code."
        ],
        "keywords": [
          "AWS Identity and Access Management (IAM)"
        ]
      },
      {
        "id": "clf-q-604",
        "sourceQuestionNumber": 604,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to use an AWS networking solution that can act as a centralized gateway between multiple VPCs and on-premises networks. Which AWS service or feature fulfills this requirement?",
        "options": [
          "AWS App Runner",
          "Gateway VPC endpoint",
          "AWS PrivateLink",
          "AWS Transit Gateway"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links.",
        "distractorNotes": [
          "AWS App Runner: Fully managed service that builds and deploys containerized web apps directly from source or images.",
          "Gateway VPC endpoint: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS PrivateLink: Private connectivity between VPCs and AWS/partner services without traversing the public internet."
        ],
        "keywords": [
          "AWS Transit Gateway"
        ]
      },
      {
        "id": "clf-q-320",
        "sourceQuestionNumber": 320,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "What AWS service delivers the ability to host a NoSQL database within the AWS Cloud?",
        "options": [
          "Amazon SageMaker",
          "Amazon Aurora",
          "AWS Audit Manager",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon DynamoDB is AWS's managed NoSQL database.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "AWS Audit Manager: Continuously maps AWS usage data into auditor-ready compliance evidence packages."
        ],
        "keywords": [
          "NoSQL database"
        ]
      },
      {
        "id": "clf-q-334",
        "sourceQuestionNumber": 334,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department needs a bridge between technology and business to help evolve to a culture of continuous growth and learning. Which perspective within the AWS Cloud Adoption Framework (AWS CAF) serves as this bridge?",
        "options": [
          "Operations",
          "Business",
          "People",
          "Security"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "The People perspective is the bridge between technology and business.",
        "distractorNotes": [
          "Operations: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Business: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "bridge between technology and business culture of learning"
        ]
      },
      {
        "id": "clf-q-570",
        "sourceQuestionNumber": 570,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "An enterprise engineering team is designing workloads within the AWS Cloud. The engineering team wants the workloads to perform their intended function correctly and consistently throughout their lifecycle. Which pillar of the AWS Well-Architected Framework does this goal represent?",
        "options": [
          "Cost optimization",
          "Security",
          "Performance efficiency",
          "Reliability"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Reliability.",
        "distractorNotes": [
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Reliability"
        ]
      },
      {
        "id": "clf-q-516",
        "sourceQuestionNumber": 516,
        "domain": "billing-pricing",
        "type": "single",
        "selectCount": 1,
        "question": "A digital media business is running big data analytics and massive parallel computations on its AWS test and development servers. The business can tolerate occasional downtime. What is the MOST cost-effective Amazon EC2 purchasing option for the business to use?",
        "options": [
          "Savings Plans",
          "Reserved Instances",
          "On-Demand Instances",
          "Spot Instances"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Spot Instances: Unused EC2 spare compute capacity sold at up to 90% discount, interruptible with 2-minute notice.",
        "distractorNotes": [
          "Savings Plans: Flexible 1- or 3-year hourly compute spend commitment covering EC2, Fargate, and Lambda.",
          "Reserved Instances: 1-year or 3-year EC2 capacity commitment pricing tier offering significant hourly savings.",
          "On-Demand Instances: Pay-as-you-go uninterruptible EC2 instances with zero upfront commitment."
        ],
        "keywords": [
          "Spot Instances"
        ]
      },
      {
        "id": "clf-q-574",
        "sourceQuestionNumber": 574,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department plans to securely store Amazon RDS database credentials and automatically rotate user passwords periodically. Which AWS service or capability addresses these requirements?",
        "options": [
          "Amazon EventBridge",
          "AWS Secrets Manager",
          "AWS CloudTrail",
          "Amazon Transcribe"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Secrets Manager: Encrypted secrets vault supporting automated rotation for RDS database credentials and API keys.",
        "distractorNotes": [
          "Amazon EventBridge: Serverless event bus routing state changes (e.g., EC2 state changes) to downstream targets.",
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
          "Amazon Transcribe: Automatic speech recognition converting audio and meeting recordings into searchable transcripts."
        ],
        "keywords": [
          "AWS Secrets Manager"
        ]
      },
      {
        "id": "clf-q-187",
        "sourceQuestionNumber": 187,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team intends to create templates that the development team can reuse to deploy multiple AWS resources. Which AWS service or feature can the development team use to meet this requirement?",
        "options": [
          "AWS CloudFormation",
          "Amazon GuardDuty",
          "AWS Marketplace",
          "Amazon Machine Image (AMI)"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudFormation templates deploy many resources together and can be reused.",
        "distractorNotes": [
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs.",
          "AWS Marketplace: Curated digital catalog where customers procure and deploy third-party SaaS and AMI software.",
          "Amazon Machine Image (AMI): Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "reusable templates multiple resources"
        ]
      }
    ]
  },
  {
    "id": "mock-11",
    "number": 11,
    "title": "Mock Test 11",
    "subtitle": "CLF-C02 Rapid Assessment Drill — 20-Question Speed Sprint",
    "durationMinutes": 25,
    "questionCount": 20,
    "passingScaledScore": 700,
    "questions": [
      {
        "id": "clf-q-509",
        "sourceQuestionNumber": 509,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm has to perform an audit of recent AWS account activity. The audit will investigate who initiated an event and what actions were performed. Which AWS service should the firm use to meet these requirements?",
        "options": [
          "AWS CloudTrail",
          "Amazon FSx",
          "Amazon WorkSpaces",
          "AWS Config"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
        "distractorNotes": [
          "Amazon FSx: Managed third-party high-performance file systems (Windows File Server SMB / Lustre / NetApp ONTAP / OpenZFS).",
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "AWS Config: Continuously records resource configuration history and evaluates compliance rules over time."
        ],
        "keywords": [
          "AWS CloudTrail"
        ]
      },
      {
        "id": "clf-q-630",
        "sourceQuestionNumber": 630,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Well-Architected Framework, which pillar focuses on the ability to recover automatically from service interruptions?",
        "options": [
          "Performance efficiency",
          "Reliability",
          "Cost optimization",
          "Operational excellence"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "Correct answer: Reliability.",
        "distractorNotes": [
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Operational excellence: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Reliability"
        ]
      },
      {
        "id": "clf-q-542",
        "sourceQuestionNumber": 542,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering enables users to create copies of resources across AWS Regions?",
        "options": [
          "Amazon ElastiCache",
          "AWS Cost Anomaly Detection",
          "AWS CloudFormation",
          "AWS Batch"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
        "distractorNotes": [
          "Amazon ElastiCache: Managed in-memory caching service supporting Redis OSS and Memcached.",
          "AWS Cost Anomaly Detection: ML service continuously monitoring spending patterns to alert on unusual cost spikes.",
          "AWS Batch: Managed batch computing service that schedules large-scale parallel jobs."
        ],
        "keywords": [
          "AWS CloudFormation"
        ]
      },
      {
        "id": "clf-q-468",
        "sourceQuestionNumber": 468,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports a company's ability to treat infrastructure as code?",
        "options": [
          "AWS CloudFormation",
          "Amazon Kinesis",
          "AWS Elastic Beanstalk",
          "Amazon Lex"
        ],
        "correctIndices": [
          0
        ],
        "explanation": "AWS CloudFormation creates resources from code templates.",
        "distractorNotes": [
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds.",
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "Amazon Lex: Conversational AI engine powering voice and text chatbots with intent recognition."
        ],
        "keywords": [
          "infrastructure as code"
        ]
      },
      {
        "id": "clf-q-581",
        "sourceQuestionNumber": 581,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering allows a team to create a private network connection from on premises to the AWS Cloud?",
        "options": [
          "Amazon Route 53",
          "Virtual Private Cloud (Amazon VPC)",
          "Amazon RDS",
          "AWS Direct Connect"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
        "distractorNotes": [
          "Amazon Route 53: Highly available authoritative DNS web service with domain registration and health routing.",
          "Virtual Private Cloud (Amazon VPC): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover."
        ],
        "keywords": [
          "AWS Direct Connect"
        ]
      },
      {
        "id": "clf-q-669",
        "sourceQuestionNumber": 669,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A global technology firm is looking to deploy an application that stores data in a relational database. The firm wants database tasks, such as automated backups and database snapshots, to be managed by AWS. Which AWS service best satisfies these criteria?",
        "options": [
          "Amazon SageMaker",
          "Amazon OpenSearch Service",
          "Amazon DocumentDB",
          "Amazon RDS"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon RDS: Managed relational database service handling provisioning, patching, backups, and Multi-AZ failover.",
        "distractorNotes": [
          "Amazon SageMaker: End-to-end platform to build, train, tune, and deploy custom machine learning models.",
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "Amazon DocumentDB: Managed document database service with MongoDB compatibility."
        ],
        "keywords": [
          "Amazon RDS"
        ]
      },
      {
        "id": "clf-q-375",
        "sourceQuestionNumber": 375,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "Under the AWS Well-Architected Framework, which pillar aligns with the ability to make frequent, small, and reversible changes to AWS Cloud architecture?",
        "options": [
          "Security",
          "Operational excellence",
          "Cost optimization",
          "Sustainability"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "This is a design principle of the Operational Excellence pillar.",
        "distractorNotes": [
          "Security: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Sustainability: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "frequent",
          "small",
          "reversible changes"
        ]
      },
      {
        "id": "clf-q-438",
        "sourceQuestionNumber": 438,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering gives users the ability to deploy highly repeatable infrastructure configurations?",
        "options": [
          "AWS Systems Manager",
          "AWS Budgets",
          "Amazon Athena",
          "AWS CloudFormation"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CloudFormation deploys the same infrastructure again and again from templates.",
        "distractorNotes": [
          "AWS Systems Manager: Unified operations hub for EC2 patching, Session Manager shell access, and automation runbooks.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "Amazon Athena: Serverless interactive analytics service querying S3 datasets directly with standard SQL."
        ],
        "keywords": [
          "repeatable infrastructure"
        ]
      },
      {
        "id": "clf-q-537",
        "sourceQuestionNumber": 537,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team needs an event history of which AWS resources the development team has created. Which AWS service will provide this information?",
        "options": [
          "Amazon AppStream 2.0",
          "Amazon Aurora",
          "Amazon OpenSearch Service",
          "AWS CloudTrail"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
        "distractorNotes": [
          "Amazon AppStream 2.0: Non-persistent application streaming service running desktop apps inside a web browser.",
          "Amazon Aurora: AWS cloud-native MySQL/PostgreSQL-compatible relational database with distributed storage.",
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine."
        ],
        "keywords": [
          "AWS CloudTrail"
        ]
      },
      {
        "id": "clf-q-498",
        "sourceQuestionNumber": 498,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to maintain bandwidth throughput and provide a more consistent network experience than public internet-based connections. Which AWS service should the enterprise choose?",
        "options": [
          "AWS VPN",
          "AWS Trusted Advisor",
          "Amazon Connect",
          "AWS Direct Connect"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Direct Connect is a dedicated private connection with consistent performance.",
        "distractorNotes": [
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Trusted Advisor: Evaluates accounts and offers best-practice checks across cost, security, fault tolerance, and quotas.",
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows."
        ],
        "keywords": [
          "consistent network better than public internet"
        ]
      },
      {
        "id": "clf-q-613",
        "sourceQuestionNumber": 613,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering is a fully managed NoSQL database service?",
        "options": [
          "AWS Budgets",
          "Amazon Redshift",
          "AWS Migration Hub",
          "Amazon DynamoDB"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Amazon DynamoDB: Serverless key-value and document NoSQL database with single-digit millisecond latency at scale.",
        "distractorNotes": [
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "Amazon Redshift: Managed petabyte-scale columnar data warehouse for BI and OLAP analytics.",
          "AWS Migration Hub: Single tracking dashboard monitoring multi-tool server and database migration status."
        ],
        "keywords": [
          "Amazon DynamoDB"
        ]
      },
      {
        "id": "clf-q-605",
        "sourceQuestionNumber": 605,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "An administrator observed that multiple AWS resources were deleted yesterday. Which AWS solution should the team adopt?",
        "options": [
          "Amazon OpenSearch Service",
          "Amazon Neptune",
          "Amazon GuardDuty",
          "AWS CloudTrail"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking.",
        "distractorNotes": [
          "Amazon OpenSearch Service: Managed log analytics, full-text search, and visualization engine.",
          "Amazon Neptune: Fully managed graph database service for highly connected datasets like fraud rings.",
          "Amazon GuardDuty: Intelligent threat detection continuously monitoring CloudTrail, VPC Flow, and DNS logs."
        ],
        "keywords": [
          "AWS CloudTrail"
        ]
      },
      {
        "id": "clf-q-402",
        "sourceQuestionNumber": 402,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A fintech software organization is using AWS for all its IT infrastructure. The organization's developers are allowed to deploy applications on their own. The developers want to deploy their applications without having to provision the infrastructure themselves. Which AWS service should the developers use to meet these requirements?",
        "options": [
          "AWS CodeDeploy",
          "AWS Budgets",
          "Amazon Kinesis",
          "AWS Elastic Beanstalk"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "AWS Elastic Beanstalk: upload code and it provisions servers, load balancing and scaling for you.",
        "distractorNotes": [
          "AWS CodeDeploy: Automates application software deployments onto EC2, on-premises servers, ECS, or Lambda.",
          "AWS Budgets: Sets custom cost or usage thresholds and sends alerts or scheduled budget reports.",
          "Amazon Kinesis: Real-time data streaming family for ingesting and analyzing continuous event feeds."
        ],
        "keywords": [
          "deploy apps no infrastructure provisioning"
        ]
      },
      {
        "id": "clf-q-580",
        "sourceQuestionNumber": 580,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "A developer is required to use a standardized template to create copies of a company's AWS architecture for development, test, and production environments. Which AWS service should the developer use to meet this requirement?",
        "options": [
          "AWS Elastic Beanstalk",
          "AWS Cloud Map",
          "AWS CloudFormation",
          "AWS CloudTrail"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudFormation: Provisions and updates repeatable AWS resource stacks cleanly via YAML/JSON IaC templates.",
        "distractorNotes": [
          "AWS Elastic Beanstalk: PaaS service that provisions, scales, and monitors deployed web application code.",
          "AWS Cloud Map: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS CloudTrail: Records API calls and management events across accounts for security auditing and who-did-what tracking."
        ],
        "keywords": [
          "AWS CloudFormation"
        ]
      },
      {
        "id": "clf-q-567",
        "sourceQuestionNumber": 567,
        "domain": "technology-services",
        "type": "single",
        "selectCount": 1,
        "question": "An e-commerce development team must set up dedicated network connectivity between its existing on-premises facility and the AWS Cloud. The network cannot use the public internet. Which AWS service or feature best satisfies these criteria?",
        "options": [
          "Amazon WorkSpaces",
          "AWS Direct Connect",
          "AWS Transit Gateway",
          "AWS VPN"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
        "distractorNotes": [
          "Amazon WorkSpaces: Managed cloud virtual desktop (DaaS) giving remote workers persistent Windows/Linux desktops.",
          "AWS Transit Gateway: Centralized cloud network hub interconnecting thousands of VPCs and on-premises links.",
          "AWS VPN: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "AWS Direct Connect"
        ]
      },
      {
        "id": "clf-q-664",
        "sourceQuestionNumber": 664,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department is required to block SQL injection attacks. Which AWS service or feature provides this functionality?",
        "options": [
          "Network ACLs",
          "AWS WAF",
          "AWS DataSync",
          "Security groups"
        ],
        "correctIndices": [
          1
        ],
        "explanation": "AWS WAF: Layer-7 web application firewall blocking SQL injection, XSS, and malicious HTTP patterns.",
        "distractorNotes": [
          "Network ACLs: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS DataSync: Automated high-speed online data transfer service with encryption and validation.",
          "Security groups: Stateful instance-level virtual firewalls supporting allow rules."
        ],
        "keywords": [
          "AWS WAF"
        ]
      },
      {
        "id": "clf-q-455",
        "sourceQuestionNumber": 455,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "Which AWS offering supports governance, compliance, and risk auditing of AWS accounts?",
        "options": [
          "Multi-factor authentication (MFA)",
          "AWS Direct Connect",
          "AWS CloudTrail",
          "Amazon Simple Notification Service (Amazon SNS)"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS CloudTrail records API activity for security analysis, change tracking and compliance auditing.",
        "distractorNotes": [
          "Multi-factor authentication (MFA): Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "AWS Direct Connect: Dedicated private physical network fiber circuit linking on-premises centers to AWS.",
          "Amazon Simple Notification Service (Amazon SNS): Pub/sub notification bus delivering push alerts, SMS text messages, and email fan-out."
        ],
        "keywords": [
          "governance",
          "compliance",
          "risk auditing"
        ]
      },
      {
        "id": "clf-q-624",
        "sourceQuestionNumber": 624,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A healthcare IT department aims to migrate to the AWS Cloud. The department needs the ability to acquire resources when the resources are necessary. The department also needs the ability to release those resources when the resources are no longer necessary. Which architecture concept of the AWS Cloud satisfies these criteria?",
        "options": [
          "Availability",
          "Reliability",
          "Elasticity",
          "Durability"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "Correct answer: Elasticity.",
        "distractorNotes": [
          "Availability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Durability: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Elasticity"
        ]
      },
      {
        "id": "clf-q-668",
        "sourceQuestionNumber": 668,
        "domain": "security-compliance",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise has to run some of its workload within the AWS Cloud. The enterprise needs to keep some of the workload in its own on-site data center due to compliance reasons. Which AWS service fits this workload?",
        "options": [
          "Amazon Connect",
          "AWS CodeCommit",
          "AWS Outposts",
          "Amazon Comprehend"
        ],
        "correctIndices": [
          2
        ],
        "explanation": "AWS Outposts: Fully managed AWS hardware racks installed inside your on-premises data center.",
        "distractorNotes": [
          "Amazon Connect: Cloud-based omnichannel contact center supporting voice calls, chat, and AI workflows.",
          "AWS CodeCommit: Managed private Git version-control repository hosting service.",
          "Amazon Comprehend: Natural language processing service extracting sentiment, entities, and document classification."
        ],
        "keywords": [
          "AWS Outposts"
        ]
      },
      {
        "id": "clf-q-598",
        "sourceQuestionNumber": 598,
        "domain": "cloud-concepts",
        "type": "single",
        "selectCount": 1,
        "question": "A logistics enterprise plans to continuously improve processes and procedures to deliver business value. Which pillar of the AWS Well-Architected Framework does this goal represent?",
        "options": [
          "Reliability",
          "Performance efficiency",
          "Cost optimization",
          "Operational excellence"
        ],
        "correctIndices": [
          3
        ],
        "explanation": "Correct answer: Operational excellence.",
        "distractorNotes": [
          "Reliability: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Performance efficiency: Incorrect under the stated AWS CLF-C02 scenario requirements.",
          "Cost optimization: Incorrect under the stated AWS CLF-C02 scenario requirements."
        ],
        "keywords": [
          "Operational excellence"
        ]
      }
    ]
  }
];
