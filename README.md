# Amdox ERP — Vaishnavi's Frontend (v3 — Final)

> **Owner:** Vaishnavi (Frontend Lead)  
> **Spec:** Feature-based modular structure per agreed team architecture  
> **Build:** ✅ 0 TS errors · 14/14 routes · April 2026

---

## ▶️ Quick Start

```bash
npm install
npm run dev     # → http://localhost:3000 → /auth/login
```

### Demo accounts

| Email | Role | Default route |
|---|---|---|
| `admin@amdox.io` | Admin | `/dashboard` |
| `hr.manager@amdox.io` | HR Manager | `/hr/dashboard` |
| `finance@amdox.io` | Finance Analyst | `/finance/dashboard` |
| `supply@amdox.io` | Supply Chain | `/inventory/dashboard` |
| `projects@amdox.io` | Project Manager | `/projects/dashboard` |

**MFA code: `123456`** (any password works for demo)

Switch roles anytime at `/auth/select-role`.

---

## 📁 Folder Structure (Per Agreed Spec)

```
app/                              ← Next.js App Router pages
  layout.tsx + providers.tsx      ← Root layout (React Query)
  page.tsx                        ← → /auth/login
  dashboard/page.tsx              ✅ Vaishnavi
  analytics/page.tsx              ✅ Vaishnavi
  notifications/page.tsx          ✅ Vaishnavi
  reports/page.tsx                ✅ Vaishnavi
  auth/login/page.tsx             ✅ Vaishnavi
  auth/mfa/page.tsx               ✅ Vaishnavi
  auth/select-role/page.tsx       ✅ Vaishnavi
  settings/page.tsx               ✅ Vaishnavi
  hr/dashboard/page.tsx           🔲 Pavithraa (shell ready)
  finance/dashboard/page.tsx      🔲 Pavithraa (shell ready)
  inventory/dashboard/page.tsx    🔲 Kalendra  (shell ready)
  projects/dashboard/page.tsx     🔲 Kalendra  (shell ready)

src/
  modules/                        ← Feature-based core
    dashboard/
      components/
        kpi-cards.tsx             ✅ 4 KPI cards with glow + stagger
        revenue-trend.tsx         ✅ Line chart (revenue/expenses/profit)
        monthly-performance.tsx   ✅ Bar chart (target vs actual)
        quick-access-grid.tsx     ✅ 6-card role-filtered module grid
        activity-feed.tsx         ✅ Timeline with connector lines
    analytics/
      components/
        analytics-kpi.tsx         ✅ 4 API/ML metric cards
        forecast-chart.tsx        ✅ Area chart (predicted vs actual)
        heatmap.tsx               ✅ 7×24 activity heatmap
        sla-rings.tsx             ✅ SVG ring charts per SLA metric
        ai-insights.tsx           ✅ Confidence bars + priority badges
        sla-tracker.tsx           ✅ Progress bar SLA tracker
        system-health.tsx         ✅ Module uptime grid
        charts.tsx                ✅ ModuleUsageChart + DeptBudgetChart
        stats-cards.tsx           ← (keep for backward compat)
        activity-feed.tsx         ← (legacy — use dashboard version)
    hr/components/                🔲 Pavithraa
    finance/components/           🔲 Pavithraa
    inventory/components/         🔲 Kalendra
    projects/components/          🔲 Kalendra
    notifications/components/     🔲 Kalendra
    reports/components/           🔲 (shared)

  shared/
    ui/
      glass-card.tsx              ✅ GlassCard + all Skeleton variants
      badge.tsx                   ✅ RoleBadge + StatusBadge + ModuleChip
      button.tsx                  ✅ 4 variants, 3 sizes, loading state
      input.tsx                   ✅ Label, error, icon slots
      table.tsx                   ✅ Generic typed table w/ skeleton
      modal.tsx                   ✅ Glass modal, keyboard close
      chart-wrapper.tsx           ✅ ChartWrapper + ChartTooltip + TICK_STYLE
    components/
      sidebar.tsx                 ✅ RBAC-driven, role-colored, blended
      navbar.tsx                  ✅ Search + notifs + profile
      app-shell.tsx               ✅ Layout + auth guard + RBAC redirect

  services/
    api.ts                        ✅ Base ApiClient (GET/POST/PUT/DELETE)

  hooks/
    useAuth.ts                    ✅ Role + RBAC + can() helper
    useData.ts                    ✅ 12 React Query hooks
    useDebounce.ts                ✅
    usePagination.ts              ✅
    useModal.ts                   ✅

  store/
    useAuthStore.ts               ✅ Auth + role (persisted)
    useUIStore.ts                 ✅ Sidebar + command
    useNotificationStore.ts       ✅ Notifications (add/read/clear)
    useTenantStore.ts             ✅ Tenant info
    index.ts                      ✅ Barrel re-export

  types/
    index.ts                      ✅ Barrel (all inline types)
    auth.ts                       ✅ Role, User, RoleConfig
    hr.ts                         ✅ Employee, Leave, Payroll
    finance.ts                    ✅ Transaction, Invoice, Summary
    project.ts                    ✅ Project, Task, Milestone
    api.ts                        ✅ ApiResponse, QueryParams

  lib/
    utils.ts                      ✅ cn()
    rbac.ts                       ✅ ROLES + NAV_BY_ROLE + canAccess()
    constants.ts                  ✅ APP_NAME, colors, dimensions
    mock-data.ts                  ✅ All mock data including heatmap

  utils/
    formatters.ts                 ✅ currency, number, percent, initials
    dateUtils.ts                  ✅ formatDate, formatRelative, isOverdue
    validators.ts                 ✅ isEmail, isPhone, isNumericCode

  config/
    env.ts                        ✅ Typed env vars
    featureFlags.ts               ✅ Feature flags map

  styles/
    (globals.css lives in app/ per Next.js convention)
```

