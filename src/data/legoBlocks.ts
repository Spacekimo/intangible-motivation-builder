import { LegoBlock } from '@/types';

export const legoBlocks: LegoBlock[] = [
  // ADAPTATION BLOCK
  {
    id: 'adaptation',
    name: 'Adaptation Period',
    description: 'A week for the team to absorb and adjust to new practices before introducing the next change',
    suitableFor: ['all'],
    effect: 'immediate',
    frequency: 'As needed',
    implementation: 'After major changes',
    power: 7,
    recipe: {
      goal: 'Allow time for consolidation and prevent change fatigue',
      preparation: [
        'Communicate the importance of adaptation periods',
        'Create space for reflection and feedback',
        'Monitor how the previous change is being adopted',
        'Address any concerns or confusion'
      ],
      algorithm: [
        'Week 1: Light check-ins to see how the previous change is landing',
        'Encourage team members to share experiences and learnings',
        'Address any implementation challenges',
        'Document lessons learned and best practices',
        'Prepare the team mentally for the next phase'
      ],
      mistakes: [
        'Rushing into the next change too quickly',
        'Not allowing time for habit formation',
        'Ignoring signs of change fatigue',
        'Failing to celebrate progress made'
      ],
      result: 'Higher adoption rates, reduced burnout, sustainable change implementation',
      measurement: [
        'Team feedback on change pace',
        'Adoption rate of previous initiatives',
        'Stress and energy levels',
        'Readiness for next change'
      ]
    }
  },
  
  // IMMEDIATE EFFECT BLOCKS (10 blocks)
  {
    id: 'public_thanks',
    name: 'Public Thanks',
    description: 'Regular recognition of achievements and creating a culture of mutual recognition',
    suitableFor: ['recognition', 'belonging'],
    effect: 'immediate',
    frequency: 'Weekly',
    implementation: 'Immediately',
    power: 7,
    recipe: {
      goal: 'Creating a culture of regular achievement recognition',
      preparation: [
        'Determine channels: team chat, meetings, email newsletters',
        'Create gratitude template with specific facts',
        'Train managers in quality feedback principles',
        'Set up regular reminders'
      ],
      algorithm: [
        'Daily: notice specific achievements, thank personally',
        '2-3 times a week: public gratitude in chat with facts',
        'Weekly: final thanks at meetings',
        'Monthly: "Employee of the Month" award in corporate channels'
      ],
      mistakes: [
        'General phrases without specific examples',
        'Irregularity, thanks only for major successes',
        'Focus on the same people',
        'Formal approach without sincerity'
      ],
      result: 'Instant mood boost, increased team motivation, culture of mutual recognition',
      measurement: [
        'Frequency of spontaneous thanks between colleagues',
        'Team climate loyalty index (surveys)',
        'Willingness to share successes'
      ]
    }
  },
  {
    id: 'one_on_one_meetings',
    name: 'One-on-One Meetings',
    description: 'Regular individual meetings to discuss development and problems',
    suitableFor: ['autonomy', 'competence', 'belonging', 'recognition', 'achievement'],
    effect: 'immediate',
    frequency: 'Every 2 weeks',
    implementation: 'Immediately',
    power: 9,
    recipe: {
      goal: 'Create trusting relationships and ensure individual development',
      preparation: [
        'Book regular time in calendar',
        'Prepare meeting structure',
        'Create comfortable space for conversation'
      ],
      algorithm: [
        'Discuss current projects and results',
        'Identify problems and obstacles',
        'Plan development and career',
        'Get feedback from employee'
      ],
      mistakes: [
        'Turning into work report',
        'Canceling meetings without rescheduling',
        'Lack of concrete agreements'
      ],
      result: 'Increased engagement, early problem detection, accelerated development',
      measurement: [
        'Regularity of meetings',
        'Number of implemented agreements',
        'Employee satisfaction level'
      ]
    }
  },
  {
    id: 'microlearning',
    name: 'Microlearning',
    description: 'Short 5-10 minute educational modules for continuous development',
    suitableFor: ['competence', 'autonomy'],
    effect: 'immediate',
    frequency: 'Daily',
    implementation: '1 week',
    power: 8,
    recipe: {
      goal: 'Continuous development through short educational modules',
      preparation: [
        'Determine key skills for development',
        'Create 5-10 minute learning modules',
        'Choose convenient platform (corporate messenger, learning system)',
        'Prepare progress tracking system'
      ],
      algorithm: [
        'Daily: send one micromodule',
        'Weekly: practical task for reinforcement',
        'Monthly: test for material absorption',
        'Quarterly: content update based on feedback'
      ],
      mistakes: [
        'Information overload',
        'Lack of connection to practice',
        'Ignoring different learning styles',
        'Lack of participation motivation system'
      ],
      result: 'Constant development without work disruption, high learning engagement',
      measurement: [
        'Module completion percentage',
        'Knowledge application at work',
        'Test results'
      ]
    }
  },
  {
    id: 'team_building',
    name: 'Team Building and Team Activities',
    description: 'Activities to strengthen interpersonal connections and team spirit',
    suitableFor: ['belonging', 'social_pressure'],
    effect: 'immediate',
    frequency: 'Monthly',
    implementation: '1 week',
    power: 7,
    recipe: {
      goal: 'Strengthen interpersonal connections and team spirit',
      preparation: [
        'Survey team preferences (activities, time, budget)',
        'Plan diverse formats (sports, creativity, volunteering)',
        'Consider cultural features and limitations',
        'Prepare facilitators and materials'
      ],
      algorithm: [
        'Monthly: short activities (games, quizzes, coffee breaks)',
        'Quarterly: full events (outings, workshops)',
        'Annually: major team events with family participation',
        'After activities: analysis and feedback collection'
      ],
      mistakes: [
        'Forced participation and uniform activities',
        'Ignoring introverts and cultural differences',
        'Lack of connection to work processes',
        'Exceeding comfortable time budget'
      ],
      result: 'Improved communication, increased trust, higher team loyalty',
      measurement: [
        'Event participation level',
        'Team atmosphere loyalty index',
        'Frequency of informal work communication'
      ]
    }
  },
  {
    id: 'gamification',
    name: 'Gamification',
    description: 'Implementing game elements in work processes to increase motivation',
    suitableFor: ['reward', 'achievement', 'recognition'],
    effect: 'immediate',
    frequency: 'Constantly',
    implementation: '2 weeks',
    power: 8,
    recipe: {
      goal: 'Increase motivation through game mechanics and healthy competition',
      preparation: [
        'Choose gamification platform or create internal system',
        'Determine game mechanics (points, badges, rankings, quests)',
        'Link game elements to real performance indicators',
        'Prepare reward system'
      ],
      algorithm: [
        'Soft launch: pilot with small group for 2 weeks',
        'Full launch: introduce entire team, explain rules',
        'Weekly: update rankings, issue badges',
        'Monthly: recognition ceremony, adjust mechanics'
      ],
      mistakes: [
        'Overcomplicating the system',
        'Focus only on individual competition without team elements',
        'Rewards not connected to intrinsic motivation',
        'Ignoring players who don\'t like competition'
      ],
      result: 'Increased engagement, healthy competition, clear progress visibility',
      measurement: [
        'Participation level in game events',
        'Achievement of key indicators',
        'Employee satisfaction with gamification'
      ]
    }
  },
  {
    id: 'challenges_competitions',
    name: 'Challenges and Competitions',
    description: 'Short competitive tasks for motivation through goal achievement',
    suitableFor: ['achievement', 'competence', 'recognition'],
    effect: 'immediate',
    frequency: 'Monthly',
    implementation: '1 week',
    power: 6,
    recipe: {
      goal: 'Motivation through competitiveness and achieving specific goals',
      preparation: [
        'Choose challenge type (individual, team, company-wide)',
        'Determine success criteria and timeframes',
        'Prepare attractive rewards and recognition',
        'Create fair evaluation system'
      ],
      algorithm: [
        'Announcement week: launch event, explain rules, form teams',
        'Challenge period: weekly updates, rankings, support',
        'Final week: present results, evaluate, announce winners',
        'Celebration: award ceremony, share experiences'
      ],
      mistakes: [
        'Unrealistic goals or too easy tasks',
        'Unfair competition conditions',
        '"Winner takes all" approach',
        'Lack of recognition for participants'
      ],
      result: 'Energy and motivation surge, skill development, team strengthening',
      measurement: [
        'Participation level',
        'Achievement level',
        'Post-challenge survey results'
      ]
    }
  },
  {
    id: 'flexible_work_formats',
    name: 'Flexible Work Formats',
    description: 'Providing autonomy in choosing where, when and how to work',
    suitableFor: ['autonomy', 'intrinsic_motivation'],
    effect: 'immediate',
    frequency: 'Constantly',
    implementation: '1 week',
    power: 8,
    recipe: {
      goal: 'Provide autonomy in choosing place, time and way of working',
      preparation: [
        'Develop flexible work policy',
        'Set up technologies for remote collaboration',
        'Train managers in distributed team management',
        'Clear expectations and accountability system'
      ],
      algorithm: [
        'Pilot: testing with willing participants for 1 month',
        'Gradual implementation: phased launch by teams',
        'Current work: regular checks, policy adjustments',
        'Quarterly: efficiency and employee satisfaction assessment'
      ],
      mistakes: [
        'Lack of clear guidelines and expectations',
        'Micromanagement in remote work',
        'Inequality between remote and office employees',
        'Weak communication tools and processes'
      ],
      result: 'Higher job satisfaction, better work-life balance, improved retention',
      measurement: [
        'Employee satisfaction indicators',
        'Productivity metrics',
        'Retention indicators'
      ]
    }
  },
  {
    id: 'hackathons_innovation_days',
    name: 'Hackathons and Innovation Days',
    description: 'Intensive creative sessions to stimulate innovation',
    suitableFor: ['autonomy', 'competence', 'achievement'],
    effect: 'immediate',
    frequency: 'Quarterly',
    implementation: '2 weeks',
    power: 9,
    recipe: {
      goal: 'Stimulate creativity and innovation through intensive collaborative sessions',
      preparation: [
        'Determine problem areas for hackathon',
        'Prepare space, tools and materials',
        'Attract mentors and judges',
        'Prize structure and recognition plan'
      ],
      algorithm: [
        'Before event: present tasks, form teams',
        'Day 1: idea generation, problem definition, solution development',
        'Day 2: create prototypes, test, prepare presentations',
        'Demo day: presentations, judging, award ceremony',
        'After event: implementation planning for best ideas'
      ],
      mistakes: [
        'Too broad or vague tasks',
        'Inadequate technical support',
        'Poor follow-up on promising ideas',
        'Excluding certain skill sets'
      ],
      result: 'Breakthrough ideas, cross-functional collaboration, increased creative confidence',
      measurement: [
        'Quality and quantity of generated ideas',
        'Level of concept implementation',
        'Participant satisfaction and learning'
      ]
    }
  },
  {
    id: 'early_warning_system',
    name: 'Early Warning System',
    description: 'Creating transparent risk monitoring system and early warning about potential problems',
    suitableFor: ['avoidance', 'autonomy', 'competence', 'belonging'],
    effect: 'immediate',
    frequency: 'Weekly',
    implementation: '1-2 weeks',
    power: 8,
    recipe: {
      goal: 'Reduce team anxiety through predictability and early risk warning',
      preparation: [
        'Identify key project or team risks',
        'Set up dashboard with main indicators',
        'Create "traffic light" process status',
        'Train team to read indicators',
        'Set regular update frequency'
      ],
      algorithm: [
        'Week 1: Select 5-7 key monitoring indicators',
        'Create simple dashboard (Excel, Notion, Miro)',
        'Define "red flags" for each indicator',
        'Weekly: 30-minute team meeting every Monday',
        'Review all indicator status by "traffic light" principle',
        'When risks appear: immediate team notification (within 24 hours)',
        'Advance warning about upcoming changes (minimum 2 weeks ahead)'
      ],
      mistakes: [
        'Information overload - too many indicators',
        '"Boy who cried wolf" - frequent false alarms',
        'Formality - reviews become reports without discussion',
        'Blame seeking - accusations instead of preventive thinking',
        'Static dashboard - forgetting to update data'
      ],
      result: '35-40% reduction in team anxiety, 50% increase in proactive behavior',
      measurement: [
        'Stress level survey - monthly team surveys',
        'Number of "surprises" - reduction in unforeseen situations',
        'Problem response time - faster response due to early warning',
        'Team confidence index - confidence level in plans'
      ]
    }
  },
  {
    id: 'structured_crisis_support',
    name: 'Structured Crisis Support',
    description: 'Clear support system in periods of uncertainty through buddy system and transparent communication',
    suitableFor: ['avoidance', 'belonging', 'intrinsic_motivation'],
    effect: 'immediate',
    frequency: 'As needed',
    implementation: '1-2 weeks',
    power: 9,
    recipe: {
      goal: 'Maintain team psychological safety during periods of uncertainty and crisis',
      preparation: [
        'Create crisis response team of 3-5 people',
        'Prepare communication templates for different crisis scenarios',
        'Set up crisis buddy pairs in team',
        'Ensure access to employee assistance programs',
        'Conduct crisis simulation drills'
      ],
      algorithm: [
        'Before crisis: Create response plan and train team',
        'Establish buddy system with clear responsibilities',
        'Set up communication channels (dedicated Slack, WhatsApp groups)',
        'During crisis: Daily meetings - 15-minute team calls',
        'Buddy activation - mutual support pairs activated immediately',
        'Transparent communication - regular management updates every 2-3 days',
        'Crisis management: General meetings every two weeks focusing on emotional well-being'
      ],
      mistakes: [
        'Over-communication - flooding with updates creates more anxiety',
        'False optimism - unrealistic optimism undermines trust',
        'One-size-fits-all support - not considering individual coping styles',
        'Leadership avoidance - leaders disappear when needed most',
        'Neglecting long-term impact - focusing only on immediate crisis'
      ],
      result: '40-50% reduction in crisis-related stress levels, 60% increase in team cohesion',
      measurement: [
        'Crisis stress surveys - regular pulse checks during crisis',
        'Team cohesion indicators - how well people support each other',
        'Recovery time - how quickly productivity returns after crisis',
        'Leadership trust ratings - confidence in management during uncertainty'
      ]
    }
  },

  // DELAYED EFFECT BLOCKS (11 blocks)
  {
    id: 'career_path_development',
    name: 'Career Path Development',
    description: 'Structured career growth plans and development opportunities',
    suitableFor: ['competence', 'achievement', 'autonomy'],
    effect: 'delayed',
    frequency: 'Quarterly',
    implementation: '1 month',
    power: 9,
    recipe: {
      goal: 'Provide clear career growth opportunities and development plans',
      preparation: [
        'Analyze current roles and competencies',
        'Develop career ladders and skill matrices',
        'Train managers in career coaching',
        'Communicate career paths to employees'
      ],
      algorithm: [
        'Quarterly: review employee goals and progress',
        'Set development objectives aligned with career path',
        'Provide training and mentoring opportunities',
        'Adjust plans based on feedback and performance'
      ],
      mistakes: [
        'Lack of transparency in criteria',
        'Ignoring individual aspirations',
        'No follow-up on development plans',
        'Overloading employees with unrealistic goals'
      ],
      result: 'Increased motivation for growth, retention of talent, improved skills',
      measurement: [
        'Promotion rates',
        'Employee satisfaction with career opportunities',
        'Skill development progress',
        'Turnover rates'
      ]
    }
  },
  {
    id: 'leadership_development_programs',
    name: 'Leadership Development Programs',
    description: 'Training and mentoring for future leaders',
    suitableFor: ['competence', 'achievement', 'recognition'],
    effect: 'delayed',
    frequency: 'Biannual',
    implementation: '2 months',
    power: 8,
    recipe: {
      goal: 'Prepare employees for leadership roles through training and mentoring',
      preparation: [
        'Identify potential leaders',
        'Design leadership curriculum',
        'Assign mentors and coaches',
        'Schedule training sessions'
      ],
      algorithm: [
        'Biannual: launch leadership cohorts',
        'Monthly: conduct workshops and coaching',
        'Evaluate progress and provide feedback',
        'Adjust program based on participant needs'
      ],
      mistakes: [
        'Selecting wrong candidates',
        'Lack of practical application',
        'Ignoring feedback',
        'Insufficient mentor involvement'
      ],
      result: 'Stronger leadership pipeline, improved management skills, higher engagement',
      measurement: [
        'Leadership readiness assessments',
        'Participant feedback',
        'Promotion rates to leadership roles',
        'Retention of high potentials'
      ]
    }
  },
  {
    id: 'wellness_programs',
    name: 'Wellness Programs',
    description: 'Comprehensive employee health and wellbeing initiatives',
    suitableFor: ['intrinsic_motivation', 'belonging'],
    effect: 'delayed',
    frequency: 'Ongoing',
    implementation: '1 month',
    power: 7,
    recipe: {
      goal: 'Improve employee health and wellbeing through comprehensive programs',
      preparation: [
        'Assess employee wellness needs',
        'Partner with wellness providers',
        'Design diverse program offerings',
        'Communicate program benefits'
      ],
      algorithm: [
        'Launch wellness initiatives gradually',
        'Monitor participation and engagement',
        'Provide regular wellness education',
        'Evaluate program effectiveness'
      ],
      mistakes: [
        'One-size-fits-all approach',
        'Lack of management support',
        'Poor communication',
        'Insufficient program variety'
      ],
      result: 'Improved health outcomes, reduced stress, higher job satisfaction',
      measurement: [
        'Program participation rates',
        'Health metrics improvement',
        'Sick leave reduction',
        'Employee satisfaction surveys'
      ]
    }
  },
  {
    id: 'mentoring_programs',
    name: 'Mentoring Programs',
    description: 'Structured mentoring relationships for professional development',
    suitableFor: ['competence', 'belonging', 'achievement'],
    effect: 'delayed',
    frequency: 'Ongoing',
    implementation: '2 months',
    power: 8,
    recipe: {
      goal: 'Foster professional development through structured mentoring relationships',
      preparation: [
        'Identify mentors and mentees',
        'Provide mentoring training',
        'Establish program guidelines',
        'Create matching process'
      ],
      algorithm: [
        'Match mentors with mentees',
        'Provide initial orientation',
        'Monitor relationship progress',
        'Evaluate program outcomes'
      ],
      mistakes: [
        'Poor mentor-mentee matching',
        'Lack of structure',
        'Insufficient training',
        'No progress tracking'
      ],
      result: 'Accelerated development, knowledge transfer, stronger relationships',
      measurement: [
        'Mentoring relationship success',
        'Skill development progress',
        'Career advancement rates',
        'Program satisfaction'
      ]
    }
  },
  {
    id: 'expert_board',
    name: 'Expert Board',
    description: 'Creating internal expert council for knowledge sharing and decision making',
    suitableFor: ['recognition', 'competence', 'achievement'],
    effect: 'delayed',
    frequency: 'Monthly',
    implementation: '1-2 months',
    power: 8,
    recipe: {
      goal: 'Leverage internal expertise and provide recognition for knowledge leaders',
      preparation: [
        'Identify subject matter experts across teams',
        'Define expert board structure and responsibilities',
        'Create knowledge sharing platforms',
        'Establish meeting cadence and agenda format'
      ],
      algorithm: [
        'Form expert council with 5-7 domain experts',
        'Monthly expert board meetings to review challenges',
        'Create internal consultation process',
        'Quarterly: Expert-led workshops for team education',
        'Annual: Expert recognition and expansion of board'
      ],
      mistakes: [
        'Selecting experts based on seniority rather than knowledge',
        'Making board too large or unfocused',
        'Not providing clear value proposition to experts',
        'Failing to act on expert recommendations'
      ],
      result: 'Better decision making, increased knowledge sharing, expert recognition',
      measurement: [
        'Number of successful consultations provided',
        'Quality of expert recommendations implemented',
        'Expert satisfaction with recognition received',
        'Knowledge sharing frequency across teams'
      ]
    }
  },
  {
    id: 'peer_learning',
    name: 'Peer Learning',
    description: 'Structured peer-to-peer learning and knowledge exchange sessions',
    suitableFor: ['competence', 'belonging', 'recognition'],
    effect: 'delayed',
    frequency: 'Weekly',
    implementation: '2 weeks',
    power: 7,
    recipe: {
      goal: 'Create collaborative learning environment where employees teach each other',
      preparation: [
        'Survey team for teaching and learning interests',
        'Create peer learning schedule and format',
        'Set up comfortable learning spaces',
        'Develop simple teaching guidelines'
      ],
      algorithm: [
        'Weekly 30-minute peer learning sessions',
        'Rotate teaching responsibilities among team members',
        'Focus on practical skills and real work scenarios',
        'Monthly: Review and gather feedback on sessions'
      ],
      mistakes: [
        'Making sessions too formal or academic',
        'Not providing teaching support for nervous presenters',
        'Focusing only on technical skills',
        'Lack of follow-up on learned concepts'
      ],
      result: 'Enhanced team capabilities, stronger relationships, improved communication',
      measurement: [
        'Session attendance and engagement rates',
        'Number of skills transferred between team members',
        'Self-reported confidence improvements',
        'Application of learned skills in work'
      ]
    }
  },
  {
    id: 'intervision',
    name: 'Intervision',
    description: 'Peer consultation sessions for professional problem-solving and development',
    suitableFor: ['competence', 'belonging', 'autonomy'],
    effect: 'delayed',
    frequency: 'Bi-weekly',
    implementation: '2 weeks',
    power: 8,
    recipe: {
      goal: 'Develop problem-solving capabilities through structured peer consultation',
      preparation: [
        'Train facilitators in intervision methodology',
        'Create safe space guidelines for sharing',
        'Develop case presentation template',
        'Form stable intervision groups of 4-6 people'
      ],
      algorithm: [
        'Bi-weekly 90-minute sessions with structured format',
        'Case presenter shares professional challenge',
        'Group asks clarifying questions and offers perspectives',
        'Monthly: Review group dynamics and effectiveness'
      ],
      mistakes: [
        'Allowing sessions to become complaint sessions',
        'Not maintaining confidentiality',
        'Rushing through cases without deep exploration',
        'Mixing hierarchy levels inappropriately'
      ],
      result: 'Improved problem-solving skills, peer support, professional growth',
      measurement: [
        'Quality of solutions generated',
        'Implementation rate of discussed solutions',
        'Participant satisfaction with peer support',
        'Professional confidence improvements'
      ]
    }
  },
  {
    id: 'project_retrospectives',
    name: 'Project Retrospectives',
    description: 'Structured reflection sessions to learn from project experiences',
    suitableFor: ['competence', 'achievement', 'autonomy'],
    effect: 'delayed',
    frequency: 'After each project',
    implementation: '1 week',
    power: 7,
    recipe: {
      goal: 'Extract learning and improve future performance through structured reflection',
      preparation: [
        'Schedule retrospective within one week of project completion',
        'Prepare retrospective framework (Start-Stop-Continue, 4Ls, etc.)',
        'Gather project data and timelines',
        'Ensure psychological safety for honest feedback'
      ],
      algorithm: [
        'Project completion review: what went well, what didn\'t',
        'Identify root causes of successes and challenges',
        'Generate actionable improvements for next projects',
        'Document and share learnings across teams'
      ],
      mistakes: [
        'Focusing only on negative aspects',
        'Making retrospectives blame sessions',
        'Not following up on identified improvements',
        'Rushing through important discussions'
      ],
      result: 'Continuous improvement, better project outcomes, shared learning',
      measurement: [
        'Number of improvements implemented in subsequent projects',
        'Project success rates over time',
        'Team learning velocity',
        'Quality of retrospective insights'
      ]
    }
  },
  {
    id: 'hobby_clubs',
    name: 'Hobby Clubs',
    description: 'Interest-based clubs to build community and develop diverse skills',
    suitableFor: ['belonging', 'intrinsic_motivation'],
    effect: 'delayed',
    frequency: 'Weekly',
    implementation: '2 weeks',
    power: 6,
    recipe: {
      goal: 'Build community and develop personal interests within workplace context',
      preparation: [
        'Survey employee interests and hobbies',
        'Identify potential club leaders and meeting spaces',
        'Establish club formation guidelines',
        'Create resource allocation framework'
      ],
      algorithm: [
        'Form clubs based on employee interest (minimum 4-5 people)',
        'Weekly or bi-weekly club meetings during lunch or after work',
        'Monthly cross-club social events',
        'Quarterly showcase where clubs share activities'
      ],
      mistakes: [
        'Not providing adequate time or space for activities',
        'Making participation feel mandatory',
        'Limiting clubs to work-related activities only',
        'Not celebrating club achievements'
      ],
      result: 'Stronger workplace community, diverse skill development, improved morale',
      measurement: [
        'Number of active clubs and members',
        'Cross-functional relationship building',
        'Employee satisfaction with workplace community',
        'Retention rates among club participants'
      ]
    }
  },
  {
    id: 'safe_mistakes_program',
    name: 'Safe Mistakes Program',
    description: 'Creating psychological safety for learning from failures and experimentation',
    suitableFor: ['avoidance', 'autonomy', 'competence'],
    effect: 'delayed',
    frequency: 'Ongoing',
    implementation: '1 month',
    power: 9,
    recipe: {
      goal: 'Build culture where intelligent failures are learning opportunities, not punishments',
      preparation: [
        'Define what constitutes "safe mistakes" vs negligence',
        'Train leadership in psychological safety principles',
        'Create failure celebration rituals',
        'Establish learning documentation process'
      ],
      algorithm: [
        'Openly discuss failures and lessons learned in team meetings',
        'Monthly "Failure Party" where teams share learning moments',
        'Create "Lessons Learned" repository accessible to all',
        'Quarterly assessment of psychological safety levels'
      ],
      mistakes: [
        'Not clearly distinguishing between safe mistakes and negligence',
        'Leadership not modeling vulnerability with their own failures',
        'Making failure sharing feel forced or artificial',
        'Not following up on systemic issues revealed through failures'
      ],
      result: 'Increased innovation, faster learning, reduced fear-based behavior',
      measurement: [
        'Psychological safety survey scores',
        'Number of experiments and innovations attempted',
        'Speed of failure recovery',
        'Quality of learning documentation from failures'
      ]
    }
  },
  {
    id: 'skill_exchange_marketplace',
    name: 'Skill Exchange Marketplace',
    description: 'Internal platform for employees to teach and learn skills from each other',
    suitableFor: ['competence', 'recognition', 'belonging'],
    effect: 'delayed',
    frequency: 'Ongoing',
    implementation: '1 month',
    power: 7,
    recipe: {
      goal: 'Facilitate skill sharing and recognition of diverse talents within organization',
      preparation: [
        'Create internal platform or use existing tools',
        'Catalog available skills and learning needs',
        'Establish credit or recognition system',
        'Train initial group of skill sharers'
      ],
      algorithm: [
        'Employees post skills they can teach and skills they want to learn',
        'Matching system connects teachers with learners',
        'Flexible formats: lunch-and-learns, workshops, mentoring',
        'Recognition system for active skill sharers'
      ],
      mistakes: [
        'Making system too complex or bureaucratic',
        'Not recognizing time spent teaching others',
        'Focusing only on work-related skills',
        'Poor matching between teachers and learners'
      ],
      result: 'Diverse skill development, increased collaboration, talent recognition',
      measurement: [
        'Number of skill exchanges completed',
        'Diversity of skills being shared',
        'Participant satisfaction rates',
        'Cross-departmental collaboration increases'
      ]
    }
  },

  // LONG-TERM EFFECT BLOCKS (15 blocks)
  {
    id: 'organizational_development',
    name: 'Organizational Development',
    description: 'Comprehensive initiatives to improve organizational effectiveness',
    suitableFor: ['intrinsic_motivation', 'achievement', 'belonging'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '6-12 months',
    power: 9,
    recipe: {
      goal: 'Enhance organizational capabilities and culture for sustainable success',
      preparation: [
        'Conduct organizational assessments',
        'Engage stakeholders',
        'Develop strategic development plans',
        'Allocate resources and assign roles'
      ],
      algorithm: [
        'Implement change initiatives in phases',
        'Monitor progress and adjust plans',
        'Communicate regularly with employees',
        'Evaluate outcomes and institutionalize improvements'
      ],
      mistakes: [
        'Lack of leadership commitment',
        'Poor communication',
        'Resistance to change',
        'Insufficient resources'
      ],
      result: 'Improved performance, culture, and employee engagement',
      measurement: [
        'Organizational performance metrics',
        'Employee engagement surveys',
        'Change adoption rates',
        'Business outcomes'
      ]
    }
  },
  {
    id: 'talent_management_systems',
    name: 'Talent Management Systems',
    description: 'Integrated systems for recruiting, developing and retaining talent',
    suitableFor: ['achievement', 'competence', 'recognition'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '6 months',
    power: 8,
    recipe: {
      goal: 'Optimize talent acquisition, development and retention',
      preparation: [
        'Select or develop talent management platform',
        'Define processes and workflows',
        'Train HR and managers',
        'Communicate system benefits'
      ],
      algorithm: [
        'Implement modules for recruitment, performance, development',
        'Regularly update talent data',
        'Use analytics for decision making',
        'Continuously improve system based on feedback'
      ],
      mistakes: [
        'Complex or user-unfriendly systems',
        'Lack of training',
        'Ignoring user feedback',
        'Poor data quality'
      ],
      result: 'Better talent decisions, improved employee experience, higher retention',
      measurement: [
        'System usage rates',
        'Talent metrics (time to hire, turnover)',
        'User satisfaction',
        'Business impact'
      ]
    }
  },
  {
    id: 'leadership_culture_transformation',
    name: 'Leadership Culture Transformation',
    description: 'Long-term change of leadership behaviors and culture',
    suitableFor: ['intrinsic_motivation', 'achievement', 'recognition'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '12 months',
    power: 9,
    recipe: {
      goal: 'Develop leadership culture aligned with organizational values',
      preparation: [
        'Assess current leadership culture',
        'Define desired leadership behaviors',
        'Engage leaders in development programs',
        'Set up coaching and feedback mechanisms'
      ],
      algorithm: [
        'Conduct leadership workshops and coaching',
        'Implement 360-degree feedback',
        'Recognize and reward desired behaviors',
        'Monitor culture change progress'
      ],
      mistakes: [
        'Lack of leadership buy-in',
        'Inconsistent messages',
        'Ignoring feedback',
        'Short-term focus'
      ],
      result: 'Stronger leadership, improved employee engagement, better business results',
      measurement: [
        'Leadership effectiveness surveys',
        'Employee engagement scores',
        'Business performance',
        'Retention of key talent'
      ]
    }
  },
  {
    id: 'organizational_learning',
    name: 'Organizational Learning',
    description: 'Building systems and culture for continuous learning and knowledge sharing',
    suitableFor: ['competence', 'intrinsic_motivation', 'autonomy'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '6 months',
    power: 8,
    recipe: {
      goal: 'Create environment that supports continuous learning and innovation',
      preparation: [
        'Develop learning platforms and resources',
        'Encourage knowledge sharing',
        'Train managers to support learning',
        'Align learning with business goals'
      ],
      algorithm: [
        'Promote learning initiatives and communities',
        'Incorporate learning in performance management',
        'Recognize learning achievements',
        'Evaluate learning impact regularly'
      ],
      mistakes: [
        'Lack of leadership support',
        'Poor resource allocation',
        'Ignoring employee needs',
        'No measurement of impact'
      ],
      result: 'Improved skills, innovation, and adaptability',
      measurement: [
        'Learning participation rates',
        'Skill assessments',
        'Innovation metrics',
        'Business outcomes'
      ]
    }
   },
  {
    id: 'succession_planning',
    name: 'Succession Planning',
    description: 'Identifying and preparing future leaders for key roles',
    suitableFor: ['achievement', 'competence', 'recognition'],
    effect: 'longterm',
    frequency: 'Annual',
    implementation: '6 months',
    power: 9,
    recipe: {
      goal: 'Ensure leadership continuity and talent readiness',
      preparation: [
        'Identify critical roles',
        'Assess potential successors',
        'Develop individual development plans',
        'Engage leadership in planning'
      ],
      algorithm: [
        'Annual: review and update succession plans',
        'Provide development opportunities',
        'Monitor progress and readiness',
        'Adjust plans as needed'
      ],
      mistakes: [
        'Ignoring employee aspirations',
        'Lack of transparency',
        'No follow-up on development',
        'Overlooking diversity'
      ],
      result: 'Reduced risk of leadership gaps, motivated talent pool',
      measurement: [
        'Readiness levels',
        'Promotion success rates',
        'Retention of successors',
        'Leadership feedback'
      ]
    }
  },
  {
    id: 'long_term_health_and_safety',
    name: 'Long-Term Health and Safety',
    description: 'Sustained programs to ensure workplace health and safety',
    suitableFor: ['avoidance', 'belonging', 'intrinsic_motivation'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '3 months',
    power: 8,
    recipe: {
      goal: 'Maintain safe and healthy work environment over time',
      preparation: [
        'Assess workplace hazards',
        'Develop health and safety policies',
        'Train employees and managers',
        'Set up monitoring and reporting systems'
      ],
      algorithm: [
        'Regular safety audits and inspections',
        'Ongoing training and awareness',
        'Incident reporting and investigation',
        'Continuous improvement of safety measures'
      ],
      mistakes: [
        'Complacency',
        'Ignoring employee concerns',
        'Poor communication',
        'Lack of accountability'
      ],
      result: 'Reduced accidents, improved well-being, compliance with regulations',
      measurement: [
        'Incident rates',
        'Safety audit results',
        'Employee safety perception surveys',
        'Regulatory compliance'
      ]
    }
  },
  {
    id: 'achievement_portfolio',
    name: 'Achievement Portfolio',
    description: 'Systematic documentation and celebration of individual and team accomplishments',
    suitableFor: ['achievement', 'recognition', 'competence'],
    effect: 'longterm',
    frequency: 'Quarterly',
    implementation: '2 months',
    power: 8,
    recipe: {
      goal: 'Create comprehensive system for tracking, documenting, and celebrating achievements',
      preparation: [
        'Design portfolio structure and templates',
        'Create digital platform for documentation',
        'Train employees and managers on portfolio development',
        'Establish review and recognition cycles'
      ],
      algorithm: [
        'Monthly: employees update their achievement portfolio',
        'Quarterly: manager-employee portfolio review sessions',
        'Semi-annually: team achievement showcases',
        'Annually: organizational achievement celebration and awards'
      ],
      mistakes: [
        'Making portfolio maintenance feel like additional bureaucracy',
        'Focusing only on major achievements, ignoring daily wins',
        'Not connecting achievements to career development',
        'Lack of organizational recognition and celebration'
      ],
      result: 'Increased motivation through visible progress, better career conversations, enhanced self-confidence',
      measurement: [
        'Portfolio completion and update rates',
        'Quality and diversity of documented achievements',
        'Employee satisfaction with recognition received',
        'Career advancement correlation with portfolio activity'
      ]
    }
  },
  {
    id: 'mentoring_and_coaching',
    name: 'Mentoring and Coaching',
    description: 'Comprehensive long-term mentoring and coaching ecosystem for development',
    suitableFor: ['competence', 'belonging', 'achievement'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '3-6 months',
    power: 9,
    recipe: {
      goal: 'Build sustainable culture of continuous development through mentoring and coaching',
      preparation: [
        'Develop mentoring framework and guidelines',
        'Train internal coaches and mentors',
        'Create matching systems for mentoring relationships',
        'Establish coaching quality standards and certification'
      ],
      algorithm: [
        'Ongoing: formal mentoring relationships with structured goals',
        'Monthly: group coaching sessions for skill development',
        'Quarterly: mentor-mentee relationship reviews and adjustments',
        'Annually: expansion of mentor pool and coaching capabilities'
      ],
      mistakes: [
        'Poor matching between mentors and mentees',
        'Lack of structure and clear expectations',
        'Insufficient training for mentors and coaches',
        'Not measuring impact and relationship quality'
      ],
      result: 'Accelerated professional development, stronger internal networks, improved retention',
      measurement: [
        'Number of active mentoring relationships',
        'Mentee development goal achievement rates',
        'Internal promotion rates among program participants',
        'Long-term career progression tracking'
      ]
    }
  },
  {
    id: 'company_ambassadorship',
    name: 'Company Ambassadorship',
    description: 'Developing employees as authentic representatives and advocates for the organization',
    suitableFor: ['recognition', 'belonging', 'achievement'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '3 months',
    power: 7,
    recipe: {
      goal: 'Cultivate passionate employee advocates who represent company values externally',
      preparation: [
        'Identify potential ambassadors based on engagement and expertise',
        'Develop ambassador training program on company story and values',
        'Create platforms and opportunities for external representation',
        'Establish recognition and reward system for ambassador activities'
      ],
      algorithm: [
        'Ongoing: ambassadors represent company at industry events and conferences',
        'Monthly: ambassador skill development and story training sessions',
        'Quarterly: ambassador showcase and experience sharing',
        'Annually: ambassador recognition and program expansion'
      ],
      mistakes: [
        'Selecting ambassadors based only on seniority rather than passion',
        'Over-scripting messages instead of encouraging authentic voice',
        'Not providing adequate training and support',
        'Failing to recognize and reward ambassador contributions'
      ],
      result: 'Enhanced company reputation, increased employee pride, authentic external brand representation',
      measurement: [
        'Number and quality of external representation activities',
        'Positive external feedback and media mentions',
        'Ambassador satisfaction and continued participation',
        'Impact on company reputation and recruitment'
      ]
    }
  },
  {
    id: 'internal_blog_articles',
    name: 'Internal Blog/Articles',
    description: 'Platform for employees to share knowledge, insights, and experiences through writing',
    suitableFor: ['recognition', 'competence', 'autonomy'],
    effect: 'longterm',
    frequency: 'Weekly',
    implementation: '1 month',
    power: 6,
    recipe: {
      goal: 'Create knowledge sharing culture through employee-generated content and thought leadership',
      preparation: [
        'Set up internal blog platform or content management system',
        'Develop content guidelines and editorial process',
        'Train employees in effective writing and content creation',
        'Create recognition system for quality content contributors'
      ],
      algorithm: [
        'Weekly: new articles published by employee authors',
        'Monthly: editorial review and feature highlighting of best content',
        'Quarterly: content creator recognition and skill development workshops',
        'Annually: internal content awards and external publication opportunities'
      ],
      mistakes: [
        'Over-editing or controlling content to the point of losing authentic voice',
        'Not providing writing support for less confident writers',
        'Focusing only on work-related topics, ignoring personal insights',
        'Failing to promote and celebrate quality content'
      ],
      result: 'Enhanced knowledge sharing, improved communication skills, increased recognition for expertise',
      measurement: [
        'Number of articles published and authors contributing',
        'Content engagement rates (views, comments, shares)',
        'Quality of knowledge transfer and application',
        'Development of employee thought leadership and expertise'
      ]
    }
  },
  {
    id: 'strategic_project_participation',
    name: 'Strategic Project Participation',
    description: 'Involving employees in high-impact strategic projects and decision-making processes',
    suitableFor: ['achievement', 'autonomy', 'competence'],
    effect: 'longterm',
    frequency: 'Ongoing',
    implementation: '2 months',
    power: 9,
    recipe: {
      goal: 'Engage employees in meaningful strategic work while developing leadership capabilities',
      preparation: [
        'Identify strategic projects suitable for employee participation',
        'Create transparent selection process for project participants',
        'Develop project leadership and management training',
        'Establish clear project governance and decision-making authority'
      ],
      algorithm: [
        'Ongoing: strategic projects led or co-led by selected employees',
        'Monthly: project progress reviews and strategic alignment checks',
        'Quarterly: project leadership skill development and coaching',
        'Annually: strategic project impact assessment and participant recognition'
      ],
      mistakes: [
        'Selecting participants based on availability rather than capability and interest',
        'Not providing adequate authority and resources for project success',
        'Micromanaging instead of empowering project leaders',
        'Failing to connect project outcomes to business results and recognition'
      ],
      result: 'Increased employee engagement, developed leadership pipeline, improved strategic execution',
      measurement: [
        'Strategic project success rates and business impact',
        'Participant leadership skill development progress',
        'Employee satisfaction with strategic involvement opportunities',
        'Long-term career advancement of strategic project participants'
      ]
    }
  }
];