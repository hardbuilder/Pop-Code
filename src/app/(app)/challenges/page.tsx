"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { challenges } from "@/lib/mock-data";
import { CheckCircle, Timer, XCircle, Award, Trophy, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

const TIME_LIMIT = 30;

export default function ChallengePage() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  const { toast } = useToast();

  const challenge = challenges[currentChallengeIndex];

  useEffect(() => {
    if (!hasStarted || isAnswered || isFinished) return;
    if (timeLeft === 0) {
      setIsAnswered(true);
      toast({
        title: "Time's up!",
        description: `The correct answer was: ${challenge.correctAnswer}`,
        variant: "destructive",
      });
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [hasStarted, isAnswered, timeLeft, toast, challenge.correctAnswer, isFinished]);
  
  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
    if (selectedAnswer === challenge.correctAnswer) {
      setScore(prev => prev + 1);
      toast({
        title: "Correct!",
        description: `You earned ${challenge.xp} XP!`,
        className: "bg-green-600 border-green-600 text-white",
      });
    } else {
      toast({
        title: "Incorrect",
        description: `The correct answer was: ${challenge.correctAnswer}`,
        variant: "destructive",
      });
    }
  };
  
  const handleNext = () => {
    if (currentChallengeIndex < challenges.length - 1) {
      setIsAnswered(false);
      setSelectedAnswer(null);
      setTimeLeft(TIME_LIMIT);
      setCurrentChallengeIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  }

  const handleRestart = () => {
    setCurrentChallengeIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(TIME_LIMIT);
    setScore(0);
    setIsFinished(false);
    setHasStarted(false);
  }

  const handleStart = () => {
    setHasStarted(true);
  }

  if(!hasStarted) {
    return (
        <div className="flex flex-col items-center">
        <Card className="w-full max-w-2xl text-center">
          <CardHeader>
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <Trophy className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl">Ready for a Challenge?</CardTitle>
            <CardDescription className="text-lg">Test your coding knowledge with these timed questions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <p className="text-muted-foreground">You'll have {TIME_LIMIT} seconds for each question. Good luck!</p>
            <Button onClick={handleStart} size="lg">
                <Play className="mr-2 h-5 w-5"/>
                Start Challenge
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if(isFinished) {
    return (
      <div className="flex flex-col items-center">
        <Card className="w-full max-w-2xl text-center">
          <CardHeader>
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <Award className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl">Challenge Complete!</CardTitle>
            <CardDescription className="text-lg">You've completed all the challenges.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-4xl font-bold">Your Score: {score} / {challenges.length}</p>
            <div className="flex justify-center gap-4">
              <Button onClick={handleRestart}>Try Again</Button>
              <Button asChild variant="secondary">
                <Link href="/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <CardTitle>Predict the Output ({currentChallengeIndex + 1}/{challenges.length})</CardTitle>
            <div className="flex items-center gap-2 text-lg font-semibold text-primary">
              <Timer className="h-5 w-5" />
              <span>{timeLeft}s</span>
            </div>
          </div>
          <Progress value={(timeLeft / TIME_LIMIT) * 100} className="w-full h-2" />
          <CardDescription className="pt-4">{challenge.question}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-slate-900 text-white font-mono text-sm rounded-md p-4 mb-6">
            <pre><code>{challenge.code}</code></pre>
          </div>

          <RadioGroup 
            onValueChange={setSelectedAnswer} 
            value={selectedAnswer ?? undefined}
            disabled={isAnswered}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {challenge.options.map((option) => {
              const isCorrect = option === challenge.correctAnswer;
              const isSelected = option === selectedAnswer;
              let stateClass = "";
              if(isAnswered) {
                if(isCorrect) stateClass = "border-green-500 bg-green-500/10 text-green-700";
                else if (isSelected) stateClass = "border-red-500 bg-red-500/10 text-red-700";
              }

              return (
                <Label
                  key={option}
                  htmlFor={option}
                  className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70 ${stateClass} ${!isAnswered ? 'hover:border-primary' : ''}`}
                >
                  <RadioGroupItem value={option} id={option} />
                  <pre className="text-sm font-sans whitespace-pre-wrap">{option}</pre>
                  {isAnswered && isCorrect && <CheckCircle className="ml-auto h-5 w-5 text-green-500" />}
                  {isAnswered && !isCorrect && isSelected && <XCircle className="ml-auto h-5 w-5 text-red-500" />}
                </Label>
              );
            })}
          </RadioGroup>

          <div className="mt-6">
            {!isAnswered ? (
              <Button onClick={handleSubmit} className="w-full" disabled={!selectedAnswer}>Submit</Button>
            ) : (
              <Button onClick={handleNext} className="w-full">
                {currentChallengeIndex < challenges.length - 1 ? "Next Challenge" : "Finish"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
