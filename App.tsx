import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, AlertCircle } from 'lucide-react';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Enhanced medical knowledge base with definitions
const medicalResponses = {
  'disease': `Let me explain what disease means from a medical perspective:

Definition:
A disease is any harmful deviation from the normal structural or functional state of an organism. It's typically characterized by a specific set of signs and symptoms.

Disease Classifications:
1. By Cause (Etiology):
   - Infectious (caused by pathogens)
   - Genetic (inherited conditions)
   - Environmental (exposure-related)
   - Lifestyle-related (diet, exercise)
   - Autoimmune (immune system attacks body)

2. By Duration:
   - Acute (short-term)
   - Chronic (long-term)
   - Recurrent (repeating)

3. By System Affected:
   - Cardiovascular (heart)
   - Respiratory (lungs)
   - Neurological (brain/nerves)
   - Gastrointestinal (digestive)
   - Endocrine (hormonal)

Key Components:
🔍 Disease Process:
- Onset (how it begins)
- Progression (how it develops)
- Outcome (prognosis)
- Complications (secondary issues)

Would you like more specific information about any particular type of disease or classification?`,

  'medical': `Let me explain key medical terminology and concepts:

Medical Science Definition:
The field of medicine encompasses the study, diagnosis, treatment, and prevention of disease, illness, injury, and other physical/mental impairments in humans.

Key Branches:
1. Clinical Medicine
   - Direct patient care
   - Diagnosis and treatment
   - Preventive care
   - Rehabilitation

2. Basic Medical Sciences
   - Anatomy
   - Physiology
   - Pathology
   - Pharmacology

3. Specialties
   - Internal Medicine
   - Surgery
   - Pediatrics
   - Psychiatry
   - Emergency Medicine

Medical Approaches:
🏥 Treatment Types:
- Preventive (preventing disease)
- Curative (treating disease)
- Palliative (managing symptoms)
- Rehabilitative (restoring function)

Would you like more information about any specific aspect of medicine?`,

  'headache': `Let me provide a comprehensive analysis of headaches:

Definition:
A headache is pain or discomfort in the head, scalp, or neck. It's one of the most common medical complaints and can significantly impact quality of life.

Common Types:
1. Tension headaches (most common)
   - Feels like a tight band around head
   - Often stress-related
   - Usually responds well to OTC pain relievers

2. Migraines
   - Severe throbbing pain
   - Often one-sided
   - May include aura symptoms
   - Can last hours to days

3. Cluster headaches
   - Intense pain around one eye
   - Occurs in cycles or clusters
   - More common in men

4. Sinus headaches
   - Pressure in face and forehead
   - Often worse when bending forward
   - Usually accompanied by congestion

Treatment Approaches:
- Rest in a quiet, dark room
- Stay hydrated
- Over-the-counter pain relievers
- Stress management techniques
- Regular sleep schedule
- Trigger avoidance

🚨 Seek Emergency Care If:
- Sudden, severe "thunderclap" headache
- Headache with fever and stiff neck
- Headache after head injury
- Worst headache of your life
- Vision changes or speech problems
- Confusion or loss of consciousness

Would you like more specific information about any of these headache types or treatment options?`,

  'fever': `Let me provide a detailed analysis of fever:

Definition:
Fever is an elevated body temperature above the normal range, typically considered to be 98.6°F (37°C). It's usually a sign that your body is fighting an infection or illness.

Temperature Classifications:
🌡️ Normal: 98.6°F (37°C)
🌡️ Mild Fever: 100.4°F (38°C)
🌡️ High Fever: 103°F (39.4°C)
🌡️ Very High: >104°F (40°C)

Common Causes:
1. Viral infections
   - Common cold
   - Flu
   - COVID-19
   - Viral gastroenteritis

2. Bacterial infections
   - Strep throat
   - Urinary tract infections
   - Pneumonia

3. Other causes
   - Inflammatory conditions
   - Heat-related illness
   - Medications
   - Autoimmune disorders

Management Strategies:
- Rest and hydration
- Light clothing
- Cool environment
- Fever reducers if needed
- Monitor temperature
- Cool compresses

🚨 Seek Immediate Care If:
- Temperature exceeds 103°F (39.4°C)
- Severe headache
- Difficulty breathing
- Unusual skin rash
- Persistent vomiting
- Mental confusion
- Seizures

Would you like more specific information about fever management or when to seek medical attention?`,

  'diabetes': `Let me provide a comprehensive analysis of diabetes:

Definition:
Diabetes mellitus is a group of metabolic disorders characterized by high blood sugar levels over a prolonged period. It occurs when the body either can't produce enough insulin or can't effectively use the insulin it produces.

Types of Diabetes:
1. Type 1 Diabetes
   - Autoimmune condition
   - Body doesn't produce insulin
   - Usually diagnosed in children/young adults
   - Requires insulin therapy

2. Type 2 Diabetes
   - Most common form
   - Body doesn't use insulin properly
   - Often lifestyle-related
   - Can be managed with diet/exercise/medication

3. Gestational Diabetes
   - Develops during pregnancy
   - Usually temporary
   - Requires careful monitoring

Key Symptoms:
📈 High blood sugar signs:
- Increased thirst
- Frequent urination
- Fatigue
- Blurred vision
- Slow healing
- Unexplained weight changes

Management Strategies:
🔍 Monitoring:
- Regular blood sugar checks
- A1C tests
- Kidney function tests
- Eye examinations

🥗 Lifestyle:
- Balanced diet
- Regular exercise
- Weight management
- Stress reduction
- Proper foot care

Would you like more specific information about any aspect of diabetes management?`,

  'hypertension': `Let me provide a detailed analysis of hypertension (high blood pressure):

Definition:
Hypertension is a chronic medical condition where blood pressure in the arteries is persistently elevated. It's often called the "silent killer" because it usually has no symptoms but can lead to serious health problems.

Blood Pressure Categories:
📊 Normal: <120/80 mmHg
📊 Elevated: 120-129/<80 mmHg
📊 Stage 1: 130-139/80-89 mmHg
📊 Stage 2: ≥140/90 mmHg
📊 Crisis: >180/120 mmHg

Risk Factors Analysis:
1. Modifiable:
   - Diet (especially sodium)
   - Physical activity level
   - Weight
   - Smoking status
   - Alcohol consumption
   - Stress levels

2. Non-modifiable:
   - Age
   - Family history
   - Genetics
   - Gender
   - Ethnicity

Management Protocol:
🔍 Monitoring:
- Regular BP checks
- Home monitoring
- Medication compliance
- Regular check-ups

🥗 Lifestyle Modifications:
- DASH diet
- Regular exercise
- Stress management
- Sleep hygiene
- Sodium restriction

Would you like more specific information about blood pressure management or monitoring?`,

  'asthma': `Let me provide a comprehensive analysis of asthma:

Definition:
Asthma is a chronic respiratory condition characterized by inflammation and narrowing of the airways, leading to breathing difficulties. It affects people of all ages and can significantly impact quality of life.

Types of Asthma:
1. Allergic Asthma
   - Triggered by allergens
   - Seasonal variations
   - Often with other allergies

2. Non-allergic Asthma
   - Triggered by irritants
   - Weather changes
   - Exercise
   - Stress

3. Occupational Asthma
   - Work-related triggers
   - Chemical exposure
   - Dust/fumes

Key Symptoms Analysis:
🫁 Common signs:
- Wheezing
- Shortness of breath
- Chest tightness
- Chronic cough
- Night symptoms

Management Protocol:
1. Prevention:
   - Trigger identification
   - Environmental control
   - Regular monitoring
   - Action plan

2. Treatment:
   - Quick-relief inhalers
   - Long-term controllers
   - Anti-inflammatory medications
   - Regular check-ups

Would you like more specific information about asthma triggers or management strategies?`,

  'arthritis': `Let me provide a detailed analysis of arthritis:

Definition:
Arthritis is inflammation of one or more joints, causing pain and stiffness that can worsen with age. It's not a single disease but rather a term covering over 100 different conditions affecting joints and surrounding tissues.

Major Types:
1. Osteoarthritis
   - Wear and tear
   - Age-related
   - Joint degeneration

2. Rheumatoid Arthritis
   - Autoimmune condition
   - Symmetrical joint involvement
   - Systemic effects

3. Psoriatic Arthritis
   - Related to psoriasis
   - Joint and skin symptoms
   - Variable presentation

Symptom Analysis:
🔍 Common signs:
- Joint pain
- Stiffness
- Swelling
- Reduced mobility
- Morning symptoms
- Fatigue

Management Strategies:
1. Medical:
   - Medications
   - Physical therapy
   - Occupational therapy
   - Joint protection

2. Lifestyle:
   - Exercise
   - Weight management
   - Joint protection
   - Assistive devices

Would you like more specific information about any type of arthritis or treatment options?`,

  'covid': `Let me provide a comprehensive analysis of COVID-19:

Definition:
COVID-19 (Coronavirus Disease 2019) is an infectious disease caused by the SARS-CoV-2 virus. It primarily affects the respiratory system but can impact multiple organ systems.

Current Symptoms Profile:
1. Common Symptoms:
   - Fever/chills
   - Cough
   - Shortness of breath
   - Fatigue
   - Loss of taste/smell
   - Body aches

2. Less Common:
   - Sore throat
   - Congestion
   - GI symptoms
   - Skin rash

Prevention Protocol:
🛡️ Primary Prevention:
- Vaccination
- Mask usage
- Hand hygiene
- Social distancing
- Ventilation

🚨 Emergency Signs:
- Difficulty breathing
- Chest pain/pressure
- Confusion
- Inability to wake/stay awake
- Bluish lips/face

Long COVID Considerations:
- Persistent fatigue
- Brain fog
- Cardiovascular issues
- Respiratory problems
- Neurological symptoms

Would you like more specific information about prevention, treatment, or long COVID?`,

  'anxiety': `Let me provide a detailed analysis of anxiety:

Definition:
Anxiety is a normal emotion that becomes a mental health concern when excessive and persistent fear or worry interferes with daily activities. It's the most common mental health condition worldwide.

Types of Anxiety Disorders:
1. Generalized Anxiety (GAD)
   - Persistent worry
   - Multiple life areas
   - Physical symptoms

2. Panic Disorder
   - Sudden attacks
   - Intense fear
   - Physical symptoms

3. Social Anxiety
   - Social situation fears
   - Performance anxiety
   - Avoidance behavior

Symptom Analysis:
🔍 Physical signs:
- Rapid heartbeat
- Sweating
- Trembling
- Fatigue
- Sleep issues

🧠 Mental signs:
- Excessive worry
- Racing thoughts
- Concentration issues
- Irritability
- Restlessness

Treatment Approaches:
1. Professional:
   - Therapy (CBT, exposure)
   - Medication if needed
   - Regular monitoring

2. Self-management:
   - Mindfulness
   - Exercise
   - Stress reduction
   - Sleep hygiene
   - Support groups

Would you like more specific information about any anxiety type or treatment option?`,

  'depression': `Let me provide a comprehensive analysis of depression:

Definition:
Depression (Major Depressive Disorder) is a serious mental health condition that affects how you feel, think, and act. It causes persistent feelings of sadness and loss of interest in activities once enjoyed.

Types of Depression:
1. Major Depressive Disorder
   - Persistent symptoms
   - Significant impact
   - Multiple episodes

2. Persistent Depressive Disorder
   - Chronic, lasting 2+ years
   - Less severe but longer
   - Continuous symptoms

3. Seasonal Affective Disorder
   - Seasonal pattern
   - Winter predominant
   - Light sensitivity

Symptom Profile:
🔍 Primary symptoms:
- Persistent sadness
- Loss of interest
- Energy changes
- Sleep changes
- Appetite changes
- Concentration issues

Treatment Protocol:
1. Professional Care:
   - Psychotherapy
   - Medication
   - Combined approach
   - Regular monitoring

2. Lifestyle Support:
   - Exercise
   - Social connection
   - Sleep regulation
   - Stress management
   - Healthy routine

Would you like more specific information about depression types or treatment options?`,

  'cancer': `Let me provide a detailed analysis of cancer:

Definition:
Cancer is a group of diseases characterized by the uncontrolled growth and spread of abnormal cells. It can start almost anywhere in the human body and can spread to other parts through blood and lymph systems.

Major Categories:
1. Carcinomas
   - Breast
   - Lung
   - Colorectal
   - Prostate
   - Skin

2. Blood Cancers
   - Leukemia
   - Lymphoma
   - Myeloma

Warning Signs (CAUTION):
C - Changes in bowel/bladder
A - A sore that won't heal
U - Unusual bleeding
T - Thickening/lumps
I - Indigestion problems
O - Obvious mole changes
N - Nagging cough

Risk Factor Analysis:
1. Modifiable:
   - Smoking
   - Diet
   - Exercise
   - Sun exposure
   - Environmental factors

2. Non-modifiable:
   - Age
   - Genetics
   - Family history
   - Previous cancer

Treatment Options:
1. Local:
   - Surgery
   - Radiation
   - Targeted therapy

2. Systemic:
   - Chemotherapy
   - Immunotherapy
   - Hormone therapy

Would you like more specific information about any cancer type or treatment approach?`,

  'heart_attack': `Let me provide a comprehensive analysis of heart attack:

Definition:
A heart attack (myocardial infarction) occurs when blood flow to a part of the heart muscle is blocked, causing tissue damage. It's a medical emergency requiring immediate attention.

Warning Signs Analysis:
1. Classic Symptoms:
   - Chest pain/pressure
   - Left arm pain
   - Shortness of breath
   - Cold sweats
   - Nausea

2. Women's Symptoms:
   - More subtle chest pain
   - Back/jaw pain
   - Extreme fatigue
   - Nausea/vomiting
   - Dizziness

🚨 Emergency Protocol:
1. Immediate Actions:
   - Call emergency services
   - Chew aspirin if advised
   - Rest position
   - Unlock door
   - Note time of onset

Risk Assessment:
1. Modifiable Factors:
   - Blood pressure
   - Cholesterol
   - Smoking
   - Physical activity
   - Diet

2. Non-modifiable:
   - Age
   - Gender
   - Family history
   - Previous events

Would you like more specific information about prevention or recovery strategies?`,

  'stroke': `Let me provide a detailed analysis of stroke:

Definition:
A stroke occurs when blood flow to an area of the brain is cut off, causing brain cells to die from lack of oxygen. It's a medical emergency requiring immediate treatment.

FAST Assessment Protocol:
F - Face drooping
A - Arm weakness
S - Speech difficulty
T - Time to call emergency

Types of Stroke:
1. Ischemic (87%)
   - Blocked blood vessel
   - Clot-related
   - Most common type

2. Hemorrhagic (13%)
   - Bleeding in brain
   - Often more severe
   - Higher mortality

Additional Symptoms:
🔍 Key indicators:
- Sudden confusion
- Vision problems
- Balance issues
- Severe headache
- Numbness (one side)

Emergency Response:
1. Immediate Actions:
   - Note time of onset
   - Call emergency services
   - Clear airways
   - Monitor vital signs

2. Hospital Care:
   - Rapid assessment
   - Brain imaging
   - Treatment selection
   - Time-critical care

Would you like more specific information about stroke prevention or recovery?`,

  'brain_tumor': `Let me provide a comprehensive analysis of brain tumors:

Definition:
A brain tumor is a mass or growth of abnormal cells in the brain. These tumors can be benign (non-cancerous) or malignant (cancerous) and can affect brain function depending on their size and location.

Tumor Classifications:
1. Primary Tumors
   - Start in brain tissue
   - Various types/grades
   - Different growth rates

2. Secondary (Metastatic)
   - Spread from elsewhere
   - Multiple tumors
   - Treatment complexity

Symptom Profile:
🔍 Common signs:
- Headaches (morning)
- Seizures
- Vision changes
- Balance problems
- Personality changes
- Memory issues
- Speech difficulties

Diagnostic Protocol:
1. Initial Assessment:
   - Neurological exam
   - Vision testing
   - Cognitive evaluation

2. Imaging Studies:
   - MRI with contrast
   - CT scan
   - PET scan
   - Spectroscopy

Treatment Options:
1. Primary:
   - Surgery
   - Radiation
   - Chemotherapy
   - Targeted therapy

2. Supportive:
   - Anti-seizure meds
   - Steroids
   - Pain management
   - Rehabilitation

Would you like more specific information about tumor types or treatment approaches?`,

  'default': `I'm your medical AI assistant, and I understand you're seeking information about medical conditions and diseases. Let me help explain medical terminology and conditions.

What is a Disease?
A disease is any harmful deviation from the normal structural or functional state of an organism, typically characterized by specific signs and symptoms.

I can provide detailed information about:

🫀 Cardiovascular:
- Heart Attack
- Hypertension
- Stroke

🧠 Neurological:
- Brain Tumors
- Headaches
- Seizures

🫁 Respiratory:
- Asthma
- COVID-19
- Pneumonia

🩺 Chronic Conditions:
- Diabetes
- Arthritis
- Cancer

🧘 Mental Health:
- Anxiety
- Depression
- Stress Management

Each condition includes:
- Detailed definition
- Types/classifications
- Symptoms and signs
- Risk factors
- Treatment options
- Prevention strategies

Please specify which condition you'd like to learn more about, and I'll provide comprehensive information including definitions, symptoms, risk factors, and management strategies.

Remember: This is for informational purposes only. Always consult healthcare professionals for medical advice, diagnosis, and treatment.`
};

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! I'm your advanced medical AI assistant. I can provide detailed information about various medical conditions, symptoms, and general health guidance. While I offer comprehensive information, please remember that I'm not a substitute for professional medical care. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (input: string): string => {
    const lowercaseInput = input.toLowerCase();
    
    // Check for keywords in the input
    if (lowercaseInput.includes('what is disease') || lowercaseInput.includes('disease definition')) return medicalResponses.disease;
    if (lowercaseInput.includes('what is medical') || lowercaseInput.includes('medical definition')) return medicalResponses.medical;
    if (lowercaseInput.includes('headache')) return medicalResponses.headache;
    if (lowercaseInput.includes('fever')) return medicalResponses.fever;
    if (lowercaseInput.includes('diabetes')) return medicalResponses.diabetes;
    if (lowercaseInput.includes('hypertension') || lowercaseInput.includes('blood pressure')) return medicalResponses.hypertension;
    if (lowercaseInput.includes('asthma')) return medicalResponses.asthma;
    if (lowercaseInput.includes('arthritis')) return medicalResponses.arthritis;
    if (lowercaseInput.includes('covid')) return medicalResponses.covid;
    if (lowercaseInput.includes('anxiety')) return medicalResponses.anxiety;
    if (lowercaseInput.includes('depression')) return medicalResponses.depression;
    if (lowercaseInput.includes('cancer')) return medicalResponses.cancer;
    if (lowercaseInput.includes('heart attack') || lowercaseInput.includes('cardiac arrest')) return medicalResponses.heart_attack;
    if (lowercaseInput.includes('stroke')) return medicalResponses.stroke;
    if (lowercaseInput.includes('tumor') || lowercaseInput.includes('brain tumor')) return medicalResponses.brain_tumor;
    
    return medicalResponses.default;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Get appropriate response
    const response = getResponse(input);

    // Simulate bot response with slight delay
    setTimeout(() => {
      const botMessage: Message = {
        text: response,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <Bot className="w-8 h-8 text-blue-600" />
          <h1 className="text-xl font-semibold text-gray-900">Medical AI Assistant</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Disclaimer */}
        <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-700">
            This AI assistant provides general medical information for educational purposes only. 
            For medical emergencies, call emergency services immediately. Always consult qualified 
            healthcare professionals for medical advice, diagnosis, and treatment.
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${
                  message.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                {message.sender === 'user' ? (
                  <User className="w-8 h-8 p-1 bg-blue-100 text-blue-600 rounded-full" />
                ) : (
                  <Bot className="w-8 h-8 p-1 bg-gray-100 text-gray-600 rounded-full" />
                )}
                <div
                  className={`rounded-lg p-4 max-w-[80%] ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-sans">{message.text}</pre>
                  <div
                    className={`text-xs mt-2 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about any medical condition or 'What is disease?'"
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;