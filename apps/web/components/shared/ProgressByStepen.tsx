"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Stepen1Progress,
  Stepen2Progress,
  Stepen3Progress,
  Stepen4Progress,
  calculateProgressPercentage,
  getLabelsForStepen,
  STEPEN1_GROUPS,
  PROGRESS_KEY_TO_LESSON_TITLE,
} from "@/lib/utils/progress";
import { stepenNames } from "@/lib/constants";
import { LessonMaterialViewer } from "./LessonMaterialViewer";
import { FileText } from "lucide-react";

// Tip za lekcije sa brojem materijala
interface LessonWithMaterials {
  id: string;
  title: string;
  stepen: number;
  orderIndex: number;
  materialsCount: number;
}

interface ProgressByStepenProps {
  stepen: 1 | 2 | 3 | 4;
  progress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress;
  isEditable: boolean;
  onProgressUpdate?: (updatedProgress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress) => void;
  studentName?: string;
  // Novi propovi za materijale
  lessonsWithMaterials?: LessonWithMaterials[];
  organizationId?: string;
}

export function ProgressByStepen({
  stepen,
  progress: initialProgress,
  isEditable,
  onProgressUpdate,
  studentName,
  lessonsWithMaterials = [],
  organizationId,
}: ProgressByStepenProps) {
  const [localProgress, setLocalProgress] = useState(initialProgress);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<{ id: string; title: string } | null>(null);

  // Update local progress when initialProgress changes
  useEffect(() => {
    setLocalProgress(initialProgress);
    setHasChanges(false);
  }, [initialProgress]);

  const percentage = calculateProgressPercentage(stepen, localProgress as unknown as Record<string, boolean>);
  const labels = getLabelsForStepen(stepen);

  // Helper funkcija za pronalaženje lekcije po progress ključu
  const findLessonByProgressKey = (progressKey: string): LessonWithMaterials | undefined => {
    const lessonTitle = PROGRESS_KEY_TO_LESSON_TITLE[progressKey];
    if (!lessonTitle) return undefined;
    return lessonsWithMaterials.find(
      (l) => l.title.toLowerCase() === lessonTitle.toLowerCase()
    );
  };

  // Handler za klik na lekciju sa materijalima
  const handleLessonClick = (progressKey: string) => {
    const lesson = findLessonByProgressKey(progressKey);
    if (lesson && lesson.materialsCount > 0) {
      setSelectedLesson({ id: lesson.id, title: lesson.title });
    }
  };

  const handleCheckboxChange = (key: string, checked: boolean) => {
    if (!isEditable) return;

    const updatedProgress = {
      ...localProgress,
      [key]: checked,
    };
    setLocalProgress(updatedProgress);
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    if (onProgressUpdate && hasChanges) {
      onProgressUpdate(localProgress);
      setHasChanges(false);
    }
  };

  const handleResetChanges = () => {
    setLocalProgress(initialProgress);
    setHasChanges(false);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">
              {stepenNames[stepen as keyof typeof stepenNames]}
            </CardTitle>
            <CardDescription>
              {studentName && `Napredak učenika: ${studentName}`}
            </CardDescription>
          </div>
          <Badge
            variant={percentage === 100 ? "default" : percentage > 0 ? "secondary" : "outline"}
            className="text-lg px-4 py-2"
          >
            {percentage}%
          </Badge>
        </div>
        <div className="pt-4">
          <Progress value={percentage} className="h-3" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {stepen === 1 && <Stepen1Display progress={localProgress as Stepen1Progress} isEditable={isEditable} onCheckboxChange={handleCheckboxChange} labels={labels} findLessonByProgressKey={findLessonByProgressKey} onLessonClick={handleLessonClick} />}
        {stepen === 2 && <Stepen2Display progress={localProgress as Stepen2Progress} isEditable={isEditable} onCheckboxChange={handleCheckboxChange} labels={labels} findLessonByProgressKey={findLessonByProgressKey} onLessonClick={handleLessonClick} />}
        {stepen === 3 && <Stepen3Display progress={localProgress as Stepen3Progress} isEditable={isEditable} onCheckboxChange={handleCheckboxChange} findLessonByProgressKey={findLessonByProgressKey} onLessonClick={handleLessonClick} />}
        {stepen === 4 && <Stepen4Display progress={localProgress as Stepen4Progress} isEditable={isEditable} onCheckboxChange={handleCheckboxChange} labels={labels} findLessonByProgressKey={findLessonByProgressKey} onLessonClick={handleLessonClick} />}

        {isEditable && hasChanges && (
          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleSaveChanges} className="flex-1">
              💾 Sačuvaj promjene
            </Button>
            <Button onClick={handleResetChanges} variant="outline" className="flex-1">
              ↺ Poništi
            </Button>
          </div>
        )}
      </CardContent>

      {/* Material Viewer Dialog */}
      {selectedLesson && organizationId && (
        <LessonMaterialViewer
          lessonId={selectedLesson.id}
          lessonTitle={selectedLesson.title}
          isOpen={!!selectedLesson}
          onClose={() => setSelectedLesson(null)}
          organizationId={organizationId}
        />
      )}
    </Card>
  );
}

