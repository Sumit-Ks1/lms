const { Document, Packer, Paragraph, TextRun, Header, Footer, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, PageNumber, BorderStyle, WidthType, ShadingType,
  PageBreak, TableOfContents, NumberFormat } = require("docx");
const fs = require("fs");

// Palette: GO-1 Graphite Orange — proposals, PRD, architecture docs
const P = {
  primary: "1A2330",
  body: "1A2330",
  secondary: "607080",
  accent: "D4875A",
  surface: "F8F0EB",
  coverBg: "1A2330",
  coverTitle: "FFFFFF",
  coverSub: "B0B8C0",
  coverMeta: "90989F",
  coverFoot: "687078",
  tableHeaderBg: "D4875A",
  tableHeaderText: "FFFFFF",
  tableInnerLine: "DDD0C8",
  tableSurface: "F8F0EB",
};

const c = (hex) => hex.replace("#", "");
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const allNoBorders = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };

// ─── Helpers ───
function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({
    heading: level,
    spacing: { before: level === HeadingLevel.HEADING_1 ? 360 : 240, after: 120, line: 312 },
    children: [new TextRun({ text, bold: true, color: P.primary, font: { ascii: "Calibri", eastAsia: "SimHei" }, size: level === HeadingLevel.HEADING_1 ? 32 : level === HeadingLevel.HEADING_2 ? 28 : 26 })],
  });
}

function body(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: 480 },
    spacing: { line: 312, after: 80 },
    children: [new TextRun({ text, size: 24, color: P.body, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })],
  });
}

function bodyNoIndent(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { line: 312, after: 80 },
    children: [new TextRun({ text, size: 24, color: P.body, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })],
  });
}

function bulletItem(text, level = 0) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: 480 + level * 360, hanging: 240 },
    spacing: { line: 312, after: 60 },
    children: [
      new TextRun({ text: "\u2022  ", size: 24, color: P.accent, font: { ascii: "Calibri" } }),
      new TextRun({ text, size: 24, color: P.body, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } }),
    ],
  });
}

function subBulletItem(text) {
  return bulletItem(text, 1);
}

function codeBlock(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: 480 },
    spacing: { line: 280, after: 60 },
    shading: { type: ShadingType.CLEAR, fill: "F5F3F0" },
    children: [new TextRun({ text, size: 20, color: "2D3E5F", font: { ascii: "Consolas" } })],
  });
}

function boldLabel(label, value) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { line: 312, after: 60 },
    children: [
      new TextRun({ text: label, bold: true, size: 24, color: P.primary, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } }),
      new TextRun({ text: value, size: 24, color: P.body, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } }),
    ],
  });
}

function makeTable(headers, rows) {
  const hCells = headers.map(h => new TableCell({
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: h, bold: true, size: 21, color: P.tableHeaderText, font: { ascii: "Calibri", eastAsia: "SimHei" } })] })],
    shading: { type: ShadingType.CLEAR, fill: P.tableHeaderBg },
    margins: { top: 60, bottom: 60, left: 120, right: 120 },
  }));
  const dRows = rows.map((row, ri) => new TableRow({
    children: row.map(cell => new TableCell({
      children: [new Paragraph({ children: [new TextRun({ text: cell, size: 21, color: P.body, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })] })],
      shading: ri % 2 === 0 ? { type: ShadingType.CLEAR, fill: P.tableSurface } : { type: ShadingType.CLEAR, fill: "FFFFFF" },
      margins: { top: 40, bottom: 40, left: 120, right: 120 },
    })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 2, color: P.accent },
      bottom: { style: BorderStyle.SINGLE, size: 2, color: P.accent },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.tableInnerLine },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ children: hCells, tableHeader: true }), ...dRows],
  });
}

function spacer(pts = 120) {
  return new Paragraph({ spacing: { before: pts, after: 0 }, children: [] });
}

// ─── Cover (R1 — Pure Paragraph Left) ───
function buildCover() {
  const title = "Sleepwell Champion LMS";
  const subtitle = "Full Admin Control & Smart Automation Architecture";
  const lines = [
    "Complete Admin Control Matrix",
    "Smart Automation & Scheduling Engine",
    "Metadata-Driven Content Discovery",
    "Database Schema Design for Full Flexibility",
    "Code-Level Implementation Strategies",
    "Edge Cases & Failure Handling"
  ];
  return [
    new Paragraph({ spacing: { before: 3200 }, children: [] }),
    new Paragraph({
      spacing: { line: 920, lineRule: "atLeast" },
      children: [new TextRun({ text: title, bold: true, size: 72, color: P.coverTitle, font: { ascii: "Calibri", eastAsia: "SimHei" } })],
    }),
    new Paragraph({
      spacing: { before: 200, line: 560, lineRule: "atLeast" },
      children: [new TextRun({ text: subtitle, size: 36, color: P.coverSub, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })],
    }),
    new Paragraph({
      spacing: { before: 100 },
      indent: { left: 0 },
      border: { top: { style: BorderStyle.SINGLE, size: 8, color: P.accent, space: 12 } },
      children: [],
    }),
    ...lines.map(l => new Paragraph({
      spacing: { before: 80, line: 360 },
      children: [
        new TextRun({ text: "\u25B8  ", size: 22, color: P.accent, font: { ascii: "Calibri" } }),
        new TextRun({ text: l, size: 22, color: P.coverMeta, font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } }),
      ],
    })),
    new Paragraph({ spacing: { before: 1600 }, children: [] }),
    new Paragraph({
      children: [new TextRun({ text: "Sleepwell LMS Engineering Team  |  June 2026  |  v1.0", size: 20, color: P.coverFoot, font: { ascii: "Calibri" } })],
    }),
  ];
}

