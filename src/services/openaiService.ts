// OpenAI Service for handling API calls
import { getOpenAIConfig, OPENAI_CONFIG } from '@/config/openai';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface TripPlanRequest {
  duration: string;
  interests: string[];
  budget: string;
  travelStyle: string;
  specialRequirements?: string;
}

export interface TripPlanResponse {
  itinerary: {
    day: number;
    title: string;
    activities: string[];
    duration: string;
    cost: string;
    tips: string[];
  }[];
  summary: {
    totalCost: string;
    bestTimeToVisit: string;
    essentialItems: string[];
    importantNotes: string[];
  };
}

class OpenAIService {
  private config = getOpenAIConfig();

  // Generic OpenAI API call
  private async makeAPICall(messages: ChatMessage[], maxTokens?: number): Promise<string> {
    const response = await fetch(`${this.config.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: messages,
        max_tokens: maxTokens || this.config.maxTokens,
        temperature: this.config.temperature,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response generated';
  }

  // Chat with the monastery assistant
  async chatWithAssistant(userMessage: string, conversationHistory: ChatMessage[] = []): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: OPENAI_CONFIG.systemPrompts.chatbot
      },
      ...conversationHistory,
      {
        role: 'user',
        content: userMessage
      }
    ];

    try {
      return await this.makeAPICall(messages);
    } catch (error) {
      console.error('Chat error:', error);
      throw new Error('Failed to get response from AI assistant. Please try again.');
    }
  }

  // Generate trip plan
  async generateTripPlan(request: TripPlanRequest): Promise<TripPlanResponse> {
    const prompt = `Create a detailed travel itinerary for Sikkim, India with the following requirements:
    
    Duration: ${request.duration}
    Interests: ${request.interests.join(', ')}
    Budget: ${request.budget}
    Travel Style: ${request.travelStyle}
    Special Requirements: ${request.specialRequirements || 'None'}
    
    Please provide a comprehensive itinerary that includes:
    1. Day-by-day activities with specific monasteries and attractions
    2. Realistic timings and travel durations
    3. Cost estimates for each day
    4. Practical tips and recommendations
    5. Best times to visit each location
    6. Transportation options between locations
    
    Focus on Sikkim's monasteries, cultural sites, and natural attractions. Include practical information about permits, weather, and local customs.
    
    Format your response as a JSON object with this structure:
    {
      "itinerary": [
        {
          "day": 1,
          "title": "Day 1 Title",
          "activities": ["Activity 1", "Activity 2"],
          "duration": "8 hours",
          "cost": "₹2000-3000",
          "tips": ["Tip 1", "Tip 2"]
        }
      ],
      "summary": {
        "totalCost": "₹15000-25000",
        "bestTimeToVisit": "March to May, September to November",
        "essentialItems": ["Item 1", "Item 2"],
        "importantNotes": ["Note 1", "Note 2"]
      }
    }`;

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: OPENAI_CONFIG.systemPrompts.tripPlanner
      },
      {
        role: 'user',
        content: prompt
      }
    ];

    try {
      const response = await this.makeAPICall(messages, 3000);
      
      // Try to parse JSON response
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.warn('Failed to parse JSON response, returning formatted text');
      }

      // Fallback: return formatted response
      return {
        itinerary: [{
          day: 1,
          title: "AI-Generated Itinerary",
          activities: [response],
          duration: "Full day",
          cost: "Varies",
          tips: ["Please review the detailed response above"]
        }],
        summary: {
          totalCost: "Varies based on preferences",
          bestTimeToVisit: "March to May, September to November",
          essentialItems: ["Warm clothing", "Camera", "Comfortable shoes"],
          importantNotes: ["Check weather conditions", "Book accommodations in advance"]
        }
      };
    } catch (error) {
      console.error('Trip planning error:', error);
      throw new Error('Failed to generate trip plan. Please try again.');
    }
  }

  // Get monastery information
  async getMonasteryInfo(monasteryName: string): Promise<string> {
    const prompt = `Provide detailed information about ${monasteryName} in Sikkim, India. Include:
    - History and significance
    - Architecture and cultural importance
    - Visiting hours and entry requirements
    - How to get there
    - What to expect during the visit
    - Photography policies
    - Local customs and etiquette
    - Nearby attractions
    - Best time to visit
    
    Make the information practical and helpful for tourists.`;

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: OPENAI_CONFIG.systemPrompts.monasteryGuide
      },
      {
        role: 'user',
        content: prompt
      }
    ];

    try {
      return await this.makeAPICall(messages);
    } catch (error) {
      console.error('Monastery info error:', error);
      throw new Error('Failed to get monastery information. Please try again.');
    }
  }

  // Get travel recommendations
  async getTravelRecommendations(query: string): Promise<string> {
    const prompt = `Provide travel recommendations for Sikkim, India based on this query: "${query}"
    
    Include:
    - Specific locations and attractions
    - Best times to visit
    - Transportation options
    - Accommodation suggestions
    - Local cuisine recommendations
    - Cultural tips and etiquette
    - Budget considerations
    - Safety tips
    
    Make recommendations practical and specific to Sikkim.`;

    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: OPENAI_CONFIG.systemPrompts.chatbot
      },
      {
        role: 'user',
        content: prompt
      }
    ];

    try {
      return await this.makeAPICall(messages);
    } catch (error) {
      console.error('Travel recommendations error:', error);
      throw new Error('Failed to get travel recommendations. Please try again.');
    }
  }
}

// Export singleton instance
export const openAIService = new OpenAIService();
