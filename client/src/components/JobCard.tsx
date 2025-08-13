import type { Job } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const { isAuthenticated } = useAuth();

  const handleApply = () => {
    if (!isAuthenticated) {
      window.location.href = "/api/login";
    } else {
      // Handle job application logic here
      console.log("Apply to job:", job.id);
    }
  };

  const getCompatibilityColor = (score?: number | null) => {
    if (!score) return "bg-gray-100 text-gray-800";
    if (score >= 90) return "bg-emerald-100 text-emerald-800";
    if (score >= 80) return "bg-blue-100 text-blue-800";
    return "bg-purple-100 text-purple-800";
  };

  return (
    <div
      className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
      data-testid={`job-card-${job.id}`}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <h3 className="text-xl font-semibold text-gray-900 mr-4" data-testid={`job-title-${job.id}`}>
              {job.title}
            </h3>
            {job.compatibilityScore && (
              <span
                className={`px-2 py-1 rounded-full text-sm font-medium ${getCompatibilityColor(job.compatibilityScore)}`}
                data-testid={`job-compatibility-${job.id}`}
              >
                {job.compatibilityScore}% Match
              </span>
            )}
          </div>
          <p className="text-gray-600 mb-2" data-testid={`job-company-${job.id}`}>
            {job.company}
          </p>
          <div className="flex flex-wrap items-center text-sm text-gray-500 space-x-4">
            <span className="flex items-center">
              <i className="fas fa-map-marker-alt mr-1" />
              <span data-testid={`job-location-${job.id}`}>{job.location}</span>
            </span>
            <span className="flex items-center">
              <i className="fas fa-briefcase mr-1" />
              <span data-testid={`job-experience-${job.id}`}>
                {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)} Level
              </span>
            </span>
            {job.postedDate && (
              <span className="flex items-center">
                <i className="fas fa-clock mr-1" />
                <span data-testid={`job-posted-${job.id}`}>
                  Posted {Math.floor((Date.now() - job.postedDate.getTime()) / (1000 * 60 * 60 * 24))} days ago
                </span>
              </span>
            )}
          </div>
          <p className="text-gray-700 mt-3 line-clamp-2" data-testid={`job-description-${job.id}`}>
            {job.description}
          </p>
          {job.salary && (
            <p className="text-lg font-semibold text-primary mt-2" data-testid={`job-salary-${job.id}`}>
              {job.salary}
            </p>
          )}
        </div>
        <div className="mt-4 md:mt-0 md:ml-6">
          <Button
            onClick={handleApply}
            className="bg-primary hover:bg-primary/90 text-white w-full md:w-auto"
            data-testid={`job-apply-${job.id}`}
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}
