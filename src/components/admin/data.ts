// ============================================================
// Mock Data for Sleepwell Champion LMS Admin Dashboard
// ============================================================

// ---------- Dashboard Overview ----------
export const dashboardMetrics = {
  totalChampions: 2847,
  activeModules: 42,
  completionRate: 73.5,
  avgXP: 1240,
  reelsPublished: 186,
  ugcPending: 34,
};

export const weeklyModulesCompleted = [
  { week: "Week 1", completed: 120 },
  { week: "Week 2", completed: 145 },
  { week: "Week 3", completed: 132 },
  { week: "Week 4", completed: 168 },
  { week: "Week 5", completed: 155 },
  { week: "Week 6", completed: 190 },
  { week: "Week 7", completed: 175 },
  { week: "Week 8", completed: 210 },
];

export const dailyActiveUsers = [
  { day: "Mon", users: 420 },
  { day: "Tue", users: 510 },
  { day: "Wed", users: 480 },
  { day: "Thu", users: 560 },
  { day: "Fri", users: 530 },
  { day: "Sat", users: 340 },
  { day: "Sun", users: 280 },
];

export const contentStatusBreakdown = [
  { name: "Published", value: 128, fill: "#5E9A64" },
  { name: "Draft", value: 45, fill: "#7A8599" },
  { name: "In Review", value: 22, fill: "#6BA5C4" },
  { name: "Archived", value: 18, fill: "#E8E0D4" },
];

export const recentActivity = [
  { id: 1, user: "Priya Sharma", action: "completed module", target: "Mattress 101 - Basics", time: "2 min ago", avatar: "PS" },
  { id: 2, user: "Rahul Verma", action: "submitted reel for", target: "Orthopedic Pro Series", time: "15 min ago", avatar: "RV" },
  { id: 3, user: "Anita Desai", action: "earned badge", target: "Product Expert Gold", time: "1 hr ago", avatar: "AD" },
  { id: 4, user: "Vikram Singh", action: "passed assessment", target: "Sleep Science Quiz", time: "2 hrs ago", avatar: "VS" },
  { id: 5, user: "Meera Patel", action: "published reel", target: "Latex Plus Features", time: "3 hrs ago", avatar: "MP" },
  { id: 6, user: "Arjun Kumar", action: "completed module", target: "Customer Handling", time: "4 hrs ago", avatar: "AK" },
  { id: 7, user: "Sneha Reddy", action: "achieved", target: "Top Performer - Week 8", time: "5 hrs ago", avatar: "SR" },
  { id: 8, user: "Deepak Joshi", action: "submitted UGC for", target: "Spring Mattress Range", time: "6 hrs ago", avatar: "DJ" },
];

// ---------- Home Management ----------
export type Recommendation = {
  id: number;
  title: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  targetGroup: string;
  scheduledDate: string;
  expiry: string;
  status: "Active" | "Scheduled" | "Expired" | "Draft";
};

export const recommendations: Recommendation[] = [
  { id: 1, title: "New Ortho Pro Launch Training", category: "Product Training", priority: "High", targetGroup: "All Champions", scheduledDate: "2026-06-05", expiry: "2026-07-05", status: "Active" },
  { id: 2, title: "Summer Sale Pitch Tips", category: "Sales Strategy", priority: "High", targetGroup: "Tier 2+", scheduledDate: "2026-06-10", expiry: "2026-08-31", status: "Scheduled" },
  { id: 3, title: "Customer Objection Handling", category: "Soft Skills", priority: "Medium", targetGroup: "New Champions", scheduledDate: "2026-06-01", expiry: "2026-06-30", status: "Active" },
  { id: 4, title: "Warranty Policy Update", category: "Compliance", priority: "Low", targetGroup: "All Champions", scheduledDate: "2026-06-15", expiry: "2026-12-31", status: "Scheduled" },
  { id: 5, title: "Festival Season Preparation", category: "Sales Strategy", priority: "Medium", targetGroup: "All Champions", scheduledDate: "2026-05-01", expiry: "2026-05-31", status: "Expired" },
  { id: 6, title: "Digital Catalog Walkthrough", category: "Product Training", priority: "Low", targetGroup: "New Champions", scheduledDate: "2026-06-20", expiry: "2026-09-20", status: "Draft" },
];

