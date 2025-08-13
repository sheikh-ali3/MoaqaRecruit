import type { ResumeData } from "@/types";

interface ResumePreviewProps {
  resumeData: ResumeData;
}

export default function ResumePreview({ resumeData }: ResumePreviewProps) {
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const [year, month] = dateString.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200" data-testid="resume-preview">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h3>
      <div className="border border-gray-200 rounded-lg p-6 bg-gray-50 min-h-96">
        {/* Header */}
        <div className="mb-6" data-testid="resume-header">
          <h2 className="text-2xl font-bold text-gray-900" data-testid="preview-name">
            {resumeData.personalInfo.firstName || "John"} {resumeData.personalInfo.lastName || "Doe"}
          </h2>
          <div className="text-gray-600 text-sm mt-2">
            {resumeData.personalInfo.email && (
              <p data-testid="preview-email">{resumeData.personalInfo.email}</p>
            )}
            {resumeData.personalInfo.phone && (
              <p data-testid="preview-phone">{resumeData.personalInfo.phone}</p>
            )}
          </div>
        </div>

        {/* Professional Summary */}
        {resumeData.personalInfo.summary && (
          <div className="mb-6" data-testid="resume-summary">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Professional Summary
            </h3>
            <p className="text-gray-700 text-sm" data-testid="preview-summary">
              {resumeData.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {resumeData.experience.some((exp) => exp.title || exp.company) && (
          <div className="mb-6" data-testid="resume-experience">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Work Experience
            </h3>
            {resumeData.experience.map((exp, index) => {
              if (!exp.title && !exp.company) return null;
              return (
                <div key={index} className="mb-4" data-testid={`preview-experience-${index}`}>
                  <h4 className="font-semibold text-gray-900" data-testid={`preview-exp-title-${index}`}>
                    {exp.title || "Position Title"}
                  </h4>
                  <p className="text-gray-600 text-sm" data-testid={`preview-exp-company-${index}`}>
                    {exp.company || "Company Name"}
                    {(exp.startDate || exp.endDate) && " • "}
                    {exp.startDate && formatDate(exp.startDate)}
                    {exp.startDate && exp.endDate && " - "}
                    {exp.endDate && formatDate(exp.endDate)}
                  </p>
                  {exp.description && (
                    <p className="text-gray-700 text-sm mt-2" data-testid={`preview-exp-description-${index}`}>
                      {exp.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Education */}
        {resumeData.education.some((edu) => edu.degree || edu.school) && (
          <div className="mb-6" data-testid="resume-education">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Education
            </h3>
            {resumeData.education.map((edu, index) => {
              if (!edu.degree && !edu.school) return null;
              return (
                <div key={index} className="mb-2" data-testid={`preview-education-${index}`}>
                  <h4 className="font-semibold text-gray-900" data-testid={`preview-edu-degree-${index}`}>
                    {edu.degree || "Degree"} {edu.field && `in ${edu.field}`}
                  </h4>
                  <p className="text-gray-600 text-sm" data-testid={`preview-edu-school-${index}`}>
                    {edu.school || "University"} • {edu.graduationYear || "Year"}
                    {edu.gpa && ` • GPA: ${edu.gpa}`}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Skills */}
        {resumeData.skills.length > 0 && (
          <div data-testid="resume-skills">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {resumeData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-primary/10 text-primary px-2 py-1 rounded text-sm"
                  data-testid={`preview-skill-${index}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!resumeData.personalInfo.firstName &&
          !resumeData.personalInfo.summary &&
          resumeData.experience.length === 0 &&
          resumeData.education.length === 0 &&
          resumeData.skills.length === 0 && (
            <div className="text-center text-gray-500 py-12" data-testid="resume-empty-state">
              <i className="fas fa-file-alt text-4xl mb-4 text-gray-400" />
              <p>Start filling out the form to see your resume preview</p>
            </div>
          )}
      </div>
    </div>
  );
}
