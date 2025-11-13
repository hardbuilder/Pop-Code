import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { userProfile, lessons } from "@/lib/mock-data";
import { CheckCircle, LogOut, Star, User } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
    const xpForNextLevel = 1500;
    const xpProgress = (userProfile.xp / xpForNextLevel) * 100;

    return (
      <>
        <h1 className="text-3xl font-bold mb-6 text-center">My Profile</h1>
        <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
                <Card>
                    <CardHeader className="items-center text-center">
                        <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                            <AvatarFallback className="text-3xl">
                                <User className="h-12 w-12" />
                            </AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl">{userProfile.name}</CardTitle>
                        <p className="text-muted-foreground">{userProfile.email}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Separator />
                        <div className="space-y-2">
                            <p className="font-semibold">Level {userProfile.level}</p>
                            <Progress value={xpProgress} />
                            <p className="text-sm text-muted-foreground text-right">{userProfile.xp} / {xpForNextLevel} XP to next level</p>
                        </div>
                        <Separator />
                        <div>
                            <h4 className="font-semibold mb-2">Badges</h4>
                            <div className="flex flex-wrap gap-2">
                                {userProfile.badges.map((badge) => (
                                    <Badge key={badge} variant="secondary" className="bg-accent text-accent-foreground border-primary/20">
                                        <Star className="mr-1 h-3 w-3 text-yellow-500 fill-yellow-400" />
                                        {badge}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                         <Separator />
                         <Button asChild variant="outline" className="w-full">
                            <Link href="/">
                                <LogOut className="mr-2 h-4 w-4" /> Logout
                            </Link>
                         </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Lesson Progress</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {lessons.map(lesson => {
                            const isCompleted = userProfile.completedLessons.includes(lesson.title);
                            return (
                                <div key={lesson.id} className="flex items-center justify-between p-4 rounded-lg bg-card border">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-full ${isCompleted ? "bg-green-100 dark:bg-green-900/50" : "bg-muted"}`}>
                                            <CheckCircle className={`h-6 w-6 ${isCompleted ? "text-green-600" : "text-muted-foreground"}`} />
                                        </div>
                                        <div>
                                            <p className="font-semibold">{lesson.title}</p>
                                            <p className="text-sm text-muted-foreground">{lesson.description}</p>
                                        </div>
                                    </div>
                                    {isCompleted ? (
                                        <Badge variant="default" className="bg-green-600 hover:bg-green-700">Completed</Badge>
                                    ) : (
                                        <Badge variant="outline">In Progress</Badge>
                                    )}
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
            </div>
        </div>
      </>
    );
}
