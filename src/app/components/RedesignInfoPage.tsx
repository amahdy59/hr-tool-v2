import React, { useEffect, useId, useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Compass,
  Database,
  Eye,
  Globe2,
  Layers,
  Rocket,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  Zap,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

type Copy = {
  caseStudy: string;
  backToLogin: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  quickSummaryTitle: string;
  quickSummaryIntro: string;
  quickSummary: string[];
  audienceTitle: string;
  audienceItems: Array<{ title: string; desc: string }>;
  comparisonsEyebrow: string;
  comparisonsTitle: string;
  comparisonsDescription: string;
  beforeLabel: string;
  afterLabel: string;
  unavailableScreenshot: string;
  previous: string;
  next: string;
  improvementsEyebrow: string;
  improvementsTitle: string;
  outcomesEyebrow: string;
  outcomesTitle: string;
  roadmapEyebrow: string;
  roadmapTitle: string;
  roadmapDescription: string;
  schemaTitle: string;
  schemaDescription: string;
  schemaRows: Array<{ label: string; value: string }>;
  schemaFootnote: string;
  securityTitle: string;
  securityDescription: string;
  securityList: Array<{ label: string; detail: string }>;
  securityFootnote: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  proofPoints: Array<{ value: string; label: string }>;
  outcomes: Array<{ label: string; desc: string }>;
  improvements: Array<{ label: string; detail: string }>;
  comparisonItems: Array<{
    id: string;
    label: string;
    lessonTitle: string;
    problem: string;
    change: string;
    benefit: string;
    before: { src: string; caption: string; alt: string };
    after: { src: string; caption: string; alt: string };
  }>;
  heroPills: string[];
};

const copy: Record<'en' | 'ar', Copy> = {
  en: {
    caseStudy: 'HR Tool Case Study',
    backToLogin: 'Back to login',
    heroEyebrow: 'Employee self-service redesign',
    heroTitle: 'A clearer HR experience built for learning, speed, and trust',
    heroHighlight: 'built for learning, speed, and trust',
    heroDescription:
      'This page explains how the redesign turns scattered HR screens into a focused, bilingual, mobile-friendly experience for employees, managers, and HR teams.',
    quickSummaryTitle: 'At a glance',
    quickSummaryIntro: 'The redesign focuses on the essentials first so people can understand the value quickly.',
    quickSummary: [
      'Information is chunked into short sections with strong headings and predictable patterns.',
      'Before-and-after examples teach what changed instead of only showing screenshots.',
      'Accessibility is treated as a product requirement, not a final polish step.',
      'Arabic mode is intended to read as a complete Arabic experience, not mixed-language UI.',
    ],
    audienceTitle: 'Who benefits',
    audienceItems: [
      { title: 'Employees', desc: 'Complete requests faster with clearer steps, labels, and status feedback.' },
      { title: 'Managers', desc: 'Review approvals with less ambiguity and stronger visual hierarchy.' },
      { title: 'HR teams', desc: 'Maintain a system that is easier to scale, localize, and govern.' },
    ],
    comparisonsEyebrow: 'Before and after',
    comparisonsTitle: 'Three redesign lessons that are easy to compare',
    comparisonsDescription:
      'Each example explains the old problem, the design response, and the user benefit so the page feels more like a guided walkthrough than a gallery.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    unavailableScreenshot: 'Screenshot unavailable',
    previous: 'Previous',
    next: 'Next',
    improvementsEyebrow: 'Design decisions',
    improvementsTitle: 'What we improved in UX, accessibility, and localization',
    outcomesEyebrow: 'User outcomes',
    outcomesTitle: 'What feels better in the redesigned experience',
    roadmapEyebrow: 'Technical foundation',
    roadmapTitle: 'The interface is supported by a production-minded implementation plan',
    roadmapDescription:
      'Technical details are still available, but they sit behind the user story instead of competing with it.',
    schemaTitle: 'Relational database coverage',
    schemaDescription:
      'The data model is planned around real HR relationships, not isolated screens, which makes the product easier to grow responsibly.',
    schemaRows: [
      { label: 'public.employees', value: 'Identity, roles, contracts, and profile data' },
      { label: 'public.leaves and missions', value: 'Requests, approvals, and validation rules' },
      { label: 'public.attendance', value: 'Daily clock in and clock out records' },
      { label: 'public.payroll', value: 'Salary calculations and downstream reporting' },
    ],
    schemaFootnote: 'Full schema notes are documented in the README.',
    securityTitle: 'Security and maintainability',
    securityDescription:
      'Sensitive HR workflows need clear technical boundaries before the product is treated as operational.',
    securityList: [
      { label: 'Row Level Security', detail: 'Limit reads and edits to the right people and roles.' },
      { label: 'Credential isolation', detail: 'Keep privileged keys out of the client at all times.' },
      { label: 'Type safety', detail: 'Keep generated database types aligned with schema changes.' },
      { label: 'Versioned migrations', detail: 'Track structural changes in Git and deployment workflows.' },
    ],
    securityFootnote: 'Aligned with modern OWASP and Supabase best practices.',
    ctaTitle: 'Explore the demo next',
    ctaDescription:
      'Return to the login screen and use the demo access to walk through the redesigned flows without credentials.',
    ctaButton: 'Return to login',
    proofPoints: [
      { value: '2 languages', label: 'English and Arabic with RTL-aware layout behavior' },
      { value: 'WCAG-led', label: 'Contrast, focus, and target size rules built into shared UI' },
      { value: 'Guided flow', label: 'Short sections and clear comparisons improve comprehension' },
    ],
    outcomes: [
      { label: 'Fewer steps', desc: 'Common HR tasks stay on a single focused path instead of bouncing across screens.' },
      { label: 'Clear status', desc: 'Requests and approvals show visible, readable state changes.' },
      { label: 'Accessible controls', desc: 'Labels, focus styles, and touch targets support more people successfully.' },
      { label: 'Mobile readiness', desc: 'Forms, cards, and comparison content stay usable on smaller screens.' },
    ],
    improvements: [
      { label: 'Content chunking', detail: 'The page is reorganized into short, teachable sections that are easier to scan and remember.' },
      { label: 'Stronger hierarchy', detail: 'Headings, spacing, and supporting text now reflect what matters most first.' },
      { label: 'Guided comparisons', detail: 'Each before-and-after pair explains the problem, the redesign choice, and the value for users.' },
      { label: 'Accessible interaction', detail: 'Tabs, buttons, captions, focus treatment, and targets are designed to support keyboard and touch use.' },
      { label: 'Arabic-first localization', detail: 'Arabic mode should use complete Arabic copy except for true acronyms or required English terms.' },
      { label: 'Technical clarity', detail: 'Implementation notes stay available without overwhelming readers who only need the redesign story.' },
    ],
    comparisonItems: [
      {
        id: 'employees',
        label: 'Employee Management',
        lessonTitle: 'Profiles are easier to scan and act on',
        problem: 'The old flow presents dense forms with weak grouping, so important information competes for attention.',
        change: 'The redesigned profile uses clearer sections, stronger labels, and visible status patterns.',
        benefit: 'Employees and HR can find, verify, and update information with less effort.',
        before: {
          src: asset('old-system/add-employee.png'),
          caption: 'Dense forms with limited visual hierarchy',
          alt: 'Legacy employee management screen with dense form fields and limited hierarchy',
        },
        after: {
          src: asset('new-system/employee-profile.png'),
          caption: 'Scannable profile data with clear status patterns',
          alt: 'Redesigned employee profile with grouped information and clearer status patterns',
        },
      },
      {
        id: 'vacations',
        label: 'Leave Requests',
        lessonTitle: 'Request flows stay focused from start to finish',
        problem: 'Leave details are scattered across multiple screens, which increases memory load and uncertainty.',
        change: 'The redesign brings validation, dates, context, and request status into one guided flow.',
        benefit: 'People can submit leave with more confidence and fewer avoidable mistakes.',
        before: {
          src: asset('old-system/search-vacations.png'),
          caption: 'Leave details scattered across separate screens',
          alt: 'Legacy leave request flow spread across separate screens and fragmented details',
        },
        after: {
          src: asset('images/transform-leave.png'),
          caption: 'Focused request flow with validation and status context',
          alt: 'Redesigned leave request flow with validation, guidance, and clearer status context',
        },
      },
      {
        id: 'missions',
        label: 'Missions and Approvals',
        lessonTitle: 'Approvals communicate decisions more clearly',
        problem: 'The legacy mission flow separates the form from the approval context, making review slower and less confident.',
        change: 'The redesign keeps actions, request details, and decision states close together.',
        benefit: 'Managers can approve or decline requests faster while understanding the request in context.',
        before: {
          src: asset('old-system/mission-form.png'),
          caption: 'Disconnected form and approval experience',
          alt: 'Legacy mission form separated from approval context and decision actions',
        },
        after: {
          src: asset('images/transform-mission.png'),
          caption: 'Inline review flow with clear approve and decline actions',
          alt: 'Redesigned mission approval flow with inline context and clear decision actions',
        },
      },
    ],
    heroPills: ['Fewer steps', 'Clear status', 'Arabic-ready', 'Accessible controls'],
  },
  ar: {
    caseStudy: 'دراسة حالة أداة الموارد البشرية',
    backToLogin: 'العودة إلى تسجيل الدخول',
    heroEyebrow: 'إعادة تصميم الخدمة الذاتية للموظفين',
    heroTitle: 'تجربة موارد بشرية أوضح تدعم التعلّم والسرعة والثقة',
    heroHighlight: 'التعلّم والسرعة والثقة',
    heroDescription:
      'تشرح هذه الصفحة كيف تحوّل إعادة التصميم شاشات الموارد البشرية المبعثرة إلى تجربة مركزة، ثنائية اللغة، ومتوافقة مع الجوال للموظفين والمديرين وفرق الموارد البشرية.',
    quickSummaryTitle: 'نظرة سريعة',
    quickSummaryIntro: 'تركّز إعادة التصميم على أهم النقاط أولاً حتى يفهم المستخدم القيمة بسرعة.',
    quickSummary: [
      'تم تقسيم المعلومات إلى أجزاء قصيرة بعناوين واضحة وأنماط متوقعة.',
      'أمثلة قبل وبعد تشرح ما الذي تغيّر بدلاً من عرض لقطات شاشة فقط.',
      'إمكانية الوصول تُعامل كمتطلب أساسي في المنتج وليست خطوة تجميلية أخيرة.',
      'الوضع العربي يجب أن يكون تجربة عربية مكتملة لا واجهة مختلطة اللغة.',
    ],
    audienceTitle: 'من المستفيد',
    audienceItems: [
      { title: 'الموظفون', desc: 'إتمام الطلبات بسرعة أكبر من خلال خطوات أوضح وتسميات مفهومة وحالات ظاهرة.' },
      { title: 'المديرون', desc: 'مراجعة الموافقات بوضوح أكبر وتسلسل بصري أفضل.' },
      { title: 'فرق الموارد البشرية', desc: 'إدارة نظام أسهل في التوسّع والترجمة والحوكمة.' },
    ],
    comparisonsEyebrow: 'قبل وبعد',
    comparisonsTitle: 'ثلاثة دروس من إعادة التصميم يسهل مقارنتها',
    comparisonsDescription:
      'كل مثال يشرح المشكلة القديمة، والاستجابة التصميمية، والفائدة للمستخدم حتى تبدو الصفحة كشرح موجّه لا مجرد معرض صور.',
    beforeLabel: 'قبل',
    afterLabel: 'بعد',
    unavailableScreenshot: 'لقطة الشاشة غير متاحة',
    previous: 'السابق',
    next: 'التالي',
    improvementsEyebrow: 'قرارات التصميم',
    improvementsTitle: 'ما الذي تحسّن في تجربة الاستخدام وإمكانية الوصول والتعريب',
    outcomesEyebrow: 'نتائج للمستخدم',
    outcomesTitle: 'ما الذي أصبح أفضل في التجربة الجديدة',
    roadmapEyebrow: 'الأساس التقني',
    roadmapTitle: 'الواجهة مدعومة بخطة تنفيذ جاهزة للإنتاج',
    roadmapDescription:
      'التفاصيل التقنية ما زالت متاحة، لكنها تأتي بعد قصة المستخدم بدلاً من أن تنافسها على الانتباه.',
    schemaTitle: 'تغطية قاعدة البيانات العلائقية',
    schemaDescription:
      'تم التخطيط لنموذج البيانات حول علاقات الموارد البشرية الفعلية وليس حول شاشات منفصلة، مما يجعل النمو المستقبلي أكثر مسؤولية.',
    schemaRows: [
      { label: 'public.employees', value: 'الهوية والأدوار والعقود وبيانات الملف الشخصي' },
      { label: 'public.leaves and missions', value: 'الطلبات والموافقات وقواعد التحقق' },
      { label: 'public.attendance', value: 'سجلات الحضور والانصراف اليومية' },
      { label: 'public.payroll', value: 'حسابات الرواتب والتقارير اللاحقة' },
    ],
    schemaFootnote: 'ملاحظات المخطط الكاملة موثقة في ملف README.',
    securityTitle: 'الأمان وقابلية الصيانة',
    securityDescription:
      'بيانات الموارد البشرية الحساسة تحتاج إلى حدود تقنية واضحة قبل اعتبار المنتج جاهزاً للتشغيل الفعلي.',
    securityList: [
      { label: 'Row Level Security', detail: 'حصر القراءة والتعديل على الأشخاص والأدوار المصرّح لها فقط.' },
      { label: 'عزل بيانات الاعتماد', detail: 'إبقاء المفاتيح الحساسة خارج جهة العميل في جميع الأوقات.' },
      { label: 'سلامة الأنواع', detail: 'مزامنة أنواع قاعدة البيانات المولدة مع تغييرات المخطط.' },
      { label: 'الترحيلات المرقمة', detail: 'تتبع التغييرات البنيوية داخل Git ومسارات النشر.' },
    ],
    securityFootnote: 'متوافق مع أفضل ممارسات OWASP وSupabase الحديثة.',
    ctaTitle: 'جرّب العرض التجريبي بعد ذلك',
    ctaDescription:
      'ارجع إلى شاشة تسجيل الدخول واستخدم الوصول التجريبي لاستكشاف المسارات المعاد تصميمها دون الحاجة إلى بيانات اعتماد.',
    ctaButton: 'العودة إلى تسجيل الدخول',
    proofPoints: [
      { value: 'لغتان', label: 'الإنجليزية والعربية مع تخطيط يراعي اتجاه RTL' },
      { value: 'موجّه بـ WCAG', label: 'قواعد التباين والتركيز وحجم الأهداف مدمجة في الواجهة المشتركة' },
      { value: 'شرح موجّه', label: 'الأقسام القصيرة والمقارنات الواضحة تحسن الفهم' },
    ],
    outcomes: [
      { label: 'خطوات أقل', desc: 'المهام الشائعة تبقى في مسار واحد واضح بدلاً من التنقل بين شاشات متعددة.' },
      { label: 'حالة أوضح', desc: 'الطلبات والموافقات تعرض تغيّر الحالة بشكل ظاهر وسهل القراءة.' },
      { label: 'عناصر أكثر وصولاً', desc: 'التسميات وأساليب التركيز وحجم الأهداف يدعمون عدداً أكبر من المستخدمين.' },
      { label: 'جاهزية للجوال', desc: 'النماذج والبطاقات ومحتوى المقارنة تظل قابلة للاستخدام على الشاشات الصغيرة.' },
    ],
    improvements: [
      { label: 'تقسيم المحتوى', detail: 'أعيد تنظيم الصفحة إلى أقسام قصيرة قابلة للتعلّم والتذكر بسهولة أكبر.' },
      { label: 'تسلسل بصري أقوى', detail: 'العناوين والمسافات والنصوص المساندة تعكس الآن الأولويات بشكل أوضح.' },
      { label: 'مقارنات موجهة', detail: 'كل مقارنة قبل وبعد تشرح المشكلة وقرار التصميم والقيمة للمستخدم.' },
      { label: 'تفاعل ميسّر', detail: 'التبويبات والأزرار والتسميات والتعليقات المرئية وأحجام الأهداف تدعم لوحة المفاتيح واللمس.' },
      { label: 'تعريب عربي أولاً', detail: 'الوضع العربي يجب أن يستخدم محتوى عربياً كاملاً باستثناء الاختصارات أو المصطلحات الإنجليزية الضرورية.' },
      { label: 'وضوح تقني', detail: 'ملاحظات التنفيذ بقيت متاحة دون إرباك القارئ الذي يحتاج فقط إلى قصة إعادة التصميم.' },
    ],
    comparisonItems: [
      {
        id: 'employees',
        label: 'إدارة الموظفين',
        lessonTitle: 'أصبحت الملفات الشخصية أسهل في المسح واتخاذ الإجراء',
        problem: 'يعرض التدفق القديم نماذج كثيفة بتجميع ضعيف، لذلك تتنافس المعلومات المهمة على الانتباه.',
        change: 'يستخدم الملف الشخصي الجديد أقساماً أوضح وتسميات أقوى وأنماط حالة ظاهرة.',
        benefit: 'يستطيع الموظفون وفرق الموارد البشرية العثور على المعلومات والتحقق منها وتحديثها بجهد أقل.',
        before: {
          src: asset('old-system/add-employee.png'),
          caption: 'نماذج كثيفة مع تسلسل بصري محدود',
          alt: 'واجهة إدارة الموظفين القديمة بنماذج كثيفة وتسلسل بصري محدود',
        },
        after: {
          src: asset('new-system/employee-profile.png'),
          caption: 'بيانات ملف شخصي قابلة للمسح مع أنماط حالة أوضح',
          alt: 'الملف الشخصي الجديد للموظف مع معلومات مجمعة وأنماط حالة أوضح',
        },
      },
      {
        id: 'vacations',
        label: 'طلبات الإجازات',
        lessonTitle: 'أصبح مسار الطلب مركزاً من البداية إلى النهاية',
        problem: 'كانت تفاصيل الإجازة موزعة على عدة شاشات، مما يزيد العبء الذهني وعدم اليقين.',
        change: 'تجمع إعادة التصميم التحقق والتواريخ والسياق وحالة الطلب في مسار واحد موجّه.',
        benefit: 'يمكن للمستخدمين إرسال طلبات الإجازة بثقة أكبر وأخطاء أقل يمكن تجنبها.',
        before: {
          src: asset('old-system/search-vacations.png'),
          caption: 'تفاصيل الإجازة موزعة على شاشات منفصلة',
          alt: 'تدفق طلب الإجازة القديم موزع على شاشات منفصلة وتفاصيل مجزأة',
        },
        after: {
          src: asset('images/transform-leave.png'),
          caption: 'مسار طلب مركز مع تحقق وسياق واضح للحالة',
          alt: 'تدفق طلب الإجازة الجديد مع تحقق وتوجيه وسياق أوضح للحالة',
        },
      },
      {
        id: 'missions',
        label: 'المأموريات والموافقات',
        lessonTitle: 'أصبحت الموافقات أوضح في توصيل القرارات',
        problem: 'يفصل المسار القديم بين نموذج المأمورية وسياق الموافقة، مما يجعل المراجعة أبطأ وأقل وضوحاً.',
        change: 'تحافظ إعادة التصميم على الأفعال وتفاصيل الطلب وحالات القرار في مكان قريب.',
        benefit: 'يستطيع المديرون الموافقة أو الرفض بسرعة أكبر مع فهم أفضل لسياق الطلب.',
        before: {
          src: asset('old-system/mission-form.png'),
          caption: 'تجربة منفصلة بين النموذج والموافقة',
          alt: 'نموذج المأمورية القديم منفصل عن سياق الموافقة وإجراءات القرار',
        },
        after: {
          src: asset('images/transform-mission.png'),
          caption: 'مراجعة ضمنية مع أزرار واضحة للموافقة والرفض',
          alt: 'تدفق الموافقة الجديد على المأموريات مع سياق مدمج وإجراءات قرار واضحة',
        },
      },
    ],
    heroPills: ['خطوات أقل', 'حالة أوضح', 'تعريب كامل', 'عناصر ميسّرة'],
  },
};

const comparisonIcons = [Layers, Zap, BadgeCheck] as const;
const proofIcons = [Globe2, Accessibility, Compass] as const;
const audienceIcons = [Target, Eye, Rocket] as const;
const outcomeIcons = [Zap, Eye, Accessibility, Smartphone] as const;

const ScreenshotCard: React.FC<{
  src: string;
  caption: string;
  alt: string;
  label: string;
  unavailable: string;
}> = ({ src, caption, alt, label, unavailable }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const isAfter = label !== 'Before' && label !== 'قبل';

  return (
    <figure className="flex flex-col gap-3">
      <figcaption
        className={cn(
          'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
          isAfter ? 'bg-[#E7F6EF] text-[#064E3B]' : 'bg-muted text-muted-foreground'
        )}
      >
        {isAfter ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : <CircleAlert className="h-3 w-3" aria-hidden="true" />}
        {label}
      </figcaption>
      <div
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] border bg-card',
          isAfter ? 'border-[#047857]/30 shadow-md' : 'border-border'
        )}
      >
        {!loaded && !failed && <div className="absolute inset-0 z-10 animate-pulse bg-muted" aria-hidden="true" />}
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted/50 p-6 text-center">
            <Layers className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-xs text-muted-foreground">{unavailable}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300',
              loaded ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}
      </div>
      <p className="text-sm leading-6 text-muted-foreground">{caption}</p>
    </figure>
  );
};

