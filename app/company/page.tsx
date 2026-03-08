'use client';

import React, { useState } from 'react';
import { mockDrivers, mockTrucks } from '@/lib/mockData';
import { Users, Truck, MapPin, Phone, Mail, Globe } from 'lucide-react';

const sections = ['About', 'Operations', 'Services', 'Team', 'Contact'];

export default function CompanyInfo() {
  const [activeSection, setActiveSection] = useState('About');

  return (
    <div className="space-y-6 p-4 sm:p-6 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Company Information</h1>
        <p className="mt-1 text-sm sm:text-base text-slate-400">Learn more about MineFleet operations</p>
      </div>

      {/* Section Navigation */}
      <div className="flex flex-wrap gap-2 rounded-lg border border-slate-700 bg-slate-900 p-2 overflow-x-auto">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors flex-shrink-0 ${
              activeSection === section
                ? 'bg-orange-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {section}
          </button>
        ))}
      </div>

      {/* About Section */}
      {activeSection === 'About' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 sm:p-6">
            <h2 className="mb-4 text-xl sm:text-2xl font-semibold text-white">About MineFleet</h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-300">
              <p>
                MineFleet is a leading fleet management solution designed specifically for mining
                and heavy industry logistics. With over a decade of experience in the sector, we
                provide comprehensive vehicle tracking, maintenance management, and operational
                efficiency solutions.
              </p>
              <p>
                Our platform enables mining companies to optimize their fleet operations, reduce
                costs, and improve safety through real-time monitoring and analytics. We serve
                operations across India, managing hundreds of vehicles in the mining,
                construction, and logistics sectors.
              </p>
              <div className="grid grid-cols-2 gap-2 sm:gap-4 pt-4 md:grid-cols-4">
                <div className="rounded-lg border border-slate-700 bg-slate-800 p-3 sm:p-4 text-center">
                  <p className="text-xl sm:text-2xl font-bold text-orange-400">50+</p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">Vehicles</p>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-center">
                  <p className="text-2xl font-bold text-blue-400">1M+</p>
                  <p className="text-sm text-slate-400">km Tracked Monthly</p>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">50+</p>
                  <p className="text-sm text-slate-400">Mining Companies</p>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-center">
                  <p className="text-2xl font-bold text-purple-400">15+</p>
                  <p className="text-sm text-slate-400">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Operations Section */}
      {activeSection === 'Operations' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white">Operations</h2>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 font-semibold text-orange-400 flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Fleet Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">Total Vehicles</p>
                    <p className="text-xl font-bold text-white">{mockTrucks.length}</p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">Active Vehicles</p>
                    <p className="text-xl font-bold text-green-400">
                      {mockTrucks.filter((t) => t.status === 'active').length}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">In Maintenance</p>
                    <p className="text-xl font-bold text-blue-400">
                      {mockTrucks.filter((t) => t.status === 'maintenance').length}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">Total Drivers</p>
                    <p className="text-xl font-bold text-white">{mockDrivers.length}</p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">Avg Fleet Age</p>
                    <p className="text-xl font-bold text-white">4.2 years</p>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
                    <p className="text-sm text-slate-400">Service Centers</p>
                    <p className="text-xl font-bold text-white">3</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-slate-300">Operating Regions</h3>
                <ul className="space-y-2 text-slate-400">
                  <li>• Gauteng Province (Primary Hub: Johannesburg)</li>
                  <li>• KwaZulu-Natal (Durban Port Operations)</li>
                  <li>• Limpopo (Northern Mining Operations)</li>
                  <li>• Western Cape (Cape Town Distribution)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Services Section */}
      {activeSection === 'Services' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white">Our Services</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                {
                  title: 'Real-Time Fleet Tracking',
                  description:
                    'GPS-based vehicle tracking with live location updates and route optimization.',
                },
                {
                  title: 'Maintenance Management',
                  description:
                    'Predictive maintenance scheduling and service history tracking to minimize downtime.',
                },
                {
                  title: 'Toll Management',
                  description:
                    'Automated toll transaction tracking and expense management across all major highways.',
                },
                {
                  title: 'Driver Performance Analytics',
                  description:
                    'Comprehensive driver metrics including safety scores, efficiency ratings, and training recommendations.',
                },
                {
                  title: 'Cost Optimization',
                  description:
                    'Fuel consumption analysis, route optimization, and expense tracking to reduce operational costs.',
                },
                {
                  title: 'Alert & Compliance',
                  description:
                    'Real-time alerts for maintenance needs, safety issues, and regulatory compliance monitoring.',
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-slate-700 bg-slate-800 p-4"
                >
                  <h3 className="font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Team Section */}
      {activeSection === 'Team' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white flex items-center gap-2">
              <Users className="h-6 w-6" />
              Our Team
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: 'Dr. James Mthembu',
                  title: 'CEO & Founder',
                  bio: '20+ years in logistics and fleet management',
                },
                {
                  name: 'Sarah Williams',
                  title: 'CTO',
                  bio: 'Expert in IoT and real-time tracking systems',
                },
                {
                  name: 'Michael Chen',
                  title: 'VP Operations',
                  bio: 'Former mining operations manager',
                },
                {
                  name: 'Aisha Patel',
                  title: 'Director of Engineering',
                  bio: 'Platform architecture and development lead',
                },
                {
                  name: 'Robert Ndlovu',
                  title: 'Head of Support',
                  bio: 'Customer success and technical support',
                },
                {
                  name: 'Emma Botha',
                  title: 'Marketing Director',
                  bio: 'Industry partnerships and client relations',
                },
              ].map((member, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-slate-700 bg-slate-800 p-4"
                >
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-600 to-orange-400 mb-3"></div>
                  <h3 className="font-semibold text-white">{member.name}</h3>
                  <p className="text-sm font-medium text-orange-400">{member.title}</p>
                  <p className="mt-2 text-sm text-slate-400">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      {activeSection === 'Contact' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-white">Contact Information</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 flex-shrink-0 text-orange-500" />
                  <div>
                    <h3 className="font-semibold text-white">Head Office</h3>
                    <p className="text-slate-400">
                      Sandton Corporate Park<br />
                      Johannesburg, Gauteng 2191<br />
                      South Africa
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-6 w-6 flex-shrink-0 text-orange-500" />
                  <div>
                    <h3 className="font-semibold text-white">Phone</h3>
                    <p className="text-slate-400">+27 11 234 5678</p>
                    <p className="text-slate-400">+27 10 111 5555 (24/7 Support)</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="h-6 w-6 flex-shrink-0 text-orange-500" />
                  <div>
                    <h3 className="font-semibold text-white">Email</h3>
                    <p className="text-slate-400">info@minefleet.co.za</p>
                    <p className="text-slate-400">support@minefleet.co.za</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 font-semibold text-white">Regional Offices</h3>
                  <div className="space-y-2 text-slate-400 text-sm">
                    <p>
                      <span className="font-medium text-slate-300">Durban:</span> Port Operations Hub
                    </p>
                    <p>
                      <span className="font-medium text-slate-300">Polokwane:</span> Northern
                      Distribution
                    </p>
                    <p>
                      <span className="font-medium text-slate-300">Cape Town:</span> Western Region
                      HQ
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-white">Business Hours</h3>
                  <p className="text-slate-400 text-sm">
                    Monday - Friday: 7:00 AM - 6:00 PM (SAST)
                    <br />
                    Saturday: 8:00 AM - 2:00 PM
                    <br />
                    24/7 Emergency Support Available
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-white">Certifications</h3>
                  <p className="text-slate-400 text-sm">
                    • ISO 9001:2015 Quality Management
                    <br />
                    • ISO 45001 Health & Safety
                    <br />
                    • B-BBEE Level 2 Certified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