---

## 🔐 RBAC System

### Role config (`src/lib/rbac.ts`)

```ts
ROLES.admin.allowedModules = [
  "dashboard","analytics","hr","finance",
  "inventory","projects","reports","notifications","settings"
];
ROLES.hr.allowedModules    = ["hr","analytics","notifications"];
ROLES.finance.allowedModules = ["finance","analytics","reports","notifications"];
ROLES.inventory.allowedModules = ["inventory","analytics","notifications"];
ROLES.projects.allowedModules  = ["projects","analytics","notifications"];
```

### Protecting a page

```tsx
// Any page — add requiredModule to AppShell
export default function MyPage() {
  return (
    <AppShell requiredModule="hr">
      {/* redirects non-HR roles to their defaultRoute */}
    </AppShell>
  );
}
```

### Checking access in a component

```tsx
import { useAuth } from "@/src/hooks/useAuth";

const { can, role, roleCfg } = useAuth();
if (can("finance")) { /* show finance widget */ }
// roleCfg.color → role accent color
// roleCfg.glow  → role glow rgba
```

---

## 👩‍💻 Pavithraa — HR & Finance

### Import these from Vaishnavi's system

```tsx
import { AppShell }    from "@/src/shared/components/app-shell";
import { GlassCard }   from "@/src/shared/ui/glass-card";
import { Button }      from "@/src/shared/ui/button";
import { Table }       from "@/src/shared/ui/table";
import { Input }       from "@/src/shared/ui/input";
import { Modal }       from "@/src/shared/ui/modal";
import { StatusBadge } from "@/src/shared/ui/badge";
import { ChartWrapper, ChartTooltip, TICK_STYLE } from "@/src/shared/ui/chart-wrapper";
import { cn }          from "@/src/lib/utils";
import type { Employee, Transaction, Invoice } from "@/src/types";
```

### Table usage

```tsx
<Table<Employee>
  keyField="id"
  columns={[
    { key:"name",       header:"Name" },
    { key:"department", header:"Department" },
    { key:"status",     header:"Status", render: (v) => <StatusBadge status={String(v)} /> },
    { key:"salary",     header:"Salary",  align:"right",
      render: (v) => <span className="font-mono">{fmt.currency(Number(v))}</span> },
  ]}
  data={employees ?? []}
  loading={isLoading}
/>
```

### Add your hooks to `src/hooks/useData.ts`

```ts
export const useEmployees    = () => useQuery({ queryKey:["employees"],    queryFn: async () => { await delay(600); return employees; } });
export const useTransactions = () => useQuery({ queryKey:["transactions"], queryFn: async () => { await delay(600); return transactions; } });
export const useInvoices     = () => useQuery({ queryKey:["invoices"],     queryFn: async () => { await delay(600); return invoices; } });
```

