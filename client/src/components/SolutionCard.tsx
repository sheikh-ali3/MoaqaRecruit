import { Button } from "@/components/ui/button";

interface Solution {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface SolutionCardProps {
  solution: Solution;
}

export default function SolutionCard({ solution }: SolutionCardProps) {
  const handleRequestDemo = () => {
    // Navigate to contact form or open demo modal
    window.location.href = "/contact";
  };

  return (
    <div
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200"
      data-testid={`solution-card-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="text-primary text-5xl mb-6">
        <i className={solution.icon} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid={`solution-title-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}>
        {solution.title}
      </h3>
      <p className="text-gray-600 mb-6" data-testid={`solution-description-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}>
        {solution.description}
      </p>
      <ul className="text-sm text-gray-600 mb-6 space-y-2">
        {solution.features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <i className="fas fa-check text-emerald-500 mr-2" />
            <span data-testid={`solution-feature-${solution.title.toLowerCase().replace(/\s+/g, '-')}-${index}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <Button
        onClick={handleRequestDemo}
        className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 font-medium"
        data-testid={`request-demo-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        Request Demo
      </Button>
    </div>
  );
}