// ─── Document Body ───
function buildBody() {
  const children = [];

  // ── SECTION 1: Executive Overview ──
  children.push(heading("1. Executive Overview"));
  children.push(body("This document defines the complete architecture for giving the Sleepwell Champion LMS Admin absolute, granular control over every entity in the system, along with a smart automation engine that eliminates manual repetitive tasks. The core philosophy is: the admin should never have to do something twice, and the system should proactively surface content and actions based on metadata, scheduling rules, and champion behavior patterns."));
  children.push(body("The architecture is built on three pillars: (1) Full Admin Control \u2014 every field, every status, every relationship should be editable, overridable, and auditable by the admin; (2) Smart Automation \u2014 scheduling, metadata-driven discovery, auto-assignment, and event-triggered workflows that reduce admin burden; and (3) Edge Case Resilience \u2014 graceful handling of conflicts, failures, timezone issues, concurrent edits, and data integrity violations. This document covers all 10 modules of the dashboard and proposes database schemas, API endpoints, cron job designs, and code-level implementation patterns for each feature."));

  // ── SECTION 2: Core Architecture ──
  children.push(heading("2. Core Architecture: Automation Engine"));
  children.push(heading("2.1 Event-Driven Automation Framework", HeadingLevel.HEADING_2));
  children.push(body("At the heart of the smart automation is an event-driven system where every state change in the database emits an event. These events trigger downstream actions like notifications, scheduling, content discovery, and XP calculations. The system uses a pub/sub model with guaranteed delivery, so no action is ever lost even if a service is temporarily down. Each event carries a payload with the entity ID, the field that changed, the old value, the new value, the timestamp, and the actor (admin or champion)."));
  children.push(bulletItem("Event Bus: Redis Streams or RabbitMQ for reliable event delivery with at-least-once semantics"));
  children.push(bulletItem("Event Store: PostgreSQL table storing all events for audit trail and replay capability"));
  children.push(bulletItem("Worker Pool: Background job processors (BullMQ or Agenda.js) that consume events and execute actions"));
  children.push(bulletItem("Dead Letter Queue: Failed events go to DLQ for admin review and manual retry"));
  children.push(bulletItem("Idempotency Keys: Every action has a unique key to prevent duplicate execution on retry"));

  children.push(heading("2.2 Cron-Based Scheduling Engine", HeadingLevel.HEADING_2));
  children.push(body("A dedicated scheduling service runs periodic checks to execute time-based actions. This replaces manual admin work for tasks like publishing scheduled content, expiring outdated items, sending reminders, and rotating recommendations. The scheduler uses a priority queue: critical tasks (urgent video expiration, product recall visibility) run first, followed by standard tasks (module publishing, reel scheduling), then low-priority tasks (analytics aggregation, leaderboard snapshots)."));
  children.push(makeTable(
    ["Cron Job", "Frequency", "Action", "Priority"],
    [
      ["publish_scheduled_content", "Every 1 min", "Publish modules/reels/recommendations whose scheduledDate <= now", "Critical"],
      ["expire_urgent_videos", "Every 5 min", "Set status=Expired for videos past scheduledVisibility end date", "Critical"],
      ["expire_recommendations", "Every 5 min", "Set status=Expired for recommendations past expiry date", "High"],
      ["assign_overdue_modules", "Every 15 min", "Flag champions who haven't completed assigned modules within deadline", "High"],
      ["recalculate_xp", "Every 30 min", "Recalculate XP totals from activity log (detect drift/corruption)", "Medium"],
      ["aggregate_analytics", "Hourly", "Pre-compute analytics aggregates for dashboard charts", "Medium"],
      ["snapshot_leaderboard", "Daily at midnight", "Save daily leaderboard snapshot for historical comparison", "Low"],
      ["cleanup_stale_uploads", "Daily at 3 AM", "Remove temporary upload files older than 24 hours", "Low"],
      ["sync_champion_data", "Every 6 hours", "Pull updated champion profiles from main portal API", "Medium"],
      ["rotate_home_recommendations", "Daily at 6 AM", "Auto-rotate recommendations based on priority and champion segments", "Medium"],
    ]
  ));

  children.push(heading("2.3 Metadata-Driven Content Discovery", HeadingLevel.HEADING_2));
  children.push(body("Every piece of content in the system (modules, reels, products, UGC videos, assessments) carries a rich metadata envelope. This metadata is indexed and searchable, enabling the system to automatically match content to champions based on their region, language, tier, interests, and learning history. When an admin schedules a new video for Hindi-speaking champions in the North region, the system auto-discovers it from the content library based on the metadata tags, without requiring manual linking."));
  children.push(bulletItem("Language Metadata: Each content item has a required language field; champions see content matching their preferred language first"));
  children.push(bulletItem("Region Metadata: Content tagged for specific regions (North, South, East, West, National) auto-targets champions in those regions"));
  children.push(bulletItem("Category/Tag Index: Full-text search index on title, description, tags, and category for instant content lookup"));
  children.push(bulletItem("Tier Access Control: Products/modules tagged with tier restrictions only appear for champions at that tier or above"));
  children.push(bulletItem("Auto-Linking: When admin creates a quiz linked to a module, the system auto-discovers the module's video URL and attaches it to the quiz as reference material"));
  children.push(bulletItem("Content Graph: A directed graph where modules link to assessments, assessments link to products, products link to reels, and UGC links back to products \u2014 enabling traversal-based discovery"));

  // ── SECTION 3: Database Schema ──
  children.push(heading("3. Database Schema for Full Flexibility"));
  children.push(body("The following schema replaces the current mock data with a production-ready PostgreSQL (or MySQL) database. Every table includes audit fields (created_at, updated_at, created_by, updated_by), soft deletes (deleted_at), and optimistic locking (version) to handle concurrent edits. The schema is designed so that every entity can be fully controlled by the admin, including override capabilities and bulk operations."));

  children.push(heading("3.1 Core Entities", HeadingLevel.HEADING_2));

  children.push(boldLabel("learning_modules: ", "The primary content entity with full lifecycle tracking."));
  children.push(codeBlock("id UUID PK, title VARCHAR, description TEXT, category VARCHAR,"));
  children.push(codeBlock("type ENUM(Video,PDF,Quiz,Mixed), xp_reward INT, status ENUM(Draft,Review,Published,Archived),"));
  children.push(codeBlock("video_url VARCHAR, pdf_url VARCHAR, duration_minutes INT,"));
  children.push(codeBlock("language VARCHAR, region VARCHAR[], tags VARCHAR[], tier_access VARCHAR[],"));
  children.push(codeBlock("scheduled_publish_at TIMESTAMP, auto_archive_at TIMESTAMP,"));
  children.push(codeBlock("assigned_champion_ids UUID[], assigned_group_ids UUID[],"));
  children.push(codeBlock("completion_deadline TIMESTAMP, prerequisite_module_id UUID,"));
  children.push(codeBlock("sort_order INT, is_featured BOOLEAN, version INT,"));
  children.push(codeBlock("created_at TIMESTAMP, updated_at TIMESTAMP, created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("assessments: ", "Linked to modules with question bank support."));
  children.push(codeBlock("id UUID PK, title VARCHAR, type ENUM(Quiz,Flashcard,MCQ,Scenario),"));
  children.push(codeBlock("module_id UUID FK, questions JSONB, pass_percent INT, xp_reward INT,"));
  children.push(codeBlock("status ENUM(Active,Draft,Archived), time_limit_minutes INT,"));
  children.push(codeBlock("max_attempts INT, randomize_questions BOOLEAN, randomize_options BOOLEAN,"));
  children.push(codeBlock("scheduled_publish_at TIMESTAMP, language VARCHAR,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("products: ", "Full product catalog with rich media and metadata."));
  children.push(codeBlock("id UUID PK, name VARCHAR, category VARCHAR, price_range VARCHAR,"));
  children.push(codeBlock("firmness VARCHAR, tier ENUM(Premium,Mid-Range,Value),"));
  children.push(codeBlock("status ENUM(Active,Draft,Discontinued), description TEXT,"));
  children.push(codeBlock("selling_pitch TEXT, features JSONB, benefits JSONB, tags VARCHAR[],"));
  children.push(codeBlock("images JSONB[{url:String,alt:String,order:Int,is_primary:Boolean}],"));
  children.push(codeBlock("language VARCHAR, region VARCHAR[], related_product_ids UUID[],"));
  children.push(codeBlock("competitor_comparison TEXT, launch_date DATE, discontinuation_date DATE,"));
  children.push(codeBlock("sort_order INT, version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("reels: ", "Short-form video content with scheduling and lifecycle."));
  children.push(codeBlock("id UUID PK, title VARCHAR, category VARCHAR, language VARCHAR,"));
  children.push(codeBlock("tags VARCHAR[], video_url VARCHAR, thumbnail_url VARCHAR,"));
  children.push(codeBlock("duration_seconds INT, status ENUM(Draft,Pending,Approved,Published,Archived),"));
  children.push(codeBlock("scheduled_publish_at TIMESTAMP, auto_archive_at TIMESTAMP,"));
  children.push(codeBlock("region VARCHAR[], tier_access VARCHAR[], product_id UUID FK,"));
  children.push(codeBlock("views INT DEFAULT 0, likes INT DEFAULT 0, shares INT DEFAULT 0,"));
  children.push(codeBlock("source ENUM(Admin,UGC), ugc_submission_id UUID,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("ugc_submissions: ", "Champion-submitted content with full review trail."));
  children.push(codeBlock("id UUID PK, champion_id UUID FK, video_url VARCHAR,"));
  children.push(codeBlock("video_title VARCHAR, language VARCHAR, tags VARCHAR[],"));
  children.push(codeBlock("status ENUM(Pending,Under Review,Approved,Rejected),"));
  children.push(codeBlock("review_scores JSONB{brand_compliance:Int,product_accuracy:Int,"));
  children.push(codeBlock("  video_quality:Int,language_appropriateness:Int,"));
  children.push(codeBlock("  competitive_claims:Int,legal_compliance:Int},"));
  children.push(codeBlock("reject_reason TEXT, reviewed_by UUID, reviewed_at TIMESTAMP,"));
  children.push(codeBlock("admin_edited_language VARCHAR, admin_edited_tags VARCHAR[],"));
  children.push(codeBlock("reel_id UUID FK, xp_awarded INT,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("recommendations: ", "Home screen content with targeting and scheduling."));
  children.push(codeBlock("id UUID PK, title VARCHAR, category VARCHAR,"));
  children.push(codeBlock("priority ENUM(High,Medium,Low), target_group VARCHAR,"));
  children.push(codeBlock("target_champion_ids UUID[], target_region VARCHAR[],"));
  children.push(codeBlock("target_tier VARCHAR[], linked_module_id UUID, linked_product_id UUID,"));
  children.push(codeBlock("scheduled_date DATE, expiry_date DATE, auto_expire BOOLEAN DEFAULT true,"));
  children.push(codeBlock("status ENUM(Active,Scheduled,Expired,Draft), sort_order INT,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("urgent_videos: ", "Critical announcements with forced visibility."));
  children.push(codeBlock("id UUID PK, title VARCHAR, urgency_level ENUM(Critical,Important,Informational),"));
  children.push(codeBlock("pin_status BOOLEAN, video_url VARCHAR,"));
  children.push(codeBlock("visibility_start TIMESTAMP, visibility_end TIMESTAMP,"));
  children.push(codeBlock("target_champion_ids UUID[], target_region VARCHAR[],"));
  children.push(codeBlock("status ENUM(Live,Scheduled,Expired),"));
  children.push(codeBlock("acknowledged_by JSONB[{champion_id:UUID,acknowledged_at:TIMESTAMP}],"));
  children.push(codeBlock("auto_expire BOOLEAN DEFAULT true,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("xp_rules: ", "Configurable reward system with conditions and caps."));
  children.push(codeBlock("id UUID PK, action VARCHAR, xp_points INT, reward_points INT,"));
  children.push(codeBlock("frequency ENUM(Per Action,Daily Max,Weekly,Monthly,One Time),"));
  children.push(codeBlock("daily_cap INT, weekly_cap INT, active BOOLEAN,"));
  children.push(codeBlock("conditions JSONB{min_tier:String,region:String,module_category:String},"));
  children.push(codeBlock("effective_from DATE, effective_until DATE,"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP,"));
  children.push(codeBlock("created_by UUID, updated_by UUID, deleted_at TIMESTAMP"));

  children.push(boldLabel("champion_profiles: ", "Champion entity with preferences and learning state."));
  children.push(codeBlock("id UUID PK, name VARCHAR, email VARCHAR, phone VARCHAR,"));
  children.push(codeBlock("region VARCHAR, tier VARCHAR, preferred_language VARCHAR,"));
  children.push(codeBlock("total_xp INT DEFAULT 0, reward_points INT DEFAULT 0,"));
  children.push(codeBlock("badges JSONB[{badge_id:UUID,earned_at:TIMESTAMP}],"));
  children.push(codeBlock("completed_module_ids UUID[], enrolled_module_ids UUID[],"));
  children.push(codeBlock("last_active_at TIMESTAMP, joined_at TIMESTAMP,"));
  children.push(codeBlock("is_active BOOLEAN, deactivated_at TIMESTAMP,"));
  children.push(codeBlock("settings JSONB{notifications:Boolean,dark_mode:Boolean,language:String},"));
  children.push(codeBlock("version INT, created_at TIMESTAMP, updated_at TIMESTAMP"));

  children.push(heading("3.2 Junction & Audit Tables", HeadingLevel.HEADING_2));
  children.push(boldLabel("champion_module_progress: ", "Tracks individual learning progress per module per champion."));
  children.push(codeBlock("id UUID PK, champion_id UUID FK, module_id UUID FK,"));
  children.push(codeBlock("status ENUM(Not Started,In Progress,Completed),"));
  children.push(codeBlock("progress_percent INT DEFAULT 0, started_at TIMESTAMP, completed_at TIMESTAMP,"));
  children.push(codeBlock("time_spent_minutes INT, score INT, xp_earned INT"));
  children.push(boldLabel("champion_assessment_attempts: ", "Full attempt history with answers."));
  children.push(codeBlock("id UUID PK, champion_id UUID FK, assessment_id UUID FK,"));
  children.push(codeBlock("attempt_number INT, answers JSONB, score INT, passed BOOLEAN,"));
  children.push(codeBlock("xp_earned INT, started_at TIMESTAMP, completed_at TIMESTAMP"));
  children.push(boldLabel("content_changelog: ", "Full audit trail of every change to any content entity."));
  children.push(codeBlock("id UUID PK, entity_type VARCHAR, entity_id UUID,"));
  children.push(codeBlock("field_name VARCHAR, old_value TEXT, new_value TEXT,"));
  children.push(codeBlock("changed_by UUID, changed_at TIMESTAMP, change_reason TEXT"));
  children.push(boldLabel("scheduled_jobs: ", "Persistent record of all scheduled content actions."));
  children.push(codeBlock("id UUID PK, job_type VARCHAR, entity_type VARCHAR, entity_id UUID,"));
  children.push(codeBlock("scheduled_at TIMESTAMP, executed_at TIMESTAMP, status ENUM(Pending,Running,Completed,Failed),"));
  children.push(codeBlock("error_message TEXT, retry_count INT DEFAULT 0, max_retries INT DEFAULT 3"));

  // ── SECTION 4: Module-by-Module Admin Control Matrix ──
  children.push(heading("4. Module-by-Module: Full Admin Control Matrix"));
  children.push(body("This section details every control the admin should have over each module. For each control, we specify the granularity level (global, per-item, per-field), the override capability, and the edge cases that must be handled."));

  // 4.1 Learning Modules
  children.push(heading("4.1 Learning Modules", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("CRUD with versioning: Every edit creates a new version; admin can view/restore any previous version"));
  children.push(bulletItem("Status override: Admin can force any status transition (e.g., Published back to Draft) with mandatory reason field"));
  children.push(bulletItem("Bulk operations: Select multiple modules, bulk change status, bulk assign to champion groups, bulk update category or XP"));
  children.push(bulletItem("Champion assignment: Assign modules to specific champions, groups (by tier/region), or all; set completion deadlines"));
  children.push(bulletItem("Prerequisite chains: Define module dependencies (A must be completed before B unlocks for champion)"));
  children.push(bulletItem("Scheduled publishing: Set scheduled_publish_at timestamp; cron job auto-publishes at that time"));
  children.push(bulletItem("Auto-archiving: Set auto_archive_at timestamp; cron job auto-archives expired content"));
  children.push(bulletItem("Feature/pin control: Mark modules as featured; pin to top of champion's learn screen"));
  children.push(bulletItem("Language & region targeting: Content only appears for champions matching the language/region metadata"));
  children.push(bulletItem("Sort order control: Drag-and-drop or numeric sort_order field for custom ordering on champion app"));
  children.push(bulletItem("Override completion: Admin can manually mark a champion's module as completed (with reason) for edge cases"));
  children.push(bulletItem("Force re-assign: Re-send module to champion who already completed it (e.g., updated content)"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Auto-discover video: When admin types a module title, system searches existing video library by title/tag match and suggests video_url"));
  children.push(bulletItem("Auto-link quiz: When creating a module, system finds assessments with matching category/tags and offers to link them"));
  children.push(bulletItem("Auto-assign by rule: Admin sets rules like 'Auto-assign all Product Knowledge modules to new champions'"));
  children.push(bulletItem("Prerequisite validation: System prevents circular dependency chains in module prerequisites"));
  children.push(bulletItem("Content freshness alerts: Notify admin when a published module hasn't been updated in 90+ days"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Concurrent edit: Two admins editing same module simultaneously \u2192 optimistic locking with conflict resolution dialog"));
  children.push(bulletItem("Scheduled publish conflict: Two modules scheduled at same time for same audience \u2192 priority-based ordering + admin alert"));
  children.push(bulletItem("Prerequisite chain break: Admin archives a module that is a prerequisite for 3 others \u2192 warn + offer replacement or chain removal"));
  children.push(bulletItem("Champion deactivated mid-module: Champion's account deactivated while module in progress \u2192 pause progress, preserve state, allow reactivation"));
  children.push(bulletItem("Bulk assign to 10,000+ champions: Use batched async processing with progress indicator; don't block UI"));
  children.push(bulletItem("Module updated after champion completed: Track completion against version; flag if content changed significantly post-completion"));

  // 4.2 UGC Moderation
  children.push(heading("4.2 UGC Moderation", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Granular review scoring: 6 independent score sliders (1-10) with pass/fail threshold per parameter"));
  children.push(bulletItem("Editable language and tags: Admin can correct/override champion's language selection and tags before publishing"));
  children.push(bulletItem("Batch review: Select multiple submissions, bulk approve or reject with template reason"));
  children.push(bulletItem("Review templates: Pre-defined rejection reasons (competitive claims, brand violation, low quality, etc.)"));
  children.push(bulletItem("Auto-reject rules: Configure rules like 'auto-reject if brand_compliance < 4' with admin override option"));
  children.push(bulletItem("Assign reviewer: Route specific submissions to specific review admins based on language/region"));
  children.push(bulletItem("Escalation path: If reviewer is unsure, escalate to senior admin with notes"));
  children.push(bulletItem("Champion communication: Send feedback message to champion along with approval/rejection (beyond just reason)"));
  children.push(bulletItem("Re-review: Allow resubmission of previously rejected content; link to original submission for context"));
  children.push(bulletItem("XP override: Manually adjust XP awarded for a submission (e.g., bonus for exceptional quality)"));
  children.push(bulletItem("Video replacement: Admin can replace the video file while keeping metadata (if champion uploaded wrong file)"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("AI pre-screening: Run video through AI to detect brand mentions, competitor logos, and auto-populate initial scores"));
  children.push(bulletItem("Language auto-detection: AI detects spoken language from audio track, pre-fills language field"));
  children.push(bulletItem("Tag suggestion: AI analyzes video content and suggests tags based on objects/scenes detected"));
  children.push(bulletItem("Duplicate detection: Flag if champion submits same/similar video that was previously rejected"));
  children.push(bulletItem("Auto-assign reviewer by language: Hindi submissions go to Hindi-speaking reviewers, Tamil to Tamil, etc."));
  children.push(bulletItem("Auto-publish on approval: When UGC is approved, auto-create a Reel record and publish (configurable)"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Video processing failure: Video upload fails mid-way \u2192 show partial upload status, allow retry from breakpoint"));
  children.push(bulletItem("Language mismatch: AI detects different language than champion selected \u2192 flag for reviewer with suggestion"));
  children.push(bulletItem("Simultaneous review: Two admins open same submission \u2192 show warning, lock first-wins, second gets read-only"));
  children.push(bulletItem("Champion deletes account post-submission: Submission remains in queue but marked as 'Account Deactivated'"));
  children.push(bulletItem("Score threshold conflict: 4 parameters pass but 2 fail \u2192 show breakdown, let admin decide with 'partial pass' option"));
  children.push(bulletItem("Video too long/short: Enforce min/max duration rules on upload; admin can override for exceptional content"));

  // 4.3 Product Catalog
  children.push(heading("4.3 Product Catalog", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Multi-image gallery with ordering: Drag-and-drop to reorder images; set any image as primary"));
  children.push(bulletItem("Bulk image upload: Upload 20+ images at once with auto-resize and WebP conversion"));
  children.push(bulletItem("Related products: Manually link related products (cross-sell) shown on champion app catalog detail"));
  children.push(bulletItem("Competitor comparison: Rich text field for competitive positioning data (visible to admin only or champion)"));
  children.push(bulletItem("Tier-gated access: Restrict product visibility by champion tier (e.g., Premium-only products)"));
  children.push(bulletItem("Region-specific pricing: Different price ranges per region with currency formatting"));
  children.push(bulletItem("Scheduled activation: Set launch_date for products to auto-appear on that date"));
  children.push(bulletItem("Discontinuation workflow: Mark product as discontinued; auto-notify champions who viewed it, hide from new searches"));
  children.push(bulletItem("Feature comparison table: Admin can create comparison tables between products (shown on champion app)"));
  children.push(bulletItem("SEO-friendly slug: Auto-generate URL slug from product name for deep linking"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Auto-generate product images: If no image uploaded, AI generates placeholder image from product name/description"));
  children.push(bulletItem("Auto-tag from description: AI reads product description and suggests tags (firmness, material, use-case)"));
  children.push(bulletItem("Auto-link reels: When a reel is tagged with a product name, auto-create bidirectional link"));
  children.push(bulletItem("Price monitoring: If price_range field changes, log it in audit trail; optionally notify affected champions"));
  children.push(bulletItem("Catalog completeness score: Show admin which products are missing images, descriptions, features, etc."));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Image upload during save: Image still uploading when admin clicks Save \u2192 disable Save button until upload completes"));
  children.push(bulletItem("Product referenced in active UGC: Admin tries to discontinue a product that's in 5 pending UGC submissions \u2192 warn, offer to complete reviews first"));
  children.push(bulletItem("Circular related products: A relates to B relates to C relates to A \u2192 allow (valid for product ecosystems) but cap at 3 levels deep in UI"));
  children.push(bulletItem("Bulk import CSV: 500 products imported via CSV with 3 rows having bad data \u2192 import valid rows, report 3 failures with row numbers"));

  // 4.4 Reel Management
  children.push(heading("4.4 Reel Management", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Full lifecycle control: Draft \u2192 Pending \u2192 Approved \u2192 Published \u2192 Archived with override at any step"));
  children.push(bulletItem("Scheduled publishing: Set exact datetime for publish; cron job handles the transition"));
  children.push(bulletItem("Auto-archiving: Set auto_archive_at to auto-archive after campaign period"));
  children.push(bulletItem("Region/language targeting: Reels only shown to champions in matching regions/languages"));
  children.push(bulletItem("Tier gating: Premium reels only visible to Premium-tier champions"));
  children.push(bulletItem("Video trimming: Admin can trim start/end of uploaded video without re-encoding"));
  children.push(bulletItem("Thumbnail selection: Auto-generate 5 thumbnail candidates from video; admin picks or uploads custom"));
  children.push(bulletItem("Bulk status change: Select 20 reels, move all from Pending to Approved"));
  children.push(bulletItem("View count reset: Admin can reset view/like/share counts (e.g., after testing)"));
  children.push(bulletItem("Linked product: Associate reel with a product for cross-reference on champion app"));
  children.push(bulletItem("A/B testing: Show different reel thumbnails to different champion segments, track engagement"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Auto-thumbnail: Extract 5 frames from video at 10%, 25%, 50%, 75%, 90% marks as thumbnail candidates"));
  children.push(bulletItem("Auto-tag from transcript: Transcribe video audio, extract keywords, suggest tags"));
  children.push(bulletItem("Engagement-based promotion: If a reel gets >500 views in 24h, auto-suggest promoting it to Featured"));
  children.push(bulletItem("Auto-archive stagnant reels: Reels with <10 views in 30 days auto-flagged for archiving"));
  children.push(bulletItem("UGC-to-Reel pipeline: Approved UGC automatically creates a Reel entry (configurable per approval)"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Video encoding failure: Large video fails processing \u2192 show error with file size limit, suggest compression"));
  children.push(bulletItem("Scheduled publish in past: Admin sets scheduled_publish_at to a date that already passed \u2192 publish immediately with warning"));
  children.push(bulletItem("Reel archived while champion is watching: Don't interrupt; let current session finish, then remove from feed"));
  children.push(bulletItem("Concurrent view count update: 500 champions watching simultaneously \u2192 use Redis counter with periodic DB flush"));
  children.push(bulletItem("Thumbnail generation for 0-duration video: Corrupt video file \u2192 allow manual upload only, show error"));

  // 4.5 Home Management
  children.push(heading("4.5 Home Management", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Granular audience targeting: Target recommendations by region, tier, champion group, or individual champions"));
  children.push(bulletItem("Priority-based ordering: High priority items always appear above Medium/Low on champion home feed"));
  children.push(bulletItem("Pin/unpin control: Admin can pin urgent videos with forced visibility (must-acknowledge for Critical)"));
  children.push(bulletItem("Acknowledgment tracking: See which champions have/haven't acknowledged Critical urgent videos"));
  children.push(bulletItem("Auto-rotation: Schedule recommendations to rotate automatically based on expiry or engagement"));
  children.push(bulletItem("A/B test recommendations: Show different recommendations to different segments, measure click-through"));
  children.push(bulletItem("Deep linking: Recommendations can link to a specific module, product, reel, or external URL"));
  children.push(bulletItem("Scheduled visibility: Set exact start and end timestamps for when content appears on home feed"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Auto-expire by date: Recommendations auto-expire when expiry_date is reached, cron handles cleanup"));
  children.push(bulletItem("Auto-rotate by engagement: If a recommendation has <2% click-through in 7 days, auto-replace with next in queue"));
  children.push(bulletItem("Smart ordering: ML model predicts best order of recommendations per champion based on past behavior"));
  children.push(bulletItem("Urgent video escalation: If Critical video not acknowledged by 80% of target audience in 24h, send push notification reminder"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Too many pinned items: Admin pins 5 videos \u2192 limit to 3 pinned; show warning, auto-unpin oldest"));
  children.push(bulletItem("Recommendation and urgent video overlap: Same content in both \u2192 deduplicate on champion app, show as urgent"));
  children.push(bulletItem("Timezone mismatch: Admin in IST schedules for EST champions \u2192 all times stored in UTC, displayed in champion's local timezone"));
  children.push(bulletItem("Champion sees expired content: Due to caching, champion sees expired recommendation \u2192 cache invalidation on status change"));

  // 4.6 Assessments & Rewards
  children.push(heading("4.6 Assessments & Rewards", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Question bank management: Create, edit, delete individual questions; import/export question sets via CSV"));
  children.push(bulletItem("Quiz configuration: Time limit, max attempts, randomize questions, randomize options, pass threshold"));
  children.push(bulletItem("Conditional XP: Award different XP based on score (e.g., 90%+ gets bonus 20 XP)"));
  children.push(bulletItem("XP rule conditions: Set rules that only apply for specific tiers, regions, or module categories"));
  children.push(bulletItem("XP rule effective dates: Rules can be time-bound (e.g., double XP for Diwali week)"));
  children.push(bulletItem("Manual XP adjustment: Admin can add/subtract XP from any champion with mandatory reason"));
  children.push(bulletItem("Badge management: Create badge types, set earning criteria, manually award/revoke badges"));
  children.push(bulletItem("Leaderboard reset: Monthly/quarterly leaderboard reset with archive of previous period"));
  children.push(bulletItem("Assessment scheduling: Schedule quiz availability window (open at X, close at Y)"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Auto-generate quiz from module: AI reads module content and generates MCQ questions with answers"));
  children.push(bulletItem("Auto-award XP: Event listener on module completion/assessment pass/UGC approval triggers XP rule evaluation"));
  children.push(bulletItem("Auto-award badges: When champion hits criteria (e.g., 5 modules completed), auto-award corresponding badge"));
  children.push(bulletItem("Streak detection: Track daily login streaks; auto-award streak bonus XP"));
  children.push(bulletItem("Leaderboard snapshot: Auto-save leaderboard state daily for historical comparison and dispute resolution"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("XP rule conflict: Two rules apply to same action \u2192 take the higher XP value; log both rule evaluations"));
  children.push(bulletItem("Champion disputes XP total: Admin can view full XP transaction log per champion, identify discrepancies, manual correction"));
  children.push(bulletItem("Assessment taken during rule change: Champion takes quiz under old XP rule, admin changes rule mid-attempt \u2192 use rule active at attempt start time"));
  children.push(bulletItem("Negative XP: Admin subtracts XP but champion goes below zero \u2192 floor at 0, log the remaining debit for future XP"));

  // 4.7 Analytics
  children.push(heading("4.7 Analytics", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Custom date range: All analytics filterable by arbitrary date range (not just pre-set periods)"));
  children.push(bulletItem("Export to CSV/Excel: Every analytics table and chart downloadable as CSV or Excel file"));
  children.push(bulletItem("Scheduled reports: Auto-generate weekly/monthly PDF reports and email to stakeholders"));
  children.push(bulletItem("Champion-level drilldown: Click any aggregate metric to see individual champion data behind it"));
  children.push(bulletItem("Comparison mode: Compare two time periods side-by-side (this month vs last month)"));
  children.push(bulletItem("Funnel analysis: Track champion journey from home feed \u2192 module view \u2192 completion \u2192 assessment pass"));
  children.push(bulletItem("Content ROI: Calculate cost-per-view, cost-per-completion for admin-published content"));

  children.push(boldLabel("Smart Automations:", ""));
  children.push(bulletItem("Anomaly detection: Auto-flag unusual patterns (e.g., 50% drop in module completions, sudden UGC spike)"));
  children.push(bulletItem("Predictive alerts: ML model predicts which champions are likely to churn based on activity decline"));
  children.push(bulletItem("Pre-computed aggregates: Hourly cron job calculates dashboard metrics for instant page load"));

  children.push(boldLabel("Edge Cases:", ""));
  children.push(bulletItem("Timezone in daily active users: Define 'day' as IST midnight-to-midnight for consistent reporting"));
  children.push(bulletItem("Data gap: Analytics service down for 2 hours \u2192 backfill from event store replay, flag gap in UI"));
  children.push(bulletItem("Champion deleted: Exclude deleted accounts from analytics (or include with 'deleted' flag for historical accuracy)"));

  // 4.8 Settings
  children.push(heading("4.8 Settings", HeadingLevel.HEADING_2));
  children.push(boldLabel("Full Control Items:", ""));
  children.push(bulletItem("Role-based access control (RBAC): Define custom roles with granular permission bits per module per action (read/write/delete/approve)"));
  children.push(bulletItem("Governance rules engine: If-this-then-that style rules (e.g., 'If UGC has competitor mention, auto-flag for legal review')"));
  children.push(bulletItem("Audit log with export: Full audit trail searchable, filterable, exportable; retention policy configurable"));
  children.push(bulletItem("System configuration: Global settings like max video size, default language, timezone, email templates"));
  children.push(bulletItem("Data retention policy: Configure retention per data type (active champions: forever, deactivated: 2 years, UGC: 5 years)"));
  children.push(bulletItem("Maintenance mode: Toggle that shows 'Under Maintenance' banner on champion app while admin makes changes"));

  // ── SECTION 5: Smart Scheduling Deep Dive ──
  children.push(heading("5. Smart Scheduling: Code-Level Implementation"));
  children.push(body("This section provides the exact code-level approach for implementing the scheduling engine that the user described: when an admin schedules a video or quiz, it automatically finds the content from the database using metadata and surfaces it to the right champions at the right time."));

  children.push(heading("5.1 How Scheduled Content Auto-Discovery Works", HeadingLevel.HEADING_2));
  children.push(body("The key insight is that every content item in the database carries metadata (language, region, category, tags, tier_access). When an admin creates a scheduled publish action, the system does NOT create a new copy of the content. Instead, it sets a scheduled_publish_at timestamp on the existing record. A cron job checks every minute for records where scheduled_publish_at <= NOW() AND status = 'Draft' (or 'Scheduled'), and transitions them to 'Published'. The champion app's API then queries for Published content matching the champion's region/language/tier, so the right content appears automatically without any manual linking."));

  children.push(boldLabel("Implementation Flow:", ""));
  children.push(bulletItem("Step 1: Admin creates module with video_url, language='Hindi', region=['North'], scheduled_publish_at='2026-06-15T09:00:00Z', status='Draft'"));
  children.push(bulletItem("Step 2: Cron job (every 1 min) queries: SELECT * FROM learning_modules WHERE scheduled_publish_at <= NOW() AND status = 'Draft'"));
  children.push(bulletItem("Step 3: For each result, UPDATE status = 'Published', emit 'module.published' event"));
  children.push(bulletItem("Step 4: Champion app API: SELECT * FROM learning_modules WHERE status='Published' AND language = $champion_lang AND $champion_region = ANY(region)"));
  children.push(bulletItem("Step 5: Champion sees the module appear in their Learn tab at exactly 9 AM on June 15"));

  children.push(heading("5.2 Auto-Discovery of Videos for Quizzes", HeadingLevel.HEADING_2));
  children.push(body("When an admin creates a new quiz, the system can auto-discover relevant video content from the database. The admin selects a module_id for the quiz, and the system automatically retrieves the module's video_url and presents it as reference material. If the admin types a product name in the quiz description, the system searches the products table and the reels table for matching content, showing a sidebar of 'Related Content' that the admin can attach with one click. This metadata-driven discovery eliminates the need for manual content hunting."));
  children.push(bulletItem("Auto-suggest: As admin types quiz title, search modules with similar title/category and suggest links"));
  children.push(bulletItem("Auto-attach: When quiz is linked to a module, auto-inherit the module's language, region, and tier_access metadata"));
  children.push(bulletItem("Auto-schedule: If module is scheduled for future publish, offer to schedule the quiz for the same time + 2 days"));

  children.push(heading("5.3 Cron Job Implementation", HeadingLevel.HEADING_2));
  children.push(body("The scheduler is implemented as a Node.js service using node-cron or BullMQ's repeatable jobs. Each job type has its own schedule and handler. Jobs are idempotent: if a job runs twice (due to restart or retry), it won't duplicate actions. The scheduled_jobs table tracks every execution for debugging and audit purposes. Failed jobs go to a dead letter queue and alert the admin dashboard with a notification badge."));

  children.push(boldLabel("Worker Implementation Pattern:", ""));
  children.push(codeBlock("// scheduler.js - Main cron service"));
  children.push(codeBlock("import { CronJob } from 'cron';"));
  children.push(codeBlock("import { db } from './db';"));
  children.push(codeBlock("import { eventBus } from './events';"));
  children.push(codeBlock(""));
  children.push(codeBlock("// Job: Publish scheduled content (runs every minute)"));
  children.push(codeBlock("new CronJob('* * * * *', async () => {"));
  children.push(codeBlock("  const now = new Date();"));
  children.push(codeBlock("  const tables = ['learning_modules', 'reels', 'recommendations'];"));
  children.push(codeBlock("  for (const table of tables) {"));
  children.push(codeBlock("    const items = await db.query(`SELECT * FROM ${table}"));
  children.push(codeBlock("      WHERE scheduled_publish_at <= $1 AND status = 'Draft'`, [now]);"));
  children.push(codeBlock("    for (const item of items) {"));
  children.push(codeBlock("      await db.query(`UPDATE ${table} SET status = 'Published',"));
  children.push(codeBlock("        published_at = $1 WHERE id = $2`, [now, item.id]);"));
  children.push(codeBlock("      await eventBus.emit(`${table}.published`, { id: item.id });"));
  children.push(codeBlock("      await logJob(table, item.id, 'published');"));
  children.push(codeBlock("    }"));
  children.push(codeBlock("  }"));
  children.push(codeBlock("}).start();"));

  // ── SECTION 6: API Design ──
  children.push(heading("6. API Design for Admin Control"));
  children.push(body("Every admin action is exposed as a RESTful API endpoint. All endpoints require authentication, role-based authorization, and input validation. Bulk operations use POST with array payloads. Override actions append /override to the path and require an additional reason field."));

  children.push(makeTable(
    ["Endpoint", "Method", "Description", "Auth Role"],
    [
      ["/api/modules", "GET", "List all modules with filters (status, category, language, region)", "Content Admin+"],
      ["/api/modules", "POST", "Create module (with scheduled_publish_at)", "Content Admin+"],
      ["/api/modules/:id", "PATCH", "Update module fields (partial update)", "Content Admin+"],
      ["/api/modules/:id/status", "PUT", "Change module status with reason", "Content Admin+"],
      ["/api/modules/:id/override", "POST", "Force status override (e.g., Published to Draft) with mandatory reason", "Super Admin"],
      ["/api/modules/bulk/status", "POST", "Bulk status change for multiple modules", "Content Admin+"],
      ["/api/modules/bulk/assign", "POST", "Bulk assign modules to champion groups", "Content Admin+"],
      ["/api/modules/:id/versions", "GET", "Get all versions of a module", "Content Admin+"],
      ["/api/modules/:id/versions/:v/restore", "POST", "Restore a specific version", "Super Admin"],
      ["/api/modules/:id/progress", "GET", "Get champion completion progress for module", "Content Admin+"],
      ["/api/ugc", "GET", "List UGC submissions with filters", "Review Admin+"],
      ["/api/ugc/:id/review", "POST", "Submit review scores, language/tags edits", "Review Admin+"],
      ["/api/ugc/:id/approve", "POST", "Approve UGC (auto-creates reel if configured)", "Review Admin+"],
      ["/api/ugc/:id/reject", "POST", "Reject UGC with reason", "Review Admin+"],
      ["/api/ugc/:id/override-xp", "POST", "Manually adjust XP for this submission", "Super Admin"],
      ["/api/ugc/bulk/review", "POST", "Bulk approve/reject with template reason", "Review Admin+"],
      ["/api/reels", "GET", "List reels with filters and engagement stats", "Content Admin+"],
      ["/api/reels", "POST", "Upload reel with metadata", "Content Admin+"],
      ["/api/reels/:id/status", "PUT", "Change reel status", "Content Admin+"],
      ["/api/reels/:id/thumbnail", "POST", "Upload custom thumbnail", "Content Admin+"],
      ["/api/products", "GET", "List products with filters", "Product Admin+"],
      ["/api/products", "POST", "Create product with images", "Product Admin+"],
      ["/api/products/:id/images", "POST", "Upload additional images (multipart)", "Product Admin+"],
      ["/api/products/:id/images/order", "PUT", "Reorder images (pass array of image IDs)", "Product Admin+"],
      ["/api/assessments/auto-generate", "POST", "AI-generate quiz questions from module_id", "Content Admin+"],
      ["/api/champions/:id/xp", "GET", "Get full XP transaction log", "Super Admin"],
      ["/api/champions/:id/xp/adjust", "POST", "Manual XP adjustment with reason", "Super Admin"],
      ["/api/analytics/export", "POST", "Export analytics data as CSV/Excel", "Analytics Admin+"],
      ["/api/settings/governance-rules", "PUT", "Update governance rules", "Super Admin"],
      ["/api/settings/roles/:id/permissions", "PUT", "Update role permissions", "Super Admin"],
    ]
  ));

  // ── SECTION 7: Cross-Cutting Edge Cases ──
  children.push(heading("7. Cross-Cutting Edge Cases & Failure Handling"));
  children.push(body("These edge cases apply across all modules and represent the most common production failures in LMS systems."));

  children.push(heading("7.1 Concurrency & Data Integrity", HeadingLevel.HEADING_2));
  children.push(bulletItem("Optimistic locking: Every update checks version field; if version mismatch, return 409 Conflict with current server state so admin can re-apply changes"));
  children.push(bulletItem("Transaction wrapping: Multi-table operations (e.g., approve UGC + create Reel + award XP) wrapped in database transaction with rollback on any failure"));
  children.push(bulletItem("Idempotent API calls: Every write endpoint accepts an idempotency-key header; duplicate requests with same key return original response without re-executing"));
  children.push(bulletItem("Cascade checks: Before deleting/archiving any entity, check all foreign key references and warn admin about impact"));

  children.push(heading("7.2 Timezone Handling", HeadingLevel.HEADING_2));
  children.push(bulletItem("All timestamps stored in UTC in database; converted to IST (or champion's timezone) only at display time"));
  children.push(bulletItem("Scheduled jobs run in UTC; admin UI shows times in IST with timezone indicator"));
  children.push(bulletItem("Daylight Saving: India has no DST, but if expanding to other regions, use IANA timezone database (Asia/Kolkata, America/New_York, etc.)"));
  children.push(bulletItem("'Daily active users' metric: Define 'day' consistently as IST 00:00-23:59 regardless of where the server is hosted"));

  children.push(heading("7.3 File Upload & Storage", HeadingLevel.HEADING_2));
  children.push(bulletItem("Chunked uploads: Large videos (>100MB) use resumable chunked upload (tus.io protocol); if connection drops, resume from last chunk"));
  children.push(bulletItem("Image processing pipeline: On upload, auto-resize to 3 sizes (thumbnail 200px, medium 800px, full 1920px), convert to WebP for web, keep original for backup"));
  children.push(bulletItem("Video transcoding: Upload to cloud storage (S3), trigger async transcoding to HLS/DASH for adaptive streaming on champion app"));
  children.push(bulletItem("Virus scanning: All uploaded files scanned before making available; infected files quarantined, admin notified"));
  children.push(bulletItem("Storage quota: Per-admin or per-organization upload limits with warning at 80%, hard block at 100%"));
  children.push(bulletItem("Orphan cleanup: Cron job finds files in storage not referenced by any database record (orphaned from failed uploads), deletes after 24 hours"));

  children.push(heading("7.4 Notification & Communication", HeadingLevel.HEADING_2));
  children.push(bulletItem("Multi-channel: Push notification, in-app notification, email, and WhatsApp (for Critical urgent videos)"));
  children.push(bulletItem("Notification preferences: Champions can opt out of non-critical notifications; admins can force Critical notifications"));
  children.push(bulletItem("Digest mode: Instead of per-event notifications, batch into daily/weekly digest for champions who prefer less noise"));
  children.push(bulletItem("Rate limiting: Max 10 push notifications per champion per day; Critical alerts exempt from limit"));
  children.push(bulletItem("Template management: Admin can customize all notification text templates with variable interpolation ({{champion_name}}, {{module_title}}, etc.)"));

  children.push(heading("7.5 Caching & Performance", HeadingLevel.HEADING_2));
  children.push(bulletItem("Redis cache layer: Champion app reads from Redis cache (TTL: 5 min for home feed, 15 min for catalog, 1 min for urgent videos)"));
  children.push(bulletItem("Cache invalidation: On any admin write, publish cache-bust event to Redis; champion app gets fresh data on next request"));
  children.push(bulletItem("Pre-computed analytics: Hourly cron materializes analytics aggregates; dashboard reads from materialized tables, not raw events"));
  children.push(bulletItem("CDN for media: All product images, reel thumbnails, and video files served from CDN (CloudFront) with 24h cache"));
  children.push(bulletItem("Database connection pooling: Use PgBouncer for connection pooling; max 50 connections for admin API, 200 for champion API"));

  children.push(heading("7.6 Security & Compliance", HeadingLevel.HEADING_2));
  children.push(bulletItem("Field-level encryption: Champion PII (email, phone) encrypted at rest with AES-256"));
  children.push(bulletItem("Audit logging: Every admin action logged with who, what, when, why (reason field for overrides)"));
  children.push(bulletItem("Data retention: Automated enforcement of retention policies; cron deletes data past retention period with 7-day warning"));
  children.push(bulletItem("Role separation: No single admin can both create and approve content (four-eyes principle) \u2014 configurable per governance rule"));
  children.push(bulletItem("API rate limiting: 100 req/min for admin API, 1000 req/min for champion API, with burst allowance"));
  children.push(bulletItem("Content watermarking: Admin-uploaded videos auto-watermarked with Sleepwell logo to prevent unauthorized redistribution"));

  // ── SECTION 8: Implementation Priority ──
  children.push(heading("8. Implementation Priority & Roadmap"));
  children.push(makeTable(
    ["Phase", "Features", "Effort", "Impact"],
    [
      ["Phase 1 (Week 1-2)", "Database schema migration, CRUD APIs for all entities, basic cron scheduler for publish/archive", "2 weeks", "Foundation"],
      ["Phase 2 (Week 3-4)", "UGC review with video player + language/tags editing, scheduled publishing, bulk operations", "2 weeks", "High"],
      ["Phase 3 (Week 5-6)", "Champion assignment, prerequisite chains, auto-discovery of content by metadata, acknowledgment tracking", "2 weeks", "High"],
      ["Phase 4 (Week 7-8)", "AI pre-screening for UGC, auto-tagging, auto-thumbnail, quiz auto-generation, anomaly detection", "2 weeks", "Medium"],
      ["Phase 5 (Week 9-10)", "Custom analytics with export, scheduled reports, A/B testing, notification templates", "2 weeks", "Medium"],
      ["Phase 6 (Week 11-12)", "RBAC with custom permissions, governance rules engine, data retention automation, full audit trail", "2 weeks", "Compliance"],
    ]
  ));
  children.push(spacer(200));
  children.push(body("This architecture ensures that the admin has absolute control over every entity in the system while the automation engine handles repetitive tasks intelligently. Every edge case is accounted for with graceful degradation, and the event-driven design means new automations can be added by simply subscribing to existing events without modifying core logic."));

  return children;
}

// ─── Assemble Document ───
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" }, size: 24, color: P.body },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: { run: { font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 32, bold: true, color: P.primary } },
      heading2: { run: { font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 28, bold: true, color: P.primary } },
      heading3: { run: { font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 26, bold: true, color: P.primary } },
    },
  },
  sections: [
    // Section 1: Cover
    {
      properties: {
        page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 1701, right: 1417 } },
      },
      children: buildCover(),
    },
    // Section 2: Body
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838, orientation: 0 },
          margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 },
          pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL },
        },
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: "Sleepwell LMS \u2014 Admin Control & Automation Architecture", size: 18, color: P.secondary, font: { ascii: "Calibri" } })],
          })],
        }),
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ children: [PageNumber.CURRENT], size: 18, color: P.secondary, font: { ascii: "Calibri" } }),
            ],
          })],
        }),
      },
      children: buildBody(),
    },
  ],
});

const OUTPUT = "/home/z/my-project/download/Sleepwell-LMS-Admin-Control-Automation-Architecture.docx";
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(OUTPUT, buf);
  console.log("Document generated:", OUTPUT);
});
