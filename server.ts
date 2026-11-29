import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'repair_inquiries.json');

interface RepairInquiryRecord {
  referenceId: string;
  customerName: string;
  phoneNumber: string;
  tvBrand: string;
  tvModel: string;
  problemDescription: string;
  createdAt: string;
}

function readInquiries(): RepairInquiryRecord[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(record: RepairInquiryRecord): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const existing = readInquiries();
  existing.push(record);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'LED LCD Repair Ratna Electronics' });
  });

  app.post('/api/repair-inquiries', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const customerName = sanitizeField(body.customerName, 120);
    const phoneNumber = sanitizeField(body.phoneNumber, 40);
    const tvBrand = sanitizeField(body.tvBrand, 80);
    const tvModel = sanitizeField(body.tvModel, 100);
    const problemDescription = sanitizeField(body.problemDescription, 1200);

    const fieldErrors: Record<string, string> = {};

    if (customerName.length < 2) {
      fieldErrors.customerName = 'Please enter your full name.';
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      fieldErrors.phoneNumber = 'Please enter a valid phone or WhatsApp number.';
    }

    if (tvBrand.length < 2) {
      fieldErrors.tvBrand = 'Please specify the television brand.';
    }

    if (tvModel.length < 1) {
      fieldErrors.tvModel = 'Please enter the television model or screen size.';
    }

    if (problemDescription.length < 10) {
      fieldErrors.problemDescription = 'Please describe the issue (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const referenceId = `RE-${dateStamp}-${suffix}`;

    const record: RepairInquiryRecord = {
      referenceId,
      customerName,
      phoneNumber,
      tvBrand,
      tvModel,
      problemDescription,
      createdAt: now.toISOString(),
    };

    try {
      saveInquiry(record);
      res.status(201).json({
        success: true,
        referenceId: record.referenceId,
        createdAt: record.createdAt,
        inquiry: record,
      });
    } catch (err) {
      console.error('Failed to persist repair inquiry:', err);
      res.status(500).json({
        error: 'Unable to save your inquiry right now. Please call or WhatsApp +977 9851216859 directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ratna Electronics server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
