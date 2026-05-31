'use client';

import { useState } from 'react';

const layers = [
  {
    id: 'client',
    label: 'Client Layer',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    nodes: [
      {
        title: 'Customer Mobile App',
        subtitle: 'iOS & Android (React Native)',
        pills: ['Discovery', 'Booking', 'Payments'],
        icon: '📱',
      },
      {
        title: 'Business Owner App',
        subtitle: 'iOS & Android (React Native)',
        pills: ['POS', 'Inventory', 'Analytics'],
        icon: '🏪',
      },
      {
        title: 'Admin Web Dashboard',
        subtitle: 'Next.js Web App',
        pills: ['RBAC', 'Reports', 'Config'],
        icon: '🖥️',
      },
    ],
  },
  {
    id: 'gateway',
    label: 'API Gateway & Auth Layer',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    borderColor: '#DDD6FE',
    nodes: [
      {
        title: 'API Gateway',
        subtitle: 'Rate limiting, routing, versioning',
        pills: ['/api/v1/*'],
        icon: '🔀',
      },
      {
        title: 'Auth Service',
        subtitle: 'JWT tokens, session management',
        pills: ['JWT', 'RBAC', 'OAuth'],
        icon: '🔐',
      },
      {
        title: 'Offline Sync Engine',
        subtitle: 'Queue & conflict resolution',
        pills: ['Offline-first', 'Cloud Sync'],
        icon: '🔄',
      },
    ],
  },
  {
    id: 'services',
    label: 'Core Services Layer',
    color: '#059669',
    bgColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    nodes: [
      {
        title: 'Onboarding Service',
        subtitle: 'Business profiles & KYC',
        pills: ['POST /register', 'POST /verify'],
        icon: '✅',
      },
      {
        title: 'Discovery Service',
        subtitle: 'Geo-search & map listings',
        pills: ['GET /nearby', 'GET /search'],
        icon: '🗺️',
      },
      {
        title: 'Catalog Service',
        subtitle: 'Products, services & pricing',
        pills: ['GET /catalog', 'POST /item'],
        icon: '📋',
      },
      {
        title: 'Booking & Order Service',
        subtitle: 'Appointments & order lifecycle',
        pills: ['POST /book', 'GET /orders'],
        icon: '📅',
      },
      {
        title: 'Payment Service',
        subtitle: 'Mobile money orchestration',
        pills: ['POST /pay', 'GET /status'],
        icon: '💳',
      },
      {
        title: 'POS & Inventory Service',
        subtitle: 'Sales tracking & stock levels',
        pills: ['POST /sale', 'GET /stock'],
        icon: '📦',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & Storage Layer',
    color: '#D97706',
    bgColor: '#FFFBEB',
    borderColor: '#FDE68A',
    nodes: [
      {
        title: 'PostgreSQL (Primary DB)',
        subtitle: 'Users, orders, businesses, payments',
        pills: ['Neon DB', 'Serverless'],
        icon: '🗄️',
      },
      {
        title: 'Redis Cache',
        subtitle: 'Sessions, rate limits, hot data',
        pills: ['TTL Cache', 'Pub/Sub'],
        icon: '⚡',
      },
      {
        title: 'Object Storage',
        subtitle: 'Images, receipts, documents',
        pills: ['CDN', 'S3-compatible'],
        icon: '🪣',
      },
    ],
  },
  {
    id: 'external',
    label: 'Third-Party Integrations',
    color: '#DB2777',
    bgColor: '#FDF2F8',
    borderColor: '#FBCFE8',
    nodes: [
      {
        title: 'MTN MoMo',
        subtitle: 'Mobile money payments',
        pills: ['Payment Gateway'],
        icon: '🟡',
      },
      {
        title: 'Orange Money',
        subtitle: 'Mobile money payments',
        pills: ['Payment Gateway'],
        icon: '🟠',
      },
      {
        title: 'Google Maps API',
        subtitle: 'Business discovery & geo-search',
        pills: ['Maps', 'Places'],
        icon: '📍',
      },
      {
        title: 'Firebase / Push',
        subtitle: 'Notifications & real-time updates',
        pills: ['FCM', 'WebSockets'],
        icon: '🔔',
      },
      {
        title: 'SMS Gateway',
        subtitle: 'OTP, alerts & receipts',
        pills: ["Twilio / Africa's Talking"],
        icon: '💬',
      },
    ],
  },
];

const tabs = ['Overview', 'Data Flow', 'Tech Stack', 'Security'];

export default function FlexmotArchitecture() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-inter">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
              <span className="text-white text-sm font-bold">F</span>
            </div>
            <div>
              <h1 className="text-base font-semibold text-[#111827] leading-none">Flexmot</h1>
              <p className="text-xs text-[#6B7280] mt-0.5">System Architecture Document</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-xs text-[#6B7280] inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              v1.0 — MVP Phase 1
            </span>
            <span className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-xs text-[#6B7280]">
              May 2026
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm -mb-[1px] border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'text-[#111827] font-medium border-[#2563EB]'
                    : 'text-[#6B7280] font-normal border-transparent hover:text-[#374151]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 bg-[#EFF6FF] text-[#2563EB] rounded-full px-3 py-1.5 text-sm font-medium mb-3">
            <span>⚡</span>
            High-Level System Design
          </div>
          <h2 className="text-3xl font-semibold text-[#111827] tracking-tight">
            Flexmot Platform Architecture
          </h2>
          <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">
            A multi-tenant, offline-first service platform for SMBs across Sub-Saharan Africa.
            Designed for resilience, mobile-first access, and mobile money integration.
          </p>
        </div>

        {activeTab === 'Overview' && (
          <div className="space-y-4">
            {layers.map((layer, li) => (
              <div key={layer.id}>
                {/* Arrow connector */}
                {li > 0 && (
                  <div className="flex justify-center my-1">
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-px h-4 bg-[#E5E7EB]"></div>
                      <svg
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        className="text-[#9CA3AF]"
                      >
                        <path
                          d="M1 1L5 5L9 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Layer Card */}
                <div
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: layer.bgColor,
                    borderColor: layer.borderColor,
                  }}
                >
                  {/* Layer Header */}
                  <div className="flex items-center gap-2 mb-4">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: layer.color }}
                    ></div>
                    <span
                      className="text-xs font-medium uppercase tracking-wider"
                      style={{ color: layer.color }}
                    >
                      {layer.label}
                    </span>
                  </div>

                  {/* Nodes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {layer.nodes.map((node) => (
                      <div
                        key={node.title}
                        className="bg-white rounded-xl border border-[#E5E7EB] p-4 hover:border-[#D1D5DB] transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl leading-none mt-0.5">{node.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#111827] leading-tight">
                              {node.title}
                            </p>
                            <p className="text-xs text-[#6B7280] mt-0.5 leading-snug">
                              {node.subtitle}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {node.pills.map((pill) => (
                                <span
                                  key={pill}
                                  className="bg-white border border-[#E5E7EB] rounded-full px-2 py-0.5 text-xs text-[#6B7280]"
                                >
                                  {pill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Data Flow' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-semibold text-[#111827] mb-1">Request Lifecycle</h3>
              <p className="text-sm text-[#6B7280] mb-6">
                How a typical customer action travels through the Flexmot platform.
              </p>

              <div className="space-y-0">
                {[
                  {
                    step: '01',
                    actor: 'Customer App',
                    action: 'Initiates HTTPS request',
                    detail: 'TLS 1.3 encrypted. JWT attached in Authorization header.',
                    color: '#2563EB',
                  },
                  {
                    step: '02',
                    actor: 'API Gateway',
                    action: 'Rate limit check + routing',
                    detail:
                      'Validates origin, applies rate limiting (100 req/min), routes to service.',
                    color: '#7C3AED',
                  },
                  {
                    step: '03',
                    actor: 'Auth Service',
                    action: 'JWT validation + RBAC check',
                    detail: 'Decodes token, checks role permissions, attaches user context.',
                    color: '#7C3AED',
                  },
                  {
                    step: '04',
                    actor: 'Core Service',
                    action: 'Business logic execution',
                    detail:
                      'e.g. Booking Service reserves slot, checks availability, creates record.',
                    color: '#059669',
                  },
                  {
                    step: '05',
                    actor: 'PostgreSQL',
                    action: 'Persistent data write/read',
                    detail: 'Parameterised query via connection pool. Transaction if multi-table.',
                    color: '#D97706',
                  },
                  {
                    step: '06',
                    actor: 'Payment Service',
                    action: 'Mobile money API call',
                    detail: 'Async call to MTN MoMo or Orange Money. Webhook updates order status.',
                    color: '#DB2777',
                  },
                  {
                    step: '07',
                    actor: 'Customer App',
                    action: 'Response rendered',
                    detail:
                      'Structured JSON response. UI updates. Offline queue cleared if syncing.',
                    color: '#2563EB',
                  },
                ].map((item, i, arr) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.step}
                      </div>
                      {i < arr.length - 1 && <div className="w-px flex-1 bg-[#E5E7EB] my-1"></div>}
                    </div>
                    <div className="pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-xs font-medium uppercase tracking-wider"
                          style={{ color: item.color }}
                        >
                          {item.actor}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#111827]">{item.action}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Offline sync */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-semibold text-[#111827] mb-1">
                Offline-First Sync Strategy
              </h3>
              <p className="text-sm text-[#6B7280] mb-5">
                How Flexmot handles poor or zero connectivity environments.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Write to Local Store',
                    detail:
                      'All actions (orders, sales, bookings) are written to a local SQLite queue first.',
                    icon: '💾',
                  },
                  {
                    title: 'Conflict Detection',
                    detail:
                      'On reconnect, delta changes are compared against server state using vector clocks.',
                    icon: '⚖️',
                  },
                  {
                    title: 'Cloud Merge',
                    detail:
                      'Conflicts resolved server-side. Last-write-wins for most fields; manual for payments.',
                    icon: '☁️',
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] p-4"
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <p className="text-sm font-semibold text-[#111827] mt-2">{c.title}</p>
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Tech Stack' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                category: 'Frontend / Mobile',
                items: [
                  {
                    name: 'React Native + Expo',
                    role: 'Cross-platform iOS & Android app',
                  },
                  {
                    name: 'Next.js 16 (App Router)',
                    role: 'Admin web dashboard & marketing site',
                  },
                  {
                    name: 'Tailwind CSS',
                    role: 'Utility-first styling system',
                  },
                  {
                    name: 'TanStack Query',
                    role: 'Server state management & caching',
                  },
                ],
                icon: '📱',
                color: '#2563EB',
              },
              {
                category: 'Backend / API',
                items: [
                  {
                    name: 'Next.js API Routes',
                    role: 'Serverless REST API endpoints',
                  },
                  {
                    name: 'Better Auth',
                    role: 'Authentication & session management',
                  },
                  {
                    name: 'JWT + RBAC',
                    role: 'Role-based access control',
                  },
                  {
                    name: 'Zod',
                    role: 'Request validation & schema enforcement',
                  },
                ],
                icon: '⚙️',
                color: '#7C3AED',
              },
              {
                category: 'Database & Storage',
                items: [
                  {
                    name: 'PostgreSQL (Neon DB)',
                    role: 'Primary relational database',
                  },
                  {
                    name: 'Redis',
                    role: 'Cache, sessions, rate limiting',
                  },
                  {
                    name: 'Uploadcare / S3',
                    role: 'Object storage for media & docs',
                  },
                  {
                    name: 'SQLite (device-local)',
                    role: 'Offline-first local queue',
                  },
                ],
                icon: '🗄️',
                color: '#D97706',
              },
              {
                category: 'Integrations',
                items: [
                  {
                    name: 'MTN MoMo API',
                    role: 'Mobile money collection & disbursement',
                  },
                  {
                    name: 'Orange Money API',
                    role: 'Secondary mobile money provider',
                  },
                  {
                    name: 'Google Maps Platform',
                    role: 'Business discovery & geo-search',
                  },
                  {
                    name: "Africa's Talking",
                    role: 'SMS OTP & receipt delivery',
                  },
                ],
                icon: '🔌',
                color: '#DB2777',
              },
              {
                category: 'Infrastructure & DevOps',
                items: [
                  {
                    name: 'Vercel',
                    role: 'Web & API hosting with edge functions',
                  },
                  {
                    name: 'Expo EAS',
                    role: 'Mobile CI/CD & app store publishing',
                  },
                  {
                    name: 'GitHub Actions',
                    role: 'Automated testing & deployment pipeline',
                  },
                  {
                    name: 'Sentry',
                    role: 'Error monitoring & crash reporting',
                  },
                ],
                icon: '🚀',
                color: '#059669',
              },
              {
                category: 'Security',
                items: [
                  {
                    name: 'TLS 1.3',
                    role: 'All transport encrypted end-to-end',
                  },
                  {
                    name: 'JWT (RS256)',
                    role: 'Asymmetric signed access tokens',
                  },
                  {
                    name: 'Argon2',
                    role: 'Password hashing (OWASP recommended)',
                  },
                  {
                    name: 'OWASP Top 10',
                    role: 'Security checklist applied at code review',
                  },
                ],
                icon: '🔐',
                color: '#DC2626',
              },
            ].map((stack) => (
              <div key={stack.category} className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">{stack.icon}</span>
                  <h3 className="text-base font-semibold text-[#111827]">{stack.category}</h3>
                </div>
                <div className="space-y-2">
                  {stack.items.map((item) => (
                    <div key={item.name} className="flex items-start gap-2 py-1">
                      <span className="text-[#9CA3AF] mr-1 mt-0.5 text-sm leading-none">-</span>
                      <div>
                        <span className="text-sm font-medium text-[#111827]">{item.name}</span>
                        <span className="text-sm text-[#6B7280]"> — {item.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Security' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {[
                {
                  title: 'Authentication',
                  icon: '🔐',
                  items: [
                    'JWT tokens with RS256 asymmetric signing',
                    'Short-lived access tokens (15 min TTL)',
                    'Refresh token rotation on each use',
                    'Argon2id password hashing',
                    'SMS OTP for mobile number verification',
                  ],
                },
                {
                  title: 'Authorisation (RBAC)',
                  icon: '🛡️',
                  items: [
                    'Roles: Super Admin, Business Owner, Staff, Customer',
                    'Permissions checked at API gateway level',
                    'Business-scoped data isolation (tenant separation)',
                    "Staff can only access their business's data",
                    'Audit log for all privileged actions',
                  ],
                },
                {
                  title: 'Transport & Data',
                  icon: '🔒',
                  items: [
                    'TLS 1.3 on all client-server communication',
                    'Database credentials via environment secrets',
                    'PII fields encrypted at rest (AES-256)',
                    'No sensitive data in logs or error messages',
                    'HTTPS-only enforced via HSTS headers',
                  ],
                },
                {
                  title: 'API Security',
                  icon: '🚧',
                  items: [
                    'Rate limiting: 100 req/min per user',
                    'Input validation with Zod on every endpoint',
                    'Parameterised SQL queries (no raw input)',
                    'CORS policy restricted to known origins',
                    'Webhook signatures verified (HMAC-SHA256)',
                  ],
                },
                {
                  title: 'Payment Security',
                  icon: '💳',
                  items: [
                    'No card data stored — mobile money only',
                    'Payment initiated server-side only',
                    'MoMo/Orange callback verified by signature',
                    'Idempotency keys prevent double charges',
                    'Transaction logs immutable (append-only)',
                  ],
                },
                {
                  title: 'Compliance & Ops',
                  icon: '📋',
                  items: [
                    'OWASP Top 10 reviewed at each sprint',
                    'Dependency vulnerability scanning (npm audit)',
                    'Penetration test planned before Phase 1 launch',
                    'Data residency aligned to local regulations',
                    'GDPR-lite: user data deletion on request',
                  ],
                },
              ].map((section) => (
                <div
                  key={section.title}
                  className="bg-white rounded-xl border border-[#E5E7EB] p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">{section.icon}</span>
                    <h3 className="text-base font-semibold text-[#111827]">{section.title}</h3>
                  </div>
                  <div className="space-y-1.5">
                    {section.items.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <span className="text-[#9CA3AF] text-sm leading-5 shrink-0">-</span>
                        <p className="text-sm text-[#6B7280] leading-5">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Threat model */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-semibold text-[#111827] mb-1">
                Key Threat Mitigations
              </h3>
              <p className="text-sm text-[#6B7280] mb-5">
                Primary risk vectors and how Flexmot addresses each.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6">
                        Threat
                      </th>
                      <th className="text-left text-xs font-medium text-[#6B7280] pb-3 pr-6">
                        Risk
                      </th>
                      <th className="text-left text-xs font-medium text-[#6B7280] pb-3">
                        Mitigation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {[
                      {
                        threat: 'Credential stuffing',
                        risk: 'High',
                        riskColor: '#DC2626',
                        mitigation: 'Rate limiting + account lockout after 5 failures',
                      },
                      {
                        threat: 'Payment fraud',
                        risk: 'High',
                        riskColor: '#DC2626',
                        mitigation: 'Server-side payment init + idempotency keys',
                      },
                      {
                        threat: 'SQL Injection',
                        risk: 'Medium',
                        riskColor: '#D97706',
                        mitigation: 'Parameterised queries enforced via ORM/sql util',
                      },
                      {
                        threat: 'Data breach',
                        risk: 'Medium',
                        riskColor: '#D97706',
                        mitigation: 'Encryption at rest + minimal PII collection',
                      },
                      {
                        threat: 'Insider access',
                        risk: 'Low',
                        riskColor: '#059669',
                        mitigation: 'RBAC + audit logs + principle of least privilege',
                      },
                    ].map((row) => (
                      <tr key={row.threat}>
                        <td className="py-3 pr-6 text-[#111827] font-medium">{row.threat}</td>
                        <td className="py-3 pr-6">
                          <span className="bg-white border border-[#E5E7EB] rounded-full px-2.5 py-0.5 text-xs font-medium inline-flex items-center gap-1.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: row.riskColor }}
                            ></span>
                            {row.risk}
                          </span>
                        </td>
                        <td className="py-3 text-[#6B7280]">{row.mitigation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[#9CA3AF]">
            Flexmot Platform — High-Level System Architecture — For internal review only
          </p>
          <div className="flex items-center gap-2">
            <span className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-xs text-[#6B7280] inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>
              Stage 0 — Technical Foundation
            </span>
            <span className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-xs text-[#6B7280]">
              Draft
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
