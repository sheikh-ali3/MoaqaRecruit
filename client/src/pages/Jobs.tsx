import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JobCard from "@/components/JobCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { Job } from "@shared/schema";
import type { JobFilters } from "@/types";

export default function Jobs() {
  const [filters, setFilters] = useState<JobFilters>({
    page: 1,
    limit: 10,
  });
  const [searchQuery, setSearchQuery] = useState("");

  const { data: jobsData, isLoading, error } = useQuery({
    queryKey: ["/api/jobs", filters],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (filters.location) queryParams.append("location", filters.location);
      if (filters.experienceLevel) queryParams.append("experienceLevel", filters.experienceLevel);
      if (filters.search) queryParams.append("search", filters.search);
      if (filters.page) queryParams.append("page", filters.page.toString());
      if (filters.limit) queryParams.append("limit", filters.limit.toString());

      const response = await fetch(`/api/jobs?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }
      return response.json() as Promise<{ jobs: Job[]; total: number }>;
    },
  });

  const handleSearch = () => {
    setFilters((prev) => ({
      ...prev,
      search: searchQuery,
      page: 1,
    }));
  };

  const handleFilterChange = (key: keyof JobFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const totalPages = jobsData ? Math.ceil(jobsData.total / (filters.limit || 10)) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="jobs-title">
            Find Your Dream Job
          </h1>
          <p className="text-xl text-gray-600">
            Discover opportunities from top companies worldwide
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8" data-testid="jobs-filters">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <Label htmlFor="search">Search Jobs</Label>
              <Input
                id="search"
                type="text"
                placeholder="Job title, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                data-testid="search-input"
              />
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Select value={filters.location || ""} onValueChange={(value) => handleFilterChange("location", value)}>
                <SelectTrigger data-testid="location-filter">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Locations</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="san francisco">San Francisco, CA</SelectItem>
                  <SelectItem value="new york">New York, NY</SelectItem>
                  <SelectItem value="london">London, UK</SelectItem>
                  <SelectItem value="austin">Austin, TX</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="experience">Experience Level</Label>
              <Select value={filters.experienceLevel || ""} onValueChange={(value) => handleFilterChange("experienceLevel", value)}>
                <SelectTrigger data-testid="experience-filter">
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Levels</SelectItem>
                  <SelectItem value="entry">Entry Level</SelectItem>
                  <SelectItem value="mid">Mid Level</SelectItem>
                  <SelectItem value="senior">Senior Level</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleSearch}
                className="w-full bg-primary hover:bg-primary/90 text-white"
                data-testid="search-button"
              >
                Search Jobs
              </Button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        {jobsData && (
          <div className="mb-6" data-testid="results-summary">
            <p className="text-gray-600">
              Showing {jobsData.jobs.length} of {jobsData.total} jobs
              {filters.search && ` for "${filters.search}"`}
            </p>
          </div>
        )}

        {/* Job Listings */}
        {isLoading ? (
          <div className="space-y-6">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2 w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4 w-1/3"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12" data-testid="jobs-error">
            <div className="text-red-500 text-xl mb-4">
              <i className="fas fa-exclamation-triangle" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Jobs</h3>
            <p className="text-gray-600">Please try again later or contact support if the problem persists.</p>
          </div>
        ) : !jobsData?.jobs.length ? (
          <div className="text-center py-12" data-testid="no-jobs">
            <div className="text-gray-400 text-6xl mb-4">
              <i className="fas fa-search" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Jobs Found</h3>
            <p className="text-gray-600 mb-4">
              {filters.search || filters.location || filters.experienceLevel
                ? "Try adjusting your search criteria to find more opportunities."
                : "No jobs are currently available. Please check back later."}
            </p>
            {(filters.search || filters.location || filters.experienceLevel) && (
              <Button
                onClick={() => {
                  setFilters({ page: 1, limit: 10 });
                  setSearchQuery("");
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-6" data-testid="jobs-list">
            {jobsData.jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {jobsData && totalPages > 1 && (
          <div className="flex justify-center mt-12" data-testid="pagination">
            <nav className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange((filters.page || 1) - 1)}
                disabled={filters.page === 1}
                data-testid="previous-page"
              >
                <i className="fas fa-chevron-left" />
              </Button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + Math.max(1, (filters.page || 1) - 2);
                if (page > totalPages) return null;
                
                return (
                  <Button
                    key={page}
                    variant={page === filters.page ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(page)}
                    className={page === filters.page ? "bg-primary text-white" : ""}
                    data-testid={`page-${page}`}
                  >
                    {page}
                  </Button>
                );
              })}

              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange((filters.page || 1) + 1)}
                disabled={filters.page === totalPages}
                data-testid="next-page"
              >
                <i className="fas fa-chevron-right" />
              </Button>
            </nav>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
