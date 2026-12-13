import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Helper to load .env
function loadEnv() {
  const envPaths = [
    path.join(projectRoot, '.env'),
    path.join(process.env.USERPROFILE || 'C:\\Users\\ashik', '.env'),
  ];

  for (const envPath of envPaths) {
    if (fsSync.existsSync(envPath)) {
      console.log(`Loading environment from ${envPath}`);
      const content = fsSync.readFileSync(envPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          let val = trimmed.slice(eqIdx + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    }
  }
}

loadEnv();

const STITCH_API_KEY = process.env.STITCH_API_KEY || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

if (!STITCH_API_KEY) {
  console.error('ERROR: No STITCH_API_KEY found.');
  process.exit(1);
}

const PROJECT_ID = '9866889027627681656';
const PROJECT_TITLE = 'EduHeaven Academy LMS Platform';

const SCREENS = [
  { index: 1, id: '08c39eb1c3614ffaac58aa4c47fe11c6', title: 'EduHeaven London Academy - Public Homepage' },
  { index: 2, id: 'c88f69b3374243c9a1e8dd9b9d2617c5', title: 'EduHeaven London Academy - Course Catalogue Hub' },
  { index: 3, id: 'b2c57ed312884fc082f7156bd0757ef7', title: 'EduHeaven London Academy - AWS & Azure Hybrid Cloud Solutions Architect Diploma' },
  { index: 4, id: '57b0e6cf22324264b9d898ae22006df4', title: 'EduHeaven London Academy - Interactive Course Player' },
  { index: 5, id: '9d4cf13dc68f4ea8bc98fb2d54b5e3d3', title: 'EduHeaven London Academy - Learner Dashboard' },
  { index: 6, id: 'eb5601d746234267954c2890a52db8cd', title: 'EduHeaven London Academy - Cart & 3-Step Checkout Flow' },
  { index: 7, id: 'ef28ed0708e843d79d787db0520e0128', title: 'EduHeaven London Academy - Certificate Verification & Public Ledger' },
  { index: 8, id: '9882bc9b31234a57871d58109ab3a3e9', title: 'EduHeaven London Academy - Faculty Profile: Dr. Alistair Vance, PhD, CISSP' },
  { index: 9, id: '20a90c088e864a75ab75665f34a2f83e', title: 'EduHeaven London Academy - Corporate Training & Enterprise Team Seats' },
  { index: 10, id: '7ac5fdf3e1af4b9aa91eacfe2f37ef90', title: 'EduHeaven London Academy - Corporate Training & Enterprise Team Seats (Interactive Configurator)' },
  { index: 11, id: '38893c9e0a5a4c789e80e2bd23b402ca', title: 'EduHeaven London Academy - Corporate Training & Blended Multi-Course Configurator' },
  { index: 12, id: '03923ead07064aa088817bc6c1962c21', title: 'EduHeaven London Academy - Corporate Training & Configurator with Pro-Forma Invoice Modal' },
  { index: 13, id: '3a3bec68485d46f488e5d400d4f15a78', title: 'EduHeaven London Academy - Admin Operations & Audit Console' },
  { index: 14, id: 'c1bc268bf2fc447891f2166de76c2350', title: 'EduHeaven London Academy - Blog & Academic Insights Hub' },
  { index: 15, id: '0e6ba39826204143838edcc10a06692f', title: 'EduHeaven London Academy - Contact & Campus Admissions' },
];

function sanitizeFolderName(name) {
  return name.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').toLowerCase();
}

async function callMcpTool(toolName, args) {
  const payload = {
    jsonrpc: '2.0',
    id: Date.now(),
    method: 'tools/call',
    params: {
      name: toolName,
      arguments: args,
    },
  };

  const res = await fetch('https://stitch.googleapis.com/mcp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': STITCH_API_KEY,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errorText}`);
  }

  const data = await res.json();
  if (data.error) {
    throw new Error(`MCP Error: ${JSON.stringify(data.error)}`);
  }

  const result = data.result;
  if (result?.isError) {
    const msg = result.content?.map((c) => c.text).join('\n') || 'Unknown tool error';
    throw new Error(`Tool Execution Error: ${msg}`);
  }

  if (result?.structuredContent) {
    return result.structuredContent;
  }

  if (result?.content) {
    for (const c of result.content) {
      if (c.type === 'text' && c.text) {
        try {
          return JSON.parse(c.text);
        } catch {
          // not JSON, continue
        }
      }
    }
  }

  return result;
}

async function downloadFileContent(url, isBinary = false) {
  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': STITCH_API_KEY,
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to download ${url}: HTTP ${res.status}`);
  }

  const json = await res.json();
  if (!json.dataString) {
    throw new Error(`No dataString in response for ${url}`);
  }

  if (isBinary) {
    return Buffer.from(json.dataString, 'base64');
  } else {
    return json.dataString;
  }
}