export type UrgentVideo = {
  id: number;
  title: string;
  urgencyLevel: "Critical" | "Important" | "Informational";
  pinStatus: boolean;
  scheduledVisibility: string;
  status: "Live" | "Scheduled" | "Expired";
};

export const urgentVideos: UrgentVideo[] = [
  { id: 1, title: "Product Recall: DreamLite Supreme", urgencyLevel: "Critical", pinStatus: true, scheduledVisibility: "2026-06-02 to 2026-06-09", status: "Live" },
  { id: 2, title: "Price Revision - Effective June 10", urgencyLevel: "Important", pinStatus: true, scheduledVisibility: "2026-06-05 to 2026-06-20", status: "Scheduled" },
  { id: 3, title: "New Store Opening Protocol", urgencyLevel: "Informational", pinStatus: false, scheduledVisibility: "2026-06-08 to 2026-07-08", status: "Scheduled" },
  { id: 4, title: "Quarterly Target Update Q3", urgencyLevel: "Important", pinStatus: true, scheduledVisibility: "2026-06-01 to 2026-06-30", status: "Live" },
  { id: 5, title: "Competitor Alert: Refresh Foam Launch", urgencyLevel: "Critical", pinStatus: false, scheduledVisibility: "2026-05-25 to 2026-06-05", status: "Expired" },
];

// ---------- Learning Modules ----------
export type LearningModule = {
  id: number;
  title: string;
  category: string;
  type: "Video" | "PDF" | "Quiz" | "Mixed";
  xpReward: number;
  status: "Draft" | "Review" | "Published" | "Archived";
  completionRate: number;
  description: string;
};

export const learningModules: LearningModule[] = [
  { id: 1, title: "Mattress Fundamentals 101", category: "Product Knowledge", type: "Video", xpReward: 50, status: "Published", completionRate: 82, description: "Introduction to mattress types, materials, and construction." },
  { id: 2, title: "Orthopedic Mattress Deep Dive", category: "Product Knowledge", type: "Mixed", xpReward: 100, status: "Published", completionRate: 68, description: "Comprehensive guide to orthopedic mattress features and benefits." },
  { id: 3, title: "Sleep Science Basics", category: "Science", type: "Video", xpReward: 75, status: "Published", completionRate: 74, description: "Understanding sleep cycles, ergonomics, and health benefits." },
  { id: 4, title: "Customer Handling Masterclass", category: "Soft Skills", type: "Video", xpReward: 80, status: "Published", completionRate: 91, description: "Techniques for handling customer queries and objections." },
  { id: 5, title: "Sales Pitch Workshop", category: "Sales", type: "Quiz", xpReward: 120, status: "Review", completionRate: 0, description: "Interactive workshop on crafting effective sales pitches." },
  { id: 6, title: "Product Comparison Guide", category: "Product Knowledge", type: "PDF", xpReward: 40, status: "Draft", completionRate: 0, description: "Detailed comparison of Sleepwell product ranges." },
  { id: 7, title: "Warranty & Returns Process", category: "Compliance", type: "PDF", xpReward: 30, status: "Published", completionRate: 56, description: "Complete guide to warranty claims and return processing." },
  { id: 8, title: "Advanced Selling Techniques", category: "Sales", type: "Mixed", xpReward: 150, status: "Draft", completionRate: 0, description: "Advanced strategies for premium product selling." },
  { id: 9, title: "Latex Technology Overview", category: "Product Knowledge", type: "Video", xpReward: 60, status: "Published", completionRate: 63, description: "Deep dive into latex mattress technology and benefits." },
  { id: 10, title: "Seasonal Campaign Training", category: "Sales", type: "Mixed", xpReward: 90, status: "Archived", completionRate: 45, description: "Training for seasonal promotional campaigns." },
];

export const moduleCategories = [
  "All", "Product Knowledge", "Science", "Soft Skills", "Sales", "Compliance"
];

// ---------- Assessments & Rewards ----------
export type Assessment = {
  id: number;
  title: string;
  type: "Quiz" | "Flashcard" | "MCQ" | "Scenario";
  module: string;
  questionsCount: number;
  passPercent: number;
  xpReward: number;
  status: "Active" | "Draft" | "Archived";
};

