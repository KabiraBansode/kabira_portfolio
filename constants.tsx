
import React from 'react';
import { Project, ExperienceItem, EducationItem } from './types';

export const PROJECTS: Project[] = [
  {
    title: "IMDB Data Analysis (SQLite3)",
    description: "Deep dive into cinematic trends and performance metrics.",
    tags: ["SQLite3", "Pandas", "SQL"],
    features: [
      "Analyzed factors affecting movie ratings using SQL queries.",
      "Studied impact of directors, actors, and genres on popularity.",
      "Identified trends in box office success across decades."
    ]
  },
  {
    title: "Global Quality of Life Analysis",
    description: "Comparative study of living standards using automated scraping.",
    tags: ["BeautifulSoup", "Regex", "Seaborn"],
    features: [
      "Scraped data from World Quality Index using BeautifulSoup.",
      "Cleaned complex raw data with advanced Regular Expressions.",
      "Visualized climate, safety, and income ratios across countries."
    ]
  },
  {
    title: "Technology Stack Lookup",
    description: "Mapping industry tech trends through targeted data extraction.",
    tags: ["JSON", "Lambda", "Data Mining"],
    features: [
      "Analyzed tech stacks used by companies via web scraping.",
      "Applied Lambda functions for high-efficiency data processing.",
      "Categorized technologies to identify emerging industry shifts."
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Godrej Group",
    role: "MIS Executive",
    period: "October 2024 – Present",
    highlights: [
      "Integrated walk-in, booking, inventory, and channel partner datasets for end-to-end sales analysis.",
      "Evaluated Closing Managers and Sourcing Teams using funnel-based conversion analysis.",
      "Delivered location-wise demographic insights (city, state, micro-market) to guide marketing and budget planning.",
      "Built automated dashboards with daily, monthly, and quarterly summaries for leadership.",
      "Assessed Channel Partner effectiveness using walk-in and booking contribution metrics.",
      "Ensured data reliability by resolving anomalies, missing values, and structural inconsistencies.",
      "Produced inventory availability reports by project, category, floor, and unit attributes."
    ]
  },
  {
    company: "DevTown",
    role: "Data Analyst Intern",
    period: "July 2024 – October 2024",
    highlights: [
      "Built interactive dashboards using Power BI to monitor KPIs.",
      "Developed an Email Authentication System using Regex and Python.",
      "Simplified raw datasets into meaningful, actionable insights."
    ],
    models: [
      "Heart Disease Prediction",
      "Handwritten Digit Classification",
      "Maharashtra Accident Analysis"
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Engineering",
    institution: "Deogiri Institute of Engineering and Management Studies",
    period: "2020 – 2024",
    score: "CGPA: 8.5",
    location: "Aurangabad, India"
  },
  {
    degree: "HSC (Science)",
    institution: "Nowrosjee Wadia College",
    period: "2018 – 2019",
    score: "First Class",
    location: "Pune, India"
  }
];

export const SKILLS = {
  Programming: ["Python", "Java"],
  Databases: ["SQL", "MongoDB"],
  Analysis: ["Pandas", "NumPy"],
  Extraction: ["Regex", "BeautifulSoup"],
  Visualization: ["Matplotlib", "Seaborn"],
  Tools: ["Power BI", "GitHub", "AWS Lambda"]
};
