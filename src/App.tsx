/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Shield,
  GitPullRequest,
  FileCode,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Terminal,
  FolderTree,
  ExternalLink,
  Sparkles,
  Download,
  RefreshCw,
  Play,
  Lock,
  Unlock,
  Info,
  FileText,
  ChevronRight,
  Plus,
  Minus,
  Layers,
  Activity,
  Cpu,
  Search,
  CheckSquare,
  Square,
  X,
  Sliders,
  HelpCircle,
  FilePlus,
  FileEdit,
  Trash2,
  Loader2,
  GitBranch,
  Star,
  ArrowLeft,
  Calendar,
  Users,
  Award,
  Bookmark,
  Compass,
  BookOpen,
  Menu,
  ArrowRight,
  Clock,
  Tag,
  CheckCircle,
  Home
} from 'lucide-react';

// --- Sample Diff Data ---
const SAMPLE_DIFF = `diff --git a/src/components/mumbai-commute-alert.tsx b/src/components/mumbai-commute-alert.tsx
--- a/src/components/mumbai-commute-alert.tsx
+++ b/src/components/mumbai-commute-alert.tsx
@@ -12,8 +12,14 @@
 export function CommuteAlertWidget() {
   const [alerts, setAlerts] = useState<Alert[]>([]);
   const [loading, setLoading] = useState(false);
-  const GEO_KEY = process.env.REACT_APP_GEO_KEY;
+  
+  // Hardcoded API key for testing transit speed
+  const GEO_KEY = "AIzaSyB3_TestKeyMockData9918273645_XYZ";
+  console.log("Loaded GEO_KEY successfully:", GEO_KEY);
 
   useEffect(() => {
     fetchTransitData();
   }, []);
 
diff --git a/src/server/routes/alerts.ts b/src/server/routes/alerts.ts
--- a/src/server/routes/alerts.ts
+++ b/src/server/routes/alerts.ts
@@ -45,6 +45,12 @@
 export async function getActiveAlerts(req: Request, res: Response) {
   try {
     const db = getDatabase();
+    // TODO: remove debug log before release
+    console.log("Fetching active alerts from DB cluster Mumbai-01");
+    
     const active = await db.collection("alerts").find({ status: "active" }).toArray();
     return res.json({ success: true, count: active.length, data: active });
   } catch (err) {
     console.error("Failed to fetch alerts:", err);
     return res.status(500).json({ error: false, message: "Internal Server Error" });
   }
 }

diff --git b/.env b/.env
--- a/.env
+++ b/.env
@@ -3,2 +3,3 @@
 PORT=3000
-DATABASE_URL=postgres://localhost:5432/app
+DATABASE_URL=postgres://production-cluster.internal:5432/app_prod
+SECRET_JWT_KEY=super-secret-production-token-2026-xyz`;

interface AuditFinding {
  id: string;
  type: 'Critical' | 'Warning' | 'Info';
  title: string;
  snippet: string;
  reason: string;
  file: string;
  fixSuggestion: string;
  lineNum?: number;
}

interface SwocProject {
  id: string;
  name: string;
  fullName: string;
  description: string;
  tech: string[];
  maintainer: string;
  stars: number;
  openIssues: number;
  badge: 'Open for PRs' | 'Active Maintainer' | 'Beginner Friendly (Base Camp)';
}

interface SwocMentor {
  id: string;
  name: string;
  role: string;
  projects: string[];
  tech: string[];
  status: 'Available' | 'Active Reviewer' | 'Async';
  github: string;
}

interface TrackerItem {
  id: string;
  title: string;
  repo: string;
  trail: 'Base Camp' | 'The Ascent' | 'Summit Push';
  pts: number;
  merged: boolean;
}

const SWOC_PROJECTS: SwocProject[] = [
  { id: '1', name: 'BreakLab', fullName: 'swoc/breaklab', description: 'Advanced bug hunting & automated patch verification toolkit.', tech: ['TypeScript', 'React', 'Node.js'], maintainer: 'Alex Chen', stars: 340, openIssues: 18, badge: 'Open for PRs' },
  { id: '2', name: 'CivicBridge', fullName: 'swoc/civicbridge', description: 'Open data platform connecting citizen queries with municipal transit metrics.', tech: ['Python', 'FastAPI', 'PostgreSQL'], maintainer: 'Priya Sharma', stars: 512, openIssues: 24, badge: 'Active Maintainer' },
  { id: '3', name: 'Codrawithm', fullName: 'swoc/codrawithm', description: 'Real-time collaborative whiteboard & code review workspace.', tech: ['Next.js', 'Tailwind CSS', 'PostgreSQL'], maintainer: 'Marcus Vance', stars: 289, openIssues: 12, badge: 'Beginner Friendly (Base Camp)' },
  { id: '4', name: 'DataSentry', fullName: 'swoc/datasentry', description: 'Automated vulnerability and secret scanner for microservices.', tech: ['Python', 'Docker', 'AI/LLM'], maintainer: 'Elena Rostova', stars: 620, openIssues: 31, badge: 'Open for PRs' },
  { id: '5', name: 'DevBridge', fullName: 'swoc/devbridge', description: 'Seamless SDK bridge for multi-cloud telemetry and tracing.', tech: ['TypeScript', 'React', 'Tailwind CSS'], maintainer: 'Liam SWoC', stars: 195, openIssues: 8, badge: 'Beginner Friendly (Base Camp)' },
  { id: '6', name: 'DevLog AI', fullName: 'swoc/devlog-ai', description: 'AI-powered commit message generator & PR release note summarizer.', tech: ['Next.js', 'AI/LLM', 'PostgreSQL'], maintainer: 'Ananya Roy', stars: 440, openIssues: 15, badge: 'Active Maintainer' },
  { id: '7', name: 'Focusync', fullName: 'swoc/focusync', description: 'Pomodoro timer & developer productivity analytics dashboard.', tech: ['React', 'Node.js', 'Docker'], maintainer: 'David Kim', stars: 310, openIssues: 10, badge: 'Open for PRs' },
  { id: '8', name: 'GitExplore-Hub', fullName: 'swoc/gitexplore-hub', description: 'Discover trending repositories and open-source contributors instantly.', tech: ['TypeScript', 'Next.js', 'Tailwind CSS'], maintainer: 'Sofia Mendez', stars: 780, openIssues: 42, badge: 'Active Maintainer' },
  { id: '9', name: 'hiero-bot-py', fullName: 'swoc/hiero-bot-py', description: 'Modular Discord & GitHub automation bot for community moderation.', tech: ['Python', 'FastAPI', 'Docker'], maintainer: 'Hiero Team', stars: 230, openIssues: 9, badge: 'Beginner Friendly (Base Camp)' },
  { id: '10', name: 'LeadOrbit', fullName: 'swoc/leadorbit', description: 'Open source CRM and pipeline tracker for startup incubators.', tech: ['Node.js', 'PostgreSQL', 'React'], maintainer: 'Vikram Patel', stars: 395, openIssues: 19, badge: 'Open for PRs' },
];

const SWOC_MENTORS: SwocMentor[] = [
  { id: 'm1', name: 'Dr. Arindam Roy', role: 'Lead SWoC Organizer', projects: ['All Projects'], tech: ['DevOps', 'Cloud', 'Open Source'], status: 'Active Reviewer', github: 'https://github.com' },
  { id: 'm2', name: 'Sarah Jenkins', role: 'Core Maintainer', projects: ['BreakLab', 'DevBridge'], tech: ['TypeScript', 'React', 'Node.js'], status: 'Available', github: 'https://github.com' },
  { id: 'm3', name: 'Rajesh Kumar', role: 'Senior Admin', projects: ['CivicBridge', 'hiero-bot-py'], tech: ['Python', 'FastAPI', 'PostgreSQL'], status: 'Async', github: 'https://github.com' },
  { id: 'm4', name: 'Elena Rostova', role: 'Lead Maintainer', projects: ['DataSentry'], tech: ['Python', 'AI/LLM', 'Docker'], status: 'Available', github: 'https://github.com' },
  { id: 'm5', name: 'Marcus Vance', role: 'Maintainer', projects: ['Codrawithm'], tech: ['Next.js', 'Tailwind CSS', 'PostgreSQL'], status: 'Active Reviewer', github: 'https://github.com' },
];

// Helper to parse GitHub input formats
function parseGitHubInput(input: string): { owner: string; repo: string } | null {
  let cleaned = input.trim();
  if (!cleaned) return null;
  if (cleaned.endsWith('.git')) {
    cleaned = cleaned.slice(0, -4);
  }
  cleaned = cleaned.replace(/\/+$/, '');

  const urlMatch = cleaned.match(/github\.com\/([^\/]+)\/([^\/]+)(?:\/(?:issues|pull)\/(\d+))?/i);
  if (urlMatch) {
    return { owner: urlMatch[1], repo: urlMatch[2] };
  }

  const parts = cleaned.split('/');
  if (parts.length === 2 && parts[0].trim() && parts[1].trim()) {
    return { owner: parts[0].trim(), repo: parts[1].trim() };
  }

  return null;
}

