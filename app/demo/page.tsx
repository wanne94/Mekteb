import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DemoPage() {
  const roles = [
    {
      title: "Admin",
      description: "Pregled svih učenika i statističkih podataka",
      href: "/demo/admin",
      icon: "👨‍💼",
    },
    {
      title: "Mualim",
      description: "Praćenje učenika, prisustva i napretka",
      href: "/demo/mualim",
      icon: "👨‍🏫",
    },
    {
      title: "Roditelj",
      description: "Uvid u napredak i prisustvo svog djeteta",
      href: "/demo/roditelj",
      icon: "👨‍👩‍👧",
    },
    {
      title: "Dijete",
      description: "Pregled vlastitog napretka i zadataka",
      href: "/demo/dijete",
      icon: "👦",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Izaberite ulogu
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Odaberite ulogu kako biste vidjeli kako aplikacija izgleda iz različitih perspektiva
          </p>
        </div>

        {/* Kartice sa ulogama */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {roles.map((role) => (
            <Card key={role.title} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-3">{role.icon}</div>
                <CardTitle className="text-2xl">{role.title}</CardTitle>
                <CardDescription className="text-base">{role.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={role.href}>Otvori {role.title} panel</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dugme za povratak */}
        <div className="text-center">
          <Button asChild variant="outline">
            <Link href="/">← Nazad na početnu</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
