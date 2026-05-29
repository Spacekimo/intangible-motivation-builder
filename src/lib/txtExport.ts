import { legoBlocks } from '@/data/legoBlocks';
import { motivationTypes } from '@/data/motivationTypes';

interface ExportData {
  employeeName: string;
  selectedMotivationTypes: string[];
  timeline: Record<string, string | null>;
}

export const exportRoadmap = (data: ExportData) => {
  const { employeeName, selectedMotivationTypes, timeline } = data;
  
  // Generate content
  let content = '';
  
  // Header
  content += '===============================================\n';
  content += '      MOTIVATION CONSTRUCTOR 3.0\n';
  content += '      Employee Motivation Roadmap\n';
  content += '===============================================\n\n';

  // Employee Information
  content += `Employee: ${employeeName}\n`;
  content += `Generated: ${new Date().toLocaleDateString()}\n\n`;

  // Selected Motivation Types
  if (selectedMotivationTypes.length > 0) {
    content += 'SELECTED MOTIVATION TYPES:\n';
    content += '-------------------------\n';
    selectedMotivationTypes.forEach(typeId => {
      const type = motivationTypes.find(t => t.id === typeId);
      if (type) {
        content += `• ${type.name} (${type.category})\n`;
        content += `  ${type.description}\n\n`;
      }
    });
  }

  // Timeline Overview
  content += '12-WEEK IMPLEMENTATION TIMELINE:\n';
  content += '================================\n\n';

  const weeks = [];
  for (let month = 1; month <= 3; month++) {
    for (let week = 1; week <= 4; week++) {
      const key = `m${month}w${week}`;
      const blockId = timeline[key];
      const block = blockId ? legoBlocks.find(b => b.id === blockId) : null;
      
      weeks.push({
        key,
        month,
        week,
        label: `Month ${month}, Week ${week}`,
        block
      });
    }
  }

  // Timeline by month
  [1, 2, 3].forEach(month => {
    content += `MONTH ${month}:\n`;
    content += '--------\n';
    
    const monthWeeks = weeks.filter(w => w.month === month);
    monthWeeks.forEach(weekData => {
      content += `Week ${weekData.week}: `;
      if (weekData.block) {
        content += `${weekData.block.name}\n`;
      } else {
        content += 'No activity planned\n';
      }
    });
    content += '\n';
  });

  // Detailed Implementation Guides
  const usedBlocks = weeks.filter(w => w.block).map(w => w.block!);
  const uniqueBlocks = usedBlocks.filter((block, index, self) => 
    index === self.findIndex(b => b.id === block.id)
  );

  if (uniqueBlocks.length > 0) {
    content += 'DETAILED IMPLEMENTATION GUIDES:\n';
    content += '===============================\n\n';

    uniqueBlocks.forEach((block, index) => {
      content += `${index + 1}. ${block.name.toUpperCase()}\n`;
      content += '='.repeat(block.name.length + 3) + '\n\n';

      content += `Description: ${block.description}\n`;
      content += `Effect: ${block.effect}\n`;
      content += `Frequency: ${block.frequency}\n`;
      content += `Implementation Time: ${block.implementation}\n`;
      content += `Power Rating: ${block.power}/10\n\n`;

      // Suitable for
      content += 'Suitable for motivation types:\n';
      block.suitableFor.forEach(typeId => {
        const type = motivationTypes.find(t => t.id === typeId);
        if (type) {
          content += `• ${type.name}\n`;
        }
      });
      content += '\n';

      // Recipe details
      content += 'IMPLEMENTATION RECIPE:\n';
      content += '---------------------\n\n';

      content += `GOAL:\n${block.recipe.goal}\n\n`;

      content += 'PREPARATION STEPS:\n';
      block.recipe.preparation.forEach((step, i) => {
        content += `${i + 1}. ${step}\n`;
      });
      content += '\n';

      content += 'IMPLEMENTATION ALGORITHM:\n';
      block.recipe.algorithm.forEach((step, i) => {
        content += `${i + 1}. ${step}\n`;
      });
      content += '\n';

      content += 'COMMON MISTAKES TO AVOID:\n';
      block.recipe.mistakes.forEach((mistake, i) => {
        content += `• ${mistake}\n`;
      });
      content += '\n';

      content += `EXPECTED RESULT:\n${block.recipe.result}\n\n`;

      content += 'SUCCESS MEASUREMENT:\n';
      block.recipe.measurement.forEach((metric, i) => {
        content += `• ${metric}\n`;
      });
      content += '\n';

      // Find which weeks use this block
      const blockWeeks = weeks.filter(w => w.block?.id === block.id);
      if (blockWeeks.length > 0) {
        content += 'SCHEDULED FOR:\n';
        blockWeeks.forEach(week => {
          content += `• ${week.label}\n`;
        });
      }
      
      content += '\n' + '='.repeat(50) + '\n\n';
    });
  }

  // Footer
  content += 'IMPLEMENTATION NOTES:\n';
  content += '====================\n\n';
  content += '• Review progress weekly and adjust timeline as needed\n';
  content += '• Maintain regular communication with the employee\n';
  content += '• Document what works well for future reference\n';
  content += '• Be flexible - motivation strategies may need refinement\n';
  content += '• Celebrate successes and learn from challenges\n\n';

  content += 'Generated by Motivation Constructor 3.0\n';
  content += `Export Date: ${new Date().toLocaleString()}\n`;

  // Create and download file
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  const fileName = `motivation-roadmap-${employeeName.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.txt`;
  
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};