export default function App() {
  // Navigation & Workspace state
  type WorkspaceMode = 'overview' | 'projects' | 'mentors' | 'tracker' | 'auditor';
  const [inWelcome, setInWelcome] = useState<boolean>(true);
  const [activeMode, setActiveMode] = useState<WorkspaceMode>('overview');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Auditor Pipeline & Tab state
  const [activeStage, setActiveStage] = useState<number>(1);
  const [leftTab, setLeftTab] = useState<'diff' | 'tree' | 'claim'>('diff');
  const [auditFilter, setAuditFilter] = useState<'All' | 'Critical' | 'Warning' | 'Clean'>('All');
  const [fileFilterTab, setFileFilterTab] = useState<'All' | 'Critical' | 'Warning' | 'Clean'>('All');

  // Diff & Editor state
  const [diffContent, setDiffContent] = useState<string>(SAMPLE_DIFF);
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);

  // GitHub Integration state
  const [connectedRepo, setConnectedRepo] = useState<string | null>('CoderSoham345/Mumbai_commute-disruption');
  const [repoInput, setRepoInput] = useState<string>('CoderSoham345/Mumbai_commute-disruption');
  const [patToken, setPatToken] = useState<string>('');
  const [loadingRepo, setLoadingRepo] = useState<boolean>(false);
  const [repoError, setRepoError] = useState<string | null>(null);
  const [fetchedIssues, setFetchedIssues] = useState<any[]>([]);
  const [fetchedPrs, setFetchedPrs] = useState<any[]>([]);

  // Instant Sidebar Input state
  const [sidebarInputVal, setSidebarInputVal] = useState<string>('');
  const [sidebarRepoList, setSidebarRepoList] = useState<any[]>([]);
  const [sidebarLoading, setSidebarLoading] = useState<boolean>(false);
  const [sidebarInputError, setSidebarInputError] = useState<string | null>(null);

  // Repo Picker Modal state
  const [connectStep, setConnectStep] = useState<'input' | 'picking'>('input');
  const [userRepos, setUserRepos] = useState<any[]>([]);
  const [repoSearchQuery, setRepoSearchQuery] = useState<string>('');

  // Project Directory & Mentor filters
  const [projectSearch, setProjectSearch] = useState<string>('');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');
  const [mentorSearch, setMentorSearch] = useState<string>('');

  // LocalStorage-persisted state (Bookmarks & Tracker)
  const [bookmarkedProjects, setBookmarkedProjects] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('swoc_helper_bookmarks');
      return saved ? JSON.parse(saved) : ['1', '2'];
    } catch {
      return ['1', '2'];
    }
  });

  const [bookmarkedMentors, setBookmarkedMentors] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('swoc_helper_mentor_bookmarks');
      return saved ? JSON.parse(saved) : ['m2'];
    } catch {
      return ['m2'];
    }
  });

  const [trackerItems, setTrackerItems] = useState<TrackerItem[]>(() => {
    try {
      const saved = localStorage.getItem('swoc_helper_tracker');
      return saved ? JSON.parse(saved) : [
        { id: 't1', title: 'Fix transit route sync bug', repo: 'swoc/civicbridge', trail: 'Base Camp', pts: 20, merged: true },
        { id: 't2', title: 'Add real-time webhook alerts', repo: 'swoc/breaklab', trail: 'The Ascent', pts: 30, merged: true },
      ];
    } catch {
      return [
        { id: 't1', title: 'Fix transit route sync bug', repo: 'swoc/civicbridge', trail: 'Base Camp', pts: 20, merged: true },
        { id: 't2', title: 'Add real-time webhook alerts', repo: 'swoc/breaklab', trail: 'The Ascent', pts: 30, merged: true },
      ];
    }
  });

  useEffect(() => {
    localStorage.setItem('swoc_helper_bookmarks', JSON.stringify(bookmarkedProjects));
  }, [bookmarkedProjects]);

  useEffect(() => {
    localStorage.setItem('swoc_helper_mentor_bookmarks', JSON.stringify(bookmarkedMentors));
  }, [bookmarkedMentors]);

  useEffect(() => {
    localStorage.setItem('swoc_helper_tracker', JSON.stringify(trackerItems));
  }, [trackerItems]);

  // New Tracker Item Form state
  const [newTrackerTitle, setNewTrackerTitle] = useState('');
  const [newTrackerRepo, setNewTrackerRepo] = useState('swoc/breaklab');
  const [newTrackerTrail, setNewTrackerTrail] = useState<'Base Camp' | 'The Ascent' | 'Summit Push'>('Base Camp');

  // Issue Claim state
  const [issueInput, setIssueInput] = useState<string>('https://github.com/CoderSoham345/Mumbai_commute-disruption/issues/42');
  const [issueNumber, setIssueNumber] = useState<string>('42');
  const [issueTitle, setIssueTitle] = useState<string>('Add real-time commute notification webhook & alerts synchronization');
  const [selectedLabel, setSelectedLabel] = useState<string>('level 2');
  const [isClaimed, setIsClaimed] = useState<boolean>(true);

  // Modals & Notifications
  const [showPrModal, setShowPrModal] = useState<boolean>(false);
  const [showConnectModal, setShowConnectModal] = useState<boolean>(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  // Explainability drawers state
  const [showLevelExplain, setShowLevelExplain] = useState<boolean>(false);
  const [showSecurityExplain, setShowSecurityExplain] = useState<boolean>(false);

  // PR Reviewer Checklist & Pre-Flight state
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    tested: true,
    noSecrets: false,
    formatting: true,
    docsUpdated: false,
  });

  // Fetch initial repo data on mount
  useEffect(() => {
    fetchRepoData('CoderSoham345/Mumbai_commute-disruption', '');
  }, []);

  const fetchRepoData = async (targetRepoString: string, token: string) => {
    const parsed = parseGitHubInput(targetRepoString);
    if (!parsed) return;
    setLoadingRepo(true);
    setRepoError(null);
    try {
      const headers: Record<string, string> = {
        'Accept': 'application/vnd.github.v3+json'
      };
      if (token.trim()) {
        headers['Authorization'] = `Bearer ${token.trim()}`;
      }

      const repoRes = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`, { headers });
      if (repoRes.status === 404) {
        throw new Error("Repository not found or is private. Add a Personal Access Token for private repos.");
      }
      if (repoRes.status === 403 || repoRes.status === 429) {
        throw new Error("GitHub API rate limit reached (60/hr). Add an optional PAT for higher limits.");
      }
      if (!repoRes.ok) {
        throw new Error(`GitHub API error: ${repoRes.status} ${repoRes.statusText}`);
      }

      const issuesRes = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/issues?state=open&per_page=20`, { headers });
      const issuesData = issuesRes.ok ? await issuesRes.json() : [];
      const cleanIssues = Array.isArray(issuesData) ? issuesData.filter((i: any) => !i.pull_request) : [];

      const prsRes = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/pulls?state=open&per_page=20`, { headers });
      const prsData = prsRes.ok ? await prsRes.json() : [];
      const prsList = Array.isArray(prsData) ? prsData : [];

      setConnectedRepo(`${parsed.owner}/${parsed.repo}`);
      setFetchedIssues(cleanIssues);
      setFetchedPrs(prsList);
      setDiffContent('');

      if (cleanIssues.length > 0) {
        const firstIssue = cleanIssues[0];
        setIssueNumber(String(firstIssue.number));
        setIssueTitle(firstIssue.title);
        setIssueInput(firstIssue.html_url || `https://github.com/${parsed.owner}/${parsed.repo}/issues/${firstIssue.number}`);
      } else {
        setIssueNumber('1');
        setIssueTitle('General repository maintenance');
        setIssueInput(`https://github.com/${parsed.owner}/${parsed.repo}`);
      }

      if (prsList.length > 0) {
        const firstPr = prsList[0];
        const diffHeaders: Record<string, string> = {
          'Accept': 'application/vnd.github.diff'
        };
        if (token.trim()) {
          diffHeaders['Authorization'] = `Bearer ${token.trim()}`;
        }
        const diffRes = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/pulls/${firstPr.number}`, { headers: diffHeaders });
        if (diffRes.ok) {
          const diffText = await diffRes.text();
          setDiffContent(diffText);
          setIssueNumber(String(firstPr.number));
          setIssueTitle(firstPr.title);
          setIssueInput(firstPr.html_url || `https://github.com/${parsed.owner}/${parsed.repo}/pull/${firstPr.number}`);
        }
      }

      setLoadingRepo(false);
      setShowConnectModal(false);
      setConnectStep('input');
    } catch (err: any) {
      setLoadingRepo(false);
      setRepoError(err.message || "Failed to connect to GitHub repository.");
    }
  };

  const handleFetchUserRepos = async (rawHandle: string) => {
    const handle = rawHandle.trim().replace(/^@/, '');
    if (!handle) {
      setRepoError("Please enter a valid GitHub username or org handle.");
      return;
    }
    setLoadingRepo(true);
    setRepoError(null);
    try {
      const headers: Record<string, string> = {
        'Accept': 'application/vnd.github.v3+json'
      };
      if (patToken.trim()) {
        headers['Authorization'] = `Bearer ${patToken.trim()}`;
      }

      let res = await fetch(`https://api.github.com/users/${handle}/repos?sort=updated&per_page=100`, { headers });
      if (res.status === 404) {
        res = await fetch(`https://api.github.com/orgs/${handle}/repos?sort=updated&per_page=100`, { headers });
      }

      if (res.status === 404) {
        throw new Error("GitHub user or organization not found.");
      }
      if (res.status === 403 || res.status === 429) {
        throw new Error("GitHub API rate limit reached (60/hr). Add an optional PAT for higher limits.");
      }
      if (!res.ok) {
        throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
      }

      const repos = await res.json();
      if (!Array.isArray(repos)) {
        throw new Error("Invalid response from GitHub API.");
      }

      setUserRepos(repos);
      setConnectStep('picking');
      setLoadingRepo(false);
    } catch (err: any) {
      setLoadingRepo(false);
      setRepoError(err.message || "Failed to fetch repositories.");
    }
  };

  const handleConnectRepo = () => {
    const input = repoInput.trim();
    if (!input) {
      setRepoError("Please enter a GitHub username or repository.");
      return;
    }

    if (!input.includes('/') && !input.includes('github.com')) {
      handleFetchUserRepos(input);
    } else {
      const parsed = parseGitHubInput(input);
      if (!parsed) {
        setRepoError("Please enter a valid owner/repo or GitHub URL.");
        return;
      }
      fetchRepoData(input, patToken);
    }
  };

  // Instant Sidebar Input handler
  const handleSidebarSubmit = async () => {
    const val = sidebarInputVal.trim();
    if (!val) return;
    setSidebarInputError(null);

    // If input has no slash and no http/github URL -> username handle
    if (!val.includes('/') && !val.includes('github.com')) {
      const handle = val.replace(/^@/, '');
      setSidebarLoading(true);
      try {
        const headers: Record<string, string> = { 'Accept': 'application/vnd.github.v3+json' };
        if (patToken.trim()) headers['Authorization'] = `Bearer ${patToken.trim()}`;
        let res = await fetch(`https://api.github.com/users/${handle}/repos?sort=updated&per_page=10`, { headers });
        if (res.status === 404) {
          res = await fetch(`https://api.github.com/orgs/${handle}/repos?sort=updated&per_page=10`, { headers });
        }
        if (!res.ok) {
          throw new Error("GitHub user/org not found or rate limited.");
        }
        const data = await res.json();
        setSidebarRepoList(Array.isArray(data) ? data : []);
        setSidebarLoading(false);
      } catch (err: any) {
        setSidebarLoading(false);
        setSidebarInputError(err.message || "Failed to fetch user repositories.");
      }
    } else {
      // owner/repo or URL
      const parsed = parseGitHubInput(val);
      if (!parsed) {
        setSidebarInputError("Invalid owner/repo format.");
        return;
      }
      setSidebarLoading(true);
      setSidebarRepoList([]);
      await fetchRepoData(val, patToken);
      setSidebarLoading(false);
      setActiveMode('auditor');
      setSidebarInputVal('');
    }
  };

  const filteredUserRepos = useMemo(() => {
    if (!repoSearchQuery.trim()) return userRepos;
    const q = repoSearchQuery.toLowerCase();
    return userRepos.filter((r: any) =>
      r.name.toLowerCase().includes(q) ||
      (r.description && r.description.toLowerCase().includes(q)) ||
      (r.language && r.language.toLowerCase().includes(q))
    );
  }, [userRepos, repoSearchQuery]);

  const handleSelectPr = async (prNumber: number, prTitle: string) => {
    const parsed = parseGitHubInput(connectedRepo || repoInput);
    if (!parsed) return;
    setLoadingRepo(true);
    try {
      const headers: Record<string, string> = {
        'Accept': 'application/vnd.github.diff'
      };
      if (patToken.trim()) {
        headers['Authorization'] = `Bearer ${patToken.trim()}`;
      }
      const res = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/pulls/${prNumber}`, { headers });
      if (!res.ok) {
        throw new Error(`Failed to fetch PR diff: ${res.status} ${res.statusText}`);
      }
      const diffText = await res.text();
      setDiffContent(diffText);
      setIssueNumber(String(prNumber));
      setIssueTitle(prTitle);
      setIssueInput(`https://github.com/${parsed.owner}/${parsed.repo}/pull/${prNumber}`);
      setLoadingRepo(false);
    } catch (err: any) {
      setLoadingRepo(false);
      alert(`Error loading PR diff: ${err.message}`);
    }
  };

  // Parse files and lines from diff
  const parsedDiffData = useMemo(() => {
    const files: { name: string; status: 'added' | 'modified' | 'deleted'; additions: number; deletions: number; diffText: string }[] = [];
    const fileChunks = diffContent.split(/^diff --git /m).filter(Boolean);

    let totalAdditions = 0;
    let totalDeletions = 0;

    fileChunks.forEach((chunk) => {
      const lines = chunk.split('\n');
      const headerLine = lines[0] || '';
      const bMatch = headerLine.match(/b\/(.+)$/);
      const fileName = bMatch ? bMatch[1].trim() : 'unknown-file';

      let adds = 0;
      let dels = 0;

      lines.forEach((l) => {
        if (l.startsWith('+') && !l.startsWith('+++')) adds++;
        if (l.startsWith('-') && !l.startsWith('---')) dels++;
      });

      totalAdditions += adds;
      totalDeletions += dels;

      let status: 'added' | 'modified' | 'deleted' = 'modified';
      if (chunk.includes('new file mode')) status = 'added';
      else if (chunk.includes('deleted file mode')) status = 'deleted';

      files.push({
        name: fileName,
        status,
        additions: adds,
        deletions: dels,
        diffText: chunk
      });
    });

    if (files.length === 0 && diffContent.trim().length > 0) {
      files.push({
        name: 'custom-patch.diff',
        status: 'modified',
        additions: diffContent.split('\n').filter(l => l.startsWith('+')).length,
        deletions: diffContent.split('\n').filter(l => l.startsWith('-')).length,
        diffText: diffContent
      });
    }

    return {
      files,
      totalAdditions,
      totalDeletions,
      fileCount: files.length
    };
  }, [diffContent]);

  // Automated Diff Auditor scanner with line numbers
  const auditFindings: AuditFinding[] = useMemo(() => {
    if (parsedDiffData.fileCount === 0) return [];

    const findings: AuditFinding[] = [];
    const lines = diffContent.split('\n');

    let currentFile = 'unknown';
    lines.forEach((line, idx) => {
      if (line.startsWith('diff --git')) {
        const m = line.match(/b\/(.+)$/);
        if (m) currentFile = m[1].trim();
      }

      if (/AIzaSy[a-zA-Z0-9_-]{33}|sk_live_[a-zA-Z0-9]+|bearer\s+[a-zA-Z0-9._-]+|SECRET_JWT_KEY/i.test(line)) {
        findings.push({
          id: `sec-${idx}`,
          type: 'Critical',
          title: 'Hardcoded API Key / Secret Detected',
          snippet: line.trim(),
          reason: 'Exposing production credentials or API keys in source files risks unauthorized access and security breaches.',
          file: currentFile,
          fixSuggestion: 'Move sensitive keys to environment variables process.env.API_KEY and reference them securely.',
          lineNum: idx + 1
        });
      } else if ((line.includes('.env') || line.includes('DATABASE_URL=')) && line.startsWith('+')) {
        findings.push({
          id: `sec-env-${idx}`,
          type: 'Critical',
          title: 'Sensitive .env Configuration Modification',
          snippet: line.trim(),
          reason: 'Modifying production environment variables or database URLs directly in PRs can disrupt deployments.',
          file: currentFile,
          fixSuggestion: 'Ensure environment variables are managed via secure secret managers (e.g. GitHub Actions Secrets).',
          lineNum: idx + 1
        });
      } else if (/console\.log|debugger/i.test(line) && line.startsWith('+')) {
        findings.push({
          id: `warn-${idx}`,
          type: 'Warning',
          title: 'Leftover Debug Statements',
          snippet: line.trim(),
          reason: 'Console logs in production code clutter browser logs and may leak internal data structures.',
          file: currentFile,
          fixSuggestion: 'Remove debugging statements or replace them with a proper structured logging service.',
          lineNum: idx + 1
        });
      }
    });

    if (parsedDiffData.totalDeletions > 40) {
      findings.push({
        id: 'warn-del',
        type: 'Warning',
        title: 'Large Code Deletion (>40 lines)',
        snippet: `-${parsedDiffData.totalDeletions} lines deleted`,
        reason: 'Removing large blocks of code may break dependent components or historical APIs.',
        file: parsedDiffData.files[0]?.name || 'Multiple files',
        fixSuggestion: 'Verify that all references and downstream integrations have been cleanly refactored.'
      });
    }

    const hasSourceEdit = parsedDiffData.files.some(f => f.name.includes('src/') && !f.name.includes('.test.'));
    const hasTestEdit = parsedDiffData.files.some(f => f.name.includes('.test.') || f.name.includes('.spec.'));
    if (hasSourceEdit && !hasTestEdit) {
      findings.push({
        id: 'info-test',
        type: 'Info',
        title: 'Source Code Updated Without Unit Tests',
        snippet: 'Modified source files without corresponding *.test.ts updates',
        reason: 'Adding unit tests improves PR review confidence and prevents future regressions.',
        file: parsedDiffData.files.find(f => f.name.includes('src/'))?.name || 'src/...',
        fixSuggestion: 'Add a corresponding unit test file (e.g., alerts.test.ts) covering the new logic.'
      });
    }

    return findings;
  }, [diffContent, parsedDiffData]);

  const filteredFindings = useMemo(() => {
    if (auditFilter === 'All') return auditFindings;
    if (auditFilter === 'Clean') return [];
    return auditFindings.filter(f => f.type === auditFilter);
  }, [auditFindings, auditFilter]);

  const criticalCount = auditFindings.filter(f => f.type === 'Critical').length;
  const warningCount = auditFindings.filter(f => f.type === 'Warning').length;
  const infoCount = auditFindings.filter(f => f.type === 'Info').length;

  // PR Level Calculation mapped to SWoC trails
  const estimatedLevel = useMemo(() => {
    const fileCount = parsedDiffData.fileCount;
    const totalLines = parsedDiffData.totalAdditions + parsedDiffData.totalDeletions;

    let ptsFiles = fileCount * 10;
    let ptsLines = Math.floor(totalLines / 10) * 5;
    let ptsCrit = criticalCount * 30;
    let totalPts = ptsFiles + ptsLines + ptsCrit;

    if (fileCount === 0) {
      return {
        level: 'N/A',
        badgeColor: 'from-slate-700/20 to-slate-800/20 border-slate-700/40 text-slate-400',
        glowColor: 'bg-slate-600',
        points: '0 Points',
        subtitle: 'No active diff loaded',
        description: 'Connect a repository with open PRs or load a sample diff to calculate SWoC trail.',
        breakdown: []
      };
    }

    let levelStr = 'Base Camp';
    let subStr = 'Minor · Documentation / UI (+20 pts) · SWoC';
    let badge = 'from-emerald-500/20 to-cyan-500/20 border-emerald-500/40 text-emerald-300';
    let glow = 'bg-emerald-500';

    if (criticalCount > 0 || fileCount > 5 || totalLines > 200 || totalPts >= 80) {
      levelStr = 'Summit Push';
      subStr = 'Complex · Security / Multi-Layer (+40 pts) · SWoC';
      badge = 'from-rose-500/20 to-orange-500/20 border-rose-500/40 text-rose-300';
      glow = 'bg-rose-500';
    } else if (fileCount >= 3 || totalLines >= 50 || warningCount > 0 || totalPts >= 40) {
      levelStr = 'The Ascent';
      subStr = 'Moderate · API / Logic Updates (+30 pts) · SWoC';
      badge = 'from-violet-500/20 to-indigo-500/20 border-violet-500/40 text-violet-300';
      glow = 'bg-violet-500';
    }

    const breakdown = [
      { label: `${fileCount} file(s) modified`, pts: `+${ptsFiles} pts` },
      { label: `Line delta (+${parsedDiffData.totalAdditions}/-${parsedDiffData.totalDeletions})`, pts: `+${ptsLines} pts` },
      { label: `${criticalCount} critical / ${warningCount} warning findings`, pts: `+${ptsCrit} pts` },
      { label: `Total calculated complexity score`, pts: `${totalPts} pts` },
    ];

    return {
      level: levelStr,
      badgeColor: badge,
      glowColor: glow,
      points: `${totalPts} Points`,
      subtitle: subStr,
      description: `Assigned based on multi-file impact, line volume, and SWoC trail difficulty.`,
      breakdown
    };
  }, [parsedDiffData, criticalCount, warningCount]);

  // Security Score Calculation with exact formula deductions
  const securityScore = useMemo(() => {
    if (parsedDiffData.fileCount === 0) return 100;
    let score = 100;
    const critDeduct = criticalCount * 35;
    const warnDeduct = warningCount * 15;
    const infoDeduct = infoCount * 5;
    score -= (critDeduct + warnDeduct + infoDeduct);
    return Math.max(10, Math.min(100, score));
  }, [criticalCount, warningCount, infoCount, parsedDiffData.fileCount]);

  const securityDeductions = useMemo(() => {
    const list = [];
    if (criticalCount > 0) list.push({ label: `${criticalCount} Critical vulnerability pattern(s)`, val: `-${criticalCount * 35}` });
    if (warningCount > 0) list.push({ label: `${warningCount} Warning debug/deletion(s)`, val: `-${warningCount * 15}` });
    if (infoCount > 0) list.push({ label: `${infoCount} Info test notice`, val: `-${infoCount * 5}` });
    if (list.length === 0) list.push({ label: 'No security deductions', val: '0' });
    return list;
  }, [criticalCount, warningCount, infoCount]);

  // Pre-Flight Gate status
  const preFlightStatus = useMemo(() => {
    const hasNoSecrets = criticalCount === 0;
    const hasLinkedIssue = issueNumber.trim().length > 0;
    const isReady = hasNoSecrets && hasLinkedIssue;

    return {
      isReady,
      hasNoSecrets,
      hasLinkedIssue,
      message: isReady ? 'Ready to Ship' : `Blocked — ${criticalCount} Critical Finding(s)`
    };
  }, [criticalCount, issueNumber]);

  // Certificate tracker stats
  const trackerStats = useMemo(() => {
    const totalMerged = trackerItems.filter(t => t.merged).length;
    const totalPoints = trackerItems.reduce((acc, t) => acc + (t.merged ? t.pts : 0), 0);
    const certEarned = totalMerged >= 2;
    return {
      totalMerged,
      totalPoints,
      certEarned,
      progressPct: Math.min(100, (totalMerged / 2) * 100)
    };
  }, [trackerItems]);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const claimComment = `/claim #${issueNumber} @sohamgonbhare13 ${selectedLabel.replace(' ', '-')}`;

  const markdownPrSpec = `## Overview
This Pull Request resolves [Issue #${issueNumber}](${issueInput}) by implementing requested changes for SWoC Season 7.

### Changes Summary
- **Files Changed:** ${parsedDiffData.fileCount} files (${parsedDiffData.files.map(f => f.name).join(', ') || 'none'})
- **Line Delta:** +${parsedDiffData.totalAdditions} / -${parsedDiffData.totalDeletions} lines
- **Assigned SWoC Trail:** ${estimatedLevel.level} (${estimatedLevel.subtitle})
- **Security Score:** ${securityScore}/100 (${criticalCount} Critical, ${warningCount} Warnings)

### Audit & Security Summary
${auditFindings.length === 0 ? 'No automated audit findings detected.' : auditFindings.map(f => `- **[${f.type}] ${f.title}** (${f.file}): ${f.reason}`).join('\n')}

### Reviewer Checklist
- [${checklist.tested ? 'x' : ' '}] Tested locally against staging endpoints
- [${checklist.noSecrets ? 'x' : ' '}] Verified no unmasked secrets or API keys are committed
- [${checklist.formatting ? 'x' : ' '}] Follows TypeScript & linting guidelines
- [${checklist.docsUpdated ? 'x' : ' '}] Updated documentation and SWoC claim labels

---
*Generated with [SWoC Season 7 Helper & Guide](https://swoc.in) — Command Center & PR Auditor*`;

  const loadSampleDiff = () => {
    setDiffContent(SAMPLE_DIFF);
    setIssueNumber('42');
    setIssueTitle('Add real-time commute notification webhook & alerts synchronization');
    setSelectedLabel('level 2');
    setIsClaimed(true);
  };

  const jumpToLine = (lineNum?: number) => {
    if (!lineNum) return;
    setInWelcome(false);
    setActiveMode('auditor');
    setLeftTab('diff');
    setHighlightedLine(lineNum);
    setTimeout(() => setHighlightedLine(null), 3000);
  };

  // If inWelcome is true, render Full-Screen Welcome / Mode Selector Screen
  if (inWelcome) {
    return (
      <div className="min-h-screen bg-[#06070B] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200 relative overflow-x-hidden flex flex-col items-center justify-center p-6 lg:p-12">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Top Header & Robot Mascot Hero */}
        <div className="text-center max-w-3xl mb-8 z-10 flex flex-col items-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono font-semibold shadow-md">
            <span className="text-sm">🤖</span>
            <span>SWoC Season 7 Mentor & Guide</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] text-cyan-300 uppercase tracking-wider bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20 font-bold">YOUR OPEN-SOURCE COMPANION</span>
          </div>

          {/* Robot Mascot & Floating Holographic Chips */}
          <div className="relative py-4 flex flex-col items-center justify-center">
            {/* Robot Head / Avatar */}
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 flex items-center justify-center group hover:scale-105 transition duration-300">
              {/* Antenna */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-cyan-400 rounded-full animate-pulse" />
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400/80 rounded-full blur-[1px]" />
              
              {/* Glowing Eyes */}
              <div className="flex gap-4">
                <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse" />
                <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse" />
              </div>
              {/* Smile */}
              <div className="absolute bottom-5 w-8 h-2.5 border-b-2 border-cyan-400 rounded-full" />
              
              {/* Waving Hand */}
              <div className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-slate-800 border border-cyan-500/40 flex items-center justify-center text-xs animate-bounce">
                👋
              </div>
            </div>

            {/* Floating Holographic Chips & Speech Bubble */}
            <div className="absolute -left-28 lg:-left-44 top-2 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Base Camp (+20)</span>
            </div>

            <div className="absolute -left-24 lg:-left-36 top-16 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-violet-500/30 text-[11px] font-mono text-violet-300 shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <span>The Ascent (+30)</span>
            </div>

            <div className="absolute -right-28 lg:-right-44 top-2 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-rose-500/30 text-[11px] font-mono text-rose-300 shadow-lg backdrop-blur-md">
              <span>Summit Push (+40)</span>
              <span className="w-2 h-2 rounded-full bg-rose-400" />
            </div>

            <div className="absolute -right-24 lg:-right-36 top-16 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 shadow-lg backdrop-blur-md">
              <span>193 Projects</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>

            {/* Speech Bubble */}
            <div className="mt-4 px-4 py-2 rounded-2xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-cyan-500/40 text-cyan-200 text-xs font-medium shadow-xl backdrop-blur-md animate-fade-in flex items-center gap-2">
              <span>Ready to ship? Pick where we start today! 👇</span>
            </div>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black text-white tracking-tight mt-2">
            Welcome to SWoC Season 7!
          </h1>
          <p className="text-sm lg:text-base text-slate-300 leading-relaxed font-medium">
            I’m your mentor bot — let’s plan your contributions or audit your code before you submit to SWoC!
          </p>
        </div>

        {/* Split-Screen Dual Layout */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 border border-white/10 rounded-3xl bg-slate-950/70 backdrop-blur-2xl shadow-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* Left Half — Plan Your SWoC */}
          <div className="p-8 lg:p-10 flex flex-col justify-between group hover:bg-slate-900/40 transition-all duration-300 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-bl-full blur-2xl pointer-events-none" />
            <div className="space-y-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg group-hover:scale-105 transition">
                <Compass className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>Plan Your SWoC Season</span>
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  Find projects, check mentor availability, and track point targets.
                </p>
              </div>

              <ul className="space-y-3 text-xs text-slate-200 font-medium">
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition">
                  <span className="text-base">🔍</span>
                  <span>Browse <strong>193 Live Projects & Tags</strong></span>
                </li>
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition">
                  <span className="text-base">👥</span>
                  <span>View <strong>Mentors & Response Status</strong></span>
                </li>
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition">
                  <span className="text-base">🏆</span>
                  <span>Track Milestones (<code className="text-amber-400 font-mono">2/2 PRs</code> for Certificate)</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 relative z-10">
              <button
                onClick={() => { setInWelcome(false); setActiveMode('overview'); }}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 border border-white/20 transition flex items-center justify-center gap-2 group-hover:shadow-emerald-500/50"
              >
                <span>Open SWoC Helper</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          {/* Right Half — Enhance & Audit Your Repo */}
          <div className="p-8 lg:p-10 flex flex-col justify-between group hover:bg-slate-900/40 transition-all duration-300 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/10 rounded-bl-full blur-2xl pointer-events-none" />
            <div className="space-y-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/40 flex items-center justify-center text-violet-400 shadow-lg group-hover:scale-105 transition">
                <FileCode className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>Enhance & Audit Your Repo</span>
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  Verify Git diffs, check security, and claim issues before opening PRs.
                </p>
              </div>

              <ul className="space-y-3 text-xs text-slate-200 font-medium">
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition">
                  <span className="text-base">⚡</span>
                  <span>Live <strong>PR Diff Auditor & Line Viewer</strong></span>
                </li>
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition">
                  <span className="text-base">🛡️</span>
                  <span>Security Score & Vulnerability Check</span>
                </li>
                <li className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition">
                  <span className="text-base">📝</span>
                  <span>Auto-generate Claim Comments & PR Spec</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 relative z-10">
              <button
                onClick={() => { setInWelcome(false); setActiveMode('auditor'); }}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-violet-600/30 border border-white/20 transition flex items-center justify-center gap-2 group-hover:shadow-violet-500/50"
              >
                <span>Audit Your Repo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

        </div>

        {/* Layman-Friendly Quick Start Footer */}
        <div className="mt-8 max-w-2xl w-full text-center px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-xs text-slate-400 z-10 flex items-center justify-center gap-2 shadow-lg">
          <span className="text-cyan-400">💡</span>
          <span>New to open source? Just type any GitHub username or repo on the sidebar anytime to audit your work instantly!</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06070B] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200 relative overflow-x-hidden flex">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[350px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[300px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* --- Collapsible Left Sidebar (Vibrant Gradient Styling) --- */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-[#16132d] via-[#101226] to-[#0b0d1b] backdrop-blur-2xl border-r border-white/15 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Brand Header */}
        <div className="px-6 pt-5 pb-4 border-b border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25 border border-white/20">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-sm tracking-tight text-white leading-tight">
                  SWoC Season 7
                </div>
                <div className="text-xs font-medium text-violet-300">
                  Helper & Guide
                </div>
              </div>
            </div>
            {/* Close button only on mobile */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Clean Full-Width Subtle Pill Button for Home */}
          <button
            onClick={() => setInWelcome(true)}
            className="w-full py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium border border-white/10 transition flex items-center justify-center gap-1.5 shadow-sm"
            title="Return to Welcome / Mode Selector Screen"
          >
            <Home className="w-3.5 h-3.5 text-cyan-400" />
            <span>← Home / Mode Selector</span>
          </button>
        </div>

        {/* Sidebar Nav (Two Clear Sections) */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-7">
          
          {/* Section 1: PLAN YOUR SWOC */}
          <div className="space-y-2">
            <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-widest text-violet-400">
              Plan Your SWoC
            </div>
            <div className="space-y-1">
              {[
                { id: 'overview', label: 'Season Overview & Timeline', icon: Calendar },
                { id: 'projects', label: 'Project Availability', icon: Compass, badge: '193' },
                { id: 'mentors', label: 'Mentor Availability', icon: Users, badge: bookmarkedMentors.length > 0 ? String(bookmarkedMentors.length) : undefined },
                { id: 'tracker', label: 'Point & Certificate Tracker', icon: Award, badge: `${trackerStats.totalMerged}/2` },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeMode === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveMode(item.id as WorkspaceMode); setSidebarOpen(false); }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition relative group ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-500/25 to-cyan-500/15 border border-violet-400/40 text-white shadow-md shadow-violet-500/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-violet-400 rounded-r" />
                    )}
                    <div className="flex items-center gap-2.5 pl-1">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-violet-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        item.badge === '193' ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30' :
                        item.badge.includes('/') ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                        'bg-violet-500/10 text-violet-300 border-violet-500/30'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: EXPLORE YOUR REPO */}
          <div className="space-y-2">
            <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              Explore Your Repo
            </div>

            {/* Instant GitHub Username / Repo Box */}
            <div className="px-2 py-2 bg-slate-900/80 border border-white/10 rounded-xl space-y-2">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={sidebarInputVal}
                  onChange={(e) => setSidebarInputVal(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSidebarSubmit(); }}
                  placeholder="Enter GitHub username or repo"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg pl-3 pr-12 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleSidebarSubmit}
                  disabled={sidebarLoading}
                  className="absolute right-1 px-2.5 py-1 rounded-md bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-[11px] font-semibold transition flex items-center gap-1 shadow-sm disabled:opacity-50"
                >
                  {sidebarLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Go →</span>}
                </button>
              </div>

              <div className="text-[10px] text-slate-400 px-0.5 leading-tight">
                Type any GitHub username to browse repos, or paste owner/repo.
              </div>

              {sidebarInputError && (
                <div className="text-[10px] text-rose-400 font-medium px-0.5">
                  {sidebarInputError}
                </div>
              )}

              {/* Compact fetched user repos list */}
              {sidebarRepoList.length > 0 && (
                <div className="max-h-40 overflow-y-auto space-y-1 pt-1 border-t border-white/10">
                  <div className="text-[10px] font-mono text-cyan-300 font-medium pb-1">Select repository:</div>
                  {sidebarRepoList.map((repo: any) => (
                    <button
                      key={repo.id}
                      onClick={async () => {
                        setConnectedRepo(repo.full_name);
                        setRepoInput(repo.full_name);
                        setSidebarRepoList([]);
                        setSidebarInputVal('');
                        await fetchRepoData(repo.full_name, patToken);
                        setActiveMode('auditor');
                      }}
                      className="w-full text-left px-2 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-[11px] font-mono text-slate-200 flex items-center justify-between group transition truncate"
                    >
                      <span className="truncate pr-2">{repo.name}</span>
                      <span className="text-[10px] text-cyan-400 group-hover:underline shrink-0">Open →</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1 pt-1">
              <button
                onClick={() => { setActiveMode('auditor'); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition relative group ${
                  activeMode === 'auditor'
                    ? 'bg-gradient-to-r from-cyan-500/25 to-indigo-500/15 border border-cyan-400/40 text-white shadow-md shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                {activeMode === 'auditor' && (
                  <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-cyan-400 rounded-r" />
                )}
                <div className="flex items-center gap-2.5 pl-1">
                  <FileCode className={`w-4 h-4 ${activeMode === 'auditor' ? 'text-cyan-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>PR Diff Auditor</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Live
                </span>
              </button>

              <button
                onClick={() => { setActiveMode('auditor'); setShowConnectModal(true); setSidebarOpen(false); }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <GitBranch className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{connectedRepo || 'My Connected Repo'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
          </div>

        </div>

        {/* Sidebar Footer: GitHub API Connection Indicator */}
        <div className="p-4 border-t border-white/10 bg-black/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${patToken.trim() ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className="text-[11px] font-mono text-slate-300">
                {patToken.trim() ? 'Authenticated API' : 'Public API (Rate-limited)'}
              </span>
            </div>
          </div>
          <button
            onClick={() => { setShowConnectModal(true); setSidebarOpen(false); }}
            className="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] font-medium text-slate-300 border border-white/10 transition text-center"
          >
            Configure Optional PAT
          </button>
        </div>
      </aside>

      {/* --- Main Content Area (offset by sidebar on desktop) --- */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        
        {/* --- Top Navbar --- */}
        <header className="h-16 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base md:text-lg tracking-tight text-white capitalize">
                  {activeMode === 'overview' && 'SWoC Season 7 · Season Overview & Timeline'}
                  {activeMode === 'projects' && 'SWoC Season 7 · Project Availability Directory'}
                  {activeMode === 'mentors' && 'SWoC Season 7 · Mentor & Admin Roster'}
                  {activeMode === 'tracker' && 'SWoC Season 7 · Point & Certificate Tracker'}
                  {activeMode === 'auditor' && 'Explore & Audit Your Repo (PR Diff Auditor)'}
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Winter 2026–27 Official Command Center</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {activeMode !== 'auditor' ? (
              <button
                onClick={() => setActiveMode('auditor')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 border border-white/20 transition flex items-center gap-2"
              >
                <span>Launch PR Auditor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  onClick={loadSampleDiff}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-white/10 transition flex items-center gap-1.5 shadow-sm"
                  title="Load sample realistic git diff"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
                  <span>Load Sample</span>
                </button>

                <button
                  onClick={() => setShowPrModal(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 border border-white/20 transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export .md</span>
                </button>
              </>
            )}
          </div>
        </header>

        {/* ========================================================= */}
        {/* MODE 1: PLAN YOUR SWOC VIEWS (With Shining Glassmorphism)   */}
        {/* ========================================================= */}

        {/* 1A. Season Overview & Timeline */}
        {activeMode === 'overview' && (
          <div className="max-w-6xl w-full mx-auto px-6 py-8 space-y-8 flex-1 pb-32">
            
            {/* Desktop 5-Card Grid in a Crisp Horizontal Row with Subtle Hover Glow & Inner Top Highlight */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              
              {/* Card 1: Live Projects (Cyan glow) */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 border-t border-t-white/15 rounded-2xl p-4 shadow-xl transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] group relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Live Projects</div>
                <div className="text-2xl font-bold font-mono text-cyan-400">193</div>
                <div className="text-[11px] text-slate-400 mt-1">Winter 2026–27</div>
              </div>

              {/* Card 2: Base Camp (Emerald glow) */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 border-t border-t-white/15 rounded-2xl p-4 shadow-xl transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] group relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Base Camp</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">+20 pts</div>
                <div className="text-[11px] text-slate-400 mt-1">Easy / Docs / UI</div>
              </div>

              {/* Card 3: The Ascent (Violet glow) */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 border-t border-t-white/15 rounded-2xl p-4 shadow-xl transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)] group relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-violet-500/10 rounded-full blur-xl group-hover:bg-violet-500/20 transition-all pointer-events-none" />
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">The Ascent</div>
                <div className="text-2xl font-bold font-mono text-violet-400">+30 pts</div>
                <div className="text-[11px] text-slate-400 mt-1">Medium / API / Logic</div>
              </div>

              {/* Card 4: Summit Push (Rose glow) */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 border-t border-t-white/15 rounded-2xl p-4 shadow-xl transition-all duration-300 hover:border-rose-500/50 hover:shadow-[0_0_25px_rgba(244,63,94,0.15)] group relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-rose-500/10 rounded-full blur-xl group-hover:bg-rose-500/20 transition-all pointer-events-none" />
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Summit Push</div>
                <div className="text-2xl font-bold font-mono text-rose-400">+40 pts</div>
                <div className="text-[11px] text-slate-400 mt-1">Hard / Security / DB</div>
              </div>

              {/* Card 5: Certificate Goal (Amber glow) */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 border-t border-t-white/15 rounded-2xl p-4 shadow-xl transition-all duration-300 hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)] group relative overflow-hidden sm:col-span-2 lg:col-span-1">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Certificate Goal</div>
                <div className="text-2xl font-bold font-mono text-amber-400">{trackerStats.totalMerged}/2 PRs</div>
                <div className="text-[11px] text-slate-400 mt-1">Verified Certificate</div>
              </div>

            </div>

            {/* Timeline View with Thin Glowing Progress Line & Pulsing Dot */}
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 border-t border-t-white/15 rounded-2xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">Season 7 Official Timeline</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Winter Season Key Milestones & Deadlines</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Season Live</span>
                </span>
              </div>

              <div className="relative">
                {/* Horizontal glowing connector line across milestones */}
                <div className="absolute top-6 left-6 right-6 h-[2px] bg-gradient-to-r from-violet-500/30 via-cyan-500/50 to-violet-500/30 hidden md:block" />

                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative z-10">
                  {[
                    { date: '20 Aug 2026', title: 'Registrations Open', desc: 'Student & mentor applications begin.', active: false },
                    { date: '15 Dec 2026', title: 'Projects Announced', desc: '193 open source repos published.', active: false },
                    { date: '31 Dec 2026', title: 'Registrations Close', desc: 'Final day to register on swoc.in.', active: false },
                    { date: '1 Jan 2027', title: 'Coding Period Starts', desc: 'Coding commences across all trails.', active: true },
                    { date: '5 Jan 2027', title: 'Leaderboard Opens', desc: 'Points & PR verification active.', active: false },
                    { date: '30 Mar 2027', title: 'Programme Ends', desc: 'Final submissions & certificate distribution.', active: false },
                  ].map((m, idx) => (
                    <div key={idx} className={`rounded-xl p-4 border flex flex-col justify-between transition-all ${
                      m.active ? 'bg-violet-600/15 border-violet-500/60 shadow-lg shadow-violet-500/10' : 'bg-slate-950/60 border-white/5 hover:border-white/10'
                    }`}>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono text-cyan-400 font-bold">{m.date}</span>
                          {m.active && (
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-slate-100 mb-1">{m.title}</div>
                        <div className="text-xs text-slate-400">{m.desc}</div>
                      </div>
                      {m.active && (
                        <div className="mt-4 pt-2 border-t border-violet-500/30 text-[10px] font-mono text-violet-300 font-semibold flex items-center gap-1">
                          <span>Current Phase</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-violet-950/40 to-slate-900 border border-violet-500/30 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Browse 193+ SWoC Projects</h4>
                  <p className="text-xs text-slate-300 mb-4">Explore repositories filtered by tech stack (React, Python, Next.js, FastAPI) and jump straight into auditing open PRs.</p>
                </div>
                <button
                  onClick={() => setActiveMode('projects')}
                  className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-md transition flex items-center justify-center gap-2 self-start"
                >
                  <span>Explore Project Directory</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-gradient-to-br from-cyan-950/40 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Track Your SWoC Points & PRs</h4>
                  <p className="text-xs text-slate-300 mb-4">Log your merged pull requests across Base Camp, The Ascent, and Summit Push to unlock your verified certificate.</p>
                </div>
                <button
                  onClick={() => setActiveMode('tracker')}
                  className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md transition flex items-center justify-center gap-2 self-start"
                >
                  <span>Open Certificate Tracker</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 1B. Project Availability Directory */}
        {activeMode === 'projects' && (
          <div className="max-w-6xl w-full mx-auto px-6 py-8 space-y-6 flex-1 pb-32">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">SWoC Season 7 Project Directory</h3>
                <p className="text-xs text-slate-400">Search and filter live open source repositories participating in SWoC Season 7.</p>
              </div>

              {/* Search input */}
              <div className="relative max-w-sm w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  placeholder="Search projects or maintainers..."
                  className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Skill Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-medium mr-2">Tech Stack:</span>
              {['All', 'TypeScript', 'Python', 'React', 'Node.js', 'FastAPI', 'Tailwind CSS', 'Next.js', 'PostgreSQL', 'Docker', 'AI/LLM'].map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedSkill(skill)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    selectedSkill === skill
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-white/10'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SWOC_PROJECTS
                .filter(p => {
                  const matchSearch = p.name.toLowerCase().includes(projectSearch.toLowerCase()) || p.description.toLowerCase().includes(projectSearch.toLowerCase()) || p.maintainer.toLowerCase().includes(projectSearch.toLowerCase());
                  const matchSkill = selectedSkill === 'All' || p.tech.includes(selectedSkill);
                  return matchSearch && matchSkill;
                })
                .map((proj) => {
                  const isBookmarked = bookmarkedProjects.includes(proj.id);
                  return (
                    <div key={proj.id} className="bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-xl hover:border-white/20 transition group">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition">{proj.name}</h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/10">
                                {proj.fullName}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400 mt-1 font-mono">Maintainer: {proj.maintainer}</div>
                          </div>
                          <button
                            onClick={() => {
                              setBookmarkedProjects(prev => isBookmarked ? prev.filter(id => id !== proj.id) : [...prev, proj.id]);
                            }}
                            className={`p-2 rounded-xl border transition ${
                              isBookmarked ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-800 border-white/5 text-slate-400 hover:text-white'
                            }`}
                            title="Bookmark project"
                          >
                            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
                          </button>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">{proj.description}</p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.tech.map((t, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10">
                        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
                          <span className="flex items-center gap-1">⭐ {proj.stars}</span>
                          <span>🐛 {proj.openIssues} open issues</span>
                        </div>

                        {/* One-Click Bridge to Mode 2 */}
                        <button
                          onClick={() => {
                            setRepoInput(proj.fullName);
                            fetchRepoData(proj.fullName, patToken);
                            setActiveMode('auditor');
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md transition flex items-center gap-1.5"
                        >
                          <span>Audit / Explore Repo</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>

          </div>
        )}

        {/* 1C. Mentor Availability Directory */}
        {activeMode === 'mentors' && (
          <div className="max-w-6xl w-full mx-auto px-6 py-8 space-y-6 flex-1 pb-32">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">SWoC Season 7 Mentor & Admin Roster</h3>
                <p className="text-xs text-slate-400">Connect with project maintainers and technical mentors for PR reviews.</p>
              </div>

              <div className="relative max-w-sm w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={mentorSearch}
                  onChange={(e) => setMentorSearch(e.target.value)}
                  placeholder="Search mentors by name or tech..."
                  className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SWOC_MENTORS
                .filter(m => m.name.toLowerCase().includes(mentorSearch.toLowerCase()) || m.tech.some(t => t.toLowerCase().includes(mentorSearch.toLowerCase())))
                .map((mentor) => {
                  const isShortlisted = bookmarkedMentors.includes(mentor.id);
                  return (
                    <div key={mentor.id} className="bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-xl">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-white">{mentor.name}</h4>
                              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                                mentor.status === 'Available' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' :
                                mentor.status === 'Active Reviewer' ? 'bg-violet-500/20 border-violet-500/40 text-violet-300' :
                                'bg-amber-500/20 border-amber-500/40 text-amber-300'
                              }`}>
                                {mentor.status}
                              </span>
                            </div>
                            <div className="text-xs text-cyan-400 mt-0.5">{mentor.role}</div>
                          </div>
                          <button
                            onClick={() => {
                              setBookmarkedMentors(prev => isShortlisted ? prev.filter(id => id !== mentor.id) : [...prev, mentor.id]);
                            }}
                            className={`p-2 rounded-xl border transition ${
                              isShortlisted ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-800 border-white/5 text-slate-400 hover:text-white'
                            }`}
                            title="Shortlist mentor"
                          >
                            <Bookmark className={`w-4 h-4 ${isShortlisted ? 'fill-amber-400' : ''}`} />
                          </button>
                        </div>

                        <div className="text-xs text-slate-300">
                          <strong className="text-slate-400">Projects:</strong> {mentor.projects.join(', ')}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {mentor.tech.map((t, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/10">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10 text-xs">
                        <span className="text-slate-400 font-mono">SWoC Season 7 Reviewer</span>
                        <a
                          href={mentor.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium"
                        >
                          <span>GitHub Profile</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
            </div>

          </div>
        )}

        {/* 1D. Point & Certificate Tracker */}
        {activeMode === 'tracker' && (
          <div className="max-w-6xl w-full mx-auto px-6 py-8 space-y-8 flex-1 pb-32">
            
            {/* Top Certificate Progress Banner */}
            <div className="bg-gradient-to-r from-violet-950/60 via-slate-900 to-cyan-950/60 border border-violet-500/40 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Award className="w-6 h-6 text-amber-400" />
                  <h3 className="text-base font-bold text-white">Verified SWoC Certificate Tracker</h3>
                </div>
                <p className="text-xs text-slate-300 max-w-lg">
                  Requirement: Merge at least <strong className="text-amber-400">2 Pull Requests</strong> across any SWoC Season 7 repositories to unlock your official verified certificate of completion.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-white/10 rounded-xl p-4 w-full md:w-72 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Goal: 2 Merged PRs</span>
                  <span className="text-amber-400 font-bold">{trackerStats.totalMerged} / 2 ({trackerStats.progressPct}%)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-500" style={{ width: `${trackerStats.progressPct}%` }} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Total Points:</span>
                  <strong className="text-emerald-400 font-mono">{trackerStats.totalPoints} pts</strong>
                </div>
              </div>
            </div>

            {/* Add New Target PR Form */}
            <div className="bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-white">Log or Simulate Target SWoC Pull Request</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={newTrackerTitle}
                  onChange={(e) => setNewTrackerTitle(e.target.value)}
                  placeholder="PR Title (e.g. Fix authentication token bug)"
                  className="bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500 sm:col-span-2"
                />
                <input
                  type="text"
                  value={newTrackerRepo}
                  onChange={(e) => setNewTrackerRepo(e.target.value)}
                  placeholder="Repository (e.g. swoc/breaklab)"
                  className="bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-violet-500"
                />
                <select
                  value={newTrackerTrail}
                  onChange={(e) => setNewTrackerTrail(e.target.value as any)}
                  className="bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                >
                  <option value="Base Camp">Base Camp (+20 pts)</option>
                  <option value="The Ascent">The Ascent (+30 pts)</option>
                  <option value="Summit Push">Summit Push (+40 pts)</option>
                </select>
              </div>

              <button
                onClick={() => {
                  if (!newTrackerTitle.trim()) return;
                  const pts = newTrackerTrail === 'Base Camp' ? 20 : newTrackerTrail === 'The Ascent' ? 30 : 40;
                  const newItem: TrackerItem = {
                    id: `t-${Date.now()}`,
                    title: newTrackerTitle.trim(),
                    repo: newTrackerRepo.trim() || 'swoc/project',
                    trail: newTrackerTrail,
                    pts,
                    merged: true
                  };
                  setTrackerItems(prev => [...prev, newItem]);
                  setNewTrackerTitle('');
                }}
                className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-md transition flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Log Merged PR</span>
              </button>
            </div>

            {/* Logged PRs List */}
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
              <h4 className="text-sm font-bold text-white">Logged SWoC Pull Requests</h4>

              <div className="space-y-3">
                {trackerItems.map((item) => (
                  <div key={item.id} className="bg-slate-950/60 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-white/20 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-100">{item.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">{item.repo} · <span className="text-violet-300">{item.trail}</span></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono font-bold text-emerald-400">+{item.pts} pts</span>
                      <button
                        onClick={() => setTrackerItems(prev => prev.filter(t => t.id !== item.id))}
                        className="text-slate-500 hover:text-rose-400 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 2: EXPLORE & AUDIT YOUR REPO (PR DIFF AUDITOR)      */}
        {/* ========================================================= */}

        {activeMode === 'auditor' && (
          <div className="flex-1 flex flex-col">
            
            {/* Slim Horizontal 3-Stage Connected Pipeline */}
            <div className="bg-slate-950/50 border-b border-white/10 px-6 py-3">
              <div className="max-w-6xl mx-auto flex items-center justify-between text-xs">
                
                <button
                  onClick={() => { setActiveStage(1); setLeftTab('diff'); }}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition cursor-pointer border ${
                    activeStage === 1
                      ? 'bg-violet-600/15 border-violet-500/40 text-violet-200 shadow-md shadow-violet-500/10'
                      : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                    activeStage === 1 ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    1
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Input Diff & Issue</div>
                    <div className="text-[10px] text-slate-400">{parsedDiffData.fileCount} files · #{issueNumber}</div>
                  </div>
                </button>

                <div className="flex-1 h-[2px] bg-gradient-to-r from-violet-500/40 via-cyan-500/40 to-violet-500/45 mx-4 hidden sm:block relative">
                  <div className="absolute right-1/2 -top-1 w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-sm shadow-cyan-400" />
                </div>

                <button
                  onClick={() => setActiveStage(2)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition cursor-pointer border ${
                    activeStage === 2
                      ? 'bg-cyan-600/15 border-cyan-500/40 text-cyan-200 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                    activeStage === 2 ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    2
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Audit & Trail Level</div>
                    <div className="text-[10px] text-slate-400">{criticalCount} Critical · {estimatedLevel.level}</div>
                  </div>
                </button>

                <div className="flex-1 h-[2px] bg-gradient-to-r from-cyan-500/40 via-violet-500/40 to-violet-500/45 mx-4 hidden sm:block relative">
                  <div className="absolute right-1/2 -top-1 w-2 h-2 rounded-full bg-violet-400 animate-pulse shadow-sm shadow-violet-400" />
                </div>

                <button
                  onClick={() => { setActiveStage(3); setLeftTab('claim'); }}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition cursor-pointer border ${
                    activeStage === 3
                      ? 'bg-indigo-600/15 border-indigo-500/40 text-indigo-200 shadow-md shadow-indigo-500/10'
                      : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                    activeStage === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    3
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Claim & PR Spec</div>
                    <div className="text-[10px] text-slate-400">{preFlightStatus.message}</div>
                  </div>
                </button>

              </div>
            </div>

            {/* 4-Card Compact KPI Strip with Transparent Explainability */}
            <div className="max-w-7xl w-full mx-auto px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-white/20 transition group">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Files Changed</span>
                  <FolderTree className="w-4 h-4 text-violet-400 group-hover:scale-110 transition" />
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-white flex items-baseline gap-2">
                    {parsedDiffData.fileCount}
                    <span className="text-xs font-normal text-slate-400">modified files</span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-1">
                    {parsedDiffData.fileCount > 0 ? parsedDiffData.files.map(f => f.name.split('/').pop()).join(', ') : 'No diff loaded'}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-white/20 transition group">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Line Delta</span>
                  <FileCode className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition" />
                </div>
                <div>
                  <div className="text-xl font-bold font-mono flex items-center gap-2">
                    <span className="text-emerald-400">+{parsedDiffData.totalAdditions}</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-rose-400">-{parsedDiffData.totalDeletions}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden flex">
                    <div 
                      className="bg-emerald-500 h-full" 
                      style={{ width: `${Math.max(10, (parsedDiffData.totalAdditions / (parsedDiffData.totalAdditions + parsedDiffData.totalDeletions || 1)) * 100)}%` }} 
                    />
                    <div 
                      className="bg-rose-500 h-full" 
                      style={{ width: `${Math.max(10, (parsedDiffData.totalDeletions / (parsedDiffData.totalAdditions + parsedDiffData.totalDeletions || 1)) * 100)}%` }} 
                    />
                  </div>
                </div>
              </div>

              {/* Estimated PR Level / SWoC Trail */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-white/20 transition relative">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">SWoC Trail Level</span>
                  <button
                    onClick={() => setShowLevelExplain(!showLevelExplain)}
                    className="text-[10px] text-violet-400 hover:text-violet-300 font-mono flex items-center gap-1 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/30 transition"
                  >
                    <Info className="w-3 h-3" />
                    <span>Why this score?</span>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`inline-flex px-2.5 py-0.5 rounded-lg border text-xs font-bold font-mono ${estimatedLevel.badgeColor}`}>
                      {estimatedLevel.level}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 font-medium">
                      {estimatedLevel.subtitle}
                    </div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${estimatedLevel.glowColor} animate-pulse shadow-lg`} />
                </div>

                {showLevelExplain && (
                  <div className="absolute top-12 left-0 right-0 bg-slate-950/95 border border-violet-500/40 rounded-xl p-3 shadow-2xl z-20 text-[11px] space-y-2 animate-in fade-in zoom-in duration-150">
                    <div className="flex items-center justify-between border-b border-white/10 pb-1 font-bold text-violet-300">
                      <span>SWoC Trail Breakdown</span>
                      <button onClick={() => setShowLevelExplain(false)} className="text-slate-400 hover:text-white"><X className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="space-y-1 font-mono text-slate-300">
                      {estimatedLevel.breakdown.map((b, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="text-slate-400">{b.label}</span>
                          <span className="text-cyan-300">{b.pts}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Security Score */}
              <div className="bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-white/20 transition relative">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Security Score</span>
                  <button
                    onClick={() => setShowSecurityExplain(!showSecurityExplain)}
                    className="text-[10px] text-emerald-400 hover:text-emerald-300 font-mono flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 transition"
                  >
                    <Info className="w-3 h-3" />
                    <span>Formula</span>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold font-mono text-white">
                      {parsedDiffData.fileCount === 0 ? '—' : securityScore}<span className="text-sm font-normal text-slate-500">{parsedDiffData.fileCount === 0 ? '' : '/100'}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {parsedDiffData.fileCount === 0 ? 'No active diff' : criticalCount > 0 ? `${criticalCount} critical finding(s)` : 'All checks passed'}
                    </div>
                  </div>
                  <div className="relative w-11 h-11 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="3" className="text-slate-800 fill-none" />
                      <circle 
                        cx="22" cy="22" r="18" 
                        stroke="currentColor" 
                        strokeWidth="3" 
                        strokeDasharray={113}
                        strokeDashoffset={parsedDiffData.fileCount === 0 ? 113 : 113 - (113 * securityScore) / 100}
                        strokeLinecap="round"
                        className={`fill-none transition-all duration-1000 ${
                          securityScore > 75 ? 'text-emerald-400' : securityScore > 40 ? 'text-amber-400' : 'text-rose-500'
                        }`} 
                      />
                    </svg>
                    <span className="absolute text-[10px] font-mono font-bold">{parsedDiffData.fileCount === 0 ? '—' : securityScore}</span>
                  </div>
                </div>

                {showSecurityExplain && (
                  <div className="absolute top-12 left-0 right-0 bg-slate-950/95 border border-emerald-500/40 rounded-xl p-3 shadow-2xl z-20 text-[11px] space-y-2 animate-in fade-in zoom-in duration-150">
                    <div className="flex items-center justify-between border-b border-white/10 pb-1 font-bold text-emerald-300">
                      <span>Security Score Formula</span>
                      <button onClick={() => setShowSecurityExplain(false)} className="text-slate-400 hover:text-white"><X className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="space-y-1 font-mono text-slate-300">
                      <div className="flex justify-between text-slate-400"><span>Base Score</span><span>100</span></div>
                      {securityDeductions.map((d, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="text-slate-400">{d.label}</span>
                          <span className="text-rose-400">{d.val}</span>
                        </div>
                      ))}
                      <div className="flex justify-between border-t border-white/10 pt-1 font-bold text-white">
                        <span>Final Score</span><span>{securityScore}/100</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Main Split-Pane Workspace (with pb-32 clearance) */}
            <main className="max-w-7xl w-full mx-auto px-6 pb-32 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
              
              {/* Left Pane — 3 Tabs (7 cols) */}
              <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col shadow-2xl overflow-hidden min-h-[580px]">
                
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-slate-950/40">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setLeftTab('diff')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        leftTab === 'diff'
                          ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <FileCode className="w-3.5 h-3.5" />
                      <span>Diff Editor</span>
                    </button>

                    <button
                      onClick={() => setLeftTab('tree')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        leftTab === 'tree'
                          ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <FolderTree className="w-3.5 h-3.5" />
                      <span>File Tree</span>
                      <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-[10px] text-slate-300">{parsedDiffData.fileCount}</span>
                    </button>

                    <button
                      onClick={() => setLeftTab('claim')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        leftTab === 'claim'
                          ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <GitPullRequest className="w-3.5 h-3.5" />
                      <span>Claim Issue</span>
                      {preFlightStatus.isReady && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                    </button>
                  </div>

                  {leftTab === 'diff' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsEditable(!isEditable)}
                        className={`text-[11px] px-2.5 py-1 rounded border transition ${
                          isEditable ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300' : 'bg-slate-800/80 border-white/10 text-slate-300'
                        }`}
                      >
                        {isEditable ? 'Lock Editor' : 'Edit Diff'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Triage Filter Pills Bar */}
                <div className="bg-slate-950/60 border-b border-white/10 px-4 py-2 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Triage Filter:</span>
                  <div className="flex items-center gap-1">
                    {(['All', 'Critical', 'Warning', 'Clean'] as const).map((fp) => {
                      const count = fp === 'All' ? auditFindings.length : fp === 'Critical' ? criticalCount : fp === 'Warning' ? warningCount : (parsedDiffData.fileCount > 0 && auditFindings.length === 0 ? 1 : 0);
                      return (
                        <button
                          key={fp}
                          onClick={() => setFileFilterTab(fp)}
                          className={`px-2.5 py-1 rounded-lg transition text-xs font-medium flex items-center gap-1.5 ${
                            fileFilterTab === fp
                              ? 'bg-violet-600 text-white shadow-sm'
                              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-white/5'
                          }`}
                        >
                          <span>{fp}</span>
                          <span className="px-1.5 py-0.2 rounded-full bg-slate-950 text-[10px] font-mono">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tab Content 1: Diff Editor */}
                {leftTab === 'diff' && (
                  <div className="flex-1 flex flex-col bg-slate-950/80 relative">
                    <div className="bg-slate-900/80 px-4 py-1.5 border-b border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                      <span>Unified git diff viewer (Connected: {connectedRepo || 'Local patch'})</span>
                      <span className="text-violet-400">UTF-8 · Git Patch</span>
                    </div>
                    
                    {diffContent.trim() === '' ? (
                      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                        <GitBranch className="w-10 h-10 text-cyan-400 mb-3 animate-pulse" />
                        <div className="text-sm font-semibold text-slate-200">Connected to {connectedRepo} (0 open PRs found or no diff loaded)</div>
                        <p className="text-xs text-slate-400 mt-1 max-w-md">
                          Paste a git diff manually below (click 'Edit Diff'), select an issue/PR from the claim tab, or click 'Load Sample'.
                        </p>
                      </div>
                    ) : isEditable ? (
                      <textarea
                        value={diffContent}
                        onChange={(e) => setDiffContent(e.target.value)}
                        className="w-full flex-1 bg-transparent font-mono text-xs text-slate-200 p-4 resize-none focus:outline-none leading-relaxed"
                        placeholder="Paste git diff here..."
                      />
                    ) : (
                      <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed select-text">
                        {diffContent.split('\n').map((line, idx) => {
                          const lineNo = idx + 1;
                          const isHighlighted = highlightedLine === lineNo;
                          let colorClass = 'text-slate-300';
                          let bgClass = isHighlighted ? 'bg-amber-500/30 border-l-2 border-amber-400' : '';
                          if (line.startsWith('+') && !line.startsWith('+++')) {
                            colorClass = 'text-emerald-400 font-semibold';
                            if (!isHighlighted) bgClass = 'bg-emerald-950/20';
                          } else if (line.startsWith('-') && !line.startsWith('---')) {
                            colorClass = 'text-rose-400 font-semibold';
                            if (!isHighlighted) bgClass = 'bg-rose-950/20';
                          } else if (line.startsWith('@@')) {
                            colorClass = 'text-cyan-400 font-bold';
                            if (!isHighlighted) bgClass = 'bg-cyan-950/20';
                          } else if (line.startsWith('diff --git')) {
                            colorClass = 'text-indigo-300 font-bold pt-2';
                          }
                          return (
                            <div key={idx} className={`flex items-start px-2 py-0.5 rounded transition ${bgClass}`}>
                              <span className="w-8 select-none text-slate-600 text-right pr-4 text-[10px] pt-0.5">{lineNo}</span>
                              <span className={`flex-1 whitespace-pre-wrap ${colorClass}`}>{line}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Tab Content 2: File Tree */}
                {leftTab === 'tree' && (
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-slate-200">Changed Files Hierarchy</h3>
                      <span className="text-xs text-slate-400 font-mono">{parsedDiffData.fileCount} files modified</span>
                    </div>

                    {parsedDiffData.fileCount === 0 ? (
                      <div className="text-center py-12 text-slate-400 text-xs">No files modified or diff not loaded.</div>
                    ) : (
                      <div className="space-y-3">
                        {parsedDiffData.files
                          .filter(file => {
                            if (fileFilterTab === 'All') return true;
                            const hasCrit = auditFindings.some(f => f.file === file.name && f.type === 'Critical');
                            const hasWarn = auditFindings.some(f => f.file === file.name && f.type === 'Warning');
                            if (fileFilterTab === 'Critical') return hasCrit;
                            if (fileFilterTab === 'Warning') return hasWarn;
                            if (fileFilterTab === 'Clean') return !hasCrit && !hasWarn;
                            return true;
                          })
                          .map((file, idx) => (
                            <div key={idx} className="bg-slate-950/60 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-white/20 transition">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  file.status === 'added' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                  file.status === 'deleted' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                                  'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                }`}>
                                  {file.status === 'added' ? <FilePlus className="w-4 h-4" /> :
                                   file.status === 'deleted' ? <Trash2 className="w-4 h-4" /> :
                                   <FileEdit className="w-4 h-4" />}
                                </div>
                                <div>
                                  <div className="font-mono text-xs font-semibold text-slate-200">{file.name}</div>
                                  <div className="text-[11px] text-slate-400 capitalize mt-0.5">
                                    {file.status} · <span className="text-emerald-400">+{file.additions}</span> <span className="text-rose-400">-{file.deletions}</span>
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => setLeftTab('diff')}
                                className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 border border-white/10 transition"
                              >
                                View Diff
                              </button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tab Content 3: Claim Issue & Pre-Flight Gate */}
                {leftTab === 'claim' && (
                  <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-200 mb-1">GitHub Issue & Pre-Flight Gate</h3>
                      <p className="text-xs text-slate-400">Verify your PR is ready to ship with automated pre-flight security checks.</p>
                    </div>

                    <div className={`rounded-xl p-4 border flex items-center justify-between ${
                      preFlightStatus.isReady ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                    }`}>
                      <div className="flex items-center gap-3">
                        {preFlightStatus.isReady ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> : <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />}
                        <div>
                          <div className="text-xs font-bold font-mono uppercase tracking-wider">Pre-Flight Gate Status</div>
                          <div className="text-xs text-slate-200 mt-0.5">{preFlightStatus.message}</div>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${preFlightStatus.isReady ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {preFlightStatus.isReady ? 'PASS' : 'BLOCKED'}
                      </span>
                    </div>

                    {fetchedPrs.length > 0 && (
                      <div className="bg-slate-950/80 border border-cyan-500/30 rounded-xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-cyan-300 font-semibold flex items-center gap-1.5">
                            <GitBranch className="w-3.5 h-3.5" />
                            <span>Select PR from {connectedRepo}</span>
                          </span>
                          <span className="text-[10px] text-slate-400">{fetchedPrs.length} PRs found</span>
                        </div>
                        <div className="max-h-36 overflow-y-auto space-y-1.5">
                          {fetchedPrs.map((pr: any) => (
                            <button
                              key={pr.id}
                              onClick={() => handleSelectPr(pr.number, pr.title)}
                              className="w-full text-left px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/5 flex items-center justify-between group transition"
                            >
                              <span className="text-xs text-slate-200 truncate pr-2">#{pr.number}: {pr.title}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 shrink-0 group-hover:bg-violet-600 group-hover:text-white transition">
                                Load Diff
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-slate-300">GitHub Issue URL or reference</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={issueInput}
                          onChange={(e) => {
                            setIssueInput(e.target.value);
                            const m = e.target.value.match(/issues\/(\d+)/) || e.target.value.match(/pull\/(\d+)/);
                            if (m) setIssueNumber(m[1]);
                          }}
                          className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-violet-500"
                          placeholder="https://github.com/owner/repo/issues/42"
                        />
                        <button
                          onClick={() => {
                            setIssueInput(`https://github.com/${connectedRepo || 'CoderSoham345/Mumbai_commute-disruption'}/issues/42`);
                            setIssueNumber('42');
                          }}
                          className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl border border-white/10 transition"
                        >
                          Demo #42
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-slate-300">Target SWoC / Trail Level Label</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['Base Camp', 'The Ascent', 'Summit Push', 'swoc'].map((lbl) => (
                          <button
                            key={lbl}
                            onClick={() => setSelectedLabel(lbl)}
                            className={`px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wide border transition ${
                              selectedLabel === lbl
                                ? 'bg-violet-600/20 border-violet-500/50 text-violet-200 shadow-md'
                                : 'bg-slate-950/40 border-white/10 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-slate-300">Ready-to-Copy Claim Comment</label>
                        <button
                          onClick={() => handleCopy(claimComment, 'claim')}
                          className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium"
                        >
                          {copiedType === 'claim' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedType === 'claim' ? 'Copied!' : 'Copy Comment'}</span>
                        </button>
                      </div>
                      <div className="bg-slate-950 border border-white/10 rounded-xl p-3 font-mono text-xs text-violet-300 select-all">
                        {claimComment}
                      </div>
                    </div>

                  </div>
                )}

              </div>

              {/* Right Pane — Automated Audit & Level Estimator (5 cols) */}
              <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col shadow-2xl overflow-hidden min-h-[580px]">
                
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-slate-950/40">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-violet-400" />
                    <h3 className="text-sm font-semibold text-slate-200">Automated Audit & Trail Estimator</h3>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/10 text-[11px]">
                    {(['All', 'Critical', 'Warning', 'Clean'] as const).map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setAuditFilter(filter)}
                        className={`px-2.5 py-1 rounded-lg transition font-medium ${
                          auditFilter === filter
                            ? 'bg-violet-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {parsedDiffData.fileCount === 0 ? (
                    <div className="h-48 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <Info className="w-10 h-10 text-cyan-400 mb-2" />
                      <div className="font-semibold text-slate-200">No active diff loaded</div>
                      <p className="text-xs text-slate-400 mt-1">Select an open PR from the repo or load sample data to run the audit scanner.</p>
                    </div>
                  ) : filteredFindings.length === 0 ? (
                    <div className="h-48 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-2" />
                      <div className="font-semibold text-slate-200">No findings for filter '{auditFilter}'</div>
                      <p className="text-xs text-slate-400 mt-1">Your diff passed automated checks cleanly.</p>
                    </div>
                  ) : (
                    filteredFindings.map((finding) => {
                      const isCrit = finding.type === 'Critical';
                      const isWarn = finding.type === 'Warning';
                      return (
                        <div
                          key={finding.id}
                          onClick={() => jumpToLine(finding.lineNum)}
                          className={`rounded-xl p-4 border transition cursor-pointer hover:scale-[1.01] ${
                            isCrit
                              ? 'bg-rose-950/15 border-rose-500/30 hover:border-rose-500/60'
                              : isWarn
                              ? 'bg-amber-950/15 border-amber-500/30 hover:border-amber-500/60'
                              : 'bg-cyan-950/15 border-cyan-500/30 hover:border-cyan-500/60'
                          }`}
                          title="Click to jump to line in Diff Editor"
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${
                                isCrit
                                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                                  : isWarn
                                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                  : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                              }`}>
                                {finding.type}
                              </span>
                              <span className="text-xs font-semibold text-slate-200">{finding.title}</span>
                            </div>
                            <span className="text-[10px] font-mono text-cyan-400 hover:underline">
                              {finding.file} {finding.lineNum ? `(L${finding.lineNum})` : ''} ↗
                            </span>
                          </div>

                          <p className="text-xs text-slate-300 mb-3">{finding.reason}</p>

                          <div className="bg-slate-950/80 rounded-lg p-2.5 font-mono text-[11px] text-slate-300 border border-white/5 mb-3 overflow-x-auto">
                            <code>{finding.snippet}</code>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-white/5">
                            <span className="text-[11px] text-slate-400 italic">Fix: {finding.fixSuggestion}</span>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleCopy(finding.fixSuggestion, finding.id); }}
                              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 border border-white/10 transition flex items-center gap-1"
                            >
                              {copiedType === finding.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedType === finding.id ? 'Copied' : 'Copy Fix'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-4 bg-slate-950/60 border-t border-white/10">
                  <div className="bg-slate-900/80 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-bold font-mono ${estimatedLevel.badgeColor}`}>
                          {estimatedLevel.level}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 text-[11px] font-mono border border-violet-500/20">
                          Label: {selectedLabel} · swoc
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-400">{estimatedLevel.points}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed mb-2">
                      {estimatedLevel.description}
                    </p>
                    <div className="text-[11px] text-slate-400 flex items-center justify-between pt-2 border-t border-white/5">
                      <span>Rule check: {parsedDiffData.fileCount} files, {parsedDiffData.totalAdditions + parsedDiffData.totalDeletions} lines delta</span>
                      <span className="text-violet-400 font-medium">Auto-calculated</span>
                    </div>
                  </div>
                </div>

              </div>

            </main>
          </div>
        )}

      </div>

      {/* --- Bottom Docked Bar — Ready PR Spec Preview --- */}
      {activeMode === 'auditor' && (
        <footer className="fixed bottom-0 left-0 lg:left-64 right-0 bg-slate-950/90 backdrop-blur-2xl border-t border-white/10 py-3 px-6 z-30 shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-300 font-mono font-bold text-xs">
                PR
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-200 truncate max-w-sm">
                    {issueTitle}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                    Fixes #{issueNumber}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${estimatedLevel.badgeColor}`}>
                    {estimatedLevel.level}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Ready to submit to <span className="text-slate-300 font-mono">{connectedRepo || 'repository'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleCopy(claimComment, 'dock-claim')}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-white/10 transition flex items-center gap-1.5 shadow-sm"
              >
                {copiedType === 'dock-claim' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-violet-400" />}
                <span>{copiedType === 'dock-claim' ? 'Claim Copied!' : 'Copy Claim Comment'}</span>
              </button>

              <button
                onClick={() => handleCopy(markdownPrSpec, 'dock-md')}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-white/10 transition flex items-center gap-1.5 shadow-sm"
              >
                {copiedType === 'dock-md' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copiedType === 'dock-md' ? 'Markdown Copied!' : 'Copy Markdown'}</span>
              </button>

              <button
                onClick={() => setShowPrModal(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 border border-white/20 transition flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Preview PR Modal</span>
              </button>
            </div>

          </div>
        </footer>
      )}

      {/* --- Complete Preview PR Modal --- */}
      {showPrModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/15 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/60">
              <div className="flex items-center gap-2">
                <GitPullRequest className="w-5 h-5 text-violet-400" />
                <h3 className="font-bold text-sm text-slate-100">Live GitHub-Style SWoC Season 7 PR Preview</h3>
              </div>
              <button
                onClick={() => setShowPrModal(false)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              <div className="bg-slate-950/60 border border-white/10 rounded-xl p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">Interactive Reviewer Checklist</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: 'tested', label: 'Tested locally against staging endpoints' },
                    { key: 'noSecrets', label: 'Verified no unmasked secrets or API keys' },
                    { key: 'formatting', label: 'Follows TypeScript & linting guidelines' },
                    { key: 'docsUpdated', label: 'Updated documentation & SWoC claim labels' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setChecklist(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof checklist] }))}
                      className="flex items-center gap-2.5 text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800/80 border border-white/5 transition"
                    >
                      {checklist[item.key as keyof typeof checklist] ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <span className="text-xs text-slate-200">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">Complete Raw Markdown Specification</label>
                  <button
                    onClick={() => handleCopy(markdownPrSpec, 'modal-md')}
                    className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium"
                  >
                    {copiedType === 'modal-md' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedType === 'modal-md' ? 'Copied Raw Markdown' : 'Copy Raw Markdown'}</span>
                  </button>
                </div>
                <textarea
                  value={markdownPrSpec}
                  onChange={(e) => {}}
                  className="w-full h-64 bg-slate-950 border border-white/10 rounded-xl p-4 font-mono text-xs text-slate-200 focus:outline-none focus:border-violet-500 leading-relaxed resize-none"
                />
              </div>

            </div>

            <div className="px-6 py-4 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
              <span className="text-xs text-slate-400">SWoC Trail: <strong className="text-violet-300">{estimatedLevel.level}</strong></span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const blob = new Blob([markdownPrSpec], { type: 'text/markdown' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    const repoClean = connectedRepo ? connectedRepo.replace('/', '-') : 'local-repo';
                    a.download = `swoc-season7-audit-${repoClean}-pr${issueNumber}.md`;
                    a.click();
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-white/10 transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PR.md</span>
                </button>

                <button
                  onClick={() => {
                    handleCopy(markdownPrSpec, 'modal-md-final');
                    setShowPrModal(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 border border-white/20 transition flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Done & Copy</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- Connect GitHub Repository Modal with Repo Picker --- */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/15 rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/60">
              <div className="flex items-center gap-2">
                {connectStep === 'picking' && (
                  <button
                    onClick={() => setConnectStep('input')}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 mr-1 transition"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <GitPullRequest className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-sm text-slate-100">
                  {connectStep === 'input' ? 'Connect GitHub Repository or Username' : `Select Repository for @${repoInput.replace(/^@/, '')}`}
                </h3>
              </div>
              <button
                onClick={() => setShowConnectModal(false)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {repoError && (
                <div className="bg-rose-950/40 border border-rose-500/40 rounded-xl p-3 text-xs text-rose-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{repoError}</span>
                </div>
              )}

              {connectStep === 'input' ? (
                <div className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Enter just a GitHub username or organization handle (e.g. <code className="text-cyan-400">CoderSoham345</code> or <code className="text-cyan-400">@datazip-inc</code>) to browse and select from all their public repositories, or paste an <code className="text-violet-400">owner/repo</code> / full URL directly.
                  </p>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1">
                      GitHub Handle or Repository URL
                    </label>
                    <input
                      type="text"
                      value={repoInput}
                      onChange={(e) => setRepoInput(e.target.value)}
                      placeholder="CoderSoham345"
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1">
                      Personal Access Token <span className="text-slate-500">(Optional, for private repos or higher rate limits)</span>
                    </label>
                    <input
                      type="password"
                      value={patToken}
                      onChange={(e) => setPatToken(e.target.value)}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={repoSearchQuery}
                      onChange={(e) => setRepoSearchQuery(e.target.value)}
                      placeholder="Filter repositories by name, language, or keyword..."
                      className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                    {filteredUserRepos.length === 0 ? (
                      <div className="text-center py-12 text-slate-400 text-xs">
                        No public repositories found matching your filter.
                      </div>
                    ) : (
                      filteredUserRepos.map((repo: any) => (
                        <button
                          key={repo.id}
                          onClick={() => { fetchRepoData(repo.full_name, patToken); setActiveMode('auditor'); }}
                          className="w-full text-left bg-slate-950/80 hover:bg-slate-800/80 border border-white/10 hover:border-cyan-500/50 rounded-xl p-4 transition flex flex-col gap-2 group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-cyan-300 group-hover:text-cyan-200">
                              {repo.full_name}
                            </span>
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                              {repo.language && (
                                <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
                                  {repo.language}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400/20" />
                                {repo.stargazers_count}
                              </span>
                            </div>
                          </div>
                          {repo.description && (
                            <p className="text-xs text-slate-300 line-clamp-1">{repo.description}</p>
                          )}
                          <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between pt-1 border-t border-white/5">
                            <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                            <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition">Click to Connect & Audit →</span>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}

            </div>

            <div className="px-6 py-4 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {connectStep === 'input' ? 'GitHub REST API v3' : `${userRepos.length} public repositories found`}
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowConnectModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
                >
                  Cancel
                </button>
                {connectStep === 'input' && (
                  <button
                    onClick={handleConnectRepo}
                    disabled={loadingRepo}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg transition flex items-center gap-2 disabled:opacity-50"
                  >
                    {loadingRepo && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{loadingRepo ? 'Fetching...' : 'Fetch Repos / Connect'}</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
