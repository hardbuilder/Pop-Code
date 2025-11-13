import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { lessons, Lesson, userProfile } from "@/lib/mock-data";
import { ArrowDownUp, CheckCircle, GitFork, RefreshCw, FunctionSquare, LucideProps, Archive, List } from "lucide-react";
import Link from "next/link";
import { FC } from 'react';

const iconComponents: { [key: string]: FC<LucideProps> } = {
  ArrowDownUp,
  GitFork,
  RefreshCw,
  FunctionSquare,
  Archive,
  List,
};

const LessonCard = ({ lesson }: { lesson: Lesson }) => {
  const IconComponent = iconComponents[lesson.icon];
  const isCompleted = userProfile.completedLessons.includes(lesson.title);
  return (
    <Link href={`/puzzles/${lesson.id}`}>
      <Card className="hover:border-primary hover:shadow-lg transition-all h-full flex flex-col">
        <CardHeader className="flex-grow">
          <div className="flex justify-between items-start">
            {IconComponent && <IconComponent className="w-10 h-10 text-primary mb-4" />}
            {isCompleted && <div className="flex items-center text-green-600 font-medium text-sm gap-1">
                <CheckCircle size={16}/>
                <span>Done</span>
              </div>
            }
          </div>
          <CardTitle>{lesson.title}</CardTitle>
          <CardDescription>{lesson.description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
};

export default function LearnPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-center">Lessons</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </>
  );
}
