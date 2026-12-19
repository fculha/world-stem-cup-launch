import { Link } from 'react-router-dom';
import {
  BookOpen, Calculator, Atom, Code, Dna, Brain, BarChart3, Globe, GraduationCap, Languages, Target, Award, CheckCircle, ArrowRight, Lightbulb
} from 'lucide-react';
import SiteHeader from '../../components/site/SiteHeader';
import SiteFooter from '../../components/site/SiteFooter';

// Subject domains with icons
const subjects = [
  { id: 'math', name: 'Mathematics', icon: Calculator, emoji: '🧮', description: 'Algebra, functions, geometry, logical reasoning, and foundational calculus concepts.' },
  { id: 'physics', name: 'Physics', icon: Atom, emoji: '⚛️', description: 'Mechanics, electricity, waves, energy, and core physical principles.' },
  { id: 'cs', name: 'Computer Science & Logical Thinking', icon: Code, emoji: '💻', description: 'Algorithms, logic structures, computational reasoning, and problem-solving concepts (coding experience is not required).' },
  { id: 'biology', name: 'Biology', icon: Dna, emoji: '🧬', description: 'Cell biology, genetics, ecosystems, and scientific interpretation.', optional: true },
  { id: 'reasoning', name: 'Scientific Reasoning & Problem Solving', icon: Lightbulb, emoji: '🌍', description: 'Hypothesis building, experimental thinking, cause-effect analysis.' },
  { id: 'data', name: 'Data Interpretation', icon: BarChart3, emoji: '📊', description: 'Reading charts, tables, graphs, and real-world datasets.' },
  { id: 'critical', name: 'Critical Thinking', icon: Brain, emoji: '🧠', description: 'Multi-step reasoning, inference, analytical judgment, and elimination strategies.' },
];

export default function ForStudentsPage() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a1a] via-[#1a1a3a] to-[#0a0a1a] text-white font-sans">
      <SiteHeader />

      {/* Hero Section */}
      <section className="py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#4361ee] rounded-full filter blur-[128px]"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#f72585] rounded-full filter blur-[128px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4361ee]/20 to-[#f72585]/20 px-4 py-2 rounded-full mb-6">
            <GraduationCap className="w-5 h-5 text-[#4361ee]" />
            <span className="text-sm font-medium">For Students</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Prepare, Learn, Compete
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            World STEM Cup is designed not only as a competition, but as a learning pathway for students 
            who want to strengthen their scientific thinking, problem-solving skills, and global academic readiness.
          </p>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Regardless of where you live or which school you attend, World STEM Cup provides a fair and transparent 
            environment where <strong className="text-white">merit, reasoning, and understanding</strong> matter most.
          </p>
          
          <div className="mt-10">
            <Link 
              to="/students/study-practice"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4361ee] to-[#f72585] px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Start Learning
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Competition Subjects */}
      <section className="py-16 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <BookOpen className="w-8 h-8 text-[#4361ee]" />
              Competition Subjects
            </h2>
            <p className="text-white/70">Students are evaluated across the following academic domains</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map(subject => (
                <div 
                  key={subject.id}
                  className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{subject.emoji}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        {subject.name}
                        {subject.optional && (
                          <span className="text-xs bg-white/10 px-2 py-0.5 rounded">optional</span>
                        )}
                      </h3>
                      <p className="text-sm text-white/60">{subject.description}</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4361ee]/20 to-[#f72585]/20 px-6 py-3 rounded-xl">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-white/80">
                All questions are designed to measure <strong className="text-white">understanding and reasoning</strong> — not memorization.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Learn in Your Language */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-[#4361ee]/20 to-[#f72585]/20 rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-gradient-to-r from-[#4361ee] to-[#f72585] rounded-2xl flex items-center justify-center">
                  <Languages className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold mb-4 flex items-center justify-center md:justify-start gap-3">
                  <Globe className="w-8 h-8 text-[#4361ee]" />
                  Learn in Your Own Language
                </h2>
                <p className="text-white/70 mb-6">
                  World STEM Cup supports multilingual learning. Students can:
                </p>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    Study concepts in their native language
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    View scientific terminology in English
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    Prepare at their own pace, regardless of local educational limitations
                  </li>
                </ul>
                <p className="mt-6 text-lg font-medium text-white">
                  This ensures that language is never a disadvantage in scientific excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Learning to Competition */}
      <section className="py-16 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <Target className="w-8 h-8 text-[#f72585]" />
              From Learning to Competition
            </h2>
            <p className="text-white/70">World STEM Cup provides a structured pathway to success</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#4361ee] to-[#7c3aed] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Study Materials</h3>
              <p className="text-white/60">
                Study & practice materials aligned with competition topics
              </p>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#7c3aed] to-[#f72585] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Transparent Evaluation</h3>
              <p className="text-white/60">
                Clear and transparent evaluation criteria for all participants
              </p>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#f72585] to-[#4361ee] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Structured Progression</h3>
              <p className="text-white/60">
                A structured progression from local to global stages
              </p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-block bg-gradient-to-r from-[#4361ee]/20 to-[#f72585]/20 rounded-2xl p-6 border border-white/10">
              <p className="text-xl font-medium text-white">
                Your success is determined <strong>only</strong> by your academic performance.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-white/70 mb-8">
            Begin your preparation today with our comprehensive study materials.
          </p>
          <Link 
            to="/students/study-practice"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4361ee] to-[#f72585] px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Go to Study & Practice
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
