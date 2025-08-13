import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { ResumeData } from "@/types";

interface ResumeFormProps {
  resumeData: ResumeData;
  onUpdateResume: (data: ResumeData) => void;
  onSave: () => void;
  onDownloadPDF: () => void;
  isSaving?: boolean;
}

export default function ResumeForm({
  resumeData,
  onUpdateResume,
  onSave,
  onDownloadPDF,
  isSaving = false,
}: ResumeFormProps) {
  const updatePersonalInfo = (field: string, value: string) => {
    onUpdateResume({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [field]: value,
      },
    });
  };

  const updateExperience = (index: number, field: string, value: string) => {
    const newExperience = [...resumeData.experience];
    newExperience[index] = {
      ...newExperience[index],
      [field]: value,
    };
    onUpdateResume({
      ...resumeData,
      experience: newExperience,
    });
  };

  const addExperience = () => {
    onUpdateResume({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        {
          title: "",
          company: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    });
  };

  const removeExperience = (index: number) => {
    const newExperience = resumeData.experience.filter((_, i) => i !== index);
    onUpdateResume({
      ...resumeData,
      experience: newExperience,
    });
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const newEducation = [...resumeData.education];
    newEducation[index] = {
      ...newEducation[index],
      [field]: value,
    };
    onUpdateResume({
      ...resumeData,
      education: newEducation,
    });
  };

  const updateSkills = (value: string) => {
    const skillsArray = value.split(",").map((skill) => skill.trim()).filter(Boolean);
    onUpdateResume({
      ...resumeData,
      skills: skillsArray,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200" data-testid="resume-form">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave();
        }}
      >
        {/* Personal Information */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                type="text"
                value={resumeData.personalInfo.firstName}
                onChange={(e) => updatePersonalInfo("firstName", e.target.value)}
                placeholder="John"
                data-testid="input-firstName"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                type="text"
                value={resumeData.personalInfo.lastName}
                onChange={(e) => updatePersonalInfo("lastName", e.target.value)}
                placeholder="Doe"
                data-testid="input-lastName"
              />
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={resumeData.personalInfo.email}
              onChange={(e) => updatePersonalInfo("email", e.target.value)}
              placeholder="john.doe@example.com"
              data-testid="input-email"
            />
          </div>
          <div className="mt-4">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={resumeData.personalInfo.phone}
              onChange={(e) => updatePersonalInfo("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
              data-testid="input-phone"
            />
          </div>
          <div className="mt-4">
            <Label htmlFor="summary">Professional Summary</Label>
            <Textarea
              id="summary"
              rows={3}
              value={resumeData.personalInfo.summary}
              onChange={(e) => updatePersonalInfo("summary", e.target.value)}
              placeholder="Brief summary of your professional background..."
              data-testid="input-summary"
            />
          </div>
        </div>

        {/* Experience */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addExperience}
              data-testid="add-experience"
            >
              <i className="fas fa-plus mr-2" />
              Add Experience
            </Button>
          </div>
          {resumeData.experience.map((exp, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 mb-4"
              data-testid={`experience-${index}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-medium text-gray-900">Experience #{index + 1}</h4>
                {resumeData.experience.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(index)}
                    data-testid={`remove-experience-${index}`}
                  >
                    <i className="fas fa-trash" />
                  </Button>
                )}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`job-title-${index}`}>Job Title</Label>
                  <Input
                    id={`job-title-${index}`}
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateExperience(index, "title", e.target.value)}
                    placeholder="Senior Frontend Developer"
                    data-testid={`input-job-title-${index}`}
                  />
                </div>
                <div>
                  <Label htmlFor={`company-${index}`}>Company</Label>
                  <Input
                    id={`company-${index}`}
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, "company", e.target.value)}
                    placeholder="TechCorp Inc."
                    data-testid={`input-company-${index}`}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor={`start-date-${index}`}>Start Date</Label>
                  <Input
                    id={`start-date-${index}`}
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(index, "startDate", e.target.value)}
                    data-testid={`input-start-date-${index}`}
                  />
                </div>
                <div>
                  <Label htmlFor={`end-date-${index}`}>End Date</Label>
                  <Input
                    id={`end-date-${index}`}
                    type="month"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(index, "endDate", e.target.value)}
                    data-testid={`input-end-date-${index}`}
                  />
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor={`description-${index}`}>Description</Label>
                <Textarea
                  id={`description-${index}`}
                  rows={3}
                  value={exp.description}
                  onChange={(e) => updateExperience(index, "description", e.target.value)}
                  placeholder="Describe your responsibilities and achievements..."
                  data-testid={`input-description-${index}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`degree-${index}`}>Degree</Label>
                  <Input
                    id={`degree-${index}`}
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, "degree", e.target.value)}
                    placeholder="Bachelor of Science"
                    data-testid={`input-degree-${index}`}
                  />
                </div>
                <div>
                  <Label htmlFor={`field-${index}`}>Field of Study</Label>
                  <Input
                    id={`field-${index}`}
                    type="text"
                    value={edu.field}
                    onChange={(e) => updateEducation(index, "field", e.target.value)}
                    placeholder="Computer Science"
                    data-testid={`input-field-${index}`}
                  />
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor={`school-${index}`}>School/University</Label>
                <Input
                  id={`school-${index}`}
                  type="text"
                  value={edu.school}
                  onChange={(e) => updateEducation(index, "school", e.target.value)}
                  placeholder="University of Technology"
                  data-testid={`input-school-${index}`}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor={`graduation-year-${index}`}>Graduation Year</Label>
                  <Input
                    id={`graduation-year-${index}`}
                    type="text"
                    value={edu.graduationYear}
                    onChange={(e) => updateEducation(index, "graduationYear", e.target.value)}
                    placeholder="2020"
                    data-testid={`input-graduation-year-${index}`}
                  />
                </div>
                <div>
                  <Label htmlFor={`gpa-${index}`}>GPA (Optional)</Label>
                  <Input
                    id={`gpa-${index}`}
                    type="text"
                    value={edu.gpa || ""}
                    onChange={(e) => updateEducation(index, "gpa", e.target.value)}
                    placeholder="3.8"
                    data-testid={`input-gpa-${index}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
          <div>
            <Label htmlFor="skills">Technical Skills</Label>
            <Input
              id="skills"
              type="text"
              value={resumeData.skills.join(", ")}
              onChange={(e) => updateSkills(e.target.value)}
              placeholder="React, JavaScript, Python, Node.js (separate with commas)"
              data-testid="input-skills"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-2"
            data-testid="save-resume"
          >
            {isSaving ? "Saving..." : "Save Resume"}
          </Button>
          <Button
            type="button"
            onClick={onDownloadPDF}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2"
            data-testid="download-pdf"
          >
            Download PDF
          </Button>
        </div>
      </form>
    </div>
  );
}
