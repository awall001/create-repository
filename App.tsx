import React, { useState, useEffect } from 'react';
import { SchoolPlan, GradePlan } from './types';
import PlanOverview from './components/PlanOverview';
import GradeDetail from './components/GradeDetail';
import PlanExamples from './components/PlanExamples';
import AIActivityGenerator from './components/AIActivityGenerator';
import EnrichmentHub from './components/EnrichmentHub';
import { LayoutDashboard, GraduationCap, Menu, X, BarChart3, Rocket, FileText, Bot, Sparkles, Info, Calculator, FileCheck, Users, Sliders, TrendingUp, ClipboardList, ArrowRight, Lightbulb, Target, PenLine, Plus, Trash2, Gauge, CheckCircle2, AlertTriangle, Home, User, Zap, ChevronDown, ChevronUp, Printer } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

// Static data
const schoolData: SchoolPlan = {
  schoolName: "مدرسة عمار بن ياسر الابتدائية",
  title: "خطة تدريب الطلاب في المواد المستهدفة",
  targetAudience: "معلمو المواد المستهدفة",
  grades: "الثالث الابتدائي – السادس الابتدائي",
  duration: "فصل دراسي كامل",
  supervision: "قائد المدرسة / منسق الاختبارات",
  generalGoals: [
    "رفع مستوى إتقان الطلاب للمهارات الأساسية في المواد المستهدفة.",
    "تمكين المعلمين من تطبيق استراتيجيات تدريب فعّالة داخل الصف.",
    "تعزيز جاهزية الطلاب للاختبارات الوطنية (نافس).",
    "بناء اتجاه إيجابي لدى الطلاب نحو التعلم والتقييم.",
    "توحيد آلية التدريب والتقويم بين المعلمين."
  ],
  subjects: [
    "اللغة العربية",
    "الرياضيات",
    "العلوم",
    "القراءة والفهم القرائي"
  ]
};

const grade3Plan: GradePlan = {
  grade: "الصف الثالث الابتدائي",
  characteristics: [
    "مرحلة تأسيس المهارات الأساسية.",
    "الحاجة إلى التكرار والتنويع.",
    "التعلم باللعب والأنشطة الحسية."
  ],
  trainingGoals: [
    "إتقان مهارات القراءة والفهم.",
    "تحسين مهارات العمليات الحسابية الأساسية.",
    "تنمية مهارات الاستماع والتركيز.",
    "تعزيز الثقة بالنفس أثناء الاختبارات."
  ],
  mechanisms: {
    inClass: [
      "تخصيص 10–15 دقيقة تدريبية يومية.",
      "استخدام بطاقات تعليمية وأسئلة قصيرة.",
      "التعلم التعاوني (مجموعات صغيرة).",
      "ألعاب تعليمية رقمية وورقية."
    ],
    outClass: [
      "واجبات تدريبية قصيرة.",
      "أوراق عمل أسبوعية.",
      "مشاركة أولياء الأمور بخطة مبسطة."
    ]
  },
  strategies: [
    "التعلم باللعب",
    "التعليم المتمايز",
    "النمذجة والتفكير بصوت عالٍ",
    "التعزيز الإيجابي الفوري"
  ],
  evaluation: [
    "اختبارات قصيرة أسبوعية.",
    "ملاحظة أداء الطالب داخل الصف.",
    "سجل متابعة فردي لكل طالب.",
    "تقارير شهرية لمستوى التقدم."
  ]
};

