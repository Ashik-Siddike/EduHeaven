'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { COURSES } from '@/data/courses';

export default function CoursePlayerClient({ courseId }: { courseId: string }) {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

  const fallbackLesson = {
    id: `${course.id}-intro`,
    title: '1.1 Executive Orientation & Syllabus Briefing',
    durationMinutes: 45,
    type: 'video' as const,
    isPreview: true,
  };

  const modules = course.modules && course.modules.length > 0 ? course.modules : [
    {
      id: `${course.id}-mod-1`,
      title: 'Module 1: Foundations & Sovereign Compliance Architecture',
      order: 1,
      lessons: [
        fallbackLesson,
        {
          id: `${course.id}-les-102`,
          title: '1.2 Regulatory Standards, UK Governance & Threat Mitigations',
          durationMinutes: 35,
          type: 'article' as const,
          isPreview: true,
        },
        {
          id: `${course.id}-les-103`,
          title: '1.3 Hands-On Lab: Cloud Sandboxes & Architectural Topology',
          durationMinutes: 60,
          type: 'interactive-lab' as const,
          isPreview: false,
        },
      ],
    },
  ];

  const allLessons = modules.flatMap((m) => m.lessons);

  const [activeLessonId, setActiveLessonId] = useState<string>(allLessons[0]?.id || fallbackLesson.id);
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({
    [allLessons[0]?.id || 'les-101']: true,
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState('1x');
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'qa' | 'transcript'>('overview');
  const [newNoteInput, setNewNoteInput] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ time: string; text: string }[]>([
    { time: '04:12', text: 'Dr. Vance explains dual-homed interconnect failover across Slough and Telehouse Docklands.' },
    { time: '18:45', text: 'Important: Must enable BFD (Bidirectional Forwarding Detection) for sub-second failover.' },
  ]);

  const activeLesson = allLessons.find((l) => l.id === activeLessonId) || allLessons[0] || fallbackLesson;
  const completedCount = Object.values(completedLessons).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / (allLessons.length || 1)) * 100);

  const toggleLessonComplete = (id: string) => {
    setCompletedLessons((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleNextLesson = () => {
    toggleLessonComplete(activeLesson.id);
    const currentIndex = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (currentIndex < allLessons.length - 1) {
      setActiveLessonId(allLessons[currentIndex + 1].id);
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNoteInput.trim()) {
      setSavedNotes([...savedNotes, { time: '12:34', text: newNoteInput.trim() }]);
      setNewNoteInput('');
    }
  };

  return (
    <div className="w-full bg-[#f8fcff] text-[#090d16] min-h-screen flex flex-col">
      {/* Top Player Header */}
      <header className="h-16 bg-[#ffffff] border-b border-[#e2e8f0] px-4 sm:px-6 flex items-center justify-between gap-4 z-40 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="w-9 h-9 border border-[#e2e8f0] bg-[#f5f9fe] flex items-center justify-center text-[#334155] hover:text-[#0072bc] hover:border-[#0072bc] transition-colors"
            title="Exit Player to Dashboard"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div className="w-8 h-8 border border-[#0072bc]/40 bg-[#f5f9fe] p-1 flex items-center justify-center shrink-0">
            <Image
              src="/assets/logo_crest.png"
              alt="EduHeaven Crest"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
          <div className="truncate">
            <span className="text-[10px] font-title font-bold text-[#0072bc] uppercase tracking-wider block">
              Level 7 Postgraduate Study Player
            </span>
            <h1 className="font-headline text-[15px] sm:text-[16px] font-bold text-[#090d16] truncate">
              {course.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Course Progress */}
          <div className="hidden sm:flex items-center gap-3 text-[12px] font-title">
            <span className="text-[#64748b]">Progress:</span>
            <div className="w-32 h-2 bg-[#f5f9fe] rounded-full overflow-hidden border border-[#e2e8f0]">
              <div
                className="h-full bg-[#0072bc] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[#0072bc] font-bold">{progressPercent}%</span>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="px-3 py-1.5 border border-[#cbd5e1] text-[#334155] hover:text-[#090d16] hover:border-[#0072bc] font-title text-[12px] flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">menu_book</span>
            <span className="hidden sm:inline">{sidebarOpen ? 'Hide Syllabus' : 'Show Syllabus'}</span>
          </button>
        </div>
      </header>

      {/* Main Body with Sidebar + Player */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Curriculum Sidebar */}
        {sidebarOpen && (
          <aside className="w-80 lg:w-96 bg-[#ffffff] border-r border-[#e2e8f0] flex flex-col shrink-0 overflow-y-auto">
            <div className="p-4 border-b border-[#e2e8f0] flex items-center justify-between">
              <span className="font-headline text-[14px] font-bold text-[#090d16]">
                Curriculum Syllabus
              </span>
              <span className="text-[11px] font-title text-[#0072bc]">
                {completedCount} / {allLessons.length} Completed
              </span>
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {modules.map((module) => (
                <div key={module.id} className="p-3">
                  <h4 className="font-headline text-[12px] font-bold text-[#64748b] uppercase tracking-wider mb-2">
                    {module.title}
                  </h4>
                  <div className="space-y-1">
                    {module.lessons.map((lesson) => {
                      const isCurrent = lesson.id === activeLesson.id;
                      const isDone = completedLessons[lesson.id];
                      return (
                        <div
                          key={lesson.id}
                          className={`p-2.5 flex items-start justify-between gap-3 text-[13px] font-title transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#f5f9fe] border-l-2 border-[#0072bc] text-[#0072bc]'
                              : 'hover:bg-[#f5f9fe]/50 text-[#334155]'
                          }`}
                          onClick={() => setActiveLessonId(lesson.id)}
                        >
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLessonComplete(lesson.id);
                              }}
                              className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                                isDone
                                  ? 'bg-[#0072bc] border-[#0072bc] text-[#ffffff]'
                                  : 'border-[#cbd5e1]'
                              }`}
                            >
                              {isDone && <span className="material-symbols-outlined text-[12px] font-bold">check</span>}
                            </button>
                            <div>
                              <span className="block leading-snug">{lesson.title}</span>
                              <span className="text-[11px] text-[#64748b]">
                                {lesson.durationMinutes} min • {lesson.type}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Right Main Stage */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-[#f8fcff]">
          {/* Video Player Display */}
          <div className="w-full bg-black flex items-center justify-center relative aspect-video max-h-[65vh] border-b border-[#e2e8f0]">
            {/* Simulated Live Stream */}
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <div className="flex justify-between items-start">
                <div className="bg-[#ffffff]/80 backdrop-blur-md px-3 py-1 font-title text-[11px] text-[#0072bc] border border-[#0072bc]/30">
                  Signed Stream: Mux / Cloudflare Stream (1080p60 • UK eu-west-2)
                </div>
                <div className="bg-[#ffffff]/80 backdrop-blur-md px-3 py-1 font-mono text-[11px] text-[#64748b]">
                  Bitrate: 4.8 Mbps • Latency: 42ms
                </div>
              </div>

              <div className="text-center my-auto">
                <div className="w-20 h-20 rounded-full bg-[#0072bc] text-[#ffffff] mx-auto flex items-center justify-center mb-4 shadow-2xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="material-symbols-outlined text-[44px]">play_arrow</span>
                </div>
                <h2 className="font-headline text-[22px] font-bold text-white mb-1">
                  {activeLesson.title}
                </h2>
                <p className="font-title text-[13px] text-[#334155]">
                  Faculty Instructor: {course.instructor.name}
                </p>
              </div>

              {/* Player Control Bar */}
              <div className="bg-[#ffffff]/90 backdrop-blur-md p-3 border border-[#e2e8f0] flex items-center justify-between gap-4 font-title text-[12px]">
                <div className="flex items-center gap-3">
                  <button type="button" className="text-[#0072bc] hover:text-white">
                    <span className="material-symbols-outlined text-[24px]">play_arrow</span>
                  </button>
                  <span className="font-mono text-[#64748b]">14:20 / {activeLesson.durationMinutes}:00</span>
                </div>

                {/* Scrubber */}
                <div className="flex-1 h-1.5 bg-[#e2e8f0] rounded-full overflow-hidden cursor-pointer">
                  <div className="h-full bg-[#0072bc] w-[35%]" />
                </div>

                <div className="flex items-center gap-4">
                  {/* Playback speed */}
                  <select
                    value={playbackSpeed}
                    onChange={(e) => setPlaybackSpeed(e.target.value)}
                    className="bg-[#f5f9fe] border border-[#cbd5e1] text-[#334155] px-2 py-1 text-[11px]"
                  >
                    <option value="0.75x">0.75x</option>
                    <option value="1x">1.0x</option>
                    <option value="1.25x">1.25x</option>
                    <option value="1.5x">1.5x</option>
                    <option value="2x">2.0x</option>
                  </select>

                  <button type="button" title="Subtitles (WebVTT)" className="text-[#334155] hover:text-[#0072bc]">
                    <span className="material-symbols-outlined text-[20px]">subtitles</span>
                  </button>

                  <button type="button" title="Fullscreen" className="text-[#334155] hover:text-[#0072bc]">
                    <span className="material-symbols-outlined text-[20px]">fullscreen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Under-Player Lesson Controls */}
          <div className="p-6 bg-[#ffffff] border-b border-[#e2e8f0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-title font-bold text-[#0072bc] uppercase">Current Lesson</span>
              <h2 className="font-headline text-[20px] font-bold text-[#090d16]">
                {activeLesson.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLessonComplete(activeLesson.id)}
                className={`px-4 py-2.5 font-title text-[12px] font-semibold border flex items-center gap-1.5 transition-colors ${
                  completedLessons[activeLesson.id]
                    ? 'border-[#0072bc] text-[#0072bc] bg-[#0072bc]/10'
                    : 'border-[#cbd5e1] text-[#334155] hover:border-[#0072bc]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {completedLessons[activeLesson.id] ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <span>{completedLessons[activeLesson.id] ? 'Completed' : 'Mark as Complete'}</span>
              </button>

              <button
                type="button"
                onClick={handleNextLesson}
                className="px-6 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-md flex items-center gap-1.5"
              >
                <span>Next Lesson</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Tab Navigation Under Player */}
          <div className="flex border-b border-[#e2e8f0] px-6 bg-[#f5f9fe] font-title text-[13px]">
            {[
              { id: 'overview', label: 'Lesson Overview & Lab Sandbox', icon: 'description' },
              { id: 'notes', label: 'Time-Coded Notes & Bookmarks', icon: 'edit_note' },
              { id: 'qa', label: 'Q&A Discussion & Faculty Replies', icon: 'forum' },
              { id: 'transcript', label: 'Subtitles & Transcript', icon: 'transcribe' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-5 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-[#0072bc] text-[#0072bc]'
                    : 'border-transparent text-[#64748b] hover:text-[#090d16]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content Panes */}
          <div className="p-6 lg:p-8 flex-1">
            {activeTab === 'overview' && (
              <div className="max-w-4xl space-y-6 text-[14px] font-body text-[#334155] leading-relaxed">
                <div className="p-4 bg-[#f5f9fe] border border-[#e2e8f0]">
                  <h3 className="font-headline text-[16px] font-bold text-[#090d16] mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0072bc] text-[20px]">terminal</span>
                    Dedicated Lab Sandbox Environment
                  </h3>
                  <p className="text-[13px] text-[#64748b] mb-3">
                    Your authenticated AWS London (eu-west-2) and Azure UK South accounts are provisioned and active for this lesson.
                  </p>
                  <div className="p-3 bg-[#f8fcff] border border-[#e2e8f0] font-mono text-[12px] text-[#0072bc]">
                    $ ssh learner@sandbox.eduheaven.ac.uk -i ~/.ssh/eh_l7_key.pem
                  </div>
                </div>

                <div>
                  <h4 className="font-headline text-[18px] font-bold text-[#090d16] mb-2">
                    Architectural Objectives:
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-[#334155]">
                    <li>Understand BGP route advertisement across dual-redundant 10Gbps interconnect lines.</li>
                    <li>Configure AWS Transit Gateway with Azure Virtual WAN hub peering.</li>
                    <li>Enforce sovereign boundary controls strictly conforming to UK GDPR Articles 44-50.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="max-w-3xl space-y-6">
                <form onSubmit={handleAddNote} className="space-y-2">
                  <label className="block text-[13px] font-title text-[#64748b]">
                    Add timestamped note at current playhead (14:20):
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newNoteInput}
                      onChange={(e) => setNewNoteInput(e.target.value)}
                      placeholder="Type your academic note or architectural observation..."
                      className="flex-1 px-4 py-2.5 bg-[#f5f9fe] border border-[#cbd5e1] text-[#090d16] text-[13px] font-title focus:outline-none focus:border-[#0072bc]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[12px] font-bold uppercase tracking-wider hover:bg-[#005fa0]"
                    >
                      Save Note
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {savedNotes.map((note, idx) => (
                    <div key={idx} className="p-3 bg-[#f5f9fe] border border-[#e2e8f0] flex items-start gap-3">
                      <span className="px-2 py-0.5 bg-[#f8fcff] text-[#0072bc] font-mono text-[11px] font-bold">
                        {note.time}
                      </span>
                      <p className="text-[13px] font-title text-[#334155]">{note.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'qa' && (
              <div className="max-w-3xl space-y-6">
                <div className="p-4 bg-[#f5f9fe] border border-[#e2e8f0]">
                  <div className="flex items-center justify-between mb-2">
                    <strong className="text-[14px] text-[#090d16]">Marcus Wright (Senior Cloud Architect)</strong>
                    <span className="text-[11px] text-[#64748b]">2 days ago</span>
                  </div>
                  <p className="text-[13px] text-[#334155] mb-3">
                    If ExpressRoute fails over to IPSec VPN backup, does BGP route withdrawal happen automatically or is manual metric tuning necessary?
                  </p>
                  <div className="pl-4 border-l-2 border-[#0072bc] mt-3">
                    <div className="flex items-center gap-2 mb-1">
                      <strong className="text-[13px] text-[#0072bc]">Dr. Alistair Vance, PhD (Course Tutor)</strong>
                      <span className="px-1.5 py-0.2 bg-[#0072bc] text-[#ffffff] text-[9px] font-bold uppercase">Faculty</span>
                    </div>
                    <p className="text-[13px] text-[#334155]">
                      Excellent question, Marcus. In our Terraform template, we configure AS-Path prepending on the IPSec VPN virtual network gateway connection to ensure Azure automatically deprioritizes the VPN route until the ExpressRoute BFD timer expires.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'transcript' && (
              <div className="max-w-3xl space-y-4 font-body text-[14px] text-[#64748b] leading-relaxed">
                <p><span className="text-[#0072bc] font-mono text-xs mr-2">[00:00]</span> Welcome back everyone to Module 1 of the Level 7 Postgraduate Diploma in Hybrid Cloud Architecture.</p>
                <p><span className="text-[#0072bc] font-mono text-xs mr-2">[02:15]</span> Today we are addressing one of the most critical engineering requirements for London financial institutions: dual-cloud sovereign topology.</p>
                <p><span className="text-[#0072bc] font-mono text-xs mr-2">[06:30]</span> When architecting between AWS eu-west-2 in London and Azure UK South, network latency must remain deterministically under 2 milliseconds.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
