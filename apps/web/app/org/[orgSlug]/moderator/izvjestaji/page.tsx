"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/useAuth"
import { Header } from "@/components/layout/Header"
import { useStudents } from "@/hooks/useStudents"
import { useRazredi } from "@/hooks/useRazredi"
import { useMualims } from "@/hooks/useMualims"
import { Loader2, Download, FileSpreadsheet, ChevronDown } from "lucide-react"
import { toast } from "sonner"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import { formatDateStandard } from "@/lib/utils/dateUtils"
import * as XLSX from "xlsx"

export default function IzvjestajiPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params)
  const { t, locale } = useLanguage()
  const { user, getOrganizationIdBySlug, isLoading: authLoading } = useAuth()
  const organizationId = getOrganizationIdBySlug(orgSlug)

  // Trenutna godina
  const currentYear = new Date().getFullYear()
  const [selectedYear, setSelectedYear] = React.useState<number>(currentYear)

  // Fetch data
  const { students, loading: studentsLoading } = useStudents({
    organizationId: organizationId || undefined,
  })
  const { razredi, loading: razrediLoading } = useRazredi({
    organizationId: organizationId || undefined,
  })
  const { mualims, loading: mualimLoading } = useMualims({
    organizationId: organizationId || undefined,
  })

  // Generiši listu godina (od trenutne do 5 godina unazad)
  const years = Array.from({ length: 6 }, (_, i) => currentYear - i)

  // State za API statistike
  const [apiAttendance, setApiAttendance] = React.useState<{
    overallAttendance: number;
    byRazred: Array<{ razredId: string; razredNaziv: string; attendancePercentage: number }>;
  } | null>(null)
  const [apiTrends, setApiTrends] = React.useState<{
    totalCompletions: number;
    monthlyTrends: Array<{ month: string; completedLessons: number; attendance: number }>;
  } | null>(null)

  // Fetch attendance and trends from API
  React.useEffect(() => {
    if (!organizationId) return

    const fetchReportData = async () => {
      try {
        const [attendanceRes, trendsRes] = await Promise.all([
          fetch(`/api/reports/attendance?organizationId=${organizationId}&year=${selectedYear}`),
          fetch(`/api/reports/trends?organizationId=${organizationId}&year=${selectedYear}`),
        ])

        if (attendanceRes.ok) {
          const data = await attendanceRes.json()
          setApiAttendance(data)
        }
        if (trendsRes.ok) {
          const data = await trendsRes.json()
          setApiTrends(data)
        }
      } catch (error) {
        console.error("Error fetching report data:", error)
      }
    }

    fetchReportData()
  }, [organizationId, selectedYear])

  // Statistike iz API-ja ili izračunate lokalno
  const stats = React.useMemo(() => {
    // Ukupna posjećenost - iz API-ja ako dostupno
    const totalAttendance = apiAttendance?.overallAttendance ?? 85

    // Broj položenih lekcija - iz API-ja ili izračunato lokalno
    const completedLessons = apiTrends?.totalCompletions ?? students.reduce((sum, student) => {
      if (student.progress && typeof student.progress === 'object') {
        return sum + Object.values(student.progress as Record<string, boolean>).filter(Boolean).length
      }
      return sum
    }, 0)

    // Nova upisana djeca u godini
    const newStudentsThisYear = students.filter(s => {
      if (s.createdAt) {
        const createdYear = new Date(s.createdAt).getFullYear()
        return createdYear === selectedYear
      }
      return false
    }).length

    // Aktivnost mualima
    const mualimActivity = mualims.map(m => ({
      name: `${m.firstName} ${m.lastName}`,
      students: m.students?.length || 0,
    }))

    return {
      totalAttendance,
      completedLessons,
      newStudentsThisYear,
      totalStudents: students.length,
      totalRazredi: razredi.length,
      totalMualims: mualims.length,
      mualimActivity,
    }
  }, [students, razredi, mualims, selectedYear, apiAttendance, apiTrends])

  // Mjesečni trendovi - iz API-ja ako dostupno
  const monthlyTrends = React.useMemo(() => {
    const months = [
      String(t("izvjestajiPage.months.january")),
      String(t("izvjestajiPage.months.february")),
      String(t("izvjestajiPage.months.march")),
      String(t("izvjestajiPage.months.april")),
      String(t("izvjestajiPage.months.may")),
      String(t("izvjestajiPage.months.june")),
      String(t("izvjestajiPage.months.july")),
      String(t("izvjestajiPage.months.august")),
      String(t("izvjestajiPage.months.september")),
      String(t("izvjestajiPage.months.october")),
      String(t("izvjestajiPage.months.november")),
      String(t("izvjestajiPage.months.december")),
    ]

    // Koristi API podatke ako su dostupni
    if (apiTrends?.monthlyTrends) {
      return apiTrends.monthlyTrends.map((trend, index) => ({
        month: months[index] || trend.month,
        attendance: trend.attendance,
        completedLessons: trend.completedLessons,
      }))
    }

    // Fallback na placeholder podatke dok API nije dostupan
    return months.map((month) => ({
      month,
      attendance: 85,
      completedLessons: 0,
    }))
  }, [selectedYear, t, apiTrends])

  // Date locale for formatting
  const dateLocale = locale === "de" ? "de-DE" : "bs-BA"

  // Export u Excel
  const handleExportExcel = () => {
    try {
      // Kreiraj workbook
      const wb = XLSX.utils.book_new()

      // Sheet 1: Opće statistike
      const generalStats = [
        [String(t("izvjestajiPage.excelHeaders.yearlyReport")).replace("{year}", String(selectedYear))],
        [],
        [String(t("izvjestajiPage.excelHeaders.statistic")), String(t("izvjestajiPage.excelHeaders.value"))],
        [String(t("izvjestajiPage.excelHeaders.totalStudents")), stats.totalStudents],
        [String(t("izvjestajiPage.excelHeaders.totalClasses")), stats.totalRazredi],
        [String(t("izvjestajiPage.excelHeaders.totalMualims")), stats.totalMualims],
        [String(t("izvjestajiPage.excelHeaders.totalAttendance")), stats.totalAttendance],
        [String(t("izvjestajiPage.excelHeaders.completedLessons")), stats.completedLessons],
        [String(t("izvjestajiPage.excelHeaders.newStudents")), stats.newStudentsThisYear],
      ]
      const wsGeneral = XLSX.utils.aoa_to_sheet(generalStats)
      XLSX.utils.book_append_sheet(wb, wsGeneral, String(t("izvjestajiPage.excelSheets.generalStats")))

      // Sheet 2: Učenici
      const studentData = [
        [String(t("izvjestajiPage.excelHeaders.firstName")), String(t("izvjestajiPage.excelHeaders.lastName")), String(t("izvjestajiPage.excelHeaders.level")), String(t("izvjestajiPage.excelHeaders.class")), String(t("izvjestajiPage.excelHeaders.enrollmentDate"))],
        ...students.map(s => [
          s.firstName,
          s.lastName,
          s.stepen,
          razredi.find(r => r.razredStudents?.some(rs => rs.studentId === s.id))?.naziv || "-",
          s.createdAt ? formatDateStandard(s.createdAt) : "-",
        ])
      ]
      const wsStudents = XLSX.utils.aoa_to_sheet(studentData)
      XLSX.utils.book_append_sheet(wb, wsStudents, String(t("izvjestajiPage.excelSheets.students")))

      // Sheet 3: Mualimi
      const mualimData = [
        [String(t("izvjestajiPage.excelHeaders.firstName")), String(t("izvjestajiPage.excelHeaders.lastName")), "Email", String(t("izvjestajiPage.excelHeaders.studentCount"))],
        ...mualims.map(m => [
          m.firstName,
          m.lastName,
          m.email,
          m.students?.length || 0,
        ])
      ]
      const wsMualims = XLSX.utils.aoa_to_sheet(mualimData)
      XLSX.utils.book_append_sheet(wb, wsMualims, String(t("izvjestajiPage.excelSheets.mualims")))

      // Sheet 4: Razredi
      const razrediData = [
        [String(t("izvjestajiPage.excelHeaders.className")), String(t("izvjestajiPage.excelHeaders.mualim")), String(t("izvjestajiPage.excelHeaders.studentCount")), String(t("izvjestajiPage.excelHeaders.level"))],
        ...razredi.map(r => [
          r.naziv,
          "-", // mualim nije u tipu Razred
          r.razredStudents?.length || 0,
          r.stepen,
        ])
      ]
      const wsRazredi = XLSX.utils.aoa_to_sheet(razrediData)
      XLSX.utils.book_append_sheet(wb, wsRazredi, String(t("izvjestajiPage.excelSheets.classes")))

      // Sheet 5: Mjesečni trendovi
      const trendsData = [
        [String(t("izvjestajiPage.tableHeaders.month")), String(t("izvjestajiPage.tableHeaders.attendance")), String(t("izvjestajiPage.tableHeaders.completedLessons"))],
        ...monthlyTrends.map(trend => [trend.month, trend.attendance, trend.completedLessons])
      ]
      const wsTrends = XLSX.utils.aoa_to_sheet(trendsData)
      XLSX.utils.book_append_sheet(wb, wsTrends, String(t("izvjestajiPage.excelSheets.monthlyTrends")))

      // Sačuvaj fajl
      XLSX.writeFile(wb, `${String(t("izvjestajiPage.excelFilename"))}_${selectedYear}.xlsx`)
      toast.success(t("izvjestajiPage.exportSuccess"))
    } catch (error) {
      console.error("Greška prilikom exporta:", error)
      toast.error(t("izvjestajiPage.exportError"))
    }
  }

  const isLoading = authLoading || studentsLoading || razrediLoading || mualimLoading

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-slate-600">{t("izvjestajiPage.loading")}</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header
        role="moderator"
        userName={user?.name}
        userEmail={user?.email}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {t("izvjestajiPage.title")}
              </h1>
              <p className="text-slate-600">{t("izvjestajiPage.subtitle")}</p>
            </div>

            <div className="flex items-center gap-4">
              {/* Year picker */}
              <Select value={selectedYear.toString()} onValueChange={(v) => setSelectedYear(parseInt(v))}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder={String(t("izvjestajiPage.selectYear"))} />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Export dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button>
                    <Download className="w-4 h-4 mr-2" />
                    {t("izvjestajiPage.export")}
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={handleExportExcel}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    {t("izvjestajiPage.exportExcel")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Statistike kartice */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>{t("izvjestajiPage.stats.totalStudents")}</CardDescription>
                <CardTitle className="text-4xl">{stats.totalStudents}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-500">
                  {String(t("izvjestajiPage.stats.newInYear")).replace("{year}", String(selectedYear))} <span className="font-semibold text-green-600">+{stats.newStudentsThisYear}</span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>{t("izvjestajiPage.stats.totalAttendance")}</CardDescription>
                <CardTitle className="text-4xl">{stats.totalAttendance}%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-500">{t("izvjestajiPage.stats.avgAttendanceYear")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>{t("izvjestajiPage.stats.completedLessons")}</CardDescription>
                <CardTitle className="text-4xl">{stats.completedLessons}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-500">{String(t("izvjestajiPage.stats.totalInYear")).replace("{year}", String(selectedYear))}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>{t("izvjestajiPage.stats.activeClasses")}</CardDescription>
                <CardTitle className="text-4xl">{stats.totalRazredi}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-500">{String(t("izvjestajiPage.stats.mualimCount")).replace("{count}", String(stats.totalMualims))}</p>
              </CardContent>
            </Card>
          </div>

          {/* Posjećenost po razredima */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>{t("izvjestajiPage.attendanceByClass")}</CardTitle>
                <CardDescription>{String(t("izvjestajiPage.attendanceByClassDesc")).replace("{year}", String(selectedYear))}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {razredi.map((razred) => {
                    // Pronađi posjećenost iz API podataka
                    const razredAttendance = apiAttendance?.byRazred?.find(r => r.razredId === razred.id);
                    const attendancePercentage = razredAttendance?.attendancePercentage ?? stats.totalAttendance;

                    return (
                      <div key={razred.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{razred.naziv}</p>
                          <p className="text-sm text-slate-500">
                            {String(t("izvjestajiPage.studentsCount")).replace("{count}", String(razred.razredStudents?.length || 0))}
                          </p>
                        </div>
                        <Badge variant={attendancePercentage >= 85 ? "default" : "secondary"} className="text-lg">
                          {attendancePercentage}%
                        </Badge>
                      </div>
                    );
                  })}
                  {razredi.length === 0 && (
                    <p className="text-slate-500 text-center py-4">{t("izvjestajiPage.noClasses")}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("izvjestajiPage.mualimActivity")}</CardTitle>
                <CardDescription>{t("izvjestajiPage.mualimActivityDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.mualimActivity.map((mualim, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{mualim.name}</p>
                      </div>
                      <Badge variant="secondary">
                        {String(t("izvjestajiPage.studentsLabel")).replace("{count}", String(mualim.students))}
                      </Badge>
                    </div>
                  ))}
                  {stats.mualimActivity.length === 0 && (
                    <p className="text-slate-500 text-center py-4">{t("izvjestajiPage.noMualims")}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mjesečni trendovi */}
          <Card>
            <CardHeader>
              <CardTitle>{t("izvjestajiPage.monthlyTrends")}</CardTitle>
              <CardDescription>{String(t("izvjestajiPage.monthlyTrendsDesc")).replace("{year}", String(selectedYear))}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-slate-600">{t("izvjestajiPage.tableHeaders.month")}</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-600">{t("izvjestajiPage.tableHeaders.attendance")}</th>
                      <th className="text-right py-3 px-4 font-medium text-slate-600">{t("izvjestajiPage.tableHeaders.completedLessons")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyTrends.map((trend, index) => (
                      <tr key={index} className="border-b last:border-0">
                        <td className="py-3 px-4">{trend.month}</td>
                        <td className="py-3 px-4 text-right">
                          <Badge variant={trend.attendance >= 85 ? "default" : "secondary"}>
                            {trend.attendance}%
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-right">{trend.completedLessons}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