// New Grade 6 Data
const grade6Plan: GradePlan = {
  grade: "الصف السادس الابتدائي",
  characteristics: [
    "تطور التفكير المجرد والاستنتاجي.",
    "القدرة على العمل المستقل والبحث.",
    "زيادة الاهتمام بالأقران والمنافسة الإيجابية."
  ],
  trainingGoals: [
    "تعزيز مهارات البحث العلمي والتجريب.",
    "حل المشكلات الرياضية المركبة واللفظية.",
    "تطوير مهارات النقد والتحليل في القراءة.",
    "الاستعداد النفسي والمعرفي لاختبارات نافس الوطنية."
  ],
  mechanisms: {
    inClass: [
      "تطبيقات عملية وتجارب علمية (علوم).",
      "مسابقات حل المشكلات السريعة (رياضيات).",
      "حلقات نقاش وتحليل نصوص (لغة عربية).",
      "استخدام التقنية في البحث عن المعلومات."
    ],
    outClass: [
      "مشاريع بحثية قصيرة.",
      "خرائط مفاهيم تلخيصية.",
      "تكليفات إلكترونية عبر المنصات."
    ]
  },
  strategies: [
    "التعلم القائم على المشاريع",
    "استراتيجية الفصل المقلوب",
    "التدريس التبادلي",
    "خرائط العقل والمفاهيم"
  ],
  evaluation: [
    "اختبارات محاكية لاختبارات نافس.",
    "تقييم ملف الإنجاز (Portfolio).",
    "تقييم الأقران والعروض التقديمية.",
    "الاختبارات التشخيصية المستمرة."
  ]
};

