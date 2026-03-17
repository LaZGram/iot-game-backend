import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { PatternTemplateRepository } from '../repositories/pattern-template.repository';

async function seedTemplates() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const repository = app.get(PatternTemplateRepository);

  // Clear existing templates
  await repository.deleteAll();

  const templates = [
    {
      templateId: 'beginner',
      name: 'Beginner',
      mode: 'pattern',
      padIncrementPerLevel: 1,
      mistakeBehavior: 'continue',
      levelPatterns: [
        {
          level: 1,
          pattern: [0],
          description: 'Start simple: Pad 1 only',
        },
        {
          level: 2,
          pattern: [0, 0],
          description: 'Same pad twice',
        },
        {
          level: 3,
          pattern: [0, 1],
          description: 'Two different pads',
        },
        {
          level: 4,
          pattern: [1, 0, 1],
          description: 'Back and forth',
        },
        {
          level: 5,
          pattern: [0, 1, 2],
          description: 'Three pads in order',
        },
        {
          level: 6,
          pattern: [2, 1, 0],
          description: 'Reverse order',
        },
        {
          level: 7,
          pattern: [0, 2, 1, 0],
          description: 'Four step pattern',
        },
        {
          level: 8,
          pattern: [1, 1, 2, 2, 0],
          description: 'Pairs pattern',
        },
        {
          level: 9,
          pattern: [0, 1, 2, 1, 0, 1],
          description: 'Six step challenge',
        },
        {
          level: 10,
          pattern: [2, 0, 1, 0, 2, 1, 0],
          description: 'Final challenge: 7 steps',
        },
      ],
      patternSettings: {
        initialSequenceLength: 1,
        maxSequenceLength: 10,
        stepTimingMs: 400,
        showPatternDurationMs: 700,
        inputTimeoutMs: 4000,
      },
      gameSettings: {
        soundEnabled: true,
        vibrationEnabled: true,
        repeatCount: 1,
      },
      metadata: {
        version: '1.0.0',
        createdDate: '2025-12-18',
        description: 'Beginner Level-Based Pattern Training - Gentle Progression',
        author: 'Training System',
      },
    },
    {
      templateId: 'medium',
      name: 'Medium',
      mode: 'pattern',
      padIncrementPerLevel: 1,
      mistakeBehavior: 'continue',
      levelPatterns: [
        {
          level: 1,
          pattern: [0, 1],
          description: 'Two pads',
        },
        {
          level: 2,
          pattern: [1, 0, 2],
          description: 'Three pads',
        },
        {
          level: 3,
          pattern: [2, 1, 0, 1],
          description: 'Four step pattern',
        },
        {
          level: 4,
          pattern: [0, 2, 1, 2, 0],
          description: 'Five steps',
        },
        {
          level: 5,
          pattern: [1, 0, 2, 1, 0, 2],
          description: 'Final challenge',
        },
      ],
      patternSettings: {
        initialSequenceLength: 2,
        maxSequenceLength: 8,
        stepTimingMs: 350,
        showPatternDurationMs: 600,
        inputTimeoutMs: 3500,
      },
      gameSettings: {
        soundEnabled: true,
        vibrationEnabled: true,
        repeatCount: 2,
      },
      metadata: {
        version: '1.0.0',
        createdDate: '2025-12-18',
        description: 'Medium Level-Based Pattern Training',
        author: 'Training System',
      },
    },
    {
      templateId: 'advanced',
      name: 'Advanced',
      mode: 'pattern',
      padIncrementPerLevel: 1,
      mistakeBehavior: 'restart',
      levelPatterns: [
        {
          level: 1,
          pattern: [0, 1, 2],
          description: 'Quick start',
        },
        {
          level: 2,
          pattern: [2, 0, 1, 2],
          description: 'Speed it up',
        },
        {
          level: 3,
          pattern: [1, 2, 0, 2, 1],
          description: 'Complex pattern',
        },
        {
          level: 4,
          pattern: [0, 2, 1, 0, 2, 1],
          description: 'Six steps',
        },
        {
          level: 5,
          pattern: [2, 1, 0, 1, 2, 0, 1],
          description: 'Seven challenge',
        },
        {
          level: 6,
          pattern: [0, 1, 2, 1, 0, 2, 1, 0],
          description: 'Eight steps',
        },
        {
          level: 7,
          pattern: [1, 0, 2, 0, 1, 2, 1, 0, 2],
          description: 'Nine complexity',
        },
        {
          level: 8,
          pattern: [2, 1, 0, 2, 1, 0, 2, 1, 0, 2],
          description: 'Master level: 10 steps',
        },
      ],
      patternSettings: {
        initialSequenceLength: 3,
        maxSequenceLength: 12,
        stepTimingMs: 300,
        showPatternDurationMs: 500,
        inputTimeoutMs: 3000,
      },
      gameSettings: {
        soundEnabled: true,
        vibrationEnabled: true,
        repeatCount: 3,
      },
      metadata: {
        version: '1.0.0',
        createdDate: '2025-12-18',
        description: 'Advanced Level-Based Pattern Training - Expert Challenge',
        author: 'Training System',
      },
    },
  ];

  for (const template of templates) {
    await repository.create(template);
    console.log(`✓ Seeded template: ${template.name}`);
  }

  console.log('\n✓ All templates seeded successfully!');
  await app.close();
}

seedTemplates().catch((error) => {
  console.error('Error seeding templates:', error);
  process.exit(1);
});
