import { Disease } from "@/types/disease";

export const diseases: Disease[] = [
  {
    id: "healthy",
    name: "Healthy",
    nameTh: "สุขภาพดี",
    description: "ใบมะเขือเทศมีสุขภาพดี ไม่พบอาการของโรค",
    symptoms: [
      "ใบมีสีเขียวสม่ำเสมอ",
      "ไม่มีจุดหรือรอยแผล",
      "ใบแข็งแรงและสมบูรณ์",
      "ไม่มีการเหี่ยวเฉาหรือม้วนงอ"
    ],
    causes: [],
    treatments: [
      "ดูแลรักษาตามปกติ",
      "รดน้ำสม่ำเสมอ",
      "ให้ปุ๋ยตามกำหนด"
    ],
    preventions: [
      "รักษาความสะอาดแปลงปลูก",
      "ตรวจสอบพืชเป็นประจำ"
    ],
    severity: "low",
    imageUrl: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400"
  },
  {
    id: "bacterial_spot",
    name: "Bacterial Spot",
    nameTh: "โรคใบจุดแบคทีเรีย",
    description: "โรคที่เกิดจากเชื้อแบคทีเรีย Xanthomonas ทำให้เกิดจุดเล็กๆ สีน้ำตาลบนใบ ผล และลำต้น",
    symptoms: [
      "จุดเล็กๆ สีเขียวเข้มหรือน้ำตาลบนใบ",
      "ขอบจุดมีลักษณะเปียกน้ำ",
      "จุดขยายใหญ่ขึ้นและรวมกัน",
      "ใบเหลืองและร่วง",
      "อาจพบจุดบนผลด้วย"
    ],
    causes: [
      "เชื้อแบคทีเรีย Xanthomonas campestris",
      "แพร่กระจายผ่านน้ำฝนและการกระเด็นของน้ำ",
      "อุณหภูมิสูงและความชื้นสูง",
      "เมล็ดพันธุ์ที่ติดเชื้อ"
    ],
    treatments: [
      "ฉีดพ่นสารประกอบทองแดง (Copper-based fungicides)",
      "ตัดและทำลายใบที่เป็นโรค",
      "หลีกเลี่ยงการรดน้ำแบบฝอย",
      "ใช้ยาปฏิชีวนะเกษตรกรรม เช่น Streptomycin"
    ],
    preventions: [
      "ใช้เมล็ดพันธุ์ที่ปลอดโรค",
      "หมุนเวียนการปลูกพืช",
      "รักษาระยะห่างระหว่างต้น",
      "หลีกเลี่ยงการทำงานขณะใบเปียก",
      "ทำความสะอาดอุปกรณ์การเกษตร"
    ],
    severity: "high",
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
  },
  {
    id: "early_blight",
    name: "Early Blight",
    nameTh: "โรคใบไหม้แต่เริ่ม",
    description: "โรคที่เกิดจากเชื้อรา Alternaria solani ทำให้เกิดแผลวงกลมสีน้ำตาลมีวงซ้อนกันบนใบ",
    symptoms: [
      "แผลวงกลมสีน้ำตาลเข้มบนใบล่าง",
      "แผลมีวงซ้อนกันเป็นลวดลายเป้าธนู",
      "ขอบแผลมีสีเหลือง",
      "ใบแห้งและร่วง",
      "อาจลุกลามไปที่ลำต้นและผล"
    ],
    causes: [
      "เชื้อรา Alternaria solani",
      "แพร่กระจายผ่านลมและน้ำฝน",
      "ความชื้นสูงและอากาศอบอ้าว",
      "ต้นที่อ่อนแอหรือขาดธาตุอาหาร"
    ],
    treatments: [
      "ฉีดพ่นสารป้องกันเชื้อรา เช่น Mancozeb หรือ Chlorothalonil",
      "ตัดและเผาทำลายใบที่เป็นโรค",
      "เพิ่มปุ๋ยโพแทสเซียมเพื่อเสริมความแข็งแรง",
      "ใช้สาร Azoxystrobin หรือ Difenoconazole"
    ],
    preventions: [
      "ปลูกพันธุ์ต้านทานโรค",
      "หมุนเวียนพืชปลูกทุก 2-3 ปี",
      "กำจัดซากพืชหลังเก็บเกี่ยว",
      "ให้น้ำที่โคนต้น ไม่ใช่บนใบ",
      "รักษาระยะห่างเพื่อการระบายอากาศ"
    ],
    severity: "medium",
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400"
  },
  {
    id: "late_blight",
    name: "Late Blight",
    nameTh: "โรคใบไหม้ช่วงปลาย",
    description: "โรคร้ายแรงที่เกิดจากเชื้อรา Phytophthora infestans ทำให้เกิดแผลสีน้ำตาลเข้มถึงดำ สามารถทำลายพืชได้ภายในไม่กี่วัน",
    symptoms: [
      "แผลสีเขียวอมเทาหรือน้ำตาลบนใบ",
      "ขอบแผลเปียกน้ำ",
      "ใต้ใบมีเส้นใยสีขาวในสภาพชื้น",
      "ลำต้นเน่าสีน้ำตาลเข้ม",
      "ผลเน่าและมีกลิ่นเหม็น"
    ],
    causes: [
      "เชื้อรา Phytophthora infestans",
      "อากาศเย็นและชื้น",
      "อุณหภูมิ 10-25 องศาเซลเซียส",
      "ความชื้นสูงมากกว่า 90%"
    ],
    treatments: [
      "ฉีดพ่นสารป้องกันเชื้อราทันที เช่น Metalaxyl หรือ Dimethomorph",
      "ถอนและเผาทำลายต้นที่เป็นโรครุนแรง",
      "ลดความชื้นในแปลงปลูก",
      "ใช้สาร Mancozeb ร่วมกับ Metalaxyl"
    ],
    preventions: [
      "ปลูกพันธุ์ต้านทานโรค",
      "หลีกเลี่ยงการปลูกในช่วงฤดูฝน",
      "รักษาระยะห่างระหว่างต้น",
      "ระบายน้ำในแปลงให้ดี",
      "ทำลายซากพืชและวัชพืช"
    ],
    severity: "high",
    imageUrl: "https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=400"
  },
  {
    id: "leaf_mold",
    name: "Leaf Mold",
    nameTh: "โรคราสนิมใบ",
    description: "โรคที่เกิดจากเชื้อรา Fulvia fulva มักพบในโรงเรือนที่มีความชื้นสูง ทำให้ใบเหลืองและแห้ง",
    symptoms: [
      "จุดสีเหลืองอ่อนบนด้านบนของใบ",
      "ราสีน้ำตาลมะกอกใต้ใบ",
      "ใบม้วนงอและเหี่ยว",
      "ใบแห้งและร่วง",
      "ลดการสังเคราะห์แสง"
    ],
    causes: [
      "เชื้อรา Fulvia fulva (Cladosporium fulvum)",
      "ความชื้นสูงมากกว่า 85%",
      "อากาศถ่ายเทไม่ดี",
      "อุณหภูมิ 22-25 องศาเซลเซียส"
    ],
    treatments: [
      "ฉีดพ่นสารป้องกันเชื้อรา เช่น Chlorothalonil",
      "เพิ่มการระบายอากาศในโรงเรือน",
      "ลดความชื้นโดยการควบคุมการให้น้ำ",
      "ตัดใบที่เป็นโรคออก"
    ],
    preventions: [
      "ปลูกพันธุ์ต้านทานโรค",
      "รักษาการระบายอากาศที่ดี",
      "ลดความชื้นในโรงเรือน",
      "ไม่ปลูกหนาแน่นเกินไป",
      "ทำความสะอาดโรงเรือนหลังฤดูปลูก"
    ],
    severity: "medium",
    imageUrl: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400"
  },
  {
    id: "septoria_leaf_spot",
    name: "Septoria Leaf Spot",
    nameTh: "โรคใบจุดเซปโตเรีย",
    description: "โรคที่เกิดจากเชื้อรา Septoria lycopersici ทำให้เกิดจุดเล็กๆ สีน้ำตาลบนใบ มักเริ่มจากใบล่าง",
    symptoms: [
      "จุดกลมเล็กสีน้ำตาลมีขอบสีเข้ม",
      "กลางจุดมีสีเทาอ่อน",
      "เห็นจุดดำเล็กๆ (pycnidia) ในแผล",
      "ใบเหลืองและร่วงจากใบล่างขึ้นบน",
      "ต้นโทรมลงอย่างรวดเร็ว"
    ],
    causes: [
      "เชื้อรา Septoria lycopersici",
      "แพร่กระจายผ่านน้ำฝนกระเด็น",
      "ความชื้นสูงและฝนตกบ่อย",
      "ซากพืชที่ติดเชื้อในดิน"
    ],
    treatments: [
      "ฉีดพ่นสารป้องกันเชื้อรา เช่น Mancozeb หรือ Chlorothalonil",
      "ตัดและทำลายใบที่เป็นโรค",
      "ปรับปรุงการระบายอากาศ",
      "ใช้สาร Azoxystrobin หรือ Pyraclostrobin"
    ],
    preventions: [
      "หมุนเวียนพืชปลูก",
      "กำจัดซากพืชหลังเก็บเกี่ยว",
      "คลุมดินเพื่อป้องกันการกระเด็นของน้ำ",
      "ให้น้ำที่โคนต้น",
      "ปลูกพันธุ์ต้านทานถ้ามี"
    ],
    severity: "medium",
    imageUrl: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400"
  },
  {
    id: "spider_mites",
    name: "Spider Mites Damage",
    nameTh: "การทำลายจากไรแดง",
    description: "ความเสียหายที่เกิดจากไรแดง (Two-spotted Spider Mite) ดูดกินน้ำเลี้ยงจากใบ ทำให้ใบมีจุดสีเหลืองซีด",
    symptoms: [
      "จุดเล็กสีเหลืองซีดบนใบ",
      "ใบมีลักษณะซีดหรือบรอนซ์",
      "ใยแมงมุมบางๆ ใต้ใบ",
      "ใบแห้งและร่วง",
      "ต้นชะงักการเจริญเติบโต"
    ],
    causes: [
      "ไรแดง (Tetranychus urticae)",
      "อากาศร้อนและแห้ง",
      "ฝุ่นละอองบนใบ",
      "การใช้ยาฆ่าแมลงที่ทำลายศัตรูธรรมชาติ"
    ],
    treatments: [
      "ฉีดน้ำแรงใส่ใต้ใบ",
      "ใช้สารกำจัดไร เช่น Abamectin หรือ Spiromesifen",
      "ปล่อยไรตัวห้ำ (Phytoseiulus persimilis)",
      "ใช้น้ำมันนีมหรือสบู่อ่อน"
    ],
    preventions: [
      "รักษาความชื้นในอากาศ",
      "พ่นน้ำใบเป็นประจำ",
      "หลีกเลี่ยงการใช้ยาฆ่าแมลงกว้างสเปกตรัม",
      "ตรวจสอบใต้ใบเป็นประจำ",
      "กำจัดวัชพืชที่เป็นแหล่งอาศัย"
    ],
    severity: "medium",
    imageUrl: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400"
  },
  {
    id: "target_spot",
    name: "Target Spot",
    nameTh: "โรคใบจุดเป้า",
    description: "โรคที่เกิดจากเชื้อรา Corynespora cassiicola ทำให้เกิดแผลวงกลมมีวงซ้อนกันคล้ายเป้ายิงธนู",
    symptoms: [
      "แผลกลมสีน้ำตาลมีวงซ้อน",
      "ขอบแผลสีเหลือง",
      "แผลอาจเจาะทะลุใบ",
      "พบได้ทั้งใบ ลำต้น และผล",
      "ใบร่วงในกรณีรุนแรง"
    ],
    causes: [
      "เชื้อรา Corynespora cassiicola",
      "ความชื้นสูงและอากาศอบอ้าว",
      "การระบายอากาศไม่ดี",
      "ต้นอ่อนแอจากการขาดธาตุอาหาร"
    ],
    treatments: [
      "ฉีดพ่นสารป้องกันเชื้อรา เช่น Azoxystrobin หรือ Difenoconazole",
      "ตัดใบที่เป็นโรคออก",
      "เพิ่มการระบายอากาศ",
      "ใช้สาร Chlorothalonil เป็นทางเลือก"
    ],
    preventions: [
      "หมุนเวียนพืชปลูก",
      "รักษาระยะห่างระหว่างต้น",
      "ให้น้ำที่โคนต้น",
      "กำจัดซากพืช",
      "ปลูกพันธุ์ต้านทานโรค"
    ],
    severity: "medium",
    imageUrl: "https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400"
  },
  {
    id: "yellow_leaf_curl_virus",
    name: "Yellow Leaf Curl Virus",
    nameTh: "โรคใบหงิกเหลือง",
    description: "โรคไวรัสที่มีแมลงหวี่ขาวเป็นพาหะ ทำให้ใบหงิกงอ เหลือง และชะงักการเจริญเติบโต",
    symptoms: [
      "ใบยอดหงิกม้วนขึ้น",
      "ใบมีสีเหลืองซีด",
      "ต้นแคระแกร็น",
      "ดอกร่วง ไม่ติดผล",
      "ผลผลิตลดลงมาก"
    ],
    causes: [
      "เชื้อไวรัส Tomato Yellow Leaf Curl Virus (TYLCV)",
      "แมลงหวี่ขาว (Bemisia tabaci) เป็นพาหะ",
      "การปลูกใกล้แหล่งไวรัส",
      "ไม่มีการควบคุมแมลงหวี่ขาว"
    ],
    treatments: [
      "ไม่มีทางรักษาโรคไวรัส",
      "ถอนและทำลายต้นที่ติดเชื้อ",
      "กำจัดแมลงหวี่ขาวด้วย Imidacloprid หรือ Thiamethoxam",
      "ใช้กับดักกาวสีเหลือง"
    ],
    preventions: [
      "ปลูกพันธุ์ต้านทานโรค",
      "คลุมแปลงด้วยตาข่ายกันแมลง",
      "กำจัดวัชพืชที่เป็นแหล่งอาศัยแมลง",
      "ปลูกห่างจากแปลงที่ติดเชื้อ",
      "ใช้ต้นกล้าที่ปลอดโรค"
    ],
    severity: "high",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400"
  },
  {
    id: "mosaic_virus",
    name: "Mosaic Virus",
    nameTh: "โรคใบด่าง",
    description: "โรคไวรัสที่ทำให้ใบมีลายด่างสีเขียวอ่อนสลับเขียวเข้ม ต้นชะงักการเจริญเติบโต",
    symptoms: [
      "ใบมีลายด่างสีเขียวอ่อน-เข้มสลับกัน",
      "ใบบิดงอผิดรูป",
      "ต้นแคระแกร็น",
      "ผลมีลายด่างหรือบิดเบี้ยว",
      "ผลผลิตลดลง"
    ],
    causes: [
      "เชื้อไวรัส Tobacco Mosaic Virus (TMV) หรือ Tomato Mosaic Virus (ToMV)",
      "การสัมผัสจากคนหรืออุปกรณ์ที่ปนเปื้อน",
      "เมล็ดพันธุ์ที่ติดเชื้อ",
      "ยาสูบที่มีเชื้อไวรัส"
    ],
    treatments: [
      "ไม่มีทางรักษาโรคไวรัส",
      "ถอนและทำลายต้นที่ติดเชื้อ",
      "ทำความสะอาดอุปกรณ์ด้วยสารฆ่าเชื้อ",
      "ล้างมือด้วยนมก่อนสัมผัสต้นใหม่"
    ],
    preventions: [
      "ใช้เมล็ดพันธุ์ที่ปลอดโรค",
      "ปลูกพันธุ์ต้านทาน",
      "ล้างมือก่อนทำงานในแปลง",
      "ไม่สูบบุหรี่ในแปลงปลูก",
      "ทำความสะอาดอุปกรณ์เป็นประจำ"
    ],
    severity: "high",
    imageUrl: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400"
  }
];

export const getDiseaseById = (id: string): Disease | undefined => {
  return diseases.find(d => d.id === id);
};

export const getSeverityColor = (severity: 'low' | 'medium' | 'high'): string => {
  switch (severity) {
    case 'low':
      return 'text-success';
    case 'medium':
      return 'text-warning';
    case 'high':
      return 'text-destructive';
  }
};

export const getSeverityBgColor = (severity: 'low' | 'medium' | 'high'): string => {
  switch (severity) {
    case 'low':
      return 'bg-success/10 text-success';
    case 'medium':
      return 'bg-warning/10 text-warning';
    case 'high':
      return 'bg-destructive/10 text-destructive';
  }
};

export const getSeverityLabel = (severity: 'low' | 'medium' | 'high'): string => {
  switch (severity) {
    case 'low':
      return 'ต่ำ';
    case 'medium':
      return 'ปานกลาง';
    case 'high':
      return 'สูง';
  }
};
