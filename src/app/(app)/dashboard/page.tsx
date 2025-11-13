import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { userProfile } from "@/lib/mock-data";
import { ArrowRight, BookOpen, Flame, Trophy } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const xpForNextLevel = 1500;
  const xpProgress = (userProfile.xp / xpForNextLevel) * 100;

  return (
    <>
      <div className="flex items-center justify-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>
      <div className="grid gap-6 mt-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="col-span-1 md:col-span-2 lg:col-span-4 bg-gradient-to-r from-primary to-secondary border-0 text-foreground">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="font-semibold text-foreground">Welcome back, {userProfile.name}!</CardTitle>
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground/90">
              <Flame className="h-5 w-5" />
              <span>{userProfile.dailyStreak} day streak</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Level {userProfile.level}</div>
            <p className="text-sm text-foreground/80">
              {xpForNextLevel - userProfile.xp} XP to next level
            </p>
            <Progress value={xpProgress} className="w-full mt-4 bg-white/30" />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              Learn
            </CardTitle>
            <CardDescription>Start a new lesson and expand your skills. Pick up where you left off.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/learn">Go to Lessons <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-primary" />
              Challenges
            </CardTitle>
            <CardDescription>Test your knowledge with daily timed challenges and earn XP.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/challenges">Start Challenge <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
