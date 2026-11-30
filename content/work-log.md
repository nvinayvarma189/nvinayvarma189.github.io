+++
title = "Work Log"
description = "Things I've built and experimented with"
in_search_index = true
template = "work-log.html"
# Keep old routes redirecting here.
aliases = ["projects", "work-highlights"]

[extra]
# Work posts from X, newest first. Add new entries at the top.
# context is Job or Personal: whose time it was, not which company.
# tags can repeat across posts. Secrets Vault is both product engineering and infrastructure.
# The time-of-day picker is Personal: the post never names a product and it sits with the NoVoids calendar work.
# Set highlight = true to feature a post in the Work Log and include it in the Highlights filter.
entries = [
  { title = "Comment Chips Drop-In Motion", date = "Sep 2026", context = "Job", tags = ["Design engineering"], summary = "Motion prototype where visual comments smoothly drop into the chat input as chips during project creation and requirements gathering.", url = "https://x.com/roronoazoro_189/status/2105130531172069826" },
  { title = "Natural-Language Task Scheduling", date = "Sep 2026", context = "Personal", tags = ["Product engineering"], summary = "Todoist-inspired date parsing ('tomorrow 9am', 'next Monday at 2') built with chrono-node so captured tasks get scheduled with zero friction.", url = "https://x.com/roronoazoro_189/status/2098969932256145902" },
  { title = "Managing Context for Large Files", date = "Sep 2026", context = "Job", tags = ["Agents"], summary = "How QwikBuild keeps one long-running agent thread usable with huge files: store them as durable artifacts, start summaries immediately without dropping the original, and compact context while the agent can still reach the source.", url = "https://x.com/i/article/2098430543276945408", highlight = true },
  { title = "Web of Vinay (Browser Extension)", date = "Sep 2026", context = "Personal", tags = ["Design engineering"], summary = "Personal browser extension for fixing everyday UX paper-cuts across the web, starting with Reddit-style collapsible comment threads for Hacker News.", url = "https://x.com/roronoazoro_189/status/2098245144046641334" },
  { title = "Turn Navigation for Long Agent Threads", date = "Sep 2026", context = "Job", tags = ["Agents"], summary = "Lightweight jump navigation for single-thread projects so users can move across long, context-compacted workflows without splitting conversations.", url = "https://x.com/roronoazoro_189/status/2095413988574024164" },
  { title = "Rollback Motion Concept", date = "Aug 2026", context = "Job", tags = ["Design engineering"], summary = "Interaction and transition study exploring how rolling back agent checkpoints should feel inside the workspace.", url = "https://x.com/roronoazoro_189/status/2094258885721031137" },
  { title = "Time-of-Day Ambient Time Picker", date = "Aug 2026", context = "Personal", tags = ["Design engineering"], summary = "Atmospheric time picker where start and end times cast color-tinted light based on the hour and blend into gradients when ranges overlap.", url = "https://x.com/roronoazoro_189/status/2093556749907193935" },
  { title = "Conversation & Code Checkpoints", date = "Aug 2026", context = "Job", tags = ["Agents"], summary = "Time-travel rollback that restores both conversation context and code to an earlier turn, redeploys the snapshot, and preserves discarded work on a backup branch.", url = "https://x.com/roronoazoro_189/status/2092812116512350292", highlight = true },
  { title = "Notion-Style Rich-Text Editor", date = "Aug 2026", context = "Personal", tags = ["Design engineering"], summary = "Markdown and rich-text task editing built on TipTap and Novel, ironing out cursor and formatting edge cases through automated Computer Use checks.", url = "https://x.com/roronoazoro_189/status/2091359781575668022" },
  { title = "Expressive Voice Input Effects", date = "Aug 2026", context = "Job", tags = ["Design engineering"], summary = "Playful console alternatives to standard audio bars: falling sakura petals, water ripples, and lightning reacting to live speech.", url = "https://x.com/roronoazoro_189/status/2090635008285483320" },
  { title = "Task Modal UI Redesign", date = "Aug 2026", context = "Personal", tags = ["Design engineering"], summary = "Before-and-after redesign of the task modal using design-engineering guidelines and visual self-verification loops to strip away generic AI UI clutter.", url = "https://x.com/roronoazoro_189/status/2090272621992509456", highlight = true },
  { title = "Voice & Screenshot Visual Feedback", date = "Aug 2026", context = "Job", tags = ["Agents"], summary = "Upgraded Visual Feedback so users can speak comments (powered by Sarvam Saaras v4) or attach screenshots and hand full context straight to AgentQ.", url = "https://x.com/roronoazoro_189/status/2088907993127788731", highlight = true },
  { title = "NoVoids Logo Direction", date = "Jul 2026", context = "Personal", tags = ["Design engineering"], summary = "Directed an AI logo process for NoVoids until a notebook aesthetic, cursive NV, and blue and red ruled lines replaced generic spiral marks that looked like every other assistant app.", url = "https://x.com/i/article/2075895559341432832" },
  { title = "Personal Chess Puzzle App", date = "Jun 2026", context = "Personal", tags = ["Product engineering"], summary = "Built and deployed a custom mate-in-1/2 chess tactics trainer end-to-end on QwikBuild in ~1.5 hours to replace paid daily puzzle caps.", url = "https://x.com/roronoazoro_189/status/2064905460113956951" },
  { title = "NoVoids Mobile Companion", date = "Jun 2026", context = "Personal", tags = ["Product engineering"], summary = "Started a React Native / Expo mobile companion so calendar-timeboxed tasks stay accessible on the go.", url = "https://x.com/roronoazoro_189/status/2062940469961859515" },
  { title = "NoVoids: Personal Todo & Calendar App", date = "May 2026", context = "Personal", tags = ["Product engineering"], summary = "Built a personal-first productivity app centered on calendar timeboxing and daily consistency without team-management bloat.", url = "https://x.com/roronoazoro_189/status/2058979396367909279", highlight = true },
  { title = "Visual Feedback v1", date = "May 2026", context = "Job", tags = ["Agents"], summary = "Point-and-comment directly on a live app preview so AgentQ gets exact element and visual context instead of long text bug descriptions.", url = "https://x.com/roronoazoro_189/status/2057360247849906491", highlight = true },
  { title = "Secrets Vault", date = "May 2026", context = "Job", tags = ["Product engineering", "Infrastructure"], summary = "Encrypted, versioned secrets management (OpenBao) letting agents wire up third-party APIs by key name while secret values inject only at deploy time.", url = "https://x.com/roronoazoro_189/status/2050213351750570248", highlight = true },
]
+++