enum Tab {
  Overview = 'overview',
  Grade3 = 'grade3',
  Grade6 = 'grade6',
  Examples = 'examples',
  AI = 'ai',
  Enrichment = 'enrichment',
  Progress = 'progress'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Overview);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Overview:
        return <PlanOverview data={schoolData} />;
      case Tab.Grade3:
        return <GradeDetail plan={grade3Plan} />;
      case Tab.Grade6:
        return <GradeDetail plan={grade6Plan} />;
      case Tab.Examples:
        return <PlanExamples />;
      case Tab.AI:
        return <AIActivityGenerator />;
      case Tab.Enrichment:
        return <EnrichmentHub />;
      case Tab.Progress:
        return <ProgressDashboard onNavigateToAi={() => setActiveTab(Tab.AI)} />;
      default:
        return <PlanOverview data={schoolData} />;
    }
  };

  const NavItem = ({ tab, icon: Icon, label, highlight = false }: { tab: Tab, icon: any, label: string, highlight?: boolean }) => (
    <button
      onClick={() => {
        setActiveTab(tab);
        setSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium mb-1 ${
        activeTab === tab 
          ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' 
          : highlight 
            ? 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100'
            : 'text-gray-600 hover:bg-white hover:text-primary-600'
      }`}
    >
      <Icon size={20} className={highlight && activeTab !== tab ? "text-indigo-600" : ""} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col md:flex-row print:bg-white">
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 flex justify-between items-center shadow-sm sticky top-0 z-50 print:hidden">
        <h1 className="font-bold text-primary-700">مدرسة عمار بن ياسر</h1>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-lg">
             <Printer size={20} />
          </button>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
            {isSidebarOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 right-0 w-64 bg-gray-50 border-l border-gray-200 p-6 z-40 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full md:shadow-none'}
        flex flex-col
        print:hidden
      `}>
        <div className="mb-8 text-center md:text-right hidden md:block">
          <h1 className="text-2xl font-bold text-gray-800">
            خطة التدريب
          </h1>
          <p className="text-sm text-gray-500 mt-1">مدرسة عمار بن ياسر</p>
        </div>

        <nav className="space-y-1 flex-1">
          <div className="text-xs font-bold text-gray-400 mb-2 px-4 mt-4">الخطة الأساسية</div>
          <NavItem tab={Tab.Overview} icon={LayoutDashboard} label="نظرة عامة" />
          <NavItem tab={Tab.Grade3} icon={GraduationCap} label="خطة الصف الثالث" />
          <NavItem tab={Tab.Grade6} icon={GraduationCap} label="خطة الصف السادس" />
          <NavItem tab={Tab.Examples} icon={FileText} label="نماذج تطبيقية" />
          
          <div className="text-xs font-bold text-gray-400 mb-2 px-4 mt-6">أدوات المعلم الذكية</div>
          <NavItem tab={Tab.AI} icon={Bot} label="مصمم الأنشطة" />
          <NavItem tab={Tab.Enrichment} icon={Sparkles} label="بنك الإثراء والتحدي" highlight={true} />

          <div className="text-xs font-bold text-gray-400 mb-2 px-4 mt-6">المتابعة</div>
          <NavItem tab={Tab.Progress} icon={BarChart3} label="تقارير الأداء" />
          
          <div className="text-xs font-bold text-gray-400 mb-2 px-4 mt-6">أدوات إضافية</div>
          <button
            onClick={() => window.print()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium mb-1 text-gray-600 hover:bg-white hover:text-primary-600"
          >
            <Printer size={20} />
            <span>طباعة الصفحة</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-h-screen print:max-h-none print:overflow-visible">
        <div className="max-w-6xl mx-auto flex flex-col min-h-full">
          <div className="flex-1">
            {renderContent()}
          </div>
          
          <div className="mt-8 py-4 text-center text-gray-400 text-xs">
            إعداد وتصميم أ. سلمان الجابري
          </div>
        </div>
      </main>
      
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden backdrop-blur-sm print:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

interface ProgressDashboardProps {
  onNavigateToAi: () => void;
}

interface SkillInput {
  id: string;
  name: string;
  score: number;
}

interface RolePlan {
  focus: string;
  steps: string[];
}

// Interactive Progress Dashboard
const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ onNavigateToAi }) => {
  const [applicationRate, setApplicationRate] = useState<number>(70);
  const [subject, setSubject] = useState('اللغة العربية');
  const [openRole, setOpenRole] = useState<string | null>('teacher'); // default open
  
  // Skills Management
  const [skills, setSkills] = useState<SkillInput[]>([
    { id: '1', name: 'القراءة الجهرية', score: 65 }
  ]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillScore, setNewSkillScore] = useState(50);

  const addSkill = () => {
    if (!newSkillName.trim()) return;
    const newSkill: SkillInput = {
      id: Date.now().toString(),
      name: newSkillName,
      score: newSkillScore
    };
    setSkills([...skills, newSkill]);
    setNewSkillName('');
    setNewSkillScore(50);
  };

  const removeSkill = (id: string) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  const toggleRole = (role: string) => {
    setOpenRole(openRole === role ? null : role);
  };

  // Calculations
  const averageStudentScore = skills.length > 0 
    ? Math.round(skills.reduce((acc, curr) => acc + curr.score, 0) / skills.length)
    : 0;
  
  // Identify Weakest Skill
  const weakestSkill = skills.length > 0 
    ? skills.reduce((prev, curr) => prev.score < curr.score ? prev : curr)
    : null;

  // Chart Data Visualization
  const generateChartData = () => {
    const data = [];
    if (skills.length === 0) return [];
    
    // Create a 6-week projection based on current stats
    const startValue = averageStudentScore;
    const improvementRate = (applicationRate / 100) * 1.5; // Teacher effort impact

    for (let i = 1; i <= 6; i++) {
      data.push({
        name: `الأسبوع ${i}`,
        value: Math.min(100, Math.round(startValue + (i * 5 * improvementRate)))
      });
    }
    return data;
  };

  const chartData = generateChartData();
  const projectedSuccess = chartData.length > 0 ? chartData[chartData.length - 1].value : 0;

  // Determine Detailed Improvement Plan (Role-Based Logic)
  const getDetailedPlan = () => {
    if (!weakestSkill) return null;

    const teacherEffort = applicationRate;
    const studentResult = weakestSkill.score;
    const skillName = weakestSkill.name;

    // Logic Matrix for "Golden Triangle" Plan
    
    // Scenario 1: High Student Score (Maintenance & Enrichment)
    if (studentResult >= 80) {
      return {
        title: `خطة التميز والإثراء لمهارة "${skillName}"`,
        color: 'emerald',
        icon: Sparkles,
        successRate: '98%',
        diagnosis: "مستوى رائع! الهدف الآن نقل الطالب من مرحلة 'المتعلم' إلى 'المعلم' وتحدي قدراته.",
        roles: {
            teacher: {
              focus: "التمايز والتحدي",
              steps: [
                "تطبيق استراتيجية 'المعلم الصغير' بتكليف الطالب المتقن بشرح جزء من الدرس.",
                "تقديم أسئلة إثرائية تتطلب مهارات تفكير عليا (لماذا؟ كيف لو؟).",
                "ترشيح الطالب للمسابقات المدرسية المتعلقة بـ " + subject
              ]
            },
            student: {
              focus: "القيادة والابتكار",
              steps: [
                "تصميم لغز أو سؤال تحدي لزملائه في الفصل.",
                "البحث عن معلومة إضافية خارجية حول " + skillName + " ومشاركتها.",
                "مساعدة زميل يواجه صعوبة في هذه المهارة."
              ]
            },
            family: {
              focus: "الدعم المعنوي والربط بالواقع",
              steps: [
                "الاحتفاء بإنجاز الطالب وتشجيعه على القراءة الخارجية.",
                "ربط المهارة بمواقف حياتية (مثل حساب المشتريات أو قراءة اللافتات).",
                "توفير كتب أو مصادر إضافية تنمي شغفه."
              ]
            }
        },
        magicTip: "اطلب من الطلاب ابتكار مشروع صغير يدمج هذه المهارة مع هواياتهم."
      };
    } 
    // Scenario 2: High Effort, Low Score (Method Issue)
    else if (teacherEffort > 75 && studentResult < 60) {
      return {
        title: `تعديل استراتيجية التدريس لـ "${skillName}"`,
        color: 'purple',
        icon: Lightbulb,
        successRate: '90%',
        diagnosis: "أنت تبذل جهداً رائعاً، لكن الطريقة قد لا تناسب نمط تعلم الطلاب الحالي.",
        roles: {
            teacher: {
              focus: "تنويع أساليب العرض",
              steps: [
                "استخدام 'الوسائل المحسوسة' والفيديوهات القصيرة بدلاً من الشرح اللفظي.",
                "تقسيم المهارة إلى أجزاء صغيرة جداً (Micro-learning) والتركيز على جزء واحد.",
                "تفعيل التعلم بالأقران؛ فالطلاب يفهمون من بعضهم أحياناً أسرع."
              ]
            },
            student: {
              focus: "المشاركة النشطة",
              steps: [
                "استخدام الألوان والرسوم لتلخيص القاعدة أو المهارة.",
                "العمل مع زميل (Buddy System) لحل ورقة عمل مشتركة.",
                "طرح الأسئلة فوراً عند عدم الفهم وعدم الخجل."
              ]
            },
            family: {
              focus: "المتابعة النوعية",
              steps: [
                "مشاهدة مقطع فيديو تعليمي قصير (يوتيوب) مع الطالب حول المهارة.",
                "عدم الضغط على الطالب، بل التركيز على التقدم البسيط.",
                "مراجعة الأمثلة المحلولة في الكتاب المدرسي مع الطالب."
              ]
            }
        },
        magicTip: "جرب قاعدة الـ 5 دقائق: اشرح في 5 دقائق، ودعهم يطبقون بأيديهم في 15 دقيقة."
      };
    } 
    // Scenario 3: Low Effort, Low Score (Discipline Issue)
    else if (teacherEffort < 60 && studentResult < 60) {
      return {
        title: `خطة الإنقاذ السريع لـ "${skillName}"`,
        color: 'red',
        icon: AlertTriangle,
        successRate: '85%',
        diagnosis: "توجد فجوة في التطبيق والممارسة. الحل يكمن في الروتين والتكرار المستمر.",
        roles: {
            teacher: {
              focus: "الروتين والتكرار",
              steps: [
                "تخصيص أول 5 دقائق من كل حصة لمراجعة هذه المهارة فقط (روتين يومي).",
                "استخدام أوراق عمل قصيرة جداً (سؤالين فقط) لضمان الحل السريع.",
                "التعزيز الفوري لأي طالب يظهر تحسناً ولو بسيطاً."
              ]
            },
            student: {
              focus: "الالتزام اليومي",
              steps: [
                "حل مسألة واحدة / قراءة سطر واحد فقط كل يوم قبل الخروج من الفصل.",
                "تجهيز الأدوات المدرسية كاملة قبل بدء الحصة.",
                "التركيز مع المعلم وترك الأحاديث الجانبية."
              ]
            },
            family: {
              focus: "الانضباط والمتابعة",
              steps: [
                "التأكد من حل الواجبات المنزلية يومياً.",
                "توفير بيئة هادئة للمذاكرة بعيداً عن التلفاز والأجهزة.",
                "التواصل المستمر مع المدرسة لمعرفة مستوى التقدم."
              ]
            }
        },
        magicTip: "التكرار أهم من الكثافة. قليل دائم خير من كثير منقطع."
      };
    } 
    // Scenario 4: Average (Engagement Issue)
    else {
      return {
        title: `خطة التحفيز ورفع الحماس لـ "${skillName}"`,
        color: 'blue',
        icon: TrendingUp,
        successRate: '88%',
        diagnosis: "الطلاب يملكون الأساسيات ولكن ينقصهم الدافع والحماس للممارسة والإتقان.",
        roles: {
            teacher: {
              focus: "التعلم الممتع (Gamification)",
              steps: [
                "تحويل التدريبات الجافة إلى مسابقات (من الأسرع؟ من الأدق؟).",
                "استخدام تطبيقات التقنية أو البطاقات الملونة في المراجعة.",
                "ربط المهارة بقصص شيقة تجذب انتباه الطلاب."
              ]
            },
            student: {
              focus: "الاستمتاع بالتعلم",
              steps: [
                "المشاركة في المسابقات الصفية بحماس.",
                "استخدام الأقلام الملونة والخرائط الذهنية.",
                "مساعدة المعلم في توزيع الأدوات أو جمع الأوراق (تعزيز الثقة)."
              ]
            },
            family: {
              focus: "التعزيز الإيجابي",
              steps: [
                "سؤال الطالب يومياً: 'ما هو أجمل شيء تعلمته اليوم؟'.",
                "وضع لوحة نجوم في المنزل للإنجازات الدراسية.",
                "مكافأة الطالب عند إتقان المهارة بشكل كامل."
              ]
            }
        },
        magicTip: "اربط المهارة بشيء يحبه الطلاب (كرة القدم، الألعاب الإلكترونية، شخصيات كرتونية)."
      };
    }
  };

  const plan = getDetailedPlan();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Section: Dashboard Header & Global Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Right Column: Inputs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Sliders className="text-primary-600" />
                 بيانات التطبيق والأداء
              </h2>
              <select 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                className="bg-gray-50 border border-gray-200 text-gray-700 text-sm font-bold py-2 px-4 rounded-lg outline-none"
              >
                <option>اللغة العربية</option>
                <option>الرياضيات</option>
                <option>العلوم</option>
              </select>
            </div>

            {/* Teacher Effort Slider */}
            <div className="mb-8 p-5 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <label className="font-bold text-gray-700">نسبة تطبيقك للاستراتيجيات في الفصل</label>
                <span className={`px-3 py-1 rounded-lg font-bold text-sm ${
                  applicationRate > 75 ? 'bg-green-100 text-green-700' : 
                  applicationRate < 50 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {applicationRate}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={applicationRate}
                onChange={(e) => setApplicationRate(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <p className="text-xs text-gray-400 mt-2">يعكس هذا المؤشر مدى التزامك بخطة التدريب واستخدام الأدوات.</p>
            </div>

            {/* Skills Table Input */}
            <div>
              <label className="block font-bold text-gray-700 mb-3">درجات الطلاب حسب المهارة</label>
              <div className="flex gap-2 mb-4">
                <input 
                  type="text"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="اسم المهارة (مثال: الإملاء المنظور)"
                  className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
                />
                <input 
                  type="number"
                  min="0"
                  max="100"
                  value={newSkillScore}
                  onChange={(e) => setNewSkillScore(parseInt(e.target.value))}
                  className="w-20 bg-white border border-gray-300 rounded-lg px-2 py-2 text-center font-bold focus:ring-2 focus:ring-primary-500 outline-none"
                />
                <button 
                  onClick={addSkill}
                  className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition-colors"
                >
                  <Plus />
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {skills.length === 0 && <p className="text-center text-gray-400 py-4">لم يتم إضافة مهارات بعد</p>}
                {skills.map((skill) => (
                  <div key={skill.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <span className="flex-1 font-medium text-gray-700">{skill.name}</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${skill.score >= 80 ? 'bg-green-500' : skill.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                        style={{ width: `${skill.score}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-gray-600 w-12 text-center">{skill.score}%</span>
                    <button onClick={() => removeSkill(skill.id)} className="text-red-400 hover:text-red-600">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Left Column: Predicted Stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-blue-500"></div>
            <Gauge size={48} className="text-gray-300 mb-4" />
            <h3 className="text-gray-500 font-bold mb-2">نسبة نجاح الخطة</h3>
            <div className="text-5xl font-black text-primary-700 mb-2">{projectedSuccess}%</div>
            <p className="text-xs text-gray-400 px-4">
              مؤشر ذكي يعتمد على التوازن بين جهدك داخل الفصل ومستوى استيعاب الطلاب الحالي.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-700 mb-4 text-sm">مسار التحسن المتوقع</h3>
             <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorImprovement" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" hide />
                    <Tooltip cursor={{stroke: '#cbd5e1'}} />
                    <Area type="monotone" dataKey="value" stroke="#16a34a" strokeWidth={3} fill="url(#colorImprovement)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        </div>
      </div>

      {/* Improved Actionable Plan Card (Accordion Style) */}
      {plan && (
        <div className={`rounded-3xl border-2 transition-all duration-500 shadow-xl overflow-hidden ${
           plan.color === 'red' ? 'bg-red-50 border-red-100' : 
           plan.color === 'purple' ? 'bg-purple-50 border-purple-100' :
           plan.color === 'emerald' ? 'bg-emerald-50 border-emerald-100' :
           'bg-blue-50 border-blue-100'
        }`}>
          {/* Header */}
          <div className={`p-6 border-b ${
            plan.color === 'red' ? 'border-red-200 bg-red-100/50' : 
            plan.color === 'purple' ? 'border-purple-200 bg-purple-100/50' :
            plan.color === 'emerald' ? 'border-emerald-200 bg-emerald-100/50' :
            'border-blue-200 bg-blue-100/50'
          } flex justify-between items-start md:items-center flex-col md:flex-row gap-4`}>
             <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl shadow-sm bg-white ${
                   plan.color === 'red' ? 'text-red-600' : 
                   plan.color === 'purple' ? 'text-purple-600' :
                   plan.color === 'emerald' ? 'text-emerald-600' :
                   'text-blue-600'
                }`}>
                   <plan.icon size={32} />
                </div>
                <div>
                   <h3 className="font-bold text-2xl text-gray-900 leading-tight">{plan.title}</h3>
                   <p className="text-gray-600 text-sm mt-1 font-medium">{plan.diagnosis}</p>
                </div>
             </div>
             
             <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-xl shadow-sm border border-white/50">
               <span className="text-xs font-bold text-gray-400 uppercase">نسبة النجاح</span>
               <span className={`text-xl font-black ${
                 plan.color === 'red' ? 'text-red-600' : 
                 plan.color === 'purple' ? 'text-purple-600' :
                 plan.color === 'emerald' ? 'text-emerald-600' :
                 'text-blue-600'
               }`}>{plan.successRate}</span>
             </div>
          </div>

          {/* Accordion List for Roles */}
          <div className="p-6 space-y-4">
            
            {/* Teacher Role Accordion */}
            <div className={`bg-white rounded-2xl border ${openRole === 'teacher' ? 'border-blue-200 shadow-md' : 'border-gray-100 shadow-sm'} overflow-hidden transition-all duration-300`}>
              <button 
                onClick={() => toggleRole('teacher')}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Users size={20} /></div>
                  <div className="text-right">
                    <h4 className="font-bold text-gray-800">دور المعلم</h4>
                    <span className="text-xs text-blue-600 font-medium">{openRole === 'teacher' ? 'إخفاء التفاصيل' : 'اضغط لعرض الخطوات'}</span>
                  </div>
                </div>
                {openRole === 'teacher' ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${openRole === 'teacher' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-5 pt-0 border-t border-gray-100 bg-blue-50/30">
                  <div className="mb-3 mt-4">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">التركيز الأساسي:</span>
                    <p className="text-blue-800 font-bold text-lg">{plan.roles.teacher.focus}</p>
                  </div>
                  <ul className="space-y-3">
                    {plan.roles.teacher.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
                        <CheckCircle2 size={18} className="text-blue-500 mt-0.5 shrink-0" />
                        <span className="text-gray-700 text-sm font-medium">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Student Role Accordion */}
            <div className={`bg-white rounded-2xl border ${openRole === 'student' ? 'border-green-200 shadow-md' : 'border-gray-100 shadow-sm'} overflow-hidden transition-all duration-300`}>
              <button 
                onClick={() => toggleRole('student')}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600"><User size={20} /></div>
                  <div className="text-right">
                    <h4 className="font-bold text-gray-800">دور الطالب</h4>
                    <span className="text-xs text-green-600 font-medium">{openRole === 'student' ? 'إخفاء التفاصيل' : 'اضغط لعرض الخطوات'}</span>
                  </div>
                </div>
                {openRole === 'student' ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${openRole === 'student' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-5 pt-0 border-t border-gray-100 bg-green-50/30">
                  <div className="mb-3 mt-4">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">التركيز الأساسي:</span>
                    <p className="text-green-800 font-bold text-lg">{plan.roles.student.focus}</p>
                  </div>
                  <ul className="space-y-3">
                    {plan.roles.student.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-green-100 shadow-sm">
                        <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <span className="text-gray-700 text-sm font-medium">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Family Role Accordion */}
            <div className={`bg-white rounded-2xl border ${openRole === 'family' ? 'border-purple-200 shadow-md' : 'border-gray-100 shadow-sm'} overflow-hidden transition-all duration-300`}>
              <button 
                onClick={() => toggleRole('family')}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Home size={20} /></div>
                  <div className="text-right">
                    <h4 className="font-bold text-gray-800">دور الأسرة</h4>
                    <span className="text-xs text-purple-600 font-medium">{openRole === 'family' ? 'إخفاء التفاصيل' : 'اضغط لعرض الخطوات'}</span>
                  </div>
                </div>
                {openRole === 'family' ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${openRole === 'family' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-5 pt-0 border-t border-gray-100 bg-purple-50/30">
                  <div className="mb-3 mt-4">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">التركيز الأساسي:</span>
                    <p className="text-purple-800 font-bold text-lg">{plan.roles.family.focus}</p>
                  </div>
                  <ul className="space-y-3">
                    {plan.roles.family.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-purple-100 shadow-sm">
                        <CheckCircle2 size={18} className="text-purple-500 mt-0.5 shrink-0" />
                        <span className="text-gray-700 text-sm font-medium">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>

          {/* Footer: Magic Tip & AI Button */}
          <div className="bg-white/50 p-6 border-t border-gray-200/50 flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 flex gap-4 items-start bg-yellow-50 p-4 rounded-xl border border-yellow-100 w-full">
              <div className="bg-yellow-400 text-white p-2 rounded-full shadow-sm shrink-0">
                <Zap size={20} fill="currentColor" />
              </div>
              <div>
                <h5 className="font-bold text-yellow-800 text-sm mb-1">الحل السحري (لنتائج فورية)</h5>
                <p className="text-gray-700 text-sm font-medium">{plan.magicTip}</p>
              </div>
            </div>

            <button 
                 onClick={onNavigateToAi}
                 className="w-full md:w-auto px-8 py-4 bg-gray-900 hover:bg-black text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl shrink-0"
               >
                 <Bot size={18} />
                 <span>توليد أنشطة داعمة</span>
                 <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;