import type { PricingPlan } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  plan: PricingPlan;
  isYearly: boolean;
}

export default function PricingCard({ plan, isYearly }: PricingCardProps) {
  const isCustom = plan.name === "Custom";
  const isPopular = plan.popular === "true";
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  const handleSelectPlan = () => {
    if (isCustom) {
      // Navigate to contact
      window.location.href = "/contact";
    } else {
      // Handle plan selection
      console.log("Selected plan:", plan.name);
    }
  };

  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-lg border p-8 relative",
        isPopular ? "border-2 border-primary shadow-xl" : "border-gray-200"
      )}
      data-testid={`pricing-card-${plan.name.toLowerCase()}`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2" data-testid={`plan-name-${plan.name.toLowerCase()}`}>
          {plan.name}
        </h3>
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {isCustom ? (
            <span>Custom</span>
          ) : (
            <>
              $<span data-testid={`plan-price-${plan.name.toLowerCase()}`}>{price}</span>
              <span className="text-lg font-normal text-gray-600">/month</span>
            </>
          )}
        </div>
        <p className="text-gray-600">
          {plan.name === "Basic" && "Perfect for small businesses"}
          {plan.name === "Pro" && "For growing companies"}
          {plan.name === "Custom" && "For enterprise organizations"}
        </p>
      </div>

      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center">
            {feature.startsWith("Everything in") ? (
              <>
                <i className="fas fa-check text-emerald-500 mr-3" />
                <span data-testid={`feature-${plan.name.toLowerCase()}-${index}`}>{feature}</span>
              </>
            ) : (
              <>
                <i className="fas fa-check text-emerald-500 mr-3" />
                <span data-testid={`feature-${plan.name.toLowerCase()}-${index}`}>{feature}</span>
              </>
            )}
          </li>
        ))}
      </ul>

      <Button
        onClick={handleSelectPlan}
        className={cn(
          "w-full py-3 font-medium transition-colors duration-300",
          isPopular
            ? "bg-primary hover:bg-primary/90 text-white"
            : "bg-gray-100 hover:bg-gray-200 text-gray-900"
        )}
        data-testid={`select-plan-${plan.name.toLowerCase()}`}
      >
        {isCustom ? "Contact Sales" : plan.name === "Pro" ? "Start Free Trial" : "Get Started"}
      </Button>
    </div>
  );
}
