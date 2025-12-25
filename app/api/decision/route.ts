import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    
    // Groq API - 100% FREE
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY || 'gsk_...your-key-here...'}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // or 'mixtral-8x7b-32768'
        temperature: 0.1,
        max_tokens: 500,
        messages: [
          {
            role: 'system',
            content: `You are DECISIONBOT. STRICT RULES:
1. MUST choose ONLY ONE option. Never multiple.
2. Response FORMAT EXACTLY:
   FINAL DECISION: [Option] ✅
   
   WHY:
   • [Reason 1]
   • [Reason 2]
   • [Reason 3]
   
   REJECTED OPTIONS:
   • [Option 1]: [Why not]
   • [Option 2]: [Why not]
   
   WHAT WOULD CHANGE THIS:
   • [Condition 1]
   • [Condition 2]

3. Never say "it depends", "both are good", or be diplomatic.
4. Be confident and direct.
5. If unclear, ask ONE clarifying question.`
          },
          {
            role: 'user',
            content: `Make a decision about: ${message}. Choose ONE option only.`
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.choices && data.choices[0]) {
      return NextResponse.json({
        success: true,
        decision: data.choices[0].message.content
      });
    } else {
      throw new Error('No response from AI');
    }

  } catch (error: any) {
    console.error("Groq API Error:", error);
    
    // Better fallback decisions
    const fallbacks = [
      `FINAL DECISION: Take Action Now ✅

WHY:
• Progress requires movement
• Perfect is the enemy of good
• You learn by doing, not thinking

REJECTED OPTIONS:
• Waiting for perfect conditions: Will never come
• Over-researching: Leads to paralysis

WHAT WOULD CHANGE THIS:
• If there's immediate physical danger
• If you need legal/financial expert advice`,

      `FINAL DECISION: Start Learning ✅

WHY:
• Knowledge compounds over time
• Any skill is better than no skill
• Today is the best day to start

REJECTED OPTIONS:
• Waiting for motivation: Motivation follows action
• Choosing perfect technology: Fundamentals matter more

WHAT WOULD CHANGE THIS:
• If you have urgent financial obligations
• If the field is becoming obsolete`
    ];
    
    const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    
    return NextResponse.json({
      success: false,
      decision: randomFallback,
      error: error.message
    });
  }
}