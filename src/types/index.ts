// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'parent' | 'teacher' | 'admin';
  age?: number;
  disabilityProfile: DisabilityProfile;
  accessibilityPreferences: AccessibilityPreferences;
  emergencyContacts: EmergencyContact[];
  createdAt: Date;
  lastLogin?: Date;
  loginStreak: number;
}

export interface DisabilityProfile {
  visual?: {
    level: 'mild' | 'moderate' | 'severe' | 'blind';
    preferredTTSVoice?: string;
    brailleDeviceType?: string;
    colorBlindness?: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  };
  hearing?: {
    level: 'mild' | 'moderate' | 'severe' | 'deaf';
    preferredSignLanguage?: string;
    subtitlePreferences?: 'auto' | 'manual' | 'none';
  };
  motor?: {
    mobilityLevel: 'full' | 'limited' | 'wheelchair' | 'severe';
    inputMethods: ('voice' | 'eye-tracking' | 'switch' | 'head-tracking')[];
  };
  cognitive?: {
    learningDifficulties: string[];
    attentionSpan: 'short' | 'medium' | 'long';
    memoryAids: boolean;
    processingSpeed: 'slow' | 'normal' | 'fast';
  };
  speech?: {
    impairmentLevel: 'mild' | 'moderate' | 'severe';
    communicationMethods: ('text' | 'aac' | 'sign' | 'gesture')[];
    aacDeviceType?: string;
  };
  multiple?: boolean;
}

export interface AccessibilityPreferences {
  fontSize: number;
  highContrast: boolean;
  colorScheme: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  screenReader: boolean;
  voiceNavigation: boolean;
  eyeTracking: boolean;
  switchControl: boolean;
  customKeyboardShortcuts: KeyboardShortcut[];
  audioDescriptions: boolean;
  subtitles: boolean;
  signLanguageInterpretation: boolean;
}

export interface KeyboardShortcut {
  key: string;
  action: string;
  description: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

// Learning and Content Types
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: number; // in hours
  prerequisites: string[];
  skills: string[];
  modules: LearningModule[];
  progress: number;
  isCompleted: boolean;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'interactive' | 'assessment' | 'practice';
  content: Content;
  duration: number;
  isCompleted: boolean;
  progress: number;
  accessibility: AccessibilityMetadata;
}

export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'text' | 'video' | 'audio' | 'interactive' | 'document';
  url?: string;
  text?: string;
  metadata: ContentMetadata;
  accessibility: AccessibilityMetadata;
  tags: string[];
  subject: string;
  difficulty: number; // 1-10
  uploadDate: Date;
  authorInfo: AuthorInfo;
}

export interface ContentMetadata {
  duration?: number;
  fileSize?: number;
  format?: string;
  language: string;
  transcript?: string;
  captions?: Caption[];
  thumbnailUrl?: string;
}

export interface AccessibilityMetadata {
  hasAudioDescription: boolean;
  hasCaptions: boolean;
  hasTranscript: boolean;
  hasSignLanguage: boolean;
  colorContrastRatio: number;
  isScreenReaderCompatible: boolean;
  cognitiveComplexity: 'low' | 'medium' | 'high';
  alternativeFormats: string[];
}

export interface Caption {
  startTime: number;
  endTime: number;
  text: string;
  speaker?: string;
}

export interface AuthorInfo {
  name: string;
  bio?: string;
  credentials?: string[];
  profileImage?: string;
}

// Assessment Types
export interface Assessment {
  id: string;
  title: string;
  description: string;
  type: 'quiz' | 'assignment' | 'project' | 'discussion';
  questions: Question[];
  timeLimit?: number; // in minutes
  attempts: number;
  maxAttempts: number;
  dueDate?: Date;
  accessibility: AssessmentAccessibility;
  adaptiveSettings: AdaptiveSettings;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay' | 'audio-response' | 'video-response';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  points: number;
  accessibility: QuestionAccessibility;
  hints: string[];
  explanation?: string;
}

export interface QuestionAccessibility {
  audioVersion?: string;
  visualAlternatives?: string[];
  simplifiedLanguage?: string;
  additionalTime?: number;
  alternativeInputMethods: string[];
}

export interface AssessmentAccessibility {
  extendedTime: number; // multiplier
  alternativeFormats: string[];
  assistiveTechnology: string[];
  breaks: boolean;
  reducedStimuli: boolean;
  alternativeLocation: boolean;
}

export interface AdaptiveSettings {
  difficultyAdjustment: boolean;
  personalizedHints: boolean;
  scaffoldingSupport: boolean;
  realTimeFeedback: boolean;
  stressDetection: boolean;
}

