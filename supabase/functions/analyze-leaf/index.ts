import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const DISEASE_IDS = [
  'healthy',
  'bacterial_spot',
  'early_blight',
  'late_blight',
  'leaf_mold',
  'septoria_leaf_spot',
  'spider_mites',
  'target_spot',
  'yellow_leaf_curl_virus',
  'mosaic_virus',
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageDataUrl } = await req.json();

    if (!imageDataUrl) {
      return new Response(
        JSON.stringify({ error: 'ไม่พบข้อมูลรูปภาพ' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'API key ไม่ได้ตั้งค่า' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analyzing tomato leaf image...');

    const systemPrompt = `You are an expert plant pathologist specializing in tomato diseases. 
Analyze the provided image of a tomato leaf and identify any diseases present.

You must respond with ONLY a valid JSON object (no markdown, no explanation, no additional text).
The JSON must have exactly this structure:
{
  "diseaseId": "one of the valid disease IDs",
  "confidence": number between 0 and 100,
  "reasoning": "brief explanation in Thai"
}

Valid disease IDs are:
- "healthy" - Healthy leaf with no disease
- "bacterial_spot" - Bacterial Spot (โรคใบจุดแบคทีเรีย)
- "early_blight" - Early Blight (โรคใบไหม้แต่เริ่ม)
- "late_blight" - Late Blight (โรคใบไหม้ช่วงปลาย)
- "leaf_mold" - Leaf Mold (โรคราสนิมใบ)
- "septoria_leaf_spot" - Septoria Leaf Spot (โรคใบจุดเซปโตเรีย)
- "spider_mites" - Spider Mites Damage (การทำลายจากไรแดง)
- "target_spot" - Target Spot (โรคใบจุดเป้า)
- "yellow_leaf_curl_virus" - Yellow Leaf Curl Virus (โรคใบหงิกเหลือง)
- "mosaic_virus" - Mosaic Virus (โรคใบด่าง)

If the image is not a tomato leaf or is unclear, respond with:
{
  "diseaseId": "healthy",
  "confidence": 10,
  "reasoning": "ภาพไม่ชัดเจนหรือไม่ใช่ใบมะเขือเทศ"
}

Analyze carefully looking for:
- Spots, lesions, or discoloration patterns
- Leaf curling or deformation
- Fungal growth or mold
- Overall leaf color and health
- Characteristic disease symptoms`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Please analyze this tomato leaf image and identify any diseases. Respond only with valid JSON.',
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageDataUrl,
                },
              },
            ],
          },
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. กรุณารอสักครู่แล้วลองใหม่' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. กรุณาเติมเครดิต Lovable AI' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ error: 'ไม่สามารถวิเคราะห์รูปภาพได้' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    console.log('AI Response received');

    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      console.error('No content in AI response');
      return new Response(
        JSON.stringify({ error: 'ไม่ได้รับผลลัพธ์จากการวิเคราะห์' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse the JSON response
    let result;
    try {
      // Remove any markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.slice(7);
      }
      if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith('```')) {
        cleanContent = cleanContent.slice(0, -3);
      }
      cleanContent = cleanContent.trim();

      result = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      // Default to healthy if parsing fails
      result = {
        diseaseId: 'healthy',
        confidence: 50,
        reasoning: 'ไม่สามารถวิเคราะห์ได้อย่างชัดเจน',
      };
    }

    // Validate the disease ID
    if (!DISEASE_IDS.includes(result.diseaseId)) {
      result.diseaseId = 'healthy';
    }

    // Ensure confidence is a valid number
    result.confidence = Math.min(100, Math.max(0, Number(result.confidence) || 50));

    console.log('Analysis result:', result);

    return new Response(
      JSON.stringify({
        diseaseId: result.diseaseId,
        confidence: result.confidence,
        reasoning: result.reasoning,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in analyze-leaf function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'เกิดข้อผิดพลาด' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
