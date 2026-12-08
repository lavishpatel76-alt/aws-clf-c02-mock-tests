export interface ConfusingPairEntry {
  pair: string;
  keyDifference: string;
  examTip: string;
}

export interface StudyTipEntry {
  service: string;
  category: string;
  summary: string;
  memoryHook: string;
}

export const EXAM_DOMAIN_BLUEPRINT = [
  {
    id: 'cloud-concepts' as const,
    name: 'Domain 1: Cloud Concepts',
    weight: 24,
    summary:
      'AWS Cloud value proposition, Well-Architected Framework 6 pillars, Cloud Adoption Framework (CAF), migration 6 Rs, and cloud economics.',
  },
  {
    id: 'security-compliance' as const,
    name: 'Domain 2: Security and Compliance',
    weight: 30,
    summary:
      'AWS Shared Responsibility Model, IAM least privilege, IAM Identity Center, encryption (KMS/CloudHSM), Artifact, CloudTrail, GuardDuty, WAF, Shield.',
  },
  {
    id: 'technology-services' as const,
    name: 'Domain 3: Cloud Technology and Services',
    weight: 34,
    summary:
      'Global infrastructure (Regions/AZs/Edge), Compute & Serverless, Storage tiers & Gateways, Databases, VPC Networking, AI/ML & Analytics.',
  },
  {
    id: 'billing-pricing' as const,
    name: 'Domain 4: Billing, Pricing, and Support',
    weight: 12,
    summary:
      'EC2 pricing (On-Demand, Reserved, Spot, Savings Plans), Pricing Calculator, Budgets, Cost Explorer, Organizations billing, Support Plans.',
  },
];

export const CONFUSING_PAIRS: ConfusingPairEntry[] = [
  {
    pair: 'CloudWatch vs CloudTrail vs Config',
    keyDifference:
      'CloudWatch monitors performance metrics/logs/alarms; CloudTrail audits API calls (who did what, when); Config tracks resource configuration history & compliance rules.',
    examTip: 'Watch = metrics & alarms | Trail = API actions logbook | Config = resource state timeline',
  },
  {
    pair: 'Macie vs GuardDuty vs Inspector vs Detective',
    keyDifference:
      'Macie discovers PII/sensitive data in S3; GuardDuty continuously detects active threats; Inspector scans EC2/containers for CVEs; Detective investigates root causes.',
    examTip: 'Data PII -> Macie | Threat alerts -> GuardDuty | CVE scan -> Inspector | Root cause -> Detective',
  },
  {
    pair: 'S3 vs EBS vs EFS vs FSx',
    keyDifference:
      'S3 = object storage via HTTP URL/APIs; EBS = AZ-locked block storage disk for one EC2; EFS = elastic multi-AZ NFS shared file system for Linux; FSx = managed Windows (SMB) or Lustre (HPC).',
    examTip: 'Object -> S3 | Single EC2 drive -> EBS | Shared Linux NFS -> EFS | Windows SMB / HPC -> FSx',
  },
  {
    pair: 'Lambda vs Fargate vs ECS/EKS vs Elastic Beanstalk vs EC2',
    keyDifference:
      'Lambda runs event-driven code (<= 15m); Fargate runs containers serverlessly without EC2 hosts; ECS/EKS orchestrate containers; Beanstalk automates PaaS web app stacks; EC2 gives full VM OS control.',
    examTip: 'Function -> Lambda | Serverless containers -> Fargate | PaaS deploy -> Beanstalk | OS control -> EC2',
  },
  {
    pair: 'Redshift vs Athena vs Glue vs EMR vs QuickSight',
    keyDifference:
      'Redshift = petabyte OLAP data warehouse; Athena = serverless SQL query directly on S3; Glue = serverless ETL/data catalog; EMR = managed Hadoop/Spark; QuickSight = BI dashboards.',
    examTip: 'Warehouse -> Redshift | Query S3 SQL -> Athena | ETL prep -> Glue | Spark cluster -> EMR | Charts -> QuickSight',
  },
  {
    pair: 'Security Groups vs Network ACLs vs AWS WAF vs AWS Shield',
    keyDifference:
      'Security Groups = stateful EC2 instance firewalls (allow rules only); NACLs = stateless subnet firewalls (allow + deny); WAF = Layer-7 HTTP filters (SQLi/XSS/geo); Shield = DDoS protection.',
    examTip: 'Instance stateful -> SG | Subnet stateless -> NACL | SQLi/XSS HTTP -> WAF | DDoS -> Shield',
  },
  {
    pair: 'Direct Connect vs Site-to-Site VPN vs Transit Gateway vs PrivateLink',
    keyDifference:
      'Direct Connect = private dedicated fiber link; Site-to-Site VPN = encrypted tunnel over public internet (fast setup); Transit Gateway = hub connecting many VPCs & links; PrivateLink = private service traffic avoiding internet.',
    examTip: 'Dedicated fiber -> Direct Connect | Quick IPsec tunnel -> VPN | Multi-VPC hub -> Transit Gateway',
  },
  {
    pair: 'Secrets Manager vs Systems Manager Parameter Store vs KMS vs CloudHSM',
    keyDifference:
      'Secrets Manager encrypts & auto-rotates DB credentials; Parameter Store holds config params & low-cost secrets; KMS manages cloud encryption keys; CloudHSM provides dedicated single-tenant HSM hardware.',
    examTip: 'Auto-rotate DB creds -> Secrets Manager | Free/low-cost params -> Parameter Store | Dedicated HSM -> CloudHSM',
  },
  {
    pair: 'Cost Explorer vs Budgets vs Pricing Calculator vs CUR vs Compute Optimizer',
    keyDifference:
      'Cost Explorer visualizes historical spend; Budgets triggers threshold alerts & scheduled reports; Pricing Calculator estimates before building; CUR exports raw line-item billing to S3; Compute Optimizer recommends right-sized EC2/Lambda.',
    examTip: 'Estimate upfront -> Calculator | Past trends -> Cost Explorer | Threshold alerts -> Budgets | ML sizing -> Compute Optimizer',
  },
  {
    pair: 'Organizations vs Control Tower vs Service Catalog',
    keyDifference:
      'Organizations groups accounts for consolidated billing & SCPs; Control Tower automates a best-practice multi-account landing zone with guardrails; Service Catalog distributes approved IaC templates.',
    examTip: 'One bill & SCPs -> Organizations | Automated multi-account setup -> Control Tower | Approved blueprints -> Service Catalog',
  },
  {
    pair: 'Outposts vs Local Zones vs Wavelength vs CloudFront vs Global Accelerator',
    keyDifference:
      'Outposts runs AWS racks on-premises; Local Zones extend AWS Regions to major cities; Wavelength places compute inside 5G carrier networks; CloudFront caches CDN content; Global Accelerator routes UDP/TCP traffic over AWS backbone via static Anycast IPs.',
    examTip: 'On-prem hardware -> Outposts | 5G -> Wavelength | CDN caching -> CloudFront | Fast Anycast routing -> Global Accelerator',
  },
  {
    pair: 'AWS Support Plans: Basic vs Developer vs Business vs Enterprise On-Ramp vs Enterprise',
    keyDifference:
      'Basic = free (forums/billing); Developer = experimentation (email only, business hours); Business = lowest production tier with 24/7 engineers, Support API & full Trusted Advisor; On-Ramp = pooled TAM; Enterprise = designated TAM, Concierge & IEM.',
    examTip: 'Full Trusted Advisor + API -> Business | Pooled TAM -> On-Ramp | Designated TAM + Concierge + IEM -> Enterprise',
  },
];