export const assessments: Assessment[] = [
  { id: 1, title: "Mattress 101 Quiz", type: "Quiz", module: "Mattress Fundamentals 101", questionsCount: 15, passPercent: 70, xpReward: 50, status: "Active" },
  { id: 2, title: "Ortho Pro Assessment", type: "MCQ", module: "Orthopedic Mattress Deep Dive", questionsCount: 20, passPercent: 75, xpReward: 100, status: "Active" },
  { id: 3, title: "Sleep Science Flashcards", type: "Flashcard", module: "Sleep Science Basics", questionsCount: 30, passPercent: 60, xpReward: 75, status: "Active" },
  { id: 4, title: "Customer Scenario Test", type: "Scenario", module: "Customer Handling Masterclass", questionsCount: 10, passPercent: 80, xpReward: 80, status: "Active" },
  { id: 5, title: "Sales Pitch Evaluation", type: "Quiz", module: "Sales Pitch Workshop", questionsCount: 12, passPercent: 70, xpReward: 120, status: "Draft" },
  { id: 6, title: "Product Knowledge Sprint", type: "MCQ", module: "Product Comparison Guide", questionsCount: 25, passPercent: 65, xpReward: 40, status: "Active" },
  { id: 7, title: "Warranty Process Quiz", type: "Quiz", module: "Warranty & Returns Process", questionsCount: 10, passPercent: 80, xpReward: 30, status: "Active" },
  { id: 8, title: "Advanced Sales Scenario", type: "Scenario", module: "Advanced Selling Techniques", questionsCount: 8, passPercent: 85, xpReward: 150, status: "Draft" },
];

export type XPRule = {
  id: number;
  action: string;
  xpPoints: number;
  rewardPoints: number;
  frequency: string;
  active: boolean;
};

export const xpRules: XPRule[] = [
  { id: 1, action: "Complete a learning module", xpPoints: 50, rewardPoints: 5, frequency: "Per module", active: true },
  { id: 2, action: "Pass an assessment", xpPoints: 30, rewardPoints: 3, frequency: "Per assessment", active: true },
  { id: 3, action: "Submit a UGC reel", xpPoints: 100, rewardPoints: 10, frequency: "Per submission", active: true },
  { id: 4, action: "Get UGC reel approved", xpPoints: 200, rewardPoints: 20, frequency: "Per approval", active: true },
  { id: 5, action: "Share a reel on social media", xpPoints: 15, rewardPoints: 2, frequency: "Daily max 3x", active: true },
  { id: 6, action: "Complete daily login streak (7 days)", xpPoints: 75, rewardPoints: 8, frequency: "Weekly", active: true },
  { id: 7, action: "Refer a new champion", xpPoints: 150, rewardPoints: 15, frequency: "Per referral", active: true },
  { id: 8, action: "Achieve top 10 leaderboard", xpPoints: 250, rewardPoints: 25, frequency: "Monthly", active: false },
  { id: 9, action: "Complete product catalog review", xpPoints: 25, rewardPoints: 3, frequency: "Per product", active: true },
  { id: 10, action: "Watch urgent video", xpPoints: 10, rewardPoints: 1, frequency: "Per video", active: true },
];

// ---------- Product Catalog ----------
export type Product = {
  id: number;
  name: string;
  category: string;
  priceRange: string;
  firmness: string;
  tier: "Premium" | "Mid-Range" | "Value";
  status: "Active" | "Draft" | "Discontinued";
  description: string;
  sellingPitch: string;
  features: string[];
  benefits: string[];
  tags: string[];
  images: string[];
};