### Add mock data to `src/lib/mock-data.ts`

```ts
export const employees: Employee[]    = [ /* ... */ ];
export const transactions: Transaction[] = [ /* ... */ ];
export const invoices: Invoice[]      = [ /* ... */ ];
```

---

## 🚀 Kalendra — Inventory, Projects, Notifications

### StatusBadge statuses

```tsx
// Inventory
<StatusBadge status="in-stock" />      // emerald
<StatusBadge status="low-stock" />     // amber
<StatusBadge status="out-of-stock" />  // pink
<StatusBadge status="critical" />      // rose

// Projects
<StatusBadge status="in-progress" />   // blue
<StatusBadge status="completed" />     // emerald
<StatusBadge status="on-hold" />       // orange
<StatusBadge status="planning" />      // violet

// Priority
<StatusBadge status="high" />          // rose
<StatusBadge status="medium" />        // amber
<StatusBadge status="low" />           // muted
```

### Notifications — add from any module

```tsx
import { useNotifStore } from "@/src/store/useNotificationStore";

const { addNotif } = useNotifStore();
addNotif({
  title: "Reorder created",
  body: "PO-4422 sent to Nexus Supplies",
  time: "just now", read: false, kind: "success", module: "Inventory",
});
```

### Add your hooks to `src/hooks/useData.ts`

```ts
export const useInventory = () => useQuery({ queryKey:["inventory"], queryFn: async () => { await delay(600); return inventory; } });
export const useProjects  = () => useQuery({ queryKey:["projects"],  queryFn: async () => { await delay(600); return projects; } });
```

---

## 🎨 Design System Reference

### Glass surfaces

```css
.glass           /* light glass: inputs, sidebar items */
.glass-strong    /* heavy glass: modals, dropdowns */
.glass-card      /* card: auto hover lift + glow */
.glass-sidebar   /* sidebar background */
```

### GlassCard props

```tsx
<GlassCard
  padding="sm|md|lg|none"   // default: md
  glow="#34d399"            // hex accent for border glow
  hover={true}              // enable hover lift (default: true)
  onClick={() => {}}        // makes cursor-pointer
>
```

### Role accent colors

```
admin     → #4f8ef7  (blue)
hr        → #a78bfa  (violet)
finance   → #34d399  (emerald)
inventory → #fbbf24  (amber)
projects  → #f472b6  (pink)
```

### Typography

```
font-display → Syne          (h1-h3 only)
font-sans    → Plus Jakarta Sans (body)
font-mono    → JetBrains Mono   (numbers, labels, badges)
```

### Animation utilities

```css
.stagger-children      /* parent — children animate in sequence */
.shimmer               /* skeleton loading effect */
animate-[fade-in_0.4s_ease_forwards]   /* page entry */
animate-[scale-in_0.2s_ease_forwards]  /* modal/card entry */
```

---

## 📦 Libraries (Team Consistency Reference)

| Package | Version | Purpose | Notes |
|---|---|---|---|
| `next` | 16.x | App Router | |
| `react` + `react-dom` | 19.x | Framework | |
| `typescript` | 5.x | Types | |
| `tailwindcss` | 4.x | Styling | Config: `tailwind.config.ts` |
| `recharts` | 3.x | **All charts** | Only this — no Chart.js |
| `zustand` | 5.x | Client state | Split stores in `src/store/` |
| `@tanstack/react-query` | 5.x | Server state | Hooks in `src/hooks/useData.ts` |
| `lucide-react` | 1.x | **All icons** | Only this — no Heroicons |
| `clsx` + `tailwind-merge` | latest | `cn()` utility | |
| `class-variance-authority` | 0.7.x | Component variants | Ready to use |
| **Google Fonts** (CSS) | — | Syne · Plus Jakarta Sans · JetBrains Mono | |

---

## ✅ Build Status

```
✓ TypeScript    — 0 errors
✓ Next.js build — 14/14 routes compiled
✓ RBAC          — 5 roles, route guards active
✓ Glassmorphism — sidebar blend, card glow hover
✓ New in v3     — Heatmap, SLA rings, Reports page,
                  Notifications page, split stores,
                  full shared UI library (Button/Input/Table/Modal/ChartWrapper)
```
