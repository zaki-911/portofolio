export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  challenges: string[];
  technologies: string[];
  architecture: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  footerLabel?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'intelligent-helmet-detection',
    slug: 'intelligent-helmet-detection-system',
    number: '01',
    title: 'Intelligent Helmet Detection System',
    category: 'Artificial Intelligence / Computer Vision / IoT',
    image: '/images/relic-1.jpg',
    shortDescription:
      'Developed an intelligent helmet detection system using YOLOv8 with attention mechanisms to identify helmet usage among motorcycle riders. Integrated ESP32-CAM and Flask Server to process detection results and activate automated warning mechanisms.',
    fullDescription:
      'The Intelligent Helmet Detection System addresses motorcycle rider safety through computer vision and edge computing. Utilizing an enhanced YOLOv8 architecture augmented with Attention Mechanisms (CBAM and ECA), the system accurately detects whether riders are wearing certified helmets even under diverse lighting, motion blur, and occluded environments. An integrated ESP32-CAM optical unit streams video frames to an inference Flask server, which performs real-time detection and sends automated signal alerts when a violation is identified.',
    highlights: [
      'Integrated Convolutional Block Attention Module (CBAM) and Efficient Channel Attention (ECA) to boost helmet feature representation.',
      'Constructed a low-latency edge-to-server pipeline utilizing ESP32-CAM microcontrollers and Python Flask server.',
      'Implemented automated warning triggers that activate visual and auditory safety alerts upon rider non-compliance.',
      'Evaluated model performance using rigorous mAP, precision, recall, and FPS benchmarks under various environmental conditions.',
    ],
    challenges: [
      'Handling occlusion when riders carry pillion passengers or wear hooded jackets under varying daylight conditions.',
      'Minimizing inference latency over local Wi-Fi streams from low-power ESP32-CAM microcontrollers to avoid false positives.',
    ],
    technologies: ['Python', 'YOLOv8', 'CBAM', 'ECA', 'OpenCV', 'Flask', 'ESP32-CAM'],
    architecture: [
      'Optical Capture: ESP32-CAM captures 720p video feeds at motorcycle check points.',
      'Streaming Ingestion: HTTP/MJPEG stream piped to Flask inference server.',
      'Neural Vision Pipeline: YOLOv8 custom-trained weights with CBAM/ECA attention filters.',
      'Actuation Logic: Real-time bounding box thresholding triggering automated physical warning pins on edge hardware.',
    ],
    featured: true,
    liveUrl: 'https://youtu.be/84cneUfSQtY',
  },
  {
    id: 'siap-asset-management',
    slug: 'siap-government-asset-management-system',
    number: '02',
    title: 'Kelola Baraya – Government Asset Management System',
    category: 'Full-Stack Web Development',
    image: '/images/relic-2.jpg',
    shortDescription:
      'Developed a web-based government asset management application during an internship at Diskominfo Kota Bandung, featuring QR code integration, geotagging, asset lending, and multi-role validation workflows.',
    fullDescription:
      'SIAP (Sistem Informasi Aset Pemerintah) is a comprehensive web-based enterprise asset management solution designed for the Bandung City Communication and Information Agency (Diskominfo Kota Bandung). The platform streamlines the entire lifecycle of governmental municipal hardware, office facilities, and digital assets. It replaces fragmented paper registries with a centralized PostgreSQL database, QR code scanning for fast inventory checks, geographic coordinate tagging, and hierarchical approval workflows for inter-department equipment loans.',
    highlights: [
      'Architected end-to-end RESTful APIs with Node.js and Express.js backed by relational PostgreSQL schemas.',
      'Designed responsive UI dashboards using React.js and Vite paired with Material Tailwind components.',
      'Implemented secure JWT-based stateless authentication with granular Role-Based Access Control (RBAC).',
      'Built a QR-code generator and reader engine for rapid field auditing and physical asset tagging.',
      'Engineered an asset lending and validation workflow with multi-level supervisor approval sign-offs.',
    ],
    challenges: [
      'Enforcing strict role permissions so that department personnel could only request or view permitted inventory categories.',
      'Ensuring reliable offline QR code generation and quick scanning response times on handheld mobile devices.',
    ],
    technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Material Tailwind'],
    architecture: [
      'Client Layer: React.js SPA with modular state handling and Material Tailwind UI components.',
      'Application Gateway: Express.js REST API with JWT authorization middleware and validation interceptors.',
      'Data Persistence: PostgreSQL database with indexed foreign keys for asset categories, audit trails, and logs.',
      'Integration Services: Dynamic QR Code encoding/decoding and Geolocation API coordinates mapping.',
    ],
    featured: true,
  },
  {
    id: 'free-nutritious-meal-map',
    slug: 'geospatial-analysis-free-nutritious-meal-map',
    number: '03',
    title: 'Geospatial Analysis: (MBG) Free Nutritious Meal Map',
    category: 'GEOSPATIAL / WEB GIS',
    image: '/images/relic-3.jpg',
    shortDescription:
      'Developed an interactive geospatial web application to manage and visualize data layers for SPPG, schools, districts (Kecamatan), sub-districts (Kelurahan), and Kelompok Buruan Sae (urban farming communities) in Bandung.',
    fullDescription:
      'Built an interactive Web GIS platform to support geospatial analysis and spatial coordination for the Free Nutritious Meal program in Bandung. The application renders multi-layer GeoJSON datasets on an interactive Leaflet.js map, allowing stakeholders to manage, inspect, and analyze spatial distributions across SPPG (Nutrition Fulfillment Service Units), schools, administrative boundaries (Kecamatan and Kelurahan), and Kelompok Buruan Sae urban farming communities.',
    highlights: [
      'Built an interactive multi-layer mapping interface using Leaflet.js and modular JavaScript bundled with Vite.',
      'Integrated GeoJSON boundary and point layers covering SPPG units, schools, Kecamatan, Kelurahan, and Kelompok Buruan Sae communities across Bandung.',
      'Implemented layer management controls, interactive spatial popups, and attribute inspection for streamlined regional data exploration.',
      'Structured responsive web views using semantic HTML/CSS for accessible desktop and field-level geospatial analysis.',
    ],
    challenges: [
      'Organizing multiple overlapping polygon and point GeoJSON layers while keeping map interactions smooth and responsive.',
      'Maintaining clear visual hierarchy and readability across dense administrative boundaries and community point markers in Bandung.',
    ],
    technologies: ['Vite', 'Leaflet.js', 'JavaScript', 'GeoJSON', 'HTML/CSS'],
    architecture: [
      'Build & Tooling: Vite development and bundling pipeline with modular vanilla JavaScript.',
      'Mapping Engine: Leaflet.js interactive canvas handling tile basemaps, custom markers, and polygon overlays.',
      'Spatial Data Layer: Structured GeoJSON datasets for SPPG, schools, Kecamatan, Kelurahan, and Kelompok Buruan Sae.',
      'Presentation Layer: Custom HTML/CSS interface for layer toggles, spatial legends, and attribute popups.',
    ],
    featured: true,
  },
  {
    id: 'automated-qa-testing-kelola-baraya',
    slug: 'automated-qa-testing-kelola-baraya',
    number: '04',
    title: 'Automated QA Testing – Kelola Baraya',
    category: 'QUALITY ASSURANCE / AUTOMATED TESTING',
    image: '/images/qa.jpg',
    shortDescription:
      'Executed automated end-to-end UI testing on the Kelola Baraya government asset management system, validating critical workflows such as "Create Barang" with XPath locators and self-healing test scripts.',
    fullDescription:
      'Designed and executed automated end-to-end UI test suites for the Kelola Baraya (SIAP) government asset management system. Using Selenium / Katalon test scripts with structured XPath and attribute locators, the suite validates critical form workflows such as "Create Barang" (acquisition date, value, custodian selection, and specifications) while leveraging self-healing locator recovery to maintain resilient regression execution.',
    highlights: [
      'Automated end-to-end UI test scenarios for the "Create Barang" asset registration workflow in Kelola Baraya.',
      'Constructed resilient element targeting using name, id, and XPath locators across dynamic Material Tailwind form controls.',
      'Utilized self-healing test execution to detect broken locators and propose verified fallback XPath selectors.',
      'Verified form input validation, dropdown selection, and submission flows across repeatable regression runs.',
    ],
    challenges: [
      'Handling dynamic DOM structures and custom Material Tailwind select components during automated form interaction.',
      'Preventing brittle test failures when UI markup changes by adopting self-healing locator recovery and fallback XPath strategies.',
    ],
    technologies: ['Automated Testing', 'Selenium / Katalon', 'XPath', 'Self-Healing QA', 'Web Testing'],
    architecture: [
      'Test Script Layer: Automated command sequences (click, type, select) validating end-to-end user journeys.',
      'Locator Strategy: Targeted name, id, and structural XPath locators for complex nested form elements.',
      'Self-Healing Engine: Automated broken-locator detection proposing verified alternative XPath paths.',
      'Verification & Reporting: Step-by-step pass/fail logs and test case execution tracking for release confidence.',
    ],
    featured: true,
  },
  {
    id: 'krsbi-humanoid-soccer-robot',
    slug: 'krsbi-humanoid-soccer-robot',
    number: '05',
    title: 'KRSBI Humanoid Soccer Robot',
    category: 'ROBOTICS / AUTONOMOUS SYSTEMS',
    image: '/images/krsbi-robot.jpg',
    shortDescription:
      'Designed and developed an autonomous humanoid soccer robot compliant with the 2022 Kontes Robot Indonesia (KRI) – Kontes Robot Sepak Bola Indonesia (KRSBI) Humanoid regulations by Pusat Prestasi Nasional (Kemendikbudristek RI).',
    fullDescription:
      'Designed and developed an autonomous bipedal humanoid soccer robot engineered to meet the 2022 Kontes Robot Indonesia (KRI) – Kontes Robot Sepak Bola Indonesia (KRSBI) Humanoid competition regulations by Pusat Prestasi Nasional (Kemendikbudristek RI). Integrating a Raspberry Pi 5 vision brain running YOLOv5 real-time ball detection, an MPU-9250/6500 IMU acceleration sensor, multi-joint servo actuators, and inverse kinematics gait control, the robot autonomously perceives the field, tracks the ball, and executes coordinated locomotion.',
    highlights: [
      'Built an autonomous humanoid platform compliant with the 2022 KRI – KRSBI Humanoid competition guidelines by Puspresnas (Kemendikbudristek RI).',
      'Deployed real-time ball detection using YOLOv5 on Raspberry Pi 5 paired with an onboard USB camera.',
      'Integrated an MPU-9250/6500 inertial acceleration sensor and multi-axis servo motors for balance feedback and joint actuation.',
      'Implemented inverse kinematics motion and gait routines with structured, competition-ready wire management.',
    ],
    challenges: [
      'Achieving stable bipedal walking and balance recovery during dynamic ball tracking and kicking maneuvers.',
      'Running real-time computer vision inference within embedded compute, thermal, and power constraints onboard the humanoid chassis.',
    ],
    technologies: ['Robotics', 'Computer Vision', 'C++', 'Inverse Kinematics'],
    architecture: [
      'Vision Processing: Raspberry Pi 5 running YOLOv5 real-time object detection from onboard camera frames.',
      'Balance & Sensing: MPU-9250/6500 acceleration and orientation sensor providing posture feedback.',
      'Motion & Kinematics: C++ inverse kinematics solver generating synchronized servo joint trajectories.',
      'Actuation Hardware: Multi-DOF servo motor joints with organized power and signal wiring.',
    ],
    featured: true,
    liveUrl: 'https://www.youtube.com/shorts/nY1ZRqlyP5M',
  },
  {
    id: 'esp32-mqtt-rc-tank',
    slug: 'esp32-mqtt-based-rc-tank',
    number: '06',
    title: 'ESP32 & MQTT-Based RC Tank',
    category: 'INTERNET OF THINGS / ROBOTICS',
    image: '/images/rc-tank.jpg',
    shortDescription:
      'Built a real-time IoT RC Tank control and monitoring system using ESP32 and MQTT, equipped with Mecanum wheels, L298N motor driver, relay module, HC-SR04 ultrasonic distance sensor, and a piezoelectric shooting force detector.',
    fullDescription:
      'Engineered a real-time Internet of Things RC Tank control and monitoring system powered by an ESP32 microcontroller communicating over MQTT. The tracked/omnidirectional Mecanum-wheeled platform integrates an L298N DC motor driver, relay module, HC-SR04 ultrasonic distance sensor for obstacle telemetry, and a piezoelectric sensor for shooting force detection.',
    highlights: [
      'Programmed ESP32 microcontroller firmware in C++ with MQTT publish/subscribe messaging for real-time remote control and telemetry monitoring.',
      'Integrated L298N motor driver and Mecanum wheels for agile omnidirectional movement and responsive navigation.',
      'Connected HC-SR04 ultrasonic distance sensor and relay module for live proximity feedback and hardware actuation.',
      'Implemented a piezoelectric (piezo) shooting force detector to capture impact/firing telemetry in real time.',
    ],
    challenges: [
      'Ensuring low-latency MQTT command delivery and stable motor PWM actuation without blocking sensor telemetry reads.',
      'Managing clean power distribution and tidy wiring across the ESP32, L298N driver, relay module, and sensor peripherals.',
    ],
    technologies: ['ESP32', 'MQTT', 'C++', 'L298N', 'HC-SR04', 'IoT'],
    architecture: [
      'Microcontroller & Firmware: ESP32 running C++ control loops and MQTT client telemetry publishing.',
      'Messaging Layer: MQTT broker enabling real-time bidirectional control commands and sensor state updates.',
      'Drive & Actuation: L298N motor driver powering Mecanum wheels alongside a relay module for auxiliary actuation.',
      'Sensor Suite: HC-SR04 ultrasonic distance detector and piezoelectric shooting force sensor.',
    ],
    featured: true,
    liveUrl: 'https://www.youtube.com/watch?v=ndcxKU_ag-I',
  },
  {
    id: 'facial-emotion-detection-system',
    slug: 'facial-emotion-detection-system',
    number: '07',
    title: 'Facial Emotion Detection System',
    category: 'MACHINE LEARNING / COMPUTER VISION',
    image: '/images/emotion-detection.jpg',
    shortDescription:
      'Developed a machine learning emotion classification program utilizing K-Nearest Neighbors (K-NN) and Histogram of Oriented Gradients (HOG) for feature extraction.',
    fullDescription:
      'Created a classical computer vision and machine learning pipeline for automated facial emotion recognition. Using OpenCV for face region preprocessing and Histogram of Oriented Gradients (HOG) to extract discriminative facial edge and texture descriptors, the system trains a K-Nearest Neighbors (K-NN) classifier in Scikit-Learn to categorize facial expressions accurately.',
    highlights: [
      'Implemented facial image preprocessing pipelines in OpenCV including grayscale normalization, resizing, and region alignment.',
      'Extracted compact gradient orientation feature vectors using Histogram of Oriented Gradients (HOG) descriptors.',
      'Trained and tuned a K-Nearest Neighbors (K-NN) classification model in Scikit-Learn across emotion categories.',
      'Evaluated classification performance with accuracy metrics and confusion matrix analysis across test samples.',
    ],
    challenges: [
      'Selecting optimal HOG cell sizes and block orientations to capture subtle facial muscle variations around eyes and mouth.',
      'Tuning the K-NN neighborhood parameter and distance metric to balance sensitivity against lighting and pose noise.',
    ],
    technologies: ['Python', 'OpenCV', 'Scikit-Learn', 'K-NN', 'HOG'],
    architecture: [
      'Image Preprocessing: OpenCV pipeline handling face cropping, grayscale conversion, and resolution standardization.',
      'Feature Extraction: HOG descriptor computing localized edge orientation histograms across facial grids.',
      'Classification Model: Scikit-Learn K-NN classifier predicting emotion labels from extracted feature vectors.',
      'Evaluation Pipeline: Train-test split validation and metric reporting for model tuning.',
    ],
    featured: true,
  },
];