async function main() {
  console.log(`Starting Stitch Screen Download for "${PROJECT_TITLE}" (ID: ${PROJECT_ID})...`);
  const outputDir = path.join(projectRoot, 'screens');
  await fs.mkdir(outputDir, { recursive: true });

  const summary = [];

  for (const screen of SCREENS) {
    const slug = `${String(screen.index).padStart(2, '0')}_${sanitizeFolderName(screen.title)}`;
    const screenDir = path.join(outputDir, slug);
    await fs.mkdir(screenDir, { recursive: true });

    console.log(`\n[${screen.index}/15] Fetching metadata for: ${screen.title}`);
    console.log(`     Resource Name: projects/${PROJECT_ID}/screens/${screen.id}`);

    try {
      const screenData = await callMcpTool('get_screen', {
        name: `projects/${PROJECT_ID}/screens/${screen.id}`,
      });

      const htmlUrl = screenData?.htmlCode?.downloadUrl;
      const screenshotUrl = screenData?.screenshot?.downloadUrl;

      const screenResult = {
        index: screen.index,
        id: screen.id,
        title: screen.title,
        slug,
        htmlUrl,
        screenshotUrl,
        deviceType: screenData?.deviceType,
        dimensions: { width: screenData?.width, height: screenData?.height },
        htmlSaved: false,
        screenshotSaved: false,
      };

      if (htmlUrl) {
        const codePath = path.join(screenDir, 'code.html');
        process.stdout.write(`  -> Downloading HTML... `);
        const htmlContent = await downloadFileContent(htmlUrl, false);
        await fs.writeFile(codePath, htmlContent, 'utf8');
        screenResult.htmlSaved = true;
        screenResult.codePath = path.relative(projectRoot, codePath);
        screenResult.htmlSize = htmlContent.length;
        console.log(`Done (${(htmlContent.length / 1024).toFixed(1)} KB)`);
      }

      if (screenshotUrl) {
        const imagePath = path.join(screenDir, 'screen.png');
        process.stdout.write(`  -> Downloading Screenshot... `);
        const imageBuffer = await downloadFileContent(screenshotUrl, true);
        await fs.writeFile(imagePath, imageBuffer);
        screenResult.screenshotSaved = true;
        screenResult.imagePath = path.relative(projectRoot, imagePath);
        screenResult.imageSize = imageBuffer.length;
        console.log(`Done (${(imageBuffer.length / 1024).toFixed(1)} KB)`);
      }

      summary.push(screenResult);
    } catch (err) {
      console.error(`  ERROR on screen ${screen.id}:`, err.message);
      summary.push({
        index: screen.index,
        id: screen.id,
        title: screen.title,
        error: err.message,
      });
    }
  }

  // Also check project DESIGN.md
  try {
    console.log('\nFetching Design System details...');
    const dsData = await callMcpTool('list_design_systems', { projectId: PROJECT_ID });
    const designSystems = dsData?.designSystems || [];
    if (designSystems.length > 0 && designSystems[0]?.designSystem?.theme?.designMd) {
      const designMdPath = path.join(projectRoot, 'DESIGN.md');
      await fs.writeFile(designMdPath, designSystems[0].designSystem.theme.designMd, 'utf8');
      console.log(`Saved DESIGN.md to ${path.relative(projectRoot, designMdPath)}`);
    }
  } catch (err) {
    console.log('Design system fetch note:', err.message);
  }

  // Write screens-manifest.json
  const manifestPath = path.join(outputDir, 'screens-manifest.json');
  await fs.writeFile(
    manifestPath,
    JSON.stringify({ project: { id: PROJECT_ID, title: PROJECT_TITLE }, screens: summary }, null, 2),
    'utf8'
  );
  console.log(`\n========================================`);
  console.log(`SUCCESS! All screens downloaded.`);
  console.log(`Manifest: ${path.relative(projectRoot, manifestPath)}`);
  console.log(`========================================`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