export const products: Product[] = [
  { id: 1, name: "Sleepwell Ortho Pro", category: "Orthopedic", priceRange: "₹25,000 - ₹45,000", firmness: "Firm", tier: "Premium", status: "Active", description: "Premium orthopedic mattress with advanced support technology.", sellingPitch: "Doctor-recommended orthopedic support for a healthier spine.", features: ["5-zone support", "High-density foam", "Anti-microbial cover", "10-year warranty"], benefits: ["Reduces back pain", "Improves sleep posture", "Long-lasting comfort"], tags: ["ortho", "premium", "back-pain"], images: ["/images/products/ortho-pro.png"] },
  { id: 2, name: "DreamLite Supreme", category: "Memory Foam", priceRange: "₹18,000 - ₹35,000", firmness: "Medium", tier: "Premium", status: "Active", description: "Luxurious memory foam mattress with cooling technology.", sellingPitch: "Experience cloud-like comfort with cooling gel technology.", features: ["Cooling gel layer", "Memory foam core", "Breathable cover", "8-year warranty"], benefits: ["Regulates temperature", "Pressure relief", "Motion isolation"], tags: ["memory-foam", "cooling", "premium"], images: ["/images/products/dreamlite.png"] },
  { id: 3, name: "Sleepwell Spine Guard", category: "Orthopedic", priceRange: "₹15,000 - ₹28,000", firmness: "Firm", tier: "Mid-Range", status: "Active", description: "Mid-range orthopedic support for everyday comfort.", sellingPitch: "Spine protection that fits your budget.", features: ["3-zone support", "Rebonded foam", "Cotton cover", "7-year warranty"], benefits: ["Spinal alignment", "Budget-friendly", "Durable build"], tags: ["ortho", "mid-range", "spine"], images: ["/images/products/spine-guard.png"] },
  { id: 4, name: "Latex Plus Natural", category: "Latex", priceRange: "₹30,000 - ₹55,000", firmness: "Medium-Firm", tier: "Premium", status: "Active", description: "100% natural latex mattress for eco-conscious buyers.", sellingPitch: "Nature's best for your best sleep.", features: ["Natural latex", "Organic cotton cover", "No chemical treatment", "12-year warranty"], benefits: ["Eco-friendly", "Hypoallergenic", "Naturally cooling"], tags: ["latex", "natural", "eco"], images: ["/images/products/latex-plus.png"] },
  { id: 5, name: "Spring Comfort Plus", category: "Spring", priceRange: "₹12,000 - ₹22,000", firmness: "Medium-Soft", tier: "Mid-Range", status: "Active", description: "Pocket spring mattress with pillow top comfort.", sellingPitch: "Bouncy comfort meets modern design.", features: ["Pocket springs", "Pillow top", "Euro top design", "5-year warranty"], benefits: ["Excellent bounce", "Temperature neutral", "Great for couples"], tags: ["spring", "bouncy", "couples"], images: ["/images/products/spring-comfort.png"] },
  { id: 6, name: "Sleepwell Dignity", category: "Foam", priceRange: "₹8,000 - ₹15,000", firmness: "Medium", tier: "Value", status: "Active", description: "Affordable quality mattress for everyday use.", sellingPitch: "Quality sleep doesn't have to cost a fortune.", features: ["PU foam core", "Quilted cover", "Lightweight design", "3-year warranty"], benefits: ["Affordable", "Easy to maintain", "Good for guest rooms"], tags: ["budget", "foam", "value"], images: ["/images/products/dignity.png"] },
  { id: 7, name: "Sleepwell Regal", category: "Pocket Spring", priceRange: "₹20,000 - ₹38,000", firmness: "Medium", tier: "Premium", status: "Draft", description: "Ultra-premium pocket spring with zoning technology.", sellingPitch: "Luxury redefined with intelligent zoning.", features: ["7-zone pocket springs", "Memory foam layer", "Cashmere blend cover", "10-year warranty"], benefits: ["Targeted support", "Zero motion transfer", "Hotel-quality comfort"], tags: ["luxury", "pocket-spring", "premium"], images: ["/images/products/regal.png"] },
  { id: 8, name: "Sleepwell Navbharat", category: "Coir", priceRange: "₹5,000 - ₹12,000", firmness: "Firm", tier: "Value", status: "Discontinued", description: "Traditional coir mattress for basic support.", sellingPitch: "Time-tested comfort at the best value.", features: ["Coir core", "Cotton felt layer", "Basic cover", "2-year warranty"], benefits: ["Very affordable", "Natural materials", "Firm support"], tags: ["coir", "budget", "traditional"], images: ["/images/products/navbharat.png"] },
]

export const productCategories = [
  "All", "Orthopedic", "Memory Foam", "Latex", "Spring", "Pocket Spring", "Foam", "Coir"
];

// ---------- Reel Management ----------
export type Reel = {
  id: number;
  title: string;
  category: string;
  language: string;
  tags: string[];
  scheduledDate: string;
  status: "Draft" | "Pending" | "Approved" | "Published" | "Archived";
  views: number;
  thumbnail: string;
};

