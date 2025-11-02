"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { formatDateTime } from "@/lib/utils/dateUtils";
import {
  getChildrenByParentId,
  getMualimById,
  getMessagesForParent,
  getUnreadMessagesCount,
  getStudentById,
  stepenNames,
  calculateProgressPercentage,
} from '@mekteb/shared';

export default function RoditeljPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { session, isLoading } = useAuth();

  // Dobavi parent ID iz session-a
  const parentId = session?.userId ? parseInt(session.userId.replace('user_', ''), 10) : 1;
  const myChildren = getChildrenByParentId(parentId);

  // Poruke od mualima (dobijamo poruke poslane roditelju)
  const myMessages = getMessagesForParent(parentId);
  const unreadCount = getUnreadMessagesCount(parentId, "parent");

  // Loading state - čeka se da session bude učitan na klijentu
  if (isLoading) {
    return (
      <>
        <Header
          role="parent"
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="parent"
        userName={session ? `${session.firstName} ${session.lastName}` : undefined}
        userEmail={session?.email}

        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Roditelj Panel
            </h1>
            <p className="text-slate-600">Uvid u napredak svoje djece</p>
          </div>

        {/* SEKCIJA 1: MOJA DJECA */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Moja djeca</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myChildren.map((child) => {
              const mualim = getMualimById(child.mualimId);
              const avgProgress = Math.round(
                calculateProgressPercentage(child.stepen, child.progress)
              );

              return (
                <Card key={child.id} className="relative overflow-hidden">
                  {/* Status badge u gornjem desnom uglu */}
                  <div className="absolute top-4 right-4">
                    {avgProgress >= 80 && (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        ⭐ Odličan učenik
                      </Badge>
                    )}
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl">
                      {child.firstName} {child.lastName}
                    </CardTitle>
                    <CardDescription>
                      {stepenNames[child.stepen as keyof typeof stepenNames]}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-slate-600 mb-1">
                        <span>Ukupan napredak</span>
                        <span className="font-semibold text-blue-600">{avgProgress}%</span>
                      </div>
                      <Progress value={avgProgress} className="h-2" />
                    </div>

                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Mualim:</span>
                        <span className="font-medium">
                          {mualim ? `${mualim.firstName} ${mualim.lastName}` : "N/A"}
                        </span>
                      </div>
                    </div>

                    <Button asChild variant="outline" className="w-full mt-4">
                      <Link href={`/org/${orgSlug}/roditelj/dijete/${child.id}`}>
                        Vidi detalje →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* SEKCIJA 2: PORUKE OD MUALIMA */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Poruke od mualima</h2>
            {unreadCount > 0 && (
              <Badge className="bg-blue-600 text-white">
                {unreadCount} {unreadCount === 1 ? "nova poruka" : "novih poruka"}
              </Badge>
            )}
          </div>
          <Card>
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {myMessages.map((message) => {
                  const mualim = getMualimById(message.senderId);
                  const student = getStudentById(message.studentId);

                  return (
                    <li
                      key={message.id}
                      className="flex items-start space-x-3 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                    >
                      <div
                        className={"flex-shrink-0 w-2 h-2 rounded-full mt-2 " + (
                          message.read ? "bg-slate-300" : "bg-blue-600"
                        )}
                      ></div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-900">
                              {message.subject}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Od: {mualim ? "Mualim " + mualim.firstName + " " + mualim.lastName : "N/A"} •
                              O djetetu: {student ? student.firstName + " " + student.lastName : "N/A"}
                            </p>
                          </div>
                          {!message.read && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                              Novo
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-700 mt-2 line-clamp-2">
                          {message.content}
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                          {formatDateTime(message.createdAt)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {myMessages.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">Nema poruka od mualima</p>
              )}
              <Button variant="outline" className="w-full mt-6" asChild>
                <Link href={"/org/" + orgSlug + "/roditelj/poruka/nova"}>
                  📧 Pošalji poruku mualimu
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </>
  );
}
