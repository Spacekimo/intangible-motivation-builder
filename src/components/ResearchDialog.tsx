import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";

interface ResearchDialogProps {
  children: ReactNode;
}

export const ResearchDialog = ({ children }: ResearchDialogProps) => {
  const theories = [
    {
      name: "Self-Determination Theory (SDT)",
      description: "A theory of motivation that emphasizes the role of autonomy, competence, and relatedness in fostering intrinsic motivation.",
      authors: "Deci & Ryan",
      link: "https://en.wikipedia.org/wiki/Self-determination_theory"
    },
    {
      name: "Achievement Goal Theory (AGT)",
      description: "A framework for understanding how different types of achievement goals influence motivation, learning, and performance.",
      authors: "Dweck, Nicholls, Ames",
      link: "https://en.wikipedia.org/wiki/Achievement_goal_theory"
    },
    {
      name: "Expectancy Theory",
      description: "A motivational theory that suggests people are motivated by the expected outcomes of their actions.",
      authors: "Vroom",
      link: "https://en.wikipedia.org/wiki/Expectancy_theory"
    },
    {
      name: "Goal-Setting Theory",
      description: "A theory that emphasizes the importance of specific and challenging goals in enhancing motivation and performance.",
      authors: "Locke & Latham",
      link: "https://en.wikipedia.org/wiki/Goal_setting"
    },
    {
      name: "Equity Theory",
      description: "A theory of motivation that focuses on fairness and balance in social exchanges and work relationships.",
      authors: "Adams",
      link: "https://en.wikipedia.org/wiki/Equity_theory"
    },
    {
      name: "Two-Factor Theory (Herzberg's Motivation-Hygiene Theory)",
      description: "A theory that distinguishes between hygiene factors (which prevent dissatisfaction) and motivators (which create satisfaction).",
      authors: "Herzberg",
      link: "https://en.wikipedia.org/wiki/Two-factor_theory"
    },
    {
      name: "Job Characteristics Model",
      description: "A theory that identifies five core job dimensions that influence work motivation, satisfaction, and performance.",
      authors: "Hackman & Oldham",
      link: "https://en.wikipedia.org/wiki/Job_characteristic_theory"
    }
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Scientific Research & Theories</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 mt-4">
          <p className="text-muted-foreground">
            This application is built on well-established motivational theories and research from organizational psychology and behavioral science:
          </p>
          {theories.map((theory, index) => (
            <div key={index} className="border-l-4 border-primary pl-4 py-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{theory.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{theory.description}</p>
                  <p className="text-xs text-muted-foreground italic">Authors: {theory.authors}</p>
                </div>
                <a
                  href={theory.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-primary hover:underline shrink-0"
                >
                  Wiki <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
