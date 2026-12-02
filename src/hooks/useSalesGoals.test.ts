import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { ASSIGN_INDIVIDUAL, ASSIGN_TEAM } from "./useSalesGoals";

/**
 * O defeito real: a tela enviava "user" e o banco só aceita
 * ('individual','team'). Toda meta individual morria no CHECK, e o usuário via
 * apenas "não foi possível criar a meta".
 *
 * O vocabulário vem do banco (constraint `sales_goals_assign_type_check`).
 * A migration que o cria só existe no projeto original: um remix não traz a
 * pasta `supabase/migrations`, então a leitura do arquivo é opcional e as
 * assertivas de código valem sempre.
 */
const MIGRATION = "supabase/migrations/20260714100002_email_analytics.sql";
const temMigration = fs.existsSync(MIGRATION);
const migration = temMigration ? fs.readFileSync(MIGRATION, "utf8") : "";
const check =
  /assign_type TEXT NOT NULL DEFAULT '\w+' CHECK \(assign_type IN \(([^)]*)\)\)/.exec(
    migration,
  );

describe("assign_type de metas", () => {
  it("o vocabulário do código é o que o banco aceita", () => {
    expect([ASSIGN_INDIVIDUAL, ASSIGN_TEAM]).toEqual(["individual", "team"]);
  });

  it("não voltamos a chamar o individual de 'user'", () => {
    expect(ASSIGN_INDIVIDUAL).not.toBe("user");
  });

  it.skipIf(!temMigration)(
    "a migration continua sendo a fonte do vocabulário",
    () => {
      expect(check, "CHECK de assign_type não encontrado na migration").toBeTruthy();
      const aceitos = (check![1].match(/'([^']+)'/g) ?? []).map((v) =>
        v.replaceAll("'", ""),
      );
      expect(aceitos).toContain(ASSIGN_INDIVIDUAL);
      expect(aceitos).toContain(ASSIGN_TEAM);
    },
  );
});
