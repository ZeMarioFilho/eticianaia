import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AulaCards } from "@/components/portal/AulaCard";
import { aulasDaTurma, turmas, turmaVigente } from "@/content/turmas";

export function TurmaAulas() {
  const [code, setCode] = useState(turmaVigente.code);
  return (
    <Tabs value={code} onValueChange={setCode}>
      <TabsList className="h-auto flex-wrap justify-start">
        {turmas.map((t) => (
          <TabsTrigger key={t.code} value={t.code} className="gap-2">
            {t.label}
            {t.concluded && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase text-secondary-foreground">Concluída</span>}
          </TabsTrigger>
        ))}
      </TabsList>
      {turmas.map((t) => (
        <TabsContent key={t.code} value={t.code} className="mt-6">
          <AulaCards aulas={aulasDaTurma(t.code)} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