export const CORE_STUDY_TIPS: StudyTipEntry[] = [
  {
    service: 'Shared Responsibility Model',
    category: 'Security & Compliance',
    summary:
      'AWS owns Security OF the Cloud (physical data centers, hardware, Nitro hypervisor, managed DB/Lambda OS). Customers own Security IN the Cloud (data encryption choices, IAM least privilege, MFA, S3 policies, SG/NACL firewalls, EC2 guest OS patches).',
    memoryHook: 'Patching & Configuration Management are shared controls; EC2 guest OS is always yours.',
  },
  {
    service: 'Well-Architected 6 Pillars',
    category: 'Cloud Concepts',
    summary:
      'Operational Excellence (small reversible changes, ops as code), Security (traceability, least privilege), Reliability (auto-recovery, multi-AZ, stop guessing capacity), Performance Efficiency (right compute/serverless), Cost Optimization (consumption pricing, rightsizing), Sustainability (maximize utilization).',
    memoryHook: 'O-S-R-P-C-S: Operational Excellence, Security, Reliability, Performance, Cost, Sustainability.',
  },
  {
    service: 'Migration 6 Rs & Transfer Tools',
    category: 'Migration & Hybrid',
    summary:
      'Rehost (lift-and-shift unchanged via MGN), Replatform (lift-tinker-shift, e.g. self-managed MySQL to RDS), Refactor (re-architect monolith to microservices), Repurchase (move to SaaS), Retire (shut down), Retain (keep on-prem).',
    memoryHook: 'Small offline TB -> Snowcone | Disconnected edge TB -> Snowball Edge | Exabytes -> Snowmobile | Online sync -> DataSync.',
  },
  {
    service: 'S3 Storage Classes',
    category: 'Storage',
    summary:
      'Standard (frequent), Intelligent-Tiering (unknown/changing patterns, auto-moves without retrieval fees), Standard-IA (infrequent, instant ms), One Zone-IA (recreatable infrequent, 1 AZ), Express One Zone (single-digit ms, 1 AZ), Glacier Instant/Flexible/Deep Archive (cold archive).',
    memoryHook: 'Varying daily+yearly access? Pick S3 Intelligent-Tiering. Immutable WORM vault compliance? Glacier Vault Lock.',
  },
  {
    service: 'EC2 Purchasing Models',
    category: 'Billing & Pricing',
    summary:
      'On-Demand (no commitment, short/spiky uninterruptible), Spot (up to 90% off, fault-tolerant/interruptible batch), Reserved Instances (1 or 3 yr steady-state capacity discount; Standard vs Convertible), Savings Plans (Compute = EC2+Fargate+Lambda flexibility), Dedicated Hosts (physical BYOL sockets/cores).',
    memoryHook: 'Uninterruptible steady >=1 yr -> RI / Savings Plans | Migrating EC2->Fargate -> Compute Savings Plans | Interruptible -> Spot.',
  },
];
