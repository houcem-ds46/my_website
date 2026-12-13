export const githubProfile = "https://github.com/houcem-ds46";

export type Project = {
  name: string;
  description: string;
  /** Public repository; omit for private projects. */
  repo?: string;
  /** Related blog article (internal path, no trailing slash). */
  article?: string;
  /** External link, e.g. the challenge a work in progress answers. */
  link?: { href: string; label: string };
  inProgress?: boolean;
};

export type ProjectCategory = {
  title: string;
  projects: Project[];
};

export const projectCategories: ProjectCategory[] = [
  {
    title: "Optimization & Operations Research",
    projects: [
      {
        name: "SmartAllocationOptimizer",
        description:
          "Optimizes the allocation of people to projects based on their preferences, while respecting project constraints such as capacity and budget.",
        repo: `${githubProfile}/SmartAllocationOptimizer`,
      },
      {
        name: "ExtractTech",
        description:
          "Proof of concept for optimizing the cutting of metal profile bars.",
        inProgress: true,
      },
    ],
  },
  {
    title: "Data Wrangling & Dataviz",
    projects: [
      {
        name: "Tunisian Rap Scraping",
        description:
          "Collects data from the YouTube channels of Tunisian rap artists and turns it into an engaging data visualization to rank them and explore their latest releases.",
        repo: `${githubProfile}/Tunisian_Rap_Scraping`,
        article: "/blog/rap-tunisien",
      },
      {
        name: "Workouts Data Analysis",
        description: "An analysis of my personal workout data.",
        repo: `${githubProfile}/Workouts_data_analysis`,
        article: "/blog/workouts-data",
      },
      {
        name: "Suivi Musculation",
        description:
          "A personal web tool that analyzes a hand-written workout log: regularity calendar, sessions per week, load progression and more. It runs 100% in the browser, so no data ever leaves the device.",
        repo: `${githubProfile}/suivi-musculation`,
        link: {
          href: "https://houcem-ds46.github.io/suivi-musculation/",
          label: "Live tool",
        },
      },
      {
        name: "Public Spend Viz",
        description: "An analysis of public spending in Europe.",
        repo: `${githubProfile}/public-spend-viz`,
        article: "/blog/depenses-publiques",
      },
      {
        name: "Pacific Dataviz Challenge",
        description:
          "Our entry for the 2026 Pacific Dataviz Challenge, made together with Alain Ottenheimer.",
        link: {
          href: "https://alainottenheimer.github.io/Projects/pacific_challenge/index",
          label: "The challenge",
        },
      },
    ],
  },
  {
    title: "Data Science & ML",
    projects: [
      {
        name: "Damage Assessment Classification",
        description:
          "Damage assessment classification for the aerospace industry.",
        repo: `${githubProfile}/Damage_assessment_classification`,
      },
      {
        name: "Sales Regression Marketing",
        description:
          "A regression model that predicts the outcome of marketing efforts.",
        repo: `${githubProfile}/Sales_regression_Marketing`,
      },
    ],
  },
];