export const reels: Reel[] = [
  { id: 1, title: "Ortho Pro Feature Walkthrough", category: "Product Demo", language: "Hindi", tags: ["ortho", "demo"], scheduledDate: "2026-06-01", status: "Published", views: 2450, thumbnail: "" },
  { id: 2, title: "5 Reasons to Choose Latex", category: "Product Knowledge", language: "English", tags: ["latex", "tips"], scheduledDate: "2026-06-03", status: "Published", views: 1820, thumbnail: "" },
  { id: 3, title: "Customer Success Story - Mumbai", category: "Testimonial", language: "Hindi", tags: ["testimonial", "mumbai"], scheduledDate: "2026-06-05", status: "Approved", views: 0, thumbnail: "" },
  { id: 4, title: "Spring vs Foam Comparison", category: "Product Knowledge", language: "English", tags: ["comparison", "spring", "foam"], scheduledDate: "2026-06-08", status: "Pending", views: 0, thumbnail: "" },
  { id: 5, title: "Summer Sale Highlights", category: "Promotion", language: "Hindi", tags: ["sale", "summer"], scheduledDate: "2026-06-10", status: "Draft", views: 0, thumbnail: "" },
  { id: 6, title: "Mattress Care Tips", category: "Tips & Care", language: "English", tags: ["care", "maintenance"], scheduledDate: "2026-06-12", status: "Pending", views: 0, thumbnail: "" },
  { id: 7, title: "DreamLite Unboxing Experience", category: "Product Demo", language: "Hindi", tags: ["unboxing", "dreamlite"], scheduledDate: "2026-05-28", status: "Published", views: 3100, thumbnail: "" },
  { id: 8, title: "Sleep Science Explained", category: "Education", language: "English", tags: ["science", "sleep"], scheduledDate: "2026-05-20", status: "Archived", views: 890, thumbnail: "" },
  { id: 9, title: "Regional Sale Pitch - South", category: "Sales Training", language: "Tamil", tags: ["sales", "south"], scheduledDate: "2026-06-15", status: "Draft", views: 0, thumbnail: "" },
  { id: 10, title: "Spine Guard Quick Demo", category: "Product Demo", language: "Hindi", tags: ["demo", "spine"], scheduledDate: "2026-06-07", status: "Approved", views: 0, thumbnail: "" },
];

export const reelCategories = ["All", "Product Demo", "Product Knowledge", "Testimonial", "Promotion", "Tips & Care", "Education", "Sales Training"];

// ---------- UGC Moderation ----------
export type UGCSubmission = {
  id: number;
  championName: string;
  region: string;
  submissionDate: string;
  status: "Pending" | "Approved" | "Rejected" | "Under Review";
  videoTitle: string;
  avatar: string;
  language: string;
  tags: string[];
  videoUrl: string;
  reviewParams?: {
    brandCompliance: number;
    productAccuracy: number;
    videoQuality: number;
    languageAppropriateness: number;
    competitiveClaims: number;
    legalCompliance: number;
  };
  rejectReason?: string;
};

export const ugcLanguages = [
  "Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi",
];

export const ugcTagOptions = [
  "product-demo", "testimonial", "tutorial", "tips", "unboxing", "comparison",
  "sales-pitch", "customer-review", "feature-showcase", "behind-the-scenes",
  "ortho", "memory-foam", "latex", "spring", "foam", "coir", "eco", "premium",
];

