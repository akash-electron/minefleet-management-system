'use client';

import React, { useState } from 'react';
import { Code2, Database, Server, MapPin, AlertCircle } from 'lucide-react';

const docs = ['Architecture', 'API Overview', 'Database', 'Deployment', 'Monitoring'];

export default function Documentation() {
  const [activeDoc, setActiveDoc] = useState('Architecture');

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Documentation</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Technical documentation and system architecture</p>
      </div>

      {/* Doc Navigation */}
      <div className="flex flex-wrap gap-2 rounded-lg border border-slate-700 bg-slate-900 p-2 overflow-x-auto">
        {docs.map((doc) => (
          <button
            key={doc}
            onClick={() => setActiveDoc(doc)}
            className={`rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors flex-shrink-0 ${
              activeDoc === doc
                ? 'bg-orange-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {doc}
          </button>
        ))}
      </div>

      {/* Architecture */}
      {activeDoc === 'Architecture' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
            <h2 className="mb-4 text-xl sm:text-2xl font-semibold text-white flex items-center gap-2">
              <Server className="h-5 sm:h-6 w-5 sm:w-6 text-orange-500" />
              System Architecture
            </h2>

            <div className="space-y-6">
              {/* Architecture Diagram */}
              <div className="overflow-x-auto">
                <div className="min-w-full rounded-lg border border-slate-700 bg-slate-800 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 rounded-lg border-2 border-orange-500 bg-orange-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">Web Dashboard</p>
                        <p className="text-xs text-slate-400">React + Next.js</p>
                      </div>
                      <div className="text-slate-500">→</div>
                      <div className="flex-1 rounded-lg border-2 border-blue-500 bg-blue-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">API Gateway</p>
                        <p className="text-xs text-slate-400">REST/GraphQL</p>
                      </div>
                      <div className="text-slate-500">→</div>
                      <div className="flex-1 rounded-lg border-2 border-green-500 bg-green-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">Backend Services</p>
                        <p className="text-xs text-slate-400">Node.js/Python</p>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div className="text-slate-500">↓</div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 rounded-lg border-2 border-purple-500 bg-purple-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">GPS Tracking</p>
                        <p className="text-xs text-slate-400">Real-time Location</p>
                      </div>
                      <div className="text-slate-500">↔</div>
                      <div className="flex-1 rounded-lg border-2 border-cyan-500 bg-cyan-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">Data Storage</p>
                        <p className="text-xs text-slate-400">PostgreSQL</p>
                      </div>
                      <div className="text-slate-500">↔</div>
                      <div className="flex-1 rounded-lg border-2 border-pink-500 bg-pink-900 bg-opacity-30 p-4 text-center">
                        <p className="font-semibold text-white">Cache Layer</p>
                        <p className="text-xs text-slate-400">Redis</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-2 font-semibold text-white">Frontend Layer</h3>
                  <ul className="space-y-1 text-sm text-slate-400">
                    <li>• Next.js 16 (React 19)</li>
                    <li>• TypeScript</li>
                    <li>• Tailwind CSS</li>
                    <li>• Recharts for visualization</li>
                    <li>• Real-time WebSocket updates</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-2 font-semibold text-white">Backend Services</h3>
                  <ul className="space-y-1 text-sm text-slate-400">
                    <li>• Fleet Management API</li>
                    <li>• GPS Tracking Service</li>
                    <li>• Toll Integration Service</li>
                    <li>• Alert Engine</li>
                    <li>• Analytics Processor</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-2 font-semibold text-white">Data Layer</h3>
                  <ul className="space-y-1 text-sm text-slate-400">
                    <li>• PostgreSQL (Primary)</li>
                    <li>• Redis (Caching)</li>
                    <li>• TimescaleDB (Metrics)</li>
                    <li>• S3 (File Storage)</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-2 font-semibold text-white">Infrastructure</h3>
                  <ul className="space-y-1 text-sm text-slate-400">
                    <li>• AWS EC2 (Compute)</li>
                    <li>• Load Balancer</li>
                    <li>• CDN for static assets</li>
                    <li>• Multi-region deployment</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* API Overview */}
      {activeDoc === 'API Overview' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white flex items-center gap-2">
              <Code2 className="h-6 w-6 text-blue-500" />
              API Endpoints
            </h2>

            <div className="space-y-4">
              {[
                {
                  category: 'Fleet Management',
                  endpoints: [
                    { method: 'GET', path: '/api/trucks', desc: 'List all trucks' },
                    { method: 'GET', path: '/api/trucks/:id', desc: 'Get truck details' },
                    { method: 'POST', path: '/api/trucks', desc: 'Create new truck' },
                    { method: 'PUT', path: '/api/trucks/:id', desc: 'Update truck' },
                  ],
                },
                {
                  category: 'Tracking',
                  endpoints: [
                    { method: 'GET', path: '/api/tracking/live', desc: 'Get real-time locations' },
                    { method: 'GET', path: '/api/tracking/history/:id', desc: 'Get location history' },
                    { method: 'POST', path: '/api/tracking/update', desc: 'Update location' },
                  ],
                },
                {
                  category: 'Trips',
                  endpoints: [
                    { method: 'GET', path: '/api/trips', desc: 'List trips' },
                    { method: 'POST', path: '/api/trips', desc: 'Create trip' },
                    { method: 'PUT', path: '/api/trips/:id', desc: 'Update trip status' },
                  ],
                },
                {
                  category: 'Tolls',
                  endpoints: [
                    { method: 'GET', path: '/api/tolls', desc: 'List toll transactions' },
                    { method: 'POST', path: '/api/tolls', desc: 'Record toll transaction' },
                    { method: 'GET', path: '/api/tolls/report', desc: 'Get toll report' },
                  ],
                },
              ].map((section, idx) => (
                <div key={idx} className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-3 font-semibold text-orange-400">{section.category}</h3>
                  <div className="space-y-2">
                    {section.endpoints.map((ep, i) => (
                      <div key={i} className="flex flex-col gap-1 text-sm">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs font-bold px-2 py-1 rounded ${
                              ep.method === 'GET'
                                ? 'bg-blue-900 text-blue-200'
                                : ep.method === 'POST'
                                  ? 'bg-green-900 text-green-200'
                                  : 'bg-yellow-900 text-yellow-200'
                            }`}
                          >
                            {ep.method}
                          </span>
                          <code className="font-mono text-slate-300">{ep.path}</code>
                        </div>
                        <p className="text-xs text-slate-400 ml-14">{ep.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Database */}
      {activeDoc === 'Database' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white flex items-center gap-2">
              <Database className="h-6 w-6 text-cyan-500" />
              Database Schema
            </h2>

            <div className="space-y-4">
              {[
                {
                  table: 'trucks',
                  columns: [
                    { name: 'id', type: 'UUID', pk: true },
                    { name: 'registration_number', type: 'VARCHAR', pk: false },
                    { name: 'capacity', type: 'DECIMAL', pk: false },
                    { name: 'status', type: 'ENUM', pk: false },
                    { name: 'current_load', type: 'DECIMAL', pk: false },
                    { name: 'created_at', type: 'TIMESTAMP', pk: false },
                  ],
                },
                {
                  table: 'trips',
                  columns: [
                    { name: 'id', type: 'UUID', pk: true },
                    { name: 'truck_id', type: 'UUID FK', pk: false },
                    { name: 'start_location', type: 'VARCHAR', pk: false },
                    { name: 'end_location', type: 'VARCHAR', pk: false },
                    { name: 'distance', type: 'DECIMAL', pk: false },
                    { name: 'status', type: 'ENUM', pk: false },
                    { name: 'created_at', type: 'TIMESTAMP', pk: false },
                  ],
                },
                {
                  table: 'gps_locations',
                  columns: [
                    { name: 'id', type: 'UUID', pk: true },
                    { name: 'truck_id', type: 'UUID FK', pk: false },
                    { name: 'latitude', type: 'DECIMAL', pk: false },
                    { name: 'longitude', type: 'DECIMAL', pk: false },
                    { name: 'timestamp', type: 'TIMESTAMP', pk: false },
                    { name: 'accuracy', type: 'DECIMAL', pk: false },
                  ],
                },
                {
                  table: 'toll_transactions',
                  columns: [
                    { name: 'id', type: 'UUID', pk: true },
                    { name: 'truck_id', type: 'UUID FK', pk: false },
                    { name: 'amount', type: 'DECIMAL', pk: false },
                    { name: 'status', type: 'ENUM', pk: false },
                    { name: 'toll_gate', type: 'VARCHAR', pk: false },
                    { name: 'transaction_date', type: 'TIMESTAMP', pk: false },
                  ],
                },
              ].map((schema, idx) => (
                <div key={idx} className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <h3 className="mb-3 font-semibold text-white font-mono text-orange-400">
                    {schema.table}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="px-2 py-1 text-left text-slate-400">Column</th>
                          <th className="px-2 py-1 text-left text-slate-400">Type</th>
                          <th className="px-2 py-1 text-left text-slate-400">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {schema.columns.map((col, i) => (
                          <tr key={i} className="border-b border-slate-700">
                            <td className="px-2 py-1 font-mono text-slate-300">{col.name}</td>
                            <td className="px-2 py-1 font-mono text-slate-400">{col.type}</td>
                            <td className="px-2 py-1 text-slate-500">
                              {col.pk ? '🔑 Primary Key' : ''}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Deployment */}
      {activeDoc === 'Deployment' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white flex items-center gap-2">
              <Server className="h-6 w-6 text-green-500" />
              Deployment Guide
            </h2>

            <div className="space-y-4">
              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Environment Setup</h3>
                <pre className="overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-300">
{`# Install dependencies
npm install

# Set environment variables
cp .env.example .env.local

# Run database migrations
npm run db:migrate

# Start development server
npm run dev`}
                </pre>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Production Deployment</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>• Use AWS CloudFront for static assets</li>
                  <li>• Deploy backend on EC2 with auto-scaling</li>
                  <li>• Use RDS for managed PostgreSQL</li>
                  <li>• Enable CloudWatch monitoring</li>
                  <li>• Setup automated backups every 6 hours</li>
                  <li>• Use IAM roles for service authentication</li>
                </ul>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Container Deployment (Docker)</h3>
                <pre className="overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-300">
{`# Build Docker image
docker build -t minefleet:latest .

# Run container
docker run -p 3000:3000 \\
  -e DATABASE_URL=postgresql://... \\
  minefleet:latest

# Push to ECR
aws ecr get-login-password | docker login...
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/minefleet:latest`}
                </pre>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Kubernetes Deployment</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>• Use EKS for managed Kubernetes</li>
                  <li>• Deploy with Helm charts</li>
                  <li>• Configure HPA for auto-scaling</li>
                  <li>• Use Istio for service mesh</li>
                  <li>• Setup Prometheus monitoring</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Monitoring */}
      {activeDoc === 'Monitoring' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white flex items-center gap-2">
              <AlertCircle className="h-6 w-6 text-yellow-500" />
              Monitoring & Logging
            </h2>

            <div className="space-y-4">
              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Key Metrics</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>• API Response Time (Target: &lt; 200ms)</li>
                  <li>• Database Query Performance (p99: &lt; 500ms)</li>
                  <li>• GPS Update Latency (Target: &lt; 5 seconds)</li>
                  <li>• Fleet Tracker Accuracy (Target: &gt; 95%)</li>
                  <li>• System Uptime (Target: 99.95%)</li>
                  <li>• Error Rate (Target: &lt; 0.1%)</li>
                </ul>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Logging Strategy</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>• CloudWatch Logs for application logs</li>
                  <li>• Structured logging with JSON format</li>
                  <li>• Log retention: 30 days for general, 90 days for audit</li>
                  <li>• Real-time alerting for ERROR and CRITICAL</li>
                  <li>• Daily log analysis and trending</li>
                </ul>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
                <h3 className="mb-2 font-semibold text-white">Alert Thresholds</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>API Response Time (95th percentile)</span>
                    <span className="text-orange-400">&gt; 500ms</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Database Connection Pool Exhaustion</span>
                    <span className="text-orange-400">&gt; 90% utilization</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Server CPU Usage</span>
                    <span className="text-orange-400">&gt; 85%</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Server Memory Usage</span>
                    <span className="text-orange-400">&gt; 90%</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Failed GPS Updates</span>
                    <span className="text-orange-400">&gt; 5% hourly</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
