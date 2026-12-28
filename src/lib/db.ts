import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { defaultSiteContent } from "./defaultData";
import { EnquiryItem, SiteContent } from "./types";
import { SiteContentModel } from "@/models/SiteContent";
import { EnquiryModel } from "@/models/Enquiry";

const MONGODB_URI = process.env.MONGODB_URI;
const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

interface LocalDB {
  content: SiteContent;
  enquiries: EnquiryItem[];
}

function readLocalDB(): LocalDB {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(DB_FILE)) {
      const initial: LocalDB = { content: defaultSiteContent, enquiries: [] };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalDB>;
    return {
      content: parsed.content ? { ...defaultSiteContent, ...parsed.content } : defaultSiteContent,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return { content: defaultSiteContent, enquiries: [] };
  }
}

function writeLocalDB(db: LocalDB): void {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // ignore fs write errors in read-only environments
  }
}

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined;
}

export async function connectMongo(): Promise<boolean> {
  if (!MONGODB_URI) return false;
  try {
    if (!global._mongooseConn) {
      global._mongooseConn = mongoose.connect(MONGODB_URI, { bufferCommands: false });
    }
    await global._mongooseConn;
    return true;
  } catch {
    return false;
  }
}

export async function getSiteContent(): Promise<{ content: SiteContent; source: "mongodb" | "local" }> {
  const mongoReady = await connectMongo();
  if (mongoReady) {
    const doc = await SiteContentModel.findOne({ key: "primary" }).lean();
    if (doc && doc.data) {
      return { content: doc.data as SiteContent, source: "mongodb" };
    }
    await SiteContentModel.create({ key: "primary", data: defaultSiteContent });
    return { content: defaultSiteContent, source: "mongodb" };
  }
  const db = readLocalDB();
  return { content: db.content, source: "local" };
}

export async function saveSiteContent(nextContent: SiteContent): Promise<{ content: SiteContent; source: "mongodb" | "local" }> {
  const payload: SiteContent = { ...nextContent, updatedAt: new Date().toISOString() };
  const mongoReady = await connectMongo();
  if (mongoReady) {
    await SiteContentModel.findOneAndUpdate(
      { key: "primary" },
      { key: "primary", data: payload },
      { upsert: true, new: true }
    );
    return { content: payload, source: "mongodb" };
  }
  const db = readLocalDB();
  db.content = payload;
  writeLocalDB(db);
  return { content: payload, source: "local" };
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  const mongoReady = await connectMongo();
  if (mongoReady) {
    const docs = await EnquiryModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: d.id,
      name: d.name,
      email: d.email,
      company: d.company,
      phone: d.phone,
      service: d.service,
      message: d.message,
      status: d.status,
      createdAt: d.createdAt,
    }));
  }
  return readLocalDB().enquiries;
}

export async function createEnquiry(entry: Omit<EnquiryItem, "id" | "status" | "createdAt">): Promise<EnquiryItem> {
  const newItem: EnquiryItem = {
    ...entry,
    id: "enq-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  const mongoReady = await connectMongo();
  if (mongoReady) {
    await EnquiryModel.create(newItem);
    return newItem;
  }
  const db = readLocalDB();
  db.enquiries.unshift(newItem);
  writeLocalDB(db);
  return newItem;
}

export async function updateEnquiryStatus(id: string, status: EnquiryItem["status"]): Promise<boolean> {
  const mongoReady = await connectMongo();
  if (mongoReady) {
    const res = await EnquiryModel.findOneAndUpdate({ id }, { status });
    return !!res;
  }
  const db = readLocalDB();
  const idx = db.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return false;
  db.enquiries[idx].status = status;
  writeLocalDB(db);
  return true;
}