export const ugcSubmissions: UGCSubmission[] = [
  { id: 1, championName: "Priya Sharma", region: "North", submissionDate: "2026-06-02", status: "Pending", videoTitle: "My Sleepwell Experience", avatar: "PS", language: "Hindi", tags: ["testimonial", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" },
  { id: 2, championName: "Rahul Verma", region: "West", submissionDate: "2026-06-02", status: "Pending", videoTitle: "Ortho Pro Customer Review", avatar: "RV", language: "English", tags: ["customer-review", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" },
  { id: 3, championName: "Sneha Reddy", region: "South", submissionDate: "2026-06-01", status: "Under Review", videoTitle: "Latex Plus Feature Showcase", avatar: "SR", language: "Telugu", tags: ["feature-showcase", "latex"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" },
  { id: 4, championName: "Vikram Singh", region: "North", submissionDate: "2026-06-01", status: "Pending", videoTitle: "Mattress Buying Guide", avatar: "VS", language: "Hindi", tags: ["tutorial", "tips"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" },
  { id: 5, championName: "Anita Desai", region: "West", submissionDate: "2026-05-31", status: "Pending", videoTitle: "DreamLite Sleep Test", avatar: "AD", language: "Marathi", tags: ["product-demo", "memory-foam"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" },
  { id: 6, championName: "Arjun Kumar", region: "East", submissionDate: "2026-05-30", status: "Approved", videoTitle: "Spring Comfort Review", avatar: "AK", language: "Bengali", tags: ["customer-review", "spring"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 9, productAccuracy: 8, videoQuality: 7, languageAppropriateness: 9, competitiveClaims: 10, legalCompliance: 9 } },
  { id: 7, championName: "Meera Patel", region: "West", submissionDate: "2026-05-29", status: "Rejected", videoTitle: "Why I Switched Brands", avatar: "MP", language: "Gujarati", tags: ["comparison", "premium"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 3, productAccuracy: 5, videoQuality: 6, languageAppropriateness: 8, competitiveClaims: 2, legalCompliance: 4 }, rejectReason: "Contains competitive claims and brand comparison that violates policy." },
  { id: 8, championName: "Deepak Joshi", region: "North", submissionDate: "2026-05-28", status: "Approved", videoTitle: "Spine Guard Demo", avatar: "DJ", language: "Hindi", tags: ["product-demo", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 10, productAccuracy: 9, videoQuality: 8, languageAppropriateness: 9, competitiveClaims: 10, legalCompliance: 10 } },
];

// ---------- Analytics ----------
export const moduleCompletionRates = [
  { module: "Mattress 101", rate: 82 },
  { module: "Ortho Deep Dive", rate: 68 },
  { module: "Sleep Science", rate: 74 },
  { module: "Customer Handling", rate: 91 },
  { module: "Warranty Process", rate: 56 },
  { module: "Latex Tech", rate: 63 },
];

export const quizPassRates = [
  { assessment: "Mattress 101", passRate: 78 },
  { assessment: "Ortho Pro", passRate: 65 },
  { assessment: "Sleep Science", passRate: 82 },
  { assessment: "Customer Scenario", passRate: 71 },
  { assessment: "Warranty Quiz", passRate: 88 },
];

export const timeSpentPerModule = [
  { module: "Mattress 101", avgMinutes: 25 },
  { module: "Ortho Deep Dive", avgMinutes: 45 },
  { module: "Sleep Science", avgMinutes: 30 },
  { module: "Customer Handling", avgMinutes: 35 },
  { module: "Warranty Process", avgMinutes: 20 },
  { module: "Latex Tech", avgMinutes: 28 },
];

export const topPerformingReels = [
  { title: "DreamLite Unboxing", views: 3100, likes: 420, shares: 85 },
  { title: "Ortho Pro Walkthrough", views: 2450, likes: 340, shares: 62 },
  { title: "5 Reasons Latex", views: 1820, likes: 280, shares: 48 },
  { title: "Sleep Science Explained", views: 890, likes: 150, shares: 30 },
  { title: "Spring vs Foam", views: 0, likes: 0, shares: 0 },
];

export const productViewCounts = [
  { product: "Ortho Pro", views: 4520 },
  { product: "DreamLite", views: 3890 },
  { product: "Spine Guard", views: 2650 },
  { product: "Latex Plus", views: 2100 },
  { product: "Spring Comfort", views: 1780 },
  { product: "Dignity", views: 1240 },
];

export const searchTrends = [
  { term: "orthopedic", count: 580 },
  { term: "memory foam", count: 420 },
  { term: "latex", count: 350 },
  { term: "budget mattress", count: 290 },
  { term: "back pain", count: 260 },
  { term: "cooling", count: 210 },
];

export const xpDistribution = [
  { range: "0-200", champions: 450 },
  { range: "201-500", champions: 620 },
  { range: "501-1000", champions: 780 },
  { range: "1001-2000", champions: 590 },
  { range: "2001+", champions: 407 },
];

export const regionalPerformance = [
  { region: "North", activeChampions: 820, avgXP: 1320, completionRate: 76 },
  { region: "South", activeChampions: 750, avgXP: 1280, completionRate: 72 },
  { region: "West", activeChampions: 680, avgXP: 1190, completionRate: 71 },
  { region: "East", activeChampions: 597, avgXP: 1150, completionRate: 68 },
];

export const leaderboardSnapshot = [
  { rank: 1, name: "Priya Sharma", xp: 4850, region: "North", badges: 12 },
  { rank: 2, name: "Vikram Singh", xp: 4620, region: "North", badges: 11 },
  { rank: 3, name: "Anita Desai", xp: 4410, region: "West", badges: 10 },
  { rank: 4, name: "Sneha Reddy", xp: 4280, region: "South", badges: 9 },
  { rank: 5, name: "Rahul Verma", xp: 4150, region: "West", badges: 9 },
];

// ---------- Settings ----------
export type Role = {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
};

export const roles: Role[] = [
  { id: 1, name: "Super Admin", description: "Full access to all modules and settings", permissions: ["Dashboard", "Home Management", "Learning", "Assessments", "Products", "Reels", "UGC", "Analytics", "Settings"], userCount: 2 },
  { id: 2, name: "Content Admin", description: "Manage learning content and reels", permissions: ["Dashboard", "Learning", "Assessments", "Reels", "UGC"], userCount: 5 },
  { id: 3, name: "Product Admin", description: "Manage product catalog and related content", permissions: ["Dashboard", "Products", "Reels"], userCount: 4 },
  { id: 4, name: "Review Admin", description: "Review and moderate UGC content", permissions: ["Dashboard", "UGC", "Reels"], userCount: 8 },
  { id: 5, name: "Analytics Admin", description: "View analytics and generate reports", permissions: ["Dashboard", "Analytics"], userCount: 6 },
];

export const governanceRules = [
  { id: 1, rule: "All UGC content must be reviewed before publishing", category: "Content", active: true },
  { id: 2, rule: "Product claims must be verified by Product Admin", category: "Compliance", active: true },
  { id: 3, rule: "Learning modules require Content Admin approval for publish", category: "Content", active: true },
  { id: 4, rule: "Champion data retention: 2 years after deactivation", category: "Data Privacy", active: true },
  { id: 5, rule: "Reels with competitor mentions must be flagged", category: "Compliance", active: true },
  { id: 6, rule: "XP adjustments require Super Admin approval", category: "Rewards", active: true },
  { id: 7, rule: "Price-sensitive content needs quarterly review", category: "Compliance", active: true },
  { id: 8, rule: "Regional content must match language guidelines", category: "Content", active: true },
];

export type AuditLogEntry = {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  details: string;
};

export const auditLog: AuditLogEntry[] = [
  { id: 1, timestamp: "2026-06-02 14:32:10", user: "Admin Ravi", action: "Published", target: "Module: Mattress 101", details: "Status changed from Review to Published" },
  { id: 2, timestamp: "2026-06-02 13:45:22", user: "Admin Priya", action: "Approved", target: "UGC: Ortho Pro Review", details: "All review parameters passed" },
  { id: 3, timestamp: "2026-06-02 12:15:08", user: "Admin Amit", action: "Created", target: "Reel: Summer Sale Highlights", details: "New reel added as Draft" },
  { id: 4, timestamp: "2026-06-02 11:30:45", user: "Admin Ravi", action: "Rejected", target: "UGC: Why I Switched", details: "Competitive claims violation" },
  { id: 5, timestamp: "2026-06-01 17:22:33", user: "Admin Neha", action: "Updated", target: "XP Rule: UGC Approval", details: "XP changed from 150 to 200" },
  { id: 6, timestamp: "2026-06-01 16:10:19", user: "Admin Priya", action: "Archived", target: "Module: Seasonal Campaign", details: "End of season - moved to archive" },
  { id: 7, timestamp: "2026-06-01 14:55:42", user: "Admin Amit", action: "Added", target: "Product: Sleepwell Regal", details: "New product added as Draft" },
  { id: 8, timestamp: "2026-06-01 13:20:11", user: "Admin Neha", action: "Updated", target: "Assessment: Sales Pitch Eval", details: "Added 2 new questions" },
  { id: 9, timestamp: "2026-05-31 18:45:00", user: "Admin Ravi", action: "Published", target: "Urgent Video: Recall Notice", details: "Set as Critical priority, pinned" },
  { id: 10, timestamp: "2026-05-31 15:30:28", user: "Admin Priya", action: "Role Change", target: "User: Amit K → Content Admin", details: "Role upgraded from Analytics Admin" },
];
