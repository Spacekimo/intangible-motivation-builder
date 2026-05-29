import { MotivationType } from '@/types';

export const motivationTypes: MotivationType[] = [
  {
    id: 'autonomy',
    name: 'Autonomy',
    description: 'Need for independence and freedom of choice',
    category: 'internal',
    keywords: ['independence', 'initiative', 'self-management'],
    detailedDescription: 'People with high need for autonomy value freedom of choice and independence in decision-making. They prefer to work without micromanagement and want to influence how their work is done.',
    behaviorSigns: [
      'Often suggests alternative ways to solve tasks',
      'Dislikes detailed instructions and step-by-step plans',
      'Prefers to work independently',
      'May resist overly strict control'
    ],
    examplePhrases: [
      'Can I do this my way?',
      'Let me figure out how to do it better myself',
      'I don\'t need detailed instructions'
    ],
    motivators: [
      'Freedom in choosing work methods',
      'Flexible schedule',
      'Ability to make decisions',
      'Management trust'
    ],
    demotivators: [
      'Micromanagement',
      'Rigid frameworks without explanations',
      'Lack of choice in work approaches'
    ],
    identificationHints: [
      'Do they resist micromanagement?',
      'Do they ask for flexibility in work methods?',
      'Do they take initiative without being asked?',
      'Do they prefer to work independently?'
    ],
    theoreticalSource: 'Self-Determination Theory (SDT)',
    hybridNotes: 'Core psychological need in SDT framework - foundation of intrinsic motivation'
  },
  {
    id: 'competence',
    name: 'Competence',
    description: 'Striving for mastery and skill development',
    category: 'internal',
    keywords: ['learning', 'expertise', 'professionalism'],
    detailedDescription: 'People with high need for competence strive for continuous development and mastery. They want to feel like experts in their field and enjoy overcoming complex challenges.',
    behaviorSigns: [
      'Actively studies new technologies and methods',
      'Asks many questions about how to improve results',
      'Takes on complex tasks',
      'Shares knowledge with colleagues'
    ],
    examplePhrases: [
      'How can we do this better?',
      'I want to understand this in detail',
      'Are there courses on this topic?'
    ],
    motivators: [
      'Learning and development',
      'Complex interesting tasks',
      'Opportunity to become an expert',
      'Feedback on results'
    ],
    demotivators: [
      'Routine simple tasks',
      'Lack of growth opportunities',
      'Ignoring expert opinion'
    ],
    identificationHints: [
      'Do they seek learning opportunities?',
      'Do they ask how to improve their skills?',
      'Do they take on challenging tasks voluntarily?',
      'Do they share knowledge with others?'
    ],
    theoreticalSource: 'Self-Determination Theory (SDT)',
    hybridNotes: 'Core psychological need in SDT - drives mastery-oriented behavior'
  },
  {
    id: 'belonging',
    name: 'Belonging',
    description: 'Desire to be part of a team and have meaningful connections',
    category: 'internal',
    keywords: ['team', 'collaboration', 'support'],
    detailedDescription: 'People with high need for belonging value teamwork and quality relationships with colleagues. It\'s important for them to feel part of the group and receive social support.',
    behaviorSigns: [
      'Actively participates in team events',
      'Offers help to colleagues',
      'Shows interest in personal lives of employees',
      'Strives for consensus in decisions'
    ],
    examplePhrases: [
      'Let\'s discuss this with the whole team',
      'How is everyone else doing?',
      'Maybe we should help our colleague?'
    ],
    motivators: [
      'Teamwork',
      'Corporate events',
      'Mutual support',
      'Open communication'
    ],
    demotivators: [
      'Isolation from the team',
      'Conflicts between colleagues',
      'Lack of teamwork'
    ],
    identificationHints: [
      'Do they prioritize team harmony?',
      'Do they offer help to colleagues?',
      'Do they seek collaboration over competition?',
      'Do they participate in social activities?'
    ],
    theoreticalSource: 'Self-Determination Theory (SDT) - Relatedness',
    hybridNotes: 'Core psychological need in SDT - fundamental for social connection and well-being'
  },
  {
    id: 'intrinsic_motivation',
    name: 'Intrinsic Motivation',
    description: 'Working for meaning and enjoyment of the process',
    category: 'internal',
    keywords: ['meaning', 'values', 'self-realization'],
    detailedDescription: 'People with strong intrinsic motivation work for meaning and personal satisfaction. It\'s important for them to see the value of their activities and alignment with personal beliefs.',
    behaviorSigns: [
      'Often asks about the meaning and purpose of projects',
      'Works enthusiastically on meaningful tasks',
      'May lose motivation with routine work',
      'Values creative aspects of activities'
    ],
    examplePhrases: [
      'Why are we doing this?',
      'How will this help people?',
      'This makes sense'
    ],
    motivators: [
      'Understanding purpose and meaning of work',
      'Alignment with personal values',
      'Creative tasks',
      'Ability to influence results'
    ],
    demotivators: [
      'Meaningless tasks',
      'Contradiction with personal values',
      'Lack of creative component'
    ],
    identificationHints: [
      'Do they ask "why" frequently?',
      'Do they seek meaningful work?',
      'Do they show passion for purpose-driven tasks?',
      'Do they value creative aspects?'
    ],
    theoreticalSource: 'Flow Theory & Self-Determination Theory',
    hybridNotes: 'Combines SDT intrinsic motivation with Flow theory - focus on meaning and engagement'
  },
  {
    id: 'achievement',
    name: 'Achievement',
    description: 'Motivation by goals and results',
    category: 'external',
    keywords: ['goals', 'success', 'KPI'],
    detailedDescription: 'People motivated by achievements work energetically towards specific goals and results. Measurable indicators of success and recognition of their achievements are important to them.',
    behaviorSigns: [
      'Sets clear goals and deadlines',
      'Tracks progress and metrics',
      'Strives to exceed previous results',
      'Focuses on end results'
    ],
    examplePhrases: [
      'What\'s our goal for this quarter?',
      'We\'re ahead of plan!',
      'We need to set KPIs for this project'
    ],
    motivators: [
      'Clear measurable goals',
      'Regular progress reporting',
      'Competitive element',
      'Celebrating achievements'
    ],
    demotivators: [
      'Vague goals',
      'Lack of success metrics',
      'Constant priority changes'
    ],
    identificationHints: [
      'Do they set measurable goals?',
      'Do they track progress and metrics?',
      'Do they enjoy competition?',
      'Do they celebrate milestones?'
    ],
    theoreticalSource: 'Achievement Goal Theory',
    hybridNotes: 'External regulation focusing on performance goals and outcomes measurement'
  },
  {
    id: 'recognition',
    name: 'Recognition',
    description: 'Need for status and social approval',
    category: 'external',
    keywords: ['status', 'respect', 'gratitude'],
    detailedDescription: 'People with need for recognition work for approval from others and increasing their status. It\'s important for them that their contribution is noticed and appreciated.',
    behaviorSigns: [
      'Seeks confirmation of correctness of their actions',
      'Gets upset if work goes unnoticed',
      'Strives for public speaking',
      'Values formal awards and titles'
    ],
    examplePhrases: [
      'Do you think I did well?',
      'It\'s important that everyone sees our result',
      'I\'d like to get feedback from management'
    ],
    motivators: [
      'Public gratitude',
      'Awards and certificates',
      'Promotion',
      'Mention in corporate news'
    ],
    demotivators: [
      'Ignoring achievements',
      'Lack of feedback',
      'Anonymous work'
    ],
    identificationHints: [
      'Do they seek feedback frequently?',
      'Do they want public acknowledgment?',
      'Do they value status and titles?',
      'Do they get upset when work goes unnoticed?'
    ],
    theoreticalSource: 'Social Cognitive Theory',
    hybridNotes: 'External regulation through social approval and status enhancement'
  },
  {
    id: 'reward',
    name: 'Reward',
    description: 'Motivation by rewards and incentives',
    category: 'external',
    keywords: ['bonuses', 'rewards', 'incentives'],
    detailedDescription: 'People motivated by rewards actively work for material and intrinsic incentives. They value fair compensation for their efforts.',
    behaviorSigns: [
      'Interested in bonus system',
      'Increases activity before bonus periods',
      'Compares their compensation with colleagues',
      'Motivated by contests with prizes'
    ],
    examplePhrases: [
      'What bonuses are provided for this project?',
      'When will there be a salary review?',
      'What can you get a bonus for?'
    ],
    motivators: [
      'Fair monetary compensation',
      'Performance bonuses',
      'Additional benefits',
      'Prizes in corporate contests'
    ],
    demotivators: [
      'Unfair compensation',
      'Lack of bonus system',
      'Unclear bonus criteria'
    ],
    identificationHints: [
      'Do they ask about bonuses?',
      'Do they compare compensation?',
      'Are they motivated by prizes?',
      'Do they track financial rewards?'
    ],
    theoreticalSource: 'Expectancy Theory',
    hybridNotes: 'External regulation through contingent rewards and incentives'
  },
  {
    id: 'avoidance',
    name: 'Avoidance',
    description: 'Working to avoid negative consequences',
    category: 'external',
    keywords: ['fear', 'requirements', 'obligations'],
    detailedDescription: 'People with avoidance motivation work mainly to prevent unpleasant consequences. They are driven by fear of failure, criticism, or job loss.',
    behaviorSigns: [
      'Often double-checks requirements',
      'Avoids risky decisions',
      'Strives to meet minimum requirements',
      'Worries about possible mistakes'
    ],
    examplePhrases: [
      'What happens if I don\'t make it on time?',
      'I don\'t want to make mistakes',
      'The main thing is not to let the team down'
    ],
    motivators: [
      'Clear requirements and instructions',
      'Support during difficulties',
      'Risk reduction',
      'Process stability'
    ],
    demotivators: [
      'Uncertainty in requirements',
      'High risks',
      'Criticism without support'
    ],
    identificationHints: [
      'Do they avoid risks?',
      'Do they double-check requirements?',
      'Do they fear criticism?',
      'Do they prefer clear guidelines?'
    ],
    theoreticalSource: 'Regulatory Focus Theory',
    hybridNotes: 'Prevention-focused external regulation - motivated by avoiding negative outcomes'
  },
  {
    id: 'social_pressure',
    name: 'Social Pressure',
    description: 'Motivation by conforming to others\' expectations',
    category: 'external',
    keywords: ['expectations', 'conformity', 'reputation'],
    detailedDescription: 'People motivated by social pressure work to meet the expectations of others. It\'s important for them to maintain their reputation and not disappoint others.',
    behaviorSigns: [
      'Often interested in colleagues\' opinions',
      'Adapts to group norms',
      'Worries about what others will think',
      'Tries not to stand out negatively'
    ],
    examplePhrases: [
      'What will colleagues think about this?',
      'Everyone does it this way',
      'Don\'t want to disappoint expectations'
    ],
    motivators: [
      'Clear expectations from the team',
      'Colleague approval',
      'Compliance with corporate culture',
      'Avoiding conflicts'
    ],
    demotivators: [
      'Contradictory expectations',
      'Isolation from the group',
      'Criticism from colleagues'
    ],
    identificationHints: [
      'Do they worry about others\' opinions?',
      'Do they conform to group norms?',
      'Do they avoid standing out?',
      'Do they follow expectations closely?'
    ],
    theoreticalSource: 'Social Identity Theory',
    hybridNotes: 'External regulation through social conformity and group expectations'
  }
];