// Progress and Analytics Types
export interface UserProgress {
  userId: string;
  contentId: string;
  completionPercentage: number;
  timeSpent: number; // in minutes
  attempts: number;
  masteryLevel: 'novice' | 'developing' | 'proficient' | 'advanced' | 'expert';
  lastAccessed: Date;
  achievements: Achievement[];
  skillProgress: SkillProgress[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'learning' | 'engagement' | 'social' | 'accessibility' | 'special';
  earnedDate: Date;
  points: number;
}

export interface SkillProgress {
  skillId: string;
  skillName: string;
  currentLevel: number;
  targetLevel: number;
  progress: number;
  lastPracticed: Date;
}

export interface LearningAnalytics {
  userId: string;
  date: Date;
  engagementMetrics: EngagementMetrics;
  learningOutcomes: LearningOutcome[];
  accessibilityUsage: AccessibilityUsage;
  performanceData: PerformanceData;
  recommendations: Recommendation[];
}

export interface EngagementMetrics {
  loginDuration: number;
  featuresUsed: string[];
  interactionCount: number;
  attentionSpan: number;
  breaksTaken: number;
  socialInteractions: number;
}

export interface LearningOutcome {
  contentId: string;
  skill: string;
  improvement: number;
  confidence: number;
  retentionRate: number;
}

export interface AccessibilityUsage {
  featuresUsed: string[];
  effectivenessRating: number;
  timeSpentWithFeatures: Record<string, number>;
  userSatisfaction: number;
}

export interface PerformanceData {
  averageScore: number;
  improvementRate: number;
  consistencyScore: number;
  challengeAreas: string[];
  strengths: string[];
}

export interface Recommendation {
  type: 'content' | 'feature' | 'schedule' | 'accessibility' | 'social';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
}

// AI and Assistant Types
export interface AIAssistant {
  id: string;
  name: string;
  personality: 'friendly' | 'professional' | 'encouraging' | 'playful';
  specializations: string[];
  voiceSettings: VoiceSettings;
  conversationHistory: Conversation[];
}

export interface VoiceSettings {
  voice: string;
  speed: number;
  pitch: number;
  volume: number;
  language: string;
}

export interface Conversation {
  id: string;
  messages: Message[];
  topic: string;
  startTime: Date;
  endTime?: Date;
  mood: 'positive' | 'neutral' | 'frustrated' | 'confused' | 'excited';
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type: 'text' | 'audio' | 'image' | 'video';
  accessibility: {
    audioTranscription?: string;
    visualDescription?: string;
    simplifiedText?: string;
  };
}

// Social Learning Types
export interface StudyGroup {
  id: string;
  name: string;
  description: string;
  members: GroupMember[];
  activities: GroupActivity[];
  accessibility: GroupAccessibility;
  privacy: 'public' | 'private' | 'invite-only';
  createdDate: Date;
  maxMembers: number;
}

export interface GroupMember {
  userId: string;
  name: string;
  role: 'leader' | 'member' | 'mentor';
  joinDate: Date;
  contribution: number;
  status: 'active' | 'inactive';
}

export interface GroupActivity {
  id: string;
  type: 'discussion' | 'collaboration' | 'study-session' | 'peer-review';
  title: string;
  description: string;
  scheduledTime?: Date;
  duration?: number;
  participants: string[];
  accessibility: ActivityAccessibility;
}

export interface GroupAccessibility {
  supportedCommunications: ('text' | 'voice' | 'video' | 'sign-language')[];
  assistiveTechSupport: boolean;
  moderationLevel: 'none' | 'light' | 'moderate' | 'strict';
  inclusivityFeatures: string[];
}

export interface ActivityAccessibility {
  alternativeCommunications: string[];
  recordingAvailable: boolean;
  transcriptionAvailable: boolean;
  visualAids: boolean;
}

// Notification and Communication Types
export interface Notification {
  id: string;
  userId: string;
  type: 'system' | 'educational' | 'social' | 'emergency';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  read: boolean;
  timestamp: Date;
  expiryDate?: Date;
  actionUrl?: string;
  accessibility: {
    audioMessage?: string;
    visualIndicators: boolean;
    vibrationPattern?: string;
  };
}

// Settings and Configuration Types
export interface SystemSettings {
  general: GeneralSettings;
  accessibility: AccessibilityPreferences;
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  integrations: IntegrationSettings;
}

export interface GeneralSettings {
  language: string;
  timezone: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  autoSave: boolean;
  dataUsage: 'unlimited' | 'limited' | 'wifi-only';
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  dataSharing: boolean;
  analyticsOptIn: boolean;
  emergencyDataAccess: boolean;
  parentalControls: boolean;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  accessibility: {
    visual: boolean;
    audio: boolean;
    vibration: boolean;
  };
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

export interface IntegrationSettings {
  calendars: string[];
  assistiveTechnology: string[];
  externalApps: ExternalApp[];
  apiKeys: Record<string, string>;
}

export interface ExternalApp {
  name: string;
  type: string;
  connected: boolean;
  permissions: string[];
  lastSync?: Date;
}