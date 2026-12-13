import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PROJECT = {
  id: "9866889027627681656",
  title: "EduHeaven Academy LMS Platform",
  screens: [
    { id: "08c39eb1c3614ffaac58aa4c47fe11c6", name: "01-public-homepage", title: "EduHeaven London Academy - Public Homepage" },
    { id: "c88f69b3374243c9a1e8dd9b9d2617c5", name: "02-course-catalogue-hub", title: "EduHeaven London Academy - Course Catalogue Hub" },
    { id: "b2c57ed312884fc082f7156bd0757ef7", name: "03-hybrid-cloud-solutions-architect-diploma", title: "EduHeaven London Academy - AWS & Azure Hybrid Cloud Solutions Architect Diploma" },
    { id: "57b0e6cf22324264b9d898ae22006df4", name: "04-interactive-course-player", title: "EduHeaven London Academy - Interactive Course Player" },
    { id: "9d4cf13dc68f4ea8bc98fb2d54b5e3d3", name: "05-learner-dashboard", title: "EduHeaven London Academy - Learner Dashboard" },
    { id: "eb5601d746234267954c2890a52db8cd", name: "06-cart-and-checkout-flow", title: "EduHeaven London Academy - Cart & 3-Step Checkout Flow" },
    { id: "ef28ed0708e843d79d787db0520e0128", name: "07-certificate-verification-ledger", title: "EduHeaven London Academy - Certificate Verification & Public Ledger" },
    { id: "9882bc9b31234a57871d58109ab3a3e9", name: "08-faculty-profile-alistair-vance", title: "EduHeaven London Academy - Faculty Profile: Dr. Alistair Vance, PhD, CISSP" },
    { id: "20a90c088e864a75ab75665f34a2f83e", name: "09-corporate-training-team-seats", title: "EduHeaven London Academy - Corporate Training & Enterprise Team Seats" },
    { id: "7ac5fdf3e1af4b9aa91eacfe2f37ef90", name: "10-corporate-training-interactive-configurator", title: "EduHeaven London Academy - Corporate Training & Enterprise Team Seats (Interactive Configurator)" },
    { id: "38893c9e0a5a4c789e80e2bd23b402ca", name: "11-corporate-training-blended-configurator", title: "EduHeaven London Academy - Corporate Training & Blended Multi-Course Configurator" },
    { id: "03923ead07064aa088817bc6c1962c21", name: "12-corporate-training-pro-forma-invoice-modal", title: "EduHeaven London Academy - Corporate Training & Configurator with Pro-Forma Invoice Modal" },
    { id: "3a3bec68485d46f488e5d400d4f15a78", name: "13-admin-operations-audit-console", title: "EduHeaven London Academy - Admin Operations & Audit Console" },
    { id: "c1bc268bf2fc447891f2166de76c2350", name: "14-blog-academic-insights-hub", title: "EduHeaven London Academy - Blog & Academic Insights Hub" },
    { id: "0e6ba39826204143838edcc10a06692f", name: "15-contact-campus-admissions", title: "EduHeaven London Academy - Contact & Campus Admissions" }
  ]
};

async function loadEnv() {
  const envPaths = [
    path.join(__dirname, '.env'),
    path.join(process.env.USERPROFILE || '', '.env')
  ];

  for (const envPath of envPaths) {
    try {
      const content = await fs.readFile(envPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const [k, ...v] = trimmed.split('=');
        if (k && !process.env[k.trim()]) {
          process.env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
        }
      }
    } catch {}
  }
}

async function callStitchTool(toolName, args, apiKey, accessToken) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers['X-Goog-Api-Key'] = apiKey;
  } else if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const res = await fetch("https://stitch.googleapis.com/mcp", {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: {
        name: toolName,
        arguments: args
      }
    })
  });

  const data = await res.json();
  if (data.result?.isError) {
    const errorMsg = data.result.content?.map(c => c.text).join(' ') || 'Unknown MCP error';
    throw new Error(`[${toolName}] ${errorMsg}`);
  }

  return data.result;
}

async function downloadFile(url, destPath) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(destPath, buffer);
}

async function main() {
  await loadEnv();

  const apiKey = process.env.STITCH_API_KEY || process.env.GOOGLE_API_KEY;
  const accessToken = process.env.STITCH_ACCESS_TOKEN;

  if (!apiKey && !accessToken) {
    console.error("ERROR: Neither STITCH_API_KEY nor STITCH_ACCESS_TOKEN found in environment or .env file.");
    console.error("Please add your Stitch API key to .env or environment variables.");
    process.exit(1);
  }

  const outDir = path.join(__dirname, 'screens');
  await fs.mkdir(outDir, { recursive: true });

  console.log(`Starting download for project: ${PROJECT.title} (${PROJECT.id})`);
  console.log(`Target directory: ${outDir}\n`);

  for (let i = 0; i < PROJECT.screens.length; i++) {
    const sc = PROJECT.screens[i];
    const screenDir = path.join(outDir, sc.name);
    await fs.mkdir(screenDir, { recursive: true });

    console.log(`[${i + 1}/${PROJECT.screens.length}] Fetching ${sc.title} (${sc.id})...`);

    try {
      const screenData = await callStitchTool('get_screen', {
        name: `projects/${PROJECT.id}/screens/${sc.id}`,
        projectId: PROJECT.id,
        screenId: sc.id
      }, apiKey, accessToken);

      const htmlUrl = screenData?.htmlCode?.downloadUrl;
      const screenshotUrl = screenData?.screenshot?.downloadUrl;

      if (htmlUrl) {
        const htmlPath = path.join(screenDir, 'code.html');
        await downloadFile(htmlUrl, htmlPath);
        console.log(`  ✓ Saved code: ${htmlPath}`);
      } else {
        console.warn(`  ! No html downloadUrl returned for ${sc.id}`);
      }

      if (screenshotUrl) {
        const imagePath = path.join(screenDir, 'screen.png');
        await downloadFile(screenshotUrl, imagePath);
        console.log(`  ✓ Saved image: ${imagePath}`);
      } else {
        console.warn(`  ! No screenshot downloadUrl returned for ${sc.id}`);
      }

      // Also save metadata
      await fs.writeFile(
        path.join(screenDir, 'metadata.json'),
        JSON.stringify({ screen: sc, raw: screenData }, null, 2)
      );

    } catch (err) {
      console.error(`  ✗ Failed to fetch screen ${sc.id}: ${err.message}`);
    }
  }

  console.log("\nFinished processing all screens.");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
