export interface SchoolPlan {
  schoolName: string;
  title: string;
  targetAudience: string;
  grades: string;
  duration: string;
  supervision: string;
  generalGoals: string[];
  subjects: string[];
}

export interface GradePlan {
  grade: string;
  characteristics: string[];
  trainingGoals: string[];
  mechanisms: {
    inClass: string[];
    outClass: string[];
  };
  strategies: string[];
  evaluation: string[];
}

export enum Subject {
  Arabic = 'اللغة العربية',
  Math = 'الرياضيات',
  Science = 'العلوم',
  Reading = 'القراءة والفهم القرائي'
}

export enum ActivityDuration {
  Short = '10-15 دقيقة',
  Medium = '30 دقيقة',
  Long = '45 دقيقة'
}

export interface ActivityResponse {
  title: string;
  objective: string;
  steps: string[];
  materials: string[];
  assessment: string;
}

export interface EnrichmentItem {
  category: 'سؤال تحدي' | 'مشروع بحثي' | 'تطبيق عملي';
  title: string;
  description: string;
  difficulty: 'متقدم' | 'خبير';
}

export interface EnrichmentResponse {
  topic: string;
  items: EnrichmentItem[];
}
