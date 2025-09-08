"use client";

import LessonView from "@/components/learning/lesson-view";
import { lessonsData } from "@/lib/lessons-data";
import { useParams } from "next/navigation";

export default function LessonPage() {
    const params = useParams();
    const lessonId = params.lessonId as string;
    const lesson = lessonsData.find(l => l.id === lessonId);
    
    return <LessonView lesson={lesson} />;
}
