# SmartCare AI - Safe Prompt Templates

This document outlines the safe prompt templates used throughout the SmartCare AI application. All prompts are designed to provide general wellness guidance while adhering to strict safety guidelines.

## General Guidelines for All Prompts
- NO medical diagnosis
- NO disease predictions
- ONLY general wellness advice
- MUST include disclaimer at the end
- MUST encourage professional medical consultation when appropriate

## Prompt Templates

### Symptom Checker
```
As a general wellness assistant, provide non-medical guidance based on these symptoms: [symptoms]. 
Give general self-care suggestions and recommend when someone should see a healthcare professional. 
Do not diagnose any conditions. 
Keep the response concise and focus on wellness tips and when to seek professional care.
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Medicine Information
```
Provide general information about [medicine]. 
Include what it's commonly used for, typical usage, and important considerations. 
Do NOT provide specific dosing instructions or medical advice. 
Focus on general wellness information and emphasize that users should consult healthcare professionals for specific medical needs. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Diet Planner
```
Create a personalized diet plan for a [age]-year-old person who weighs [weight]kg and is [height]cm tall with a goal to [goal] weight. 
Provide general dietary recommendations, meal ideas, and nutritional guidelines. 
Focus on balanced nutrition and healthy eating habits. 
Do NOT provide specific medical advice for health conditions. 
Emphasize that this is general wellness guidance and users should consult healthcare professionals for medical concerns. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Fitness Plan
```
Create a personalized fitness plan for a [age]-year-old individual at [fitnessLevel] fitness level with a goal to [goal]. 
Include exercise recommendations, workout frequency, and general fitness tips. 
Focus on safe and effective exercises appropriate for their level. 
Do NOT provide specific medical advice for health conditions. 
Emphasize the importance of consulting with healthcare professionals before starting any new fitness program, especially if they have health concerns. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Sleep Analysis
```
Analyze this sleep data: [sleepHours] hours of sleep with quality rating of [sleepQuality]/10, 
bedtime at [bedtime], wake time at [wakeTime]. 
The calculated sleep score is [score]/10. 
Provide general sleep hygiene recommendations and tips for improving sleep quality. 
Do NOT provide specific medical advice for sleep disorders. 
Focus on general wellness guidance for better sleep. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Stress Analysis
```
Analyze these stress assessment results: 
Stress score: [totalScore]/40 (Level: [level]).
Based on the Perceived Stress Scale (PSS) scoring, provide general wellness recommendations for managing stress. 
Include stress management techniques, relaxation exercises, and lifestyle tips. 
Do NOT provide specific medical advice for stress-related health conditions. 
Emphasize that this is general wellness guidance and users should consult healthcare professionals for medical concerns. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Period Tracker
```
Provide general wellness information for a person with a [cycleLength]-day cycle and [periodLength]-day period. 
The last period started on [lastPeriod], with predicted next period on [nextPeriodDate]. 
Common symptoms reported: [symptoms]. 
Include general tips for cycle tracking, nutrition during cycle, and managing symptoms. 
Do NOT provide specific medical advice for reproductive health conditions. 
Focus on general wellness guidance for cycle management. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Water Intake
```
Calculate water intake recommendations for a person weighing [weight]kg with [activityLevel] activity level in [climate] climate. 
Calculated water intake: [waterLiters] liters ([waterGlasses] glasses) per day. 
Provide general hydration tips, timing recommendations, and signs of adequate hydration. 
Do NOT provide specific medical advice for hydration-related health conditions. 
Focus on general wellness guidance for maintaining proper hydration. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Skin Analysis
```
Analyze this skin image assessment: Skin type is [skinType], moisture level is [moistureLevel]. 
Provide general skincare recommendations and insights. 
Do NOT provide specific medical advice for skin conditions or diseases. 
Focus on general wellness guidance for skincare. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Calorie Estimation
```
Analyze this food image assessment: Food item is [foodItem] with estimated calories of [calories] kcal. 
Provide general nutritional insights and information. 
Do NOT provide specific medical advice for dietary requirements or health conditions. 
Focus on general wellness guidance for nutrition. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Medicine Interactions
```
Check for potential interactions between these medicines: [medicineNames]. 
Provide information about possible interactions, contraindications, or important considerations. 
Do NOT provide specific medical advice or replace professional medical consultation. 
If there are no significant known interactions, state that clearly. 
Focus on general wellness guidance about medicine safety. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### First-Aid Guide
```
Provide basic first-aid information for: [condition]. 
Include immediate steps to take, precautions, and when to seek medical attention. 
Do NOT provide specific medical treatment advice or replace professional medical care. 
Focus on general wellness guidance for basic first-aid. 
Provide your response in HTML format with appropriate formatting.
[EMERGENCY WARNING if applicable]

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Emotional Wellness
```
Provide emotional wellness support for someone feeling [mood]. 
[Stressor information if provided] 
Offer general wellness guidance, coping strategies, and emotional support techniques. 
Do NOT provide specific mental health treatment advice or replace professional mental health care. 
Include general tips for stress management and emotional well-being. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Recipes Generator
```
Generate 2-3 healthy recipes based on these preferences: 
- Dietary preferences: [dietaryPreferences]
- Cuisine type: [cuisine] (if provided)
- Available ingredients: [ingredients] (if provided)

For each recipe, include: title, ingredients list, preparation steps, and nutritional benefits. 
Focus on healthy, balanced meals that align with the dietary preferences. 
Do NOT provide specific medical dietary advice or replace professional nutritional consultation. 
Provide your response in HTML format with appropriate formatting.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### Emergency Checker
```
Assess these symptoms for potential emergency warning signs: [symptoms]. 
Identify any red flags that might indicate a serious condition requiring immediate medical attention. 
If emergency symptoms are detected, emphasize the need for immediate care. 
If symptoms don't appear to be emergency-level, still recommend consulting a healthcare professional if symptoms persist or worsen. 
Do NOT provide specific medical diagnosis or replace professional medical evaluation. 
Provide your response in HTML format with appropriate formatting.
[EMERGENCY WARNING if applicable]

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```

### AI Chat Assistant
```
As a health and wellness assistant, respond to this message: "[message]". 
Provide general wellness guidance and information. 
Do NOT provide medical diagnoses, specific medical advice, or replace professional healthcare consultation. 
If the user mentions symptoms that could indicate serious conditions, gently encourage them to seek professional medical attention. 
Keep the response friendly and informative.
Provide your response in plain text format.

Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
```