// Stepen 1 Display Component - Grouped view with Accordion
function Stepen1Display({
  progress,
  isEditable,
  onCheckboxChange,
  labels,
  findLessonByProgressKey,
  onLessonClick,
}: {
  progress: Stepen1Progress;
  isEditable: boolean;
  onCheckboxChange: (key: string, checked: boolean) => void;
  labels: Record<string, string>;
  findLessonByProgressKey: (key: string) => LessonWithMaterials | undefined;
  onLessonClick: (key: string) => void;
}) {
  return (
    <Accordion type="multiple" className="w-full" defaultValue={Object.keys(STEPEN1_GROUPS)}>
      {Object.entries(STEPEN1_GROUPS).map(([groupKey, group]) => {
        const completed = group.items.filter((item) => progress[item]).length;
        const total = group.items.length;

        return (
          <AccordionItem key={groupKey} value={groupKey}>
            <AccordionTrigger>
              <div className="flex items-center justify-between w-full pr-4">
                <span className="font-semibold">{group.title}</span>
                <Badge variant={completed === total ? "default" : "secondary"}>
                  {completed}/{total}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                {group.items.map((item) => {
                  const lesson = findLessonByProgressKey(item);
                  const hasMaterials = lesson && lesson.materialsCount > 0;

                  return (
                    <div key={item} className="flex items-center space-x-3">
                      <Checkbox
                        id={`stepen1-${item}`}
                        checked={progress[item]}
                        onCheckedChange={(checked) => onCheckboxChange(item, checked as boolean)}
                        disabled={!isEditable}
                      />
                      <label
                        htmlFor={`stepen1-${item}`}
                        className={`text-sm font-medium cursor-pointer flex-1 ${
                          progress[item] ? "text-green-700" : "text-slate-700"
                        } ${!isEditable ? "cursor-default" : ""}`}
                      >
                        {labels[item]}
                      </label>
                      {hasMaterials && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onLessonClick(item);
                          }}
                          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                          title="Pogledaj materijale"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{lesson.materialsCount}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

// Stepen 2 Display Component - Grid layout for Arabic letters
function Stepen2Display({
  progress,
  isEditable,
  onCheckboxChange,
  labels,
  findLessonByProgressKey,
  onLessonClick,
}: {
  progress: Stepen2Progress;
  isEditable: boolean;
  onCheckboxChange: (key: string, checked: boolean) => void;
  labels: Record<string, string>;
  findLessonByProgressKey: (key: string) => LessonWithMaterials | undefined;
  onLessonClick: (key: string) => void;
}) {
  // Sort entries to ensure consistent order between server and client
  const entries = Object.entries(progress).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">28 Arapskih harfova (Sufara)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {entries.map(([key, checked]) => {
          const lesson = findLessonByProgressKey(key);
          const hasMaterials = lesson && lesson.materialsCount > 0;

          return (
            <div
              key={key}
              className={`flex items-center space-x-3 p-3 rounded-lg border ${
                checked ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"
              }`}
            >
              <Checkbox
                id={`stepen2-${key}`}
                checked={checked}
                onCheckedChange={(newChecked) => onCheckboxChange(key, newChecked as boolean)}
                disabled={!isEditable}
              />
              <label
                htmlFor={`stepen2-${key}`}
                className={`text-sm font-medium cursor-pointer flex-1 ${
                  checked ? "text-green-700" : "text-slate-700"
                } ${!isEditable ? "cursor-default" : ""}`}
              >
                {labels[key]}
              </label>
              {hasMaterials && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onLessonClick(key);
                  }}
                  className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-1.5 py-0.5 rounded transition-colors"
                  title="Pogledaj materijale"
                >
                  <FileText className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Stepen 3 Display Component - Accordion with page groups
function Stepen3Display({
  progress,
  isEditable,
  onCheckboxChange,
  findLessonByProgressKey,
  onLessonClick,
}: {
  progress: Stepen3Progress;
  isEditable: boolean;
  onCheckboxChange: (key: string, checked: boolean) => void;
  findLessonByProgressKey: (key: string) => LessonWithMaterials | undefined;
  onLessonClick: (key: string) => void;
}) {
  // Group pages into sets of 10
  const pageGroups = [
    { title: "Stranice 1-10", range: [1, 10] },
    { title: "Stranice 11-20", range: [11, 20] },
    { title: "Stranice 21-30", range: [21, 30] },
    { title: "Stranice 31-40", range: [31, 40] },
    { title: "Stranice 41-50", range: [41, 50] },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">50 Stranica Sure Al-Beqara</h3>
      <Accordion type="multiple" className="w-full" defaultValue={["group-0"]}>
        {pageGroups.map((group, groupIndex) => {
          const [start, end] = group.range;
          const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);
          const completed = pages.filter((page) => progress[`stranica_${page}` as keyof Stepen3Progress]).length;
          const total = pages.length;

          return (
            <AccordionItem key={`group-${groupIndex}`} value={`group-${groupIndex}`}>
              <AccordionTrigger>
                <div className="flex items-center justify-between w-full pr-4">
                  <span className="font-semibold">{group.title}</span>
                  <Badge variant={completed === total ? "default" : "secondary"}>
                    {completed}/{total}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 pt-2">
                  {pages.map((page) => {
                    const key = `stranica_${page}`;
                    const checked = progress[key as keyof Stepen3Progress];
                    const lesson = findLessonByProgressKey(key);
                    const hasMaterials = lesson && lesson.materialsCount > 0;

                    return (
                      <div
                        key={key}
                        className={`flex items-center space-x-2 p-2 rounded border ${
                          checked ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"
                        }`}
                      >
                        <Checkbox
                          id={`stepen3-${key}`}
                          checked={checked}
                          onCheckedChange={(newChecked) => onCheckboxChange(key, newChecked as boolean)}
                          disabled={!isEditable}
                        />
                        <label
                          htmlFor={`stepen3-${key}`}
                          className={`text-sm font-medium cursor-pointer flex-1 ${
                            checked ? "text-green-700" : "text-slate-700"
                          } ${!isEditable ? "cursor-default" : ""}`}
                        >
                          {page}
                        </label>
                        {hasMaterials && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              onLessonClick(key);
                            }}
                            className="text-blue-600 hover:text-blue-800"
                            title="Pogledaj materijale"
                          >
                            <FileText className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}

// Stepen 4 Display Component - List with Tajweed rules
function Stepen4Display({
  progress,
  isEditable,
  onCheckboxChange,
  labels,
  findLessonByProgressKey,
  onLessonClick,
}: {
  progress: Stepen4Progress;
  isEditable: boolean;
  onCheckboxChange: (key: string, checked: boolean) => void;
  labels: Record<string, string>;
  findLessonByProgressKey: (key: string) => LessonWithMaterials | undefined;
  onLessonClick: (key: string) => void;
}) {
  // Sort entries to ensure consistent order between server and client
  const entries = Object.entries(progress).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">14 Tedžvid pravila</h3>
      <div className="space-y-3">
        {entries.map(([key, checked], index) => {
          const lesson = findLessonByProgressKey(key);
          const hasMaterials = lesson && lesson.materialsCount > 0;

          return (
            <div
              key={key}
              className={`flex items-start space-x-3 p-4 rounded-lg border ${
                checked ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"
              }`}
            >
              <Checkbox
                id={`stepen4-${key}`}
                checked={checked}
                onCheckedChange={(newChecked) => onCheckboxChange(key, newChecked as boolean)}
                disabled={!isEditable}
                className="mt-1"
              />
              <div className="flex-1">
                <label
                  htmlFor={`stepen4-${key}`}
                  className={`text-sm font-medium cursor-pointer block ${
                    checked ? "text-green-700" : "text-slate-700"
                  } ${!isEditable ? "cursor-default" : ""}`}
                >
                  <span className="inline-block w-6 text-slate-500 mr-2">{index + 1}.</span>
                  {labels[key]}
                </label>
              </div>
              {hasMaterials && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onLessonClick(key);
                  }}
                  className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                  title="Pogledaj materijale"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{lesson.materialsCount}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
