"use client";

import { useSellForm, SellFormProvider } from "@/store/SellFormContext";
import { AuthGuard } from "@/components/AuthGuard";
import StepPropertyType from "@/components/sell/StepPropertyType";
import StepBasicDetails from "@/components/sell/StepBasicDetails";
import StepSpecificDetails from "@/components/sell/StepSpecificDetails";
import StepLocation from "@/components/sell/StepLocation";
import StepPhotos from "@/components/sell/StepPhotos";
import StepReview from "@/components/sell/StepReview";
import { Check } from "lucide-react";

function SellFormContent() {
  const { currentStep, totalSteps } = useSellForm();

  const steps = [
    { title: "Type" },
    { title: "Details" },
    { title: "Particulars" },
    { title: "Location" },
    { title: "Photos" },
    { title: "Review" },
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepPropertyType />;
      case 2: return <StepBasicDetails />;
      case 3: return <StepSpecificDetails />;
      case 4: return <StepLocation />;
      case 5: return <StepPhotos />;
      case 6: return <StepReview />;
      default: return <StepPropertyType />;
    }
  };

  return (
    <div className="bg-background min-h-[calc(100vh-80px)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 z-0 rounded-full"></div>
            <div 
              className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-300 rounded-full"
              style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
            ></div>
            
            {steps.map((step, idx) => {
              const stepNumber = idx + 1;
              const isActive = currentStep === stepNumber;
              const isCompleted = currentStep > stepNumber;
              
              return (
                <div key={idx} className="relative z-10 flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-sm
                      ${isActive ? 'bg-primary text-white scale-110' : 
                        isCompleted ? 'bg-primary text-white' : 
                        'bg-white text-muted border-2 border-border'
                      }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : stepNumber}
                  </div>
                  <span className={`text-xs mt-2 font-semibold absolute -bottom-6 w-20 text-center transition-colors
                    ${isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted/50'}
                  `}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-border mt-8 min-h-[500px]">
          {renderStep()}
        </div>

      </div>
    </div>
  );
}

export default function SellPage() {
  return (
    <AuthGuard>
      <SellFormProvider>
        <SellFormContent />
      </SellFormProvider>
    </AuthGuard>
  );
}
