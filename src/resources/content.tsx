import { About, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Bryan",
  lastName:  "Doan",
  name: `Bryan Doan - Doan Quoc Huy`,
  role: "Digital Product Analyst",
  avatar: "/images/avatar-new.jpg",
  email: "huydoan09031310@gmail.com",
  location: "Asia/Ho_Chi_Minh", 
  languages: ["English", "Vietnamese"], 
  locale: "en",
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/bryandq",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/bryan-doanq/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as an aspiring ${person.role}`,
  headline: <>Turning pain points into impactful solutions</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Case Studies</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system", // Nhớ đổi sang slug dự án thực tế của bạn sau nhé
  },
  subline: (
    <>
      I'm {person.firstName}, an aspiring{" "}
      <Text as="span" size="xl" weight="strong">
        {person.role}
      </Text>
      . I bridge customer needs and business goals by translating real pain points <br />
      into practical, data-informed solutions.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.firstName} is a {person.location.split("/")[1]?.replace("_", " ")}-based{" "}
        {person.role.toLowerCase()} with a passion for transforming complex challenges into simple,
        elegant design solutions. Their work spans digital interfaces, interactive experiences, and
        the convergence of design and technology.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Personal Projects",
    experiences: [
      {
        title: "Lex2See -English Learning Mobile Application",
        timeframe: "9/2026 - 11/2026",
        role: "Business Analyst & UX Designer",
        achievements: [
          <>
            Conducted user research (31 survey respondents, 6 in-depth interviews) and competitor analysis; synthesized findings into 1 user persona, a journey map, and 5 key pain points.
          </>,
          <>
            Translated pain points into user stories, use cases, and business rules; prioritized 40+ use cases by business value and feasibility; modeled workflows with Use Case and Activity diagrams.
          </>,
          <>
            Designed Figma prototypes, wrote PRD/BA specifications, and worked with developers on an Android prototype (Kotlin, Jetpack Compose); used AI tools to speed up research and drafting, manually validating all outputs.
          </>
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Retail Performance & Recovery Analysis Dashboards",
        timeframe: "11/2026 - Present",
        role: "Data Analyst",
        achievements: [
          <>
            Developed a design system that unified the brand across multiple platforms, improving
            design consistency by 40%.
          </>,
          <>
            Led a cross-functional team to launch a new product line, contributing to a 15% increase
            in overall company revenue.
          </>,
        ],
        images: [],
      },
      {
        title: "HR Process Management & Optimization ",
        timeframe: "04/2026 - 05/2026",
        role: "Business Analyst",
        achievements: [
          <>
            Led a team of 5 to redesign 4 HR processes (attendance, exception handling, data consolidation, leave approval) for a 100-employee company, from As-Is analysis to To-Be design and BRD.
          </>,
          <>
            Quantified the As-Is baseline (~119M VND/year) using VA/BVA/NVA, Cycle Time Efficiency (CTE), and cost per case; found manual approvals to be the core bottleneck (exception handling: 146 min per case, 22% CTE).
          </>,
          <>
            Designed automation-first To-Be flows (auto-triage, SLA auto-escalation, auto-approval, device-to-HRMS API), modeled to cut cycle time by 70–88%.
          </>,
        ],
        images: [], 
      }
    ],
  },
  studies: {
    display: true, 
    title: "Education",
    institutions: [
      {
        name: "Ho Chi Minh University of Banking",
        description: <>Bachelor of Management Information Systems</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Data Analytics",
        description: (
          <>
            Excel/Google Sheets (Advanced: PivotTable, Power Query)
            <br />
            <>
            SQL (Intermediate: Joins, CTEs, Window Functions)
            </>
            <br />
            Python(Intermediate: Pandas, scikit-learn, matplotlib)
            <br />
            R(Basic: ggplot2).
          </>
        ),
        tags: [
          { name: "Excel / Sheets" },
          { name: "SQL" },
          { name: "Python" },
          { name: "R" },
        ],
        images: [],
      },
      {
        title: "BI & Reporting",
        description: (
          <>
            Mode Analytics (Intermediate: interactive dashboards, data visualization) and Looker
            Studio (Basic: dashboards, segment and CLV tracking).
          </>
        ),
        tags: [{ name: "Mode Analytics" }, { name: "Looker Studio" }],
        images: [],
      },
      {
        title: "Business Analysis",
        description: (
          <>
            Requirement elicitation, BPMN/UML modeling (draw.io, Lucidchart), use case and test
            case development, PRDs and user stories, wireframing, UX/UI design.
          </>
        ),
        tags: [
          { name: "Figma", icon: "figma" },
          { name: "draw.io" },
          { name: "Lucidchart" },
        ],
        images: [],
      },
      {
        title: "Soft Skills",
        description: (
          <>
            Analytical thinking, problem solving, stakeholder collaboration, and team leadership.
          </>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Tools",
        description: (
          <>
            Git/GitHub, Jupyter Notebook, Google Colab, and Visual Studio Code. English
            (Advanced).
          </>
        ),
        tags: [
          { name: "GitHub", icon: "github" },
          { name: "Jupyter" },
          { name: "VS Code" },
        ],
        images: [],
      },
    ],
  },
};
const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

export { person, social, newsletter, home, about, work  };
