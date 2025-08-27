import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Google Gemini AI
const genAI = new GoogleGenerativeAI('AIzaSyBi5A-zJ_ZkeGDjdPePP4zFhLr0_PtB9O4');

// AI Model configuration
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  mood?: number;
  topic?: string;
}

export interface MoodAnalysis {
  mood: number;
  confidence: number;
  insights: string[];
  recommendations: string[];
  emotionalState: string;
}

export interface AIInsight {
  message: string;
  tip: string;
  color: string;
  icon: string;
  recommendations: string[];
  moodTrend: 'improving' | 'stable' | 'declining';
}

export interface CrisisAssessment {
  isCrisis: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  immediateActions: string[];
  resources: string[];
  shouldContactProfessional: boolean;
}

export interface PersonalizedRecommendation {
  type: 'activity' | 'technique' | 'resource' | 'lifestyle';
  title: string;
  description: string;
  duration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  benefits: string[];
}

class AIService {
  private chatHistory: ChatMessage[] = [];
  private userProfile: any = {};

  // Initialize user profile
  async initializeUserProfile(userInput: string) {
    try {
      const prompt = `
        Analyze this user's mental health profile and create a personalized support plan:
        "${userInput}"
        
        Provide a JSON response with:
        - emotionalPatterns: common emotional states
        - stressTriggers: what causes stress
        - copingStrengths: existing healthy coping mechanisms
        - supportAreas: areas needing improvement
        - personalizedApproach: how to best support this person
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        this.userProfile = JSON.parse(jsonMatch[0]);
      }
      
      return this.userProfile;
    } catch (error) {
      console.error('Error initializing user profile:', error);
      return null;
    }
  }

  // Chat with AI companion
  async chat(message: string, context?: { mood?: number; topic?: string }): Promise<string> {
    try {
      // Add user message to history
      const userMessage: ChatMessage = {
        role: 'user',
        content: message,
        timestamp: new Date(),
        mood: context?.mood,
        topic: context?.topic
      };
      this.chatHistory.push(userMessage);

      // Create context-aware prompt
      const contextPrompt = this.createContextPrompt(message, context);
      
      const result = await model.generateContent(contextPrompt);
      const response = await result.response;
      const aiResponse = response.text();

      // Add AI response to history
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };
      this.chatHistory.push(assistantMessage);

      return aiResponse;
    } catch (error) {
      console.error('Error in AI chat:', error);
      return "I'm having trouble connecting right now. Please try again in a moment.";
    }
  }

  // Analyze mood from text input
  async analyzeMood(text: string, previousMoods?: number[]): Promise<MoodAnalysis> {
    try {
      const prompt = `
        Analyze the emotional state expressed in this text and provide a comprehensive mood assessment:
        
        Text: "${text}"
        ${previousMoods ? `Previous mood scores: ${previousMoods.join(', ')}` : ''}
        
        Respond with JSON:
        {
          "mood": 1-5 (1=very sad, 5=very happy),
          "confidence": 0.0-1.0,
          "insights": ["insight1", "insight2"],
          "recommendations": ["recommendation1", "recommendation2"],
          "emotionalState": "brief description"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      // Fallback response
      return {
        mood: 3,
        confidence: 0.7,
        insights: ['Your mood seems neutral today'],
        recommendations: ['Consider what might improve your day'],
        emotionalState: 'neutral'
      };
    } catch (error) {
      console.error('Error analyzing mood:', error);
      return {
        mood: 3,
        confidence: 0.5,
        insights: ['Unable to analyze mood at this time'],
        recommendations: ['Try logging your mood again later'],
        emotionalState: 'unknown'
      };
    }
  }

  // Generate AI insights based on mood data
  async generateInsights(moodEntries: any[], recentChats: any[]): Promise<AIInsight> {
    try {
      const prompt = `
        Analyze this mental health data and provide personalized insights:
        
        Mood entries: ${JSON.stringify(moodEntries.slice(-7))}
        Recent conversations: ${JSON.stringify(recentChats.slice(-3))}
        
        Provide JSON response:
        {
          "message": "encouraging message about current state",
          "tip": "specific actionable advice",
          "color": "text color class",
          "icon": "icon name",
          "recommendations": ["rec1", "rec2", "rec3"],
          "moodTrend": "improving|stable|declining"
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return {
        message: "Keep tracking your mood to get personalized insights!",
        tip: "Regular mood tracking helps identify patterns and triggers.",
        color: "text-blue-600",
        icon: "Lightbulb",
        recommendations: ["Track mood daily", "Note triggers", "Celebrate improvements"],
        moodTrend: "stable"
      };
    } catch (error) {
      console.error('Error generating insights:', error);
      return {
        message: "Welcome to MindBridge! Start tracking your mood to get personalized insights.",
        tip: "Log your first mood entry to begin your mental health journey.",
        color: "text-blue-600",
        icon: "Sparkles",
        recommendations: ["Start mood tracking", "Try the chat feature", "Explore resources"],
        moodTrend: "stable"
      };
    }
  }

  // Assess crisis situations
  async assessCrisis(text: string, mood: number): Promise<CrisisAssessment> {
    try {
      const prompt = `
        CRISIS ASSESSMENT - Analyze this input for crisis indicators:
        
        Text: "${text}"
        Current mood: ${mood}/5
        
        CRITICAL: Look for:
        - Suicidal thoughts or plans
        - Self-harm intentions
        - Severe depression symptoms
        - Acute anxiety/panic
        - Substance abuse concerns
        
        Respond with JSON:
        {
          "isCrisis": boolean,
          "severity": "low|medium|high|critical",
          "immediateActions": ["action1", "action2"],
          "resources": ["resource1", "resource2"],
          "shouldContactProfessional": boolean
        }
        
        If crisis detected, prioritize safety and professional help.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return {
        isCrisis: false,
        severity: 'low',
        immediateActions: ['Continue monitoring your mood'],
        resources: ['Consider talking to a friend or family member'],
        shouldContactProfessional: false
      };
    } catch (error) {
      console.error('Error in crisis assessment:', error);
      return {
        isCrisis: false,
        severity: 'low',
        immediateActions: ['Take deep breaths', 'Reach out to someone you trust'],
        resources: ['988 Suicide & Crisis Lifeline', 'Crisis Text Line'],
        shouldContactProfessional: false
      };
    }
  }

  // Generate personalized recommendations
  async generateRecommendations(context: {
    mood: number;
    recentActivities: string[];
    stressLevel: number;
    availableTime: string;
  }): Promise<PersonalizedRecommendation[]> {
    try {
      const prompt = `
        Generate personalized mental health recommendations based on:
        
        Current mood: ${context.mood}/5
        Recent activities: ${context.recentActivities.join(', ')}
        Stress level: ${context.stressLevel}/10
        Available time: ${context.availableTime}
        
        Provide 3-5 recommendations in JSON array:
        [{
          "type": "activity|technique|resource|lifestyle",
          "title": "recommendation title",
          "description": "detailed description",
          "duration": "time needed",
          "difficulty": "easy|medium|hard",
          "benefits": ["benefit1", "benefit2"]
        }]
        
        Focus on practical, actionable advice that fits their situation.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return [
        {
          type: 'activity',
          title: 'Deep Breathing Exercise',
          description: 'Simple breathing technique to reduce stress and anxiety',
          duration: '5 minutes',
          difficulty: 'easy',
          benefits: ['Reduces stress', 'Improves focus', 'Calms nervous system']
        }
      ];
    } catch (error) {
      console.error('Error generating recommendations:', error);
      return [
        {
          type: 'activity',
          title: 'Mindful Walking',
          description: 'Take a short walk while focusing on your surroundings',
          duration: '10 minutes',
          difficulty: 'easy',
          benefits: ['Reduces stress', 'Improves mood', 'Gets you moving']
        }
      ];
    }
  }

  // Create context-aware prompt for chat
  private createContextPrompt(message: string, context?: { mood?: number; topic?: string }): string {
    const basePrompt = `
      You are MindBridge, a compassionate AI mental health companion designed for everyone seeking mental health support. 
      Your role is to provide emotional support, guidance, and practical advice while maintaining a warm, 
      understanding, and non-judgmental approach.
      
      IMPORTANT GUIDELINES:
      - Always prioritize safety and well-being
      - Be encouraging but realistic
      - Provide practical, actionable advice
      - Use a warm, supportive tone
      - If crisis detected, provide crisis resources immediately
      - Adapt your advice to the person's life circumstances and challenges
      
      User Profile: ${JSON.stringify(this.userProfile)}
      
      Recent Chat History: ${this.chatHistory.slice(-5).map(msg => `${msg.role}: ${msg.content}`).join('\n')}
      
      Current Context: ${context ? `Mood: ${context.mood}/5, Topic: ${context.topic}` : 'No specific context'}
      
      User Message: "${message}"
      
      Respond as MindBridge, being supportive, practical, and helpful. Keep responses conversational but focused.
    `;

    return basePrompt;
  }

  // Get chat history
  getChatHistory(): ChatMessage[] {
    return this.chatHistory;
  }

  // Clear chat history
  clearChatHistory(): void {
    this.chatHistory = [];
  }

  // Get user profile
  getUserProfile(): any {
    return this.userProfile;
  }
}

export const aiService = new AIService();
export default aiService;
