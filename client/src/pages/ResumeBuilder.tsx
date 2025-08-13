import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResumeForm from "@/components/ResumeForm";
import ResumePreview from "@/components/ResumePreview";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import type { ResumeData } from "@/types";

export default function ResumeBuilder() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      summary: "",
    },
    experience: [
      {
        title: "",
        company: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ],
    education: [
      {
        degree: "",
        field: "",
        school: "",
        graduationYear: "",
        gpa: "",
      },
    ],
    skills: [],
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to be logged in to access the resume builder. Logging in...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  // Load existing resume
  const { data: existingResume } = useQuery({
    queryKey: ["/api/resume"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Load resume data when fetched
  useEffect(() => {
    if (existingResume?.resumeJson) {
      setResumeData(existingResume.resumeJson);
    }
  }, [existingResume]);

  // Save resume mutation
  const saveResumeMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/resume", {
        resumeJson: resumeData,
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Resume saved successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/resume"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSaveResume = () => {
    saveResumeMutation.mutate();
  };

  const handleDownloadPDF = () => {
    // Future PDF generation implementation
    toast({
      title: "Coming Soon",
      description: "PDF download feature will be available soon!",
    });
  };

  const handleUpdateResume = (data: ResumeData) => {
    setResumeData(data);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="resume-builder-title">
            Resume Builder
          </h1>
          <p className="text-xl text-gray-600">
            Create a professional resume that stands out to employers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <ResumeForm
            resumeData={resumeData}
            onUpdateResume={handleUpdateResume}
            onSave={handleSaveResume}
            onDownloadPDF={handleDownloadPDF}
            isSaving={saveResumeMutation.isPending}
          />

          {/* Live Preview */}
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
