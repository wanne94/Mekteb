import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function MualimPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Mualim Panel
            </h1>
            <p className="text-slate-600">Praćenje učenika, prisustva i napretka</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo">← Nazad</Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pregled" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="pregled">Pregled</TabsTrigger>
            <TabsTrigger value="profil">Profil učenika</TabsTrigger>
            <TabsTrigger value="prisustvo">Prisustvo</TabsTrigger>
          </TabsList>

          {/* Pregled Tab */}
          <TabsContent value="pregled" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Moji učenici</CardTitle>
                  <CardDescription>Ukupno dodijeljenih</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-slate-900">24</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Prisustvo danas</CardTitle>
                  <CardDescription>Prisutnih učenika</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-green-600">22</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Prosječan napredak</CardTitle>
                  <CardDescription>Svi nivoi</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-blue-600">72%</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Profil učenika Tab */}
          <TabsContent value="profil" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Osnovni podaci</CardTitle>
                <CardDescription>Informacije o učeniku</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Ime i prezime</p>
                    <p className="font-medium">Emir Softić</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Ime oca</p>
                    <p className="font-medium">Hasan</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Datum rođenja</p>
                    <p className="font-medium">22.07.2012</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Kontakt telefon</p>
                    <p className="font-medium">+387 62 987 654</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nivoi učenja */}
            <Card>
              <CardHeader>
                <CardTitle>I stepen</CardTitle>
                <CardDescription>Osnove</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="sehadet-m" checked disabled />
                  <label htmlFor="sehadet-m" className="text-sm font-medium">Šehadet</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="fatiha-m" checked disabled />
                  <label htmlFor="fatiha-m" className="text-sm font-medium">Fatiha</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="kratke-m" checked disabled />
                  <label htmlFor="kratke-m" className="text-sm font-medium">Kratkih 10 sura</label>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-2">Napredak</p>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>II stepen</CardTitle>
                <CardDescription>Sufara</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="elif-m" checked disabled />
                  <label htmlFor="elif-m" className="text-sm font-medium">Elif</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="be-m" checked disabled />
                  <label htmlFor="be-m" className="text-sm font-medium">Be</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="te-m" checked disabled />
                  <label htmlFor="te-m" className="text-sm font-medium">Te</label>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-2">Napredak</p>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>V stepen</CardTitle>
                <CardDescription>Hifz</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="amme-m" checked disabled />
                  <label htmlFor="amme-m" className="text-sm font-medium">30. džuz (Amme)</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="tebarek-m" disabled />
                  <label htmlFor="tebarek-m" className="text-sm font-medium">29. džuz (Tebarek)</label>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-2">Napredak</p>
                  <Progress value={30} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Prisustvo Tab */}
          <TabsContent value="prisustvo">
            <Card>
              <CardHeader>
                <CardTitle>Evidencija prisustva</CardTitle>
                <CardDescription>Posljednjih 10 časova</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Datum</TableHead>
                      <TableHead>Dan</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { date: "10.10.2025", day: "Petak", present: true },
                      { date: "08.10.2025", day: "Srijeda", present: true },
                      { date: "06.10.2025", day: "Ponedjeljak", present: true },
                      { date: "03.10.2025", day: "Petak", present: true },
                      { date: "01.10.2025", day: "Srijeda", present: true },
                      { date: "29.09.2025", day: "Ponedjeljak", present: true },
                      { date: "27.09.2025", day: "Petak", present: false },
                      { date: "25.09.2025", day: "Srijeda", present: true },
                      { date: "23.09.2025", day: "Ponedjeljak", present: true },
                      { date: "20.09.2025", day: "Petak", present: true },
                    ].map((record, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{record.date}</TableCell>
                        <TableCell>{record.day}</TableCell>
                        <TableCell className="text-center text-2xl">
                          {record.present ? "✓" : "–"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