interface RedesignInfoPageProps {
  onBack: () => void;
}

export const RedesignInfoPage: React.FC<RedesignInfoPageProps> = ({ onBack }) => {
  const { i18n } = useTranslation();
  const isArabic = i18n.resolvedLanguage === 'ar' || i18n.language.startsWith('ar');
  const t = copy[isArabic ? 'ar' : 'en'];
  const [activeTab, setActiveTab] = useState(0);
  const tabListId = useId();

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = t.comparisonItems.length;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveTab((index + 1) % total);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveTab((index - 1 + total) % total);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setActiveTab(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      setActiveTab(total - 1);
    }
  };

  useEffect(() => {
    document.title = isArabic ? 'نبذة عن إعادة التصميم - HR Tool' : 'About this redesign - HR Tool';
  }, [isArabic]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.08),_transparent_38%),linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(248,250,252,1))] text-foreground">
      <a
        href="#redesign-main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-button)] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {isArabic ? 'تجاوز إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <header className="sticky top-0 z-20 border-b border-border/70 bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t.backToLogin}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.backToLogin}</span>
          </button>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {t.caseStudy}
          </p>
        </div>
      </header>

      <main id="redesign-main" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6 lg:gap-14 lg:py-12">
        <section aria-labelledby="hero-heading" className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            {t.heroEyebrow}
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)] lg:items-start">
            <div className="space-y-5">
              <h1 id="hero-heading" className="max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {t.heroTitle.replace(t.heroHighlight, '')}
                <span className="text-accent">{t.heroHighlight}</span>
              </h1>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground">{t.heroDescription}</p>
              <div className="flex flex-wrap gap-3">
                {t.heroPills.map((label, index) => {
                  const Icon = outcomeIcons[index] ?? Sparkles;
                  return (
                    <div
                      key={label}
                      className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-border bg-card px-3 py-2 text-sm font-medium shadow-[var(--elevation-sm)]"
                    >
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      {label}
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="rounded-[calc(var(--radius-card)+4px)] border border-border/70 bg-card/95 p-5 shadow-[var(--elevation-md)]">
              <div className="mb-4 flex items-center gap-2">
                <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2 className="text-base font-semibold">{t.quickSummaryTitle}</h2>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{t.quickSummaryIntro}</p>
              <ul className="mt-4 space-y-3 text-sm leading-6">
                {t.quickSummary.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {t.proofPoints.map(({ value, label }, index) => {
              const Icon = proofIcons[index] ?? BadgeCheck;
              return (
                <div
                  key={value}
                  className="rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-4 shadow-[var(--elevation-sm)]"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{value}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{label}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="audience-heading" className="space-y-5">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <Rocket className="h-4 w-4" aria-hidden="true" />
              {t.audienceTitle}
            </p>
            <h2 id="audience-heading" className="text-2xl font-semibold">
              {t.outcomesTitle}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {t.audienceItems.map(({ title, desc }, index) => {
              const Icon = audienceIcons[index] ?? Target;
              return (
                <article key={title} className="rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-5 shadow-[var(--elevation-sm)]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="comparison-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              {t.comparisonsEyebrow}
            </p>
            <h2 id="comparison-heading" className="text-2xl font-semibold">
              {t.comparisonsTitle}
            </h2>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{t.comparisonsDescription}</p>
          </div>

          <div role="tablist" aria-label={t.comparisonsTitle} id={tabListId} className="flex gap-2 overflow-x-auto pb-1">
            {t.comparisonItems.map((item, index) => (
              <button
                key={item.id}
                role="tab"
                id={`tab-${item.id}`}
                type="button"
                tabIndex={activeTab === index ? 0 : -1}
                aria-selected={activeTab === index}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActiveTab(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  'shrink-0 rounded-[var(--radius-button)] border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  activeTab === index
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {t.comparisonItems.map((item, index) => {
            const LessonIcon = comparisonIcons[index] ?? Layers;
            return (
              <section
                key={item.id}
                id={`panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${item.id}`}
                hidden={activeTab !== index}
                className="space-y-5"
              >
                <div className="rounded-[var(--radius-card)] border border-accent/20 bg-accent/5 p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                      <LessonIcon className="h-5 w-5 text-accent" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{item.lessonTitle}</h3>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-[var(--radius)] bg-card p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {isArabic ? 'المشكلة' : 'Problem'}
                      </p>
                      <p className="mt-2 text-sm leading-6">{item.problem}</p>
                    </div>
                    <div className="rounded-[var(--radius)] bg-card p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {isArabic ? 'ما الذي تغيّر' : 'What changed'}
                      </p>
                      <p className="mt-2 text-sm leading-6">{item.change}</p>
                    </div>
                    <div className="rounded-[var(--radius)] bg-card p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {isArabic ? 'الفائدة للمستخدم' : 'User benefit'}
                      </p>
                      <p className="mt-2 text-sm leading-6">{item.benefit}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ScreenshotCard
                    src={item.before.src}
                    caption={item.before.caption}
                    alt={item.before.alt}
                    label={t.beforeLabel}
                    unavailable={t.unavailableScreenshot}
                  />
                  <ScreenshotCard
                    src={item.after.src}
                    caption={item.after.caption}
                    alt={item.after.alt}
                    label={t.afterLabel}
                    unavailable={t.unavailableScreenshot}
                  />
                </div>
              </section>
            );
          })}

          <div className="flex items-center justify-between sm:hidden">
            <button
              type="button"
              onClick={() => setActiveTab((p) => Math.max(0, p - 1))}
              disabled={activeTab === 0}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] border border-border px-3 py-2 text-sm font-medium disabled:opacity-40"
              aria-label={t.previous}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              {t.previous}
            </button>
            <span className="text-xs text-muted-foreground">
              {activeTab + 1} / {t.comparisonItems.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveTab((p) => Math.min(t.comparisonItems.length - 1, p + 1))}
              disabled={activeTab === t.comparisonItems.length - 1}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] border border-border px-3 py-2 text-sm font-medium disabled:opacity-40"
              aria-label={t.next}
            >
              {t.next}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        <section aria-labelledby="outcomes-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <Rocket className="h-4 w-4" aria-hidden="true" />
              {t.outcomesEyebrow}
            </p>
            <h2 id="outcomes-heading" className="text-2xl font-semibold">
              {t.outcomesTitle}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.outcomes.map(({ label, desc }, index) => {
              const Icon = outcomeIcons[index] ?? Sparkles;
              return (
                <article key={label} className="rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-5 shadow-[var(--elevation-sm)]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold">{label}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="improvements-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t.improvementsEyebrow}
            </p>
            <h2 id="improvements-heading" className="text-2xl font-semibold">
              {t.improvementsTitle}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.improvements.map(({ label, detail }) => (
              <article key={label} className="flex gap-3 rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-4 shadow-[var(--elevation-sm)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold">{label}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="database-roadmap-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <Database className="h-4 w-4" aria-hidden="true" />
              {t.roadmapEyebrow}
            </p>
            <h2 id="database-roadmap-heading" className="text-2xl font-semibold">
              {t.roadmapTitle}
            </h2>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{t.roadmapDescription}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="space-y-4 rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-6 shadow-[var(--elevation-sm)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                  <Database className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{t.schemaTitle}</h3>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{t.schemaDescription}</p>
              <div className="space-y-2.5 text-sm text-muted-foreground">
                {t.schemaRows.map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-border pb-2">
                    <span className="font-semibold text-foreground" dir="ltr">
                      {label}
                    </span>
                    <span className="text-end">{value}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-accent">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>{t.schemaFootnote}</span>
              </div>
            </article>

            <article className="space-y-4 rounded-[var(--radius-card)] border border-border/70 bg-card/95 p-6 shadow-[var(--elevation-sm)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-accent/10">
                  <Shield className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{t.securityTitle}</h3>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{t.securityDescription}</p>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {t.securityList.map(({ label, detail }) => (
                  <li key={label} className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <strong className="text-foreground">{label}:</strong> {detail}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-xs text-accent">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.securityFootnote}</span>
              </div>
            </article>
          </div>
        </section>

        <section className="rounded-[calc(var(--radius-card)+4px)] border border-primary/20 bg-primary/5 px-6 py-10 text-center shadow-[var(--elevation-sm)] sm:px-10" aria-labelledby="cta-heading">
          <h2 id="cta-heading" className="text-xl font-semibold">
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{t.ctaDescription}</p>
          <button
            type="button"
            onClick={onBack}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.ctaButton}
          </button>
        </section>
      </main>
    </div>
  );
};
