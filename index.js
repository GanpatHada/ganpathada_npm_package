#!/usr/bin/env node
import figlet from "figlet";
import chalk from "chalk";
import terminalLink from "terminal-link";
import boxen from "boxen";

// ===== HEADER =====
const header = chalk.cyanBright(
  figlet.textSync("Ganpat Hada", { horizontalLayout: "default" })
);

// ===== CONTACTS =====
const email = chalk.yellow("📧 Email:") + " " + chalk.white("hadaganpat42@gmail.com");
const portfolio = chalk.yellow("🌐 Portfolio:") + " " + terminalLink("Portfolio Website", "https://ganpathada22.netlify.app/");
const linkedin = chalk.yellow("💼 LinkedIn:") + " " + terminalLink("LinkedIn Profile", "https://www.linkedin.com/in/ganpathada/");
const github = chalk.yellow("📦 GitHub:") + " " + terminalLink("GitHub Profile", "https://github.com/GanpatHada");

const contacts = [email, portfolio, linkedin, github].join("\n");

// ===== HELPER =====
/** Returns a highlighted section title */
const section = (title) => chalk.bold.bgBlue.white(` ${title.toUpperCase()} `);

// ===== RESUME CONTENT =====
const resume = `
${header}

${contacts}

${section("Summary")}
Full-stack dev focused on MERN stack, TypeScript, and responsive apps.

${section("Skills")}
${chalk.cyan("Languages:")} JavaScript, Java
${chalk.cyan("Frontend:")} React.js, Redux, Next.js, TailwindCSS, Bootstrap
${chalk.cyan("Backend:")} Node.js, Express.js, Firebase, Spring Boot, REST APIs
${chalk.cyan("Databases:")} MongoDB, MySQL, PostgreSQL

${section("Projects")}
${chalk.cyan("Globeshare")} — Social media app (React + Firebase)
  ${terminalLink("Live", "https://globeshare.vercel.app/")} | ${terminalLink("Code", "https://github.com/GanpatHada/globeshare")}

${chalk.cyan("Artstore")} — E-commerce (MERN + Razorpay)
  ${terminalLink("Live", "https://artstoreonline.vercel.app/")} | ${terminalLink("Code", "https://github.com/GanpatHada/artstore3.0_frontend")}

${section("Experience")}
${chalk.cyan("Grashee")} — Frontend Developer (Jan 2025 - May 2025)
${chalk.cyan("Fatcat Innovation")} — Backend Intern (May 2024 - Oct 2024)
${chalk.cyan("NeoG Camp")} — Full Stack Developer Trainee (Mar 2023 - Apr 2024)

${section("Education")}
BCA (Hons.) — Devi Ahilya University, Indore (2019 - 2023) | CGPA: 7.0/10

${section("Hobbies")}
🎨 Painting, 🌍 Traveling
`;

// ===== OUTPUT =====
const output = boxen(resume, {
  padding: 1,
  margin: 1,
  borderStyle: "round",
  borderColor: "cyan",
});

console.log(output);
