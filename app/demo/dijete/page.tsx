import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function DijetePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Moj Panel
            </h1>
            <p className="text-slate-600">Pregled vlastitog napretka i zadataka</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo">← Nazad</Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pregled" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="pregled">Pregled</TabsTrigger>
            <TabsTrigger value="predmeti">Predmeti</TabsTrigger>
            <TabsTrigger value="profil">Moj profil</TabsTrigger>
            <TabsTrigger value="prisustvo">Prisustvo</TabsTrigger>
          </TabsList>

          {/* Pregled Tab */}
          <TabsContent value="pregled" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Moj nivo</CardTitle>
                  <CardDescription>Trenutno učim</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-slate-900">II stepen</p>
                  <p className="text-sm text-slate-500 mt-1">Sufara</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Moje prisustvo</CardTitle>
                  <CardDescription>Ovaj mjesec</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-green-600">92%</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Moj napredak</CardTitle>
                  <CardDescription>Ukupno</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-blue-600">75%</p>
                </CardContent>
              </Card>
            </div>

            {/* Motivaciona poruka */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Nastavi sa dobrim radom! 🌟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-800">
                  Sjajno napreduješ! Tvoje redovno prisustvo i trud donose odlične rezultate.
                  Nastavi ovim tempom i uskoro ćeš savladati sve nivoe.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Predmeti Tab */}
          <TabsContent value="predmeti" className="space-y-6">
            {/* Akida - Završeno */}
            <Card className="border-green-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📖</span>
                    <div>
                      <CardTitle>Akida (Vjerovanje)</CardTitle>
                      <CardDescription>Osnove islamske vjere</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">
                    ✓ Završeno
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Akida-1" checked disabled />
                    <label htmlFor="Akida-1" className="text-sm font-medium">Šest temelja imana</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Akida-2" checked disabled />
                    <label htmlFor="Akida-2" className="text-sm font-medium">Allah i Njegova svojstva</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Akida-3" checked disabled />
                    <label htmlFor="Akida-3" className="text-sm font-medium">Meleki i njihove dužnosti</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Akida-4" checked disabled />
                    <label htmlFor="Akida-4" className="text-sm font-medium">Ahiret i Dan sudnji</label>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Napredak</span>
                    <span className="font-semibold text-green-600">100%</span>
                  </div>
                  <Progress value={100} className="h-2 bg-green-100" />
                </div>
              </CardContent>
            </Card>

            {/* Fikh - U toku */}
            <Card className="border-blue-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🕌</span>
                    <div>
                      <CardTitle>Fikh (Islamsko pravo)</CardTitle>
                      <CardDescription>Pravila ibadeta i svakodnevnog života</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200">
                    ⏳ U toku
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="fikh-1" checked disabled />
                    <label htmlFor="fikh-1" className="text-sm font-medium">Abdest i namaz</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="fikh-2" checked disabled />
                    <label htmlFor="fikh-2" className="text-sm font-medium">Post i njegovi propisi</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="fikh-3" checked disabled />
                    <label htmlFor="fikh-3" className="text-sm font-medium">Zekat i sadaka</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="fikh-4" disabled />
                    <label htmlFor="fikh-4" className="text-sm font-medium">Hadž i umra</label>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Napredak</span>
                    <span className="font-semibold text-blue-600">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Ahlak - U toku */}
            <Card className="border-blue-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🤝</span>
                    <div>
                      <CardTitle>Ahlak (Moral)</CardTitle>
                      <CardDescription>Lijepo ponašanje i vrijednosti</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200">
                    ⏳ U toku
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ahlak-1" checked disabled />
                    <label htmlFor="ahlak-1" className="text-sm font-medium">Iskrenost i poštenje</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ahlak-2" checked disabled />
                    <label htmlFor="ahlak-2" className="text-sm font-medium">Ljubav prema roditeljima</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ahlak-3" disabled />
                    <label htmlFor="ahlak-3" className="text-sm font-medium">Dobročinstvo prema komšijama</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ahlak-4" disabled />
                    <label htmlFor="ahlak-4" className="text-sm font-medium">Skromnost i poniznost</label>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Napredak</span>
                    <span className="font-semibold text-blue-600">45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Sira - U planu */}
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📚</span>
                    <div>
                      <CardTitle>Sira (Život Poslanika)</CardTitle>
                      <CardDescription>Život Muhammeda alejhi selam</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-slate-200">
                    📋 U planu
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Sira-1" disabled />
                    <label htmlFor="Sira-1" className="text-sm font-medium text-slate-500">Rođenje Muhammeda a.s.</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Sira-2" disabled />
                    <label htmlFor="Sira-2" className="text-sm font-medium text-slate-500">Objava i poslanstvo</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Sira-3" disabled />
                    <label htmlFor="Sira-3" className="text-sm font-medium text-slate-500">Medinski period</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="Sira-4" disabled />
                    <label htmlFor="Sira-4" className="text-sm font-medium text-slate-500">Posljednja hutba</label>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Napredak</span>
                    <span className="font-semibold text-slate-500">0%</span>
                  </div>
                  <Progress value={0} className="h-2 bg-slate-100" />
                </div>
              </CardContent>
            </Card>

            {/* Kur'an i Tedžvid - U planu */}
            <Card className="border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📿</span>
                    <div>
                      <CardTitle>Kur&apos;an i Tedžvid</CardTitle>
                      <CardDescription>Pravila lijepog učenja Kur&apos;ana</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-slate-200">
                    📋 U planu
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="kuran-1" disabled />
                    <label htmlFor="kuran-1" className="text-sm font-medium text-slate-500">Pravila učenja Kur&apos;ana</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="kuran-2" disabled />
                    <label htmlFor="kuran-2" className="text-sm font-medium text-slate-500">Hareke i pokretanje slova</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="kuran-3" disabled />
                    <label htmlFor="kuran-3" className="text-sm font-medium text-slate-500">Med i nun sa šeddom</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="kuran-4" disabled />
                    <label htmlFor="kuran-4" className="text-sm font-medium text-slate-500">Tanvin i druge pojedinosti</label>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Napredak</span>
                    <span className="font-semibold text-slate-500">0%</span>
                  </div>
                  <Progress value={0} className="h-2 bg-slate-100" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profil Tab */}
          <TabsContent value="profil" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Osnovni podaci</CardTitle>
                <CardDescription>Moje informacije</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Ime i prezime</p>
                    <p className="font-medium">Amar Begić</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Ime oca</p>
                    <p className="font-medium">Ibrahim</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Datum rođenja</p>
                    <p className="font-medium">14.09.2011</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Kontakt telefon</p>
                    <p className="font-medium">+387 61 555 777</p>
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
                  <Checkbox id="sehadet-d" checked disabled />
                  <label htmlFor="sehadet-d" className="text-sm font-medium">Šehadet</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="fatiha-d" checked disabled />
                  <label htmlFor="fatiha-d" className="text-sm font-medium">Fatiha</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="kratke-d" checked disabled />
                  <label htmlFor="kratke-d" className="text-sm font-medium">Kratkih 10 sura</label>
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
                  <Checkbox id="elif-d" checked disabled />
                  <label htmlFor="elif-d" className="text-sm font-medium">Elif</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="be-d" checked disabled />
                  <label htmlFor="be-d" className="text-sm font-medium">Be</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="te-d" disabled />
                  <label htmlFor="te-d" className="text-sm font-medium">Te</label>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-2">Napredak</p>
                  <Progress value={70} className="h-2" />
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
                  <Checkbox id="amme-d" disabled />
                  <label htmlFor="amme-d" className="text-sm font-medium">30. džuz (Amme)</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="tebarek-d" disabled />
                  <label htmlFor="tebarek-d" className="text-sm font-medium">29. džuz (Tebarek)</label>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 mb-2">Napredak</p>
                  <Progress value={0} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Prisustvo Tab */}
          <TabsContent value="prisustvo">
            <Card>
              <CardHeader>
                <CardTitle>Moje prisustvo</CardTitle>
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
                      { date: "03.10.2025", day: "Petak", present: false },
                      { date: "01.10.2025", day: "Srijeda", present: true },
                      { date: "29.09.2025", day: "Ponedjeljak", present: true },
                      { date: "27.09.2025", day: "Petak", present: true },
                      { date: "25.09.2025", day: "Srijeda", present: true },
                      { date: "23.09.2025", day: "Ponedjeljak", present: false },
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
