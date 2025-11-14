import React, { useState } from 'react';
import { Shield, BookOpen, Target, Lock, Activity, ChevronRight, Brain, Users, TrendingUp, Shuffle, ArrowLeft, Zap, CheckCircle, XCircle, Folder } from 'lucide-react';

const folders = [
  {
    id: 'phishing',
    name: 'Phishing & Social Engineering',
    description: 'Email tricks, fake login pages, and social scams.',
    icon: '🎣',
    scenarios: [
      { id: 'email-phishing', name: 'Email Phishing – Fake Login Page' },
      { id: 'spear-phishing', name: 'Spear Phishing from a Fake Coworker' },
      { id: 'vishing', name: 'Voice Scam (Vishing) Call' },
    ],
  },
  {
    id: 'malware',
    name: 'Malware & Ransomware',
    description: 'Malicious files, fake tools, and encryption attacks.',
    icon: '🦠',
    scenarios: [
      { id: 'ransomware-file', name: 'Ransomware via Malicious Attachment' },
      { id: 'trojan-tool', name: 'Trojan "Free Tool" Download' },
      { id: 'worm-spread', name: 'Worm Spreading in Local Network' },
    ],
  },
  {
    id: 'network',
    name: 'Network Attacks',
    description: 'Traffic interception and redirection attacks.',
    icon: '🌐',
    scenarios: [
      { id: 'mitm-wifi', name: 'MITM on Public WiFi' },
      { id: 'arp-spoof', name: 'ARP Spoofing in Local Network' },
      { id: 'dns-spoof', name: 'DNS Spoofing to Fake Website' },
    ],
  },
  {
    id: 'web',
    name: 'Web Application Attacks',
    description: 'Attacks on login forms and web inputs.',
    icon: '💻',
    scenarios: [
      { id: 'sql-injection', name: 'SQL Injection on Login Form' },
      { id: 'xss-comment', name: 'Stored XSS in Comment Box' },
      { id: 'file-upload', name: 'Malicious File Upload' },
    ],
  },
  {
    id: 'password',
    name: 'Password & Authentication',
    description: 'Weak passwords and stolen credentials.',
    icon: '🔑',
    scenarios: [
      { id: 'brute-force', name: 'Brute Force Password Guessing' },
      { id: 'credential-stuffing', name: 'Credential Stuffing with Leaked Passwords' },
      { id: 'weak-password-guess', name: 'Guessing a Simple Password' },
    ],
  },
  {
    id: 'insider',
    name: 'Insider Threats',
    description: 'Mistakes and misuse from inside the organization.',
    icon: '👤',
    scenarios: [
      { id: 'accidental-click', name: 'Employee Clicks Malicious Link' },
      { id: 'privilege-misuse', name: 'Employee Misuses Privileged Access' },
      { id: 'data-leak', name: 'Sensitive Files Shared Externally' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud Security Attacks',
    description: 'Misconfigurations and leaked keys in the cloud.',
    icon: '☁️',
    scenarios: [
      { id: 'open-bucket', name: 'Public S3 Bucket Exposure' },
      { id: 'api-key-leak', name: 'Leaked API Key in Code' },
      { id: 'open-port', name: 'Overly Permissive Cloud Firewall Rule' },
    ],
  },
  {
    id: 'wireless',
    name: 'Wireless & IoT',
    description: 'Fake WiFi and weak IoT devices.',
    icon: '📡',
    scenarios: [
      { id: 'rogue-ap', name: 'Rogue "Free WiFi" Access Point' },
      { id: 'iot-hijack', name: 'IoT Camera with Default Password' },
      { id: 'bluetooth-sniff', name: 'Bluetooth Sniffing Attack' },
    ],
  },
  {
    id: 'identity',
    name: 'Identity & Access Attacks',
    description: 'Session hijacking and unauthorized access.',
    icon: '🎭',
    scenarios: [
      { id: 'session-hijack', name: 'Session Hijacking via Stolen Cookie' },
      { id: 'priv-esc', name: 'Privilege Escalation to Admin' },
      { id: 'account-takeover', name: 'Full Account Takeover' },
    ],
  },
];

export default function CyberSimAttackLab() {
  const [view, setView] = useState('home');
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [difficulty, setDifficulty] = useState('beginner');
  const [generating, setGenerating] = useState(false);
  const [scenario, setScenario] = useState(null);
  
  // Quiz state
  const [showQuizConfig, setShowQuizConfig] = useState(false);
  const [quizConfig, setQuizConfig] = useState({ count: 3, type: 'mcq' });
  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);

  const getRandomScenario = () => {
    const allScenarios = [];
    folders.forEach(folder => {
      folder.scenarios.forEach(scenario => {
        allScenarios.push({ folder, scenario });
      });
    });
    const random = allScenarios[Math.floor(Math.random() * allScenarios.length)];
    setSelectedFolder(random.folder);
    setSelectedScenario(random.scenario);
    setView('scenarios');
  };

  const generateLearningScenario = async () => {
    setGenerating(true);
    
    try {
      const folderName = selectedFolder.name;
      const scenarioName = selectedScenario.name;
      
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [
            {
              role: "user",
              content: `Generate a detailed cybersecurity attack scenario for educational purposes.

Attack Category: ${folderName}
Specific Scenario: ${scenarioName}
Difficulty Level: ${difficulty}

Please provide a comprehensive scenario in the following JSON format:
{
  "title": "Attack scenario title",
  "description": "Brief overview",
  "timeline": [
    {"step": 1, "time": "T+0min", "action": "Initial action", "detail": "Detailed explanation"},
    {"step": 2, "time": "T+5min", "action": "Next action", "detail": "Detailed explanation"}
  ],
  "victimMistakes": [
    {"mistake": "What the victim did wrong (simple language)", "why": "Why this was dangerous (easy to understand)"}
  ],
  "attackerMistakes": [
    {"mistake": "What the attacker did wrong", "impact": "Why it matters"}
  ],
  "prevention": [
    {"measure": "Prevention technique", "explanation": "How it helps"}
  ]
}

Make it realistic, educational, and appropriate for ${difficulty} level learners. Do NOT include a quiz section.`
            }
          ]
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const scenarioData = JSON.parse(jsonMatch[0]);
        setScenario(scenarioData);
        setView('learning');
      }
    } catch (error) {
      console.error('Error generating scenario:', error);
      alert('Failed to generate scenario. Please try again.');
    }
    
    setGenerating(false);
  };

  const generateQuiz = async () => {
    setGeneratingQuiz(true);
    
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 3000,
          messages: [
            {
              role: "user",
              content: `Based on this cybersecurity scenario, generate ${quizConfig.count} ${quizConfig.type === 'mcq' ? 'multiple choice' : 'true/false'} questions.

Scenario: ${scenario.title}
${scenario.description}

Timeline: ${JSON.stringify(scenario.timeline)}

Generate questions in this JSON format:
{
  "questions": [
    {
      "question": "Question text",
      ${quizConfig.type === 'mcq' ? '"options": ["A", "B", "C", "D"],' : '"options": ["True", "False"],'}
      "correct": 0,
      "explanation": "Why this is correct"
    }
  ]
}

Make questions challenging and educational. Test understanding of the attack, prevention, and security concepts.`
            }
          ]
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const quizData = JSON.parse(jsonMatch[0]);
        setQuiz(quizData.questions);
        setUserAnswers({});
        setShowResults(false);
        setShowQuizConfig(false);
      }
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz. Please try again.');
    }
    
    setGeneratingQuiz(false);
  };

  const handleAnswerSelect = (questionIdx, answerIdx) => {
    if (showResults) return;
    setUserAnswers({ ...userAnswers, [questionIdx]: answerIdx });
  };

  const submitQuiz = () => {
    setShowResults(true);
  };

  const getScore = () => {
    let correct = 0;
    quiz.forEach((q, idx) => {
      if (userAnswers[idx] === q.correct) correct++;
    });
    return correct;
  };

  const resetToHome = () => {
    setView('home');
    setSelectedFolder(null);
    setSelectedScenario(null);
    setScenario(null);
    setQuiz(null);
    setShowQuizConfig(false);
    setUserAnswers({});
    setShowResults(false);
  };

  if (view === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <header className="border-b border-purple-500/30 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold">CyberSim AttackLab</h1>
            </div>
            <div className="flex items-center gap-2 text-sm text-purple-300">
              <Activity className="w-4 h-4" />
              <span>AI-Powered Learning</span>
            </div>
          </div>
        </header>

        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-purple-500/20 border border-purple-400/30 rounded-full text-purple-300 text-sm">
            Interactive Cybersecurity Education
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Learn How Cyberattacks Work
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Explore realistic attack scenarios with step-by-step timelines, attacker mistakes, prevention tips, and interactive quizzes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-6">
              <Brain className="w-8 h-8 text-purple-400 mb-2 mx-auto" />
              <div className="text-3xl font-bold text-purple-400 mb-1">AI-Powered</div>
              <div className="text-gray-400">Real-time scenarios</div>
            </div>
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-6">
              <Users className="w-8 h-8 text-purple-400 mb-2 mx-auto" />
              <div className="text-3xl font-bold text-purple-400 mb-1">27 Scenarios</div>
              <div className="text-gray-400">Across 9 categories</div>
            </div>
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-6">
              <TrendingUp className="w-8 h-8 text-purple-400 mb-2 mx-auto" />
              <div className="text-3xl font-bold text-purple-400 mb-1">Interactive</div>
              <div className="text-gray-400">Quizzes & exercises</div>
            </div>
          </div>

          <button
            onClick={getRandomScenario}
            className="mb-8 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-lg font-bold text-lg flex items-center gap-3 mx-auto transition-all hover:shadow-xl hover:shadow-purple-500/50"
          >
            <Shuffle className="w-6 h-6" />
            Random Scenario
          </button>

          <div className="text-gray-400 mb-6">or choose a category:</div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {folders.map(folder => (
              <button
                key={folder.id}
                onClick={() => {
                  setSelectedFolder(folder);
                  setView('scenarios');
                }}
                className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-purple-500/30 rounded-xl p-6 text-left transition-all duration-300"
              >
                <div className="relative">
                  <div className="text-4xl mb-3">{folder.icon}</div>
                  <h3 className="text-xl font-bold mb-2">
                    {folder.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{folder.description}</p>
                  <div className="flex items-center text-purple-400 text-sm font-semibold">
                    <span>{folder.scenarios.length} scenarios</span>
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (view === 'scenarios') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <header className="border-b border-purple-500/30 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold">CyberSim AttackLab</h1>
            </div>
            <button
              onClick={resetToHome}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-purple-500/30 hover:border-purple-400 transition-all hover:shadow-lg flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="mb-8 text-center">
            <div className="text-5xl mb-4 animate-bounce">{selectedFolder.icon}</div>
            <h2 className="text-3xl font-bold mb-3">{selectedFolder.name}</h2>
            <p className="text-gray-400 text-lg">{selectedFolder.description}</p>
          </div>

          <div className="mb-8">
            <label className="block text-lg font-semibold mb-4">Select Difficulty Level</label>
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {['beginner', 'intermediate', 'advanced'].map(level => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`p-4 rounded-lg border-2 transition-all capitalize ${
                    difficulty === level
                      ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-500/50'
                      : 'bg-slate-800/50 border-slate-700 hover:border-purple-400 hover:bg-slate-700'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-lg font-semibold mb-4">Choose a Scenario</label>
            <div className="grid grid-cols-1 gap-4 max-w-3xl mx-auto">
              {selectedFolder.scenarios.map(scenario => (
                <button
                  key={scenario.id}
                  onClick={() => {
                    setSelectedScenario(scenario);
                    generateLearningScenario();
                  }}
                  disabled={generating}
                  className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 hover:from-purple-600/30 hover:to-pink-600/30 border-2 border-purple-500/30 hover:border-purple-400/80 rounded-lg p-6 text-left transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-slate-800/80 disabled:hover:to-slate-900/80"
                >
                  <div className="flex items-start gap-4">
                    <Folder className="w-12 h-12 text-purple-400 flex-shrink-0 group-hover:text-pink-400 transition-colors" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1 group-hover:text-purple-300 transition-colors">
                        {scenario.name}
                      </h3>
                    </div>
                    <ChevronRight className="w-5 h-5 text-purple-400 group-hover:translate-x-2 group-hover:text-pink-400 transition-all flex-shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {generating && (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
              <p className="text-lg text-gray-300">Generating your scenario...</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'learning' && scenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <header className="border-b border-purple-500/30 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold">Learning Mode</h1>
            </div>
            <button
              onClick={resetToHome}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-purple-500/30 transition-all hover:scale-105 hover:shadow-lg flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selectedFolder.icon}</span>
              <div>
                <div className="text-sm text-purple-400 font-semibold">{selectedFolder.name}</div>
                <h2 className="text-3xl font-bold">{scenario.title}</h2>
              </div>
            </div>
            <p className="text-gray-300 text-lg">{scenario.description}</p>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Activity className="w-6 h-6 text-purple-400" />
              Attack Timeline
            </h3>
            <div className="space-y-6">
              {scenario.timeline.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                    {idx < scenario.timeline.length - 1 && (
                      <div className="w-1 h-full bg-purple-600/30 my-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="text-purple-400 font-semibold mb-1">{step.time}</div>
                    <div className="text-xl font-bold mb-2">{step.action}</div>
                    <div className="text-gray-400">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-400" />
              Victim's Mistakes
            </h3>
            <div className="mb-4 text-gray-400 text-sm">What the victim did wrong:</div>
            <div className="space-y-4">
              {scenario.victimMistakes.map((mistake, idx) => (
                <div key={idx} className="bg-slate-900/50 border border-yellow-500/30 rounded-lg p-4 hover:border-yellow-400 transition-colors">
                  <div className="font-bold text-yellow-400 mb-2">❌ {mistake.mistake}</div>
                  <div className="text-gray-300">💡 {mistake.why}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Target className="w-6 h-6 text-red-400" />
              Attacker Mistakes
            </h3>
            <div className="mb-4 text-gray-400 text-sm">What the attacker did wrong:</div>
            <div className="space-y-4">
              {scenario.attackerMistakes.map((mistake, idx) => (
                <div key={idx} className="bg-slate-900/50 border border-red-500/30 rounded-lg p-4 hover:border-red-400 transition-colors">
                  <div className="font-bold text-red-400 mb-2">⚠️ {mistake.mistake}</div>
                  <div className="text-gray-300">📌 {mistake.impact}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Lock className="w-6 h-6 text-green-400" />
              Prevention Measures
            </h3>
            <div className="space-y-4">
              {scenario.prevention.map((measure, idx) => (
                <div key={idx} className="bg-slate-900/50 border border-green-500/30 rounded-lg p-4 hover:border-green-400 transition-colors">
                  <div className="font-bold text-green-400 mb-2">✓ {measure.measure}</div>
                  <div className="text-gray-300">{measure.explanation}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz Section */}
          {!quiz && !showQuizConfig && (
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4">Test Your Knowledge</h3>
              <p className="text-gray-400 mb-6">Ready to check what you've learned? Generate a custom quiz!</p>
              <button
                onClick={() => setShowQuizConfig(true)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl hover:shadow-purple-500/50"
              >
                Generate Quiz
              </button>
            </div>
          )}

          {showQuizConfig && !quiz && (
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6">Configure Your Quiz</h3>
              
              <div className="mb-6">
                <label className="block text-lg font-semibold mb-4">Number of Questions</label>
                <div className="grid grid-cols-4 gap-3">
                  {[3, 5, 7, 10].map(count => (
                    <button
                      key={count}
                      onClick={() => setQuizConfig({ ...quizConfig, count })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        quizConfig.count === count
                          ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-500/50'
                          : 'bg-slate-900/50 border-slate-700 hover:border-purple-400 hover:bg-slate-800'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-lg font-semibold mb-4">Question Type</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setQuizConfig({ ...quizConfig, type: 'mcq' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      quizConfig.type === 'mcq'
                        ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-500/50'
                        : 'bg-slate-900/50 border-slate-700 hover:border-purple-400 hover:bg-slate-800'
                    }`}
                  >
                    <div className="font-bold mb-1">Multiple Choice</div>
                    <div className="text-sm text-gray-400">4 options per question</div>
                  </button>
                  <button
                    onClick={() => setQuizConfig({ ...quizConfig, type: 'tf' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      quizConfig.type === 'tf'
                        ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-500/50'
                        : 'bg-slate-900/50 border-slate-700 hover:border-purple-400 hover:bg-slate-800'
                    }`}
                  >
                    <div className="font-bold mb-1">True/False</div>
                    <div className="text-sm text-gray-400">2 options per question</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowQuizConfig(false)}
                  className="py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={generateQuiz}
                  disabled={generatingQuiz}
                  className="py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-bold transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {generatingQuiz ? (
                    <>
                      <Activity className="w-5 h-5 animate-spin inline mr-2" />
                      Generating...
                    </>
                  ) : (
                    'Generate Quiz'
                  )}
                </button>
              </div>
            </div>
          )}

          {quiz && (
            <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6">Knowledge Check</h3>
              
              {!showResults && (
                <div className="mb-6 text-gray-400">
                  Answer all questions and submit to see your results
                </div>
              )}

              <div className="space-y-6">
                {quiz.map((q, idx) => (
                  <div key={idx} className="bg-slate-900/50 rounded-lg p-6 border-2 border-slate-700">
                    <div className="font-bold text-lg mb-4">
                      {idx + 1}. {q.question}
                    </div>
                    <div className="space-y-3">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userAnswers[idx] === optIdx;
                        const isCorrect = optIdx === q.correct;
                        const showFeedback = showResults;

                        let buttonClass = 'p-4 rounded-lg border-2 text-left transition-all hover:scale-102 ';
                        
                        if (showFeedback) {
                          if (isCorrect) {
                            buttonClass += 'border-green-500 bg-green-500/20 text-green-100';
                          } else if (isSelected && !isCorrect) {
                            buttonClass += 'border-red-500 bg-red-500/20 text-red-100';
                          } else {
                            buttonClass += 'border-slate-700 bg-slate-800/50 opacity-50';
                          }
                        } else {
                          if (isSelected) {
                            buttonClass += 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/30';
                          } else {
                            buttonClass += 'border-slate-700 bg-slate-800/30 hover:border-purple-400 hover:bg-slate-700';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleAnswerSelect(idx, optIdx)}
                            disabled={showResults}
                            className={buttonClass}
                          >
                            <div className="flex items-center gap-3">
                              {showFeedback && isCorrect && (
                                <CheckCircle className="w-5 h-5 text-green-400" />
                              )}
                              {showFeedback && isSelected && !isCorrect && (
                                <XCircle className="w-5 h-5 text-red-400" />
                              )}
                              <span>
                                {quizConfig.type === 'mcq' ? String.fromCharCode(65 + optIdx) + '. ' : ''}{opt}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    
                    {showResults && (
                      <div className="mt-4 p-4 bg-slate-800/50 border border-purple-500/30 rounded-lg">
                        <div className="text-sm text-purple-400 font-semibold mb-1">Explanation:</div>
                        <div className="text-gray-300">{q.explanation}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!showResults ? (
                <button
                  onClick={submitQuiz}
                  disabled={Object.keys(userAnswers).length !== quiz.length}
                  className="w-full mt-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-bold text-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Quiz
                </button>
              ) : (
                <div className="mt-6">
                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-2 border-purple-500 rounded-lg p-6 text-center mb-4">
                    <div className="text-3xl font-bold mb-2">
                      Score: {getScore()} / {quiz.length}
                    </div>
                    <div className="text-lg text-gray-300">
                      {getScore() === quiz.length && "Perfect! 🎉"}
                      {getScore() >= quiz.length * 0.7 && getScore() < quiz.length && "Great job! 👍"}
                      {getScore() < quiz.length * 0.7 && "Keep learning! 📚"}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        setQuiz(null);
                        setUserAnswers({});
                        setShowResults(false);
                        setShowQuizConfig(true);
                      }}
                      className="py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold transition-all"
                    >
                      New Quiz
                    </button>
                    <button
                      onClick={() => {
                        setUserAnswers({});
                        setShowResults(false);
                      }}
                      className="py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition-all"
                    >
                      Retry Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                setScenario(null);
                setQuiz(null);
                setView('scenarios');
              }}
              className="bg-slate-800 hover:bg-slate-700 py-4 rounded-lg font-bold text-lg border border-purple-500/30 hover:border-purple-400 transition-all hover:shadow-lg"
            >
              Choose Different Scenario
            </button>
            <button
              onClick={resetToHome}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}