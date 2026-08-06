import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_CHECKOUT_URL, DEFAULT_OFFER_DEADLINE } from './config';
import { QuizAnswers } from './types';
import { QUIZ_QUESTIONS } from './data/quizData';
import { HeaderBanner } from './components/HeaderBanner';
import { QuizStep1Landing } from './components/QuizStep1Landing';
import { QuizQuestion } from './components/QuizQuestion';
import { AwarenessModal } from './components/AwarenessModal';
import { ProcessingScreen } from './components/ProcessingScreen';
import { QuizResult } from './components/QuizResult';
import { OfferSection } from './components/OfferSection';
import { PushNotificationSystem } from './components/PushNotificationSystem';
import { EmailRemarketingDrawer } from './components/EmailRemarketingDrawer';
import { AdminToolbar } from './components/AdminToolbar';
import {
  getStoredAnswers,
  saveStoredAnswers,
  getStoredStep,
  saveStoredStep,
  captureAndStoreUtms,
  clearStoredProgress,
} from './utils/storage';
import { analytics } from './utils/analytics';

export default function App() {
  const [checkoutUrl, setCheckoutUrl] = useState<string>(DEFAULT_CHECKOUT_URL);
  const [offerDeadline, setOfferDeadline] = useState<string>(DEFAULT_OFFER_DEADLINE);

  // State management
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswers>({ salesChannels: [] });
  const [showAwareness, setShowAwareness] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isEmailDrawerOpen, setIsEmailDrawerOpen] = useState<boolean>(false);

  const offerRef = useRef<HTMLDivElement>(null);

  // Initialization
  useEffect(() => {
    captureAndStoreUtms();
    const storedAns = getStoredAnswers();
    const storedSt = getStoredStep();
    if (storedAns) setAnswers(storedAns);
    if (storedSt && storedSt > 0 && storedSt <= 6) setStep(storedSt);

    analytics.track('quiz_view', { initialStep: storedSt || 0 });
  }, []);

  // Save changes
  const updateAnswers = (key: string, val: any) => {
    const updated = { ...answers, [key]: val };
    setAnswers(updated);
    saveStoredAnswers(updated);
  };

  const changeStep = (newStep: number) => {
    setStep(newStep);
    saveStoredStep(newStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handlers for quiz progression
  const handleStartQuiz = () => {
    changeStep(1);
  };

  const handleAnswerSelect = (key: string, val: any) => {
    updateAnswers(key, val);

    // Auto advance for single-select questions
    if (step === 1) {
      changeStep(2);
    } else if (step === 2) {
      // Show Awareness modal right after Q2
      setShowAwareness(true);
    } else if (step === 3) {
      changeStep(4);
    } else if (step === 4) {
      changeStep(5);
    }
  };

  const handleAwarenessContinue = () => {
    setShowAwareness(false);
    changeStep(3);
  };

  const handleCompleteQuiz = () => {
    setIsProcessing(true);
  };

  const handleProcessingComplete = () => {
    setIsProcessing(false);
    analytics.track('quiz_complete', { answers });
    changeStep(6); // Step 6 is Result + Offer
  };

  const handleBackStep = () => {
    if (step === 1) {
      changeStep(0);
    } else if (step === 2) {
      changeStep(1);
    } else if (step === 3) {
      changeStep(2);
    } else if (step === 4) {
      changeStep(3);
    } else if (step === 5) {
      changeStep(4);
    } else if (step === 6) {
      changeStep(5);
    }
  };

  const handleScrollToOffer = () => {
    if (offerRef.current) {
      offerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetQuiz = () => {
    clearStoredProgress();
    setAnswers({ salesChannels: [] });
    changeStep(0);
  };

  const currentQuestionData = QUIZ_QUESTIONS.find((q) => q.id === step);

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-[#2B160F] flex flex-col font-sans pb-16 selection:bg-[#F05A28] selection:text-white">
      {/* Sticky Countdown & Urgency Header - Only shown on final offer page */}
      {step === 6 && <HeaderBanner deadlineStr={offerDeadline} />}

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-start w-full">
        {/* Step 0: Landing */}
        {step === 0 && <QuizStep1Landing onStartQuiz={handleStartQuiz} />}

        {/* Question Steps 1 to 5 */}
        {step >= 1 && step <= 5 && !showAwareness && !isProcessing && currentQuestionData && (
          <QuizQuestion
            question={currentQuestionData}
            answers={answers}
            totalQuestions={5}
            onAnswerSelect={handleAnswerSelect}
            onBack={handleBackStep}
            onCompleteQuiz={handleCompleteQuiz}
          />
        )}

        {/* Consciousness Pause Step after Q2 */}
        {showAwareness && <AwarenessModal onContinue={handleAwarenessContinue} />}

        {/* 2.5s Animated Processing Screen */}
        {isProcessing && <ProcessingScreen onComplete={handleProcessingComplete} />}

        {/* Step 6: Quiz Result & Offer Section */}
        {step === 6 && (
          <div className="w-full space-y-8 animate-fade-in">
            <QuizResult answers={answers} onScrollToOffer={handleScrollToOffer} />
            <div ref={offerRef}>
              <OfferSection checkoutUrl={checkoutUrl} />
            </div>
          </div>
        )}
      </main>

      {/* Cart Recovery Web Push System */}
      <PushNotificationSystem
        checkoutUrl={checkoutUrl}
        hasStartedQuiz={step > 0}
        hasCompletedQuiz={step === 6}
      />

      {/* Email Remarketing Automation Hub Drawer */}
      <EmailRemarketingDrawer
        isOpen={isEmailDrawerOpen}
        onClose={() => setIsEmailDrawerOpen(false)}
        checkoutUrl={checkoutUrl}
      />

      {/* Marketer & Developer Admin Control Bar */}
      <AdminToolbar
        checkoutUrl={checkoutUrl}
        onUpdateCheckoutUrl={setCheckoutUrl}
        offerDeadline={offerDeadline}
        onUpdateOfferDeadline={setOfferDeadline}
        onOpenEmailDrawer={() => setIsEmailDrawerOpen(true)}
        onResetQuiz={handleResetQuiz}
        currentStep={step}
      />
    </div>
  );
}
