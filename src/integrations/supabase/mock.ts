// Simple local mock database using localStorage. Supports basic select/order/insert
// and a minimal join for activities -> departments(name).

type Row = Record<string, any>;

const DB_KEY = "mtv_local_db";

type Tables = {
  departments: Row[];
  profiles: Row[];
  activities: Row[];
  sub_activities: Row[];
  processes: Row[];
  process_activities: Row[];
  workflows: Row[];
  workflow_processes: Row[];
  activity_completions: Row[];
};

function readDB(): Tables {
  const raw = localStorage.getItem(DB_KEY);
  if (raw) return JSON.parse(raw);
  const initial: Tables = {
    departments: [
      { id: crypto.randomUUID(), name: "Departamento Pessoal", description: "RH e DP", created_at: new Date().toISOString() },
      { id: crypto.randomUUID(), name: "Financeiro", description: "Contas e faturamento", created_at: new Date().toISOString() },
    ],
    profiles: [],
    activities: [],
    sub_activities: [],
    processes: [],
    process_activities: [],
    workflows: [],
    workflow_processes: [],
    activity_completions: [],
  };
  localStorage.setItem(DB_KEY, JSON.stringify(initial));
  return initial;
}

function writeDB(db: Tables) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function getTable<T extends keyof Tables>(table: T): Tables[T] {
  const db = readDB();
  return db[table];
}

function setTable<T extends keyof Tables>(table: T, rows: Tables[T]) {
  const db = readDB();
  db[table] = rows as any;
  writeDB(db);
}

function clone<T>(obj: T): T { return JSON.parse(JSON.stringify(obj)); }

function applyOrder(data: Row[], column: string, ascending = true) {
  return [...data].sort((a, b) => {
    const av = a[column];
    const bv = b[column];
    if (av === bv) return 0;
    return (av > bv ? 1 : -1) * (ascending ? 1 : -1);
  });
}

function selectColumns(rows: Row[], selectStr?: string): Row[] {
  if (!selectStr || selectStr.trim() === "*") return clone(rows);
  // Handle join: departments:department_id (name)
  const joinMatch = selectStr.match(/departments\s*:\s*department_id\s*\(\s*name\s*\)/);
  const subActivitiesJoin = selectStr.match(/sub_activities\s*\(\s*\*\s*\)/);
  const wantsAll = selectStr.includes("*");
  const map = rows.map((r) => {
    const base = wantsAll ? { ...r } : {} as Row;
    if (joinMatch) {
      const dept = getTable("departments").find((d) => d.id === r["department_id"]);
      (base as any)["departments"] = dept ? { name: dept.name } : null;
    }
    if (subActivitiesJoin && r && r["id"]) {
      const subs = getTable("sub_activities").filter((sa) => sa.activity_id === r["id"]);
      (base as any)["sub_activities"] = subs;
    }
    // If specific columns were listed (like id, name), keep them
    const cols = selectStr
      .split(",")
      .map((s) => s.trim())
      .filter((c) => !c.startsWith("departments:"))
      .filter((c) => c !== "*");
    cols.forEach((c) => {
      if (c in r) (base as any)[c] = r[c];
    });
    return base;
  });
  return map;
}

function ensureId(row: Row) {
  if (!row.id) row.id = crypto.randomUUID();
}

function insertRows<T extends keyof Tables>(table: T, rows: Row | Row[]) {
  const arr = Array.isArray(rows) ? rows : [rows];
  const current = getTable(table);
  const now = new Date().toISOString();
  const inserted = arr.map((r) => {
    const copy = { ...r };
    ensureId(copy);
    if (!copy.created_at) copy.created_at = now;
    return copy;
  });
  setTable(table, [...current, ...inserted]);
  return inserted;
}

export function createMockClient() {
  const AUTH_KEY = "mtv_local_auth_session";

  function readSession() {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function writeSession(session: any | null) {
    if (session) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    else localStorage.removeItem(AUTH_KEY);
  }

  // Ensure a default dev session exists to unblock local access
  const existingSession = readSession();
  if (!existingSession) {
    const devUser = { id: "local-user", email: "dev@local.test" };
    writeSession({ user: devUser });
    // Seed a matching profile if not present
    const profiles = getTable("profiles");
    const hasProfile = profiles.some((p) => p.id === devUser.id);
    if (!hasProfile) {
      insertRows("profiles", { id: devUser.id, full_name: "Usuário Local", role: "admin", department_id: null, created_at: new Date().toISOString() });
    }
  }

  const client = {
    from(table: keyof Tables) {
      const ctx: { table: keyof Tables; _select?: string; _single?: boolean } = { table };
      return {
        select(selectStr?: string) {
          ctx._select = selectStr;
          return {
            order(column: string, opts?: { ascending?: boolean }) {
              try {
                const data = selectColumns(getTable(table), ctx._select);
                const ordered = column ? applyOrder(data, column, opts?.ascending !== false) : data;
                return Promise.resolve({ data: ordered, error: null });
              } catch (e: any) {
                return Promise.resolve({ data: null, error: { message: e?.message || String(e) } });
              }
            },
            single() {
              try {
                const data = selectColumns(getTable(table), ctx._select);
                return Promise.resolve({ data: data[0] ?? null, error: null });
              } catch (e: any) {
                return Promise.resolve({ data: null, error: { message: e?.message || String(e) } });
              }
            },
          };
        },
        insert(rows: Row | Row[]) {
          const inserted = insertRows(table, rows);
          const builder = {
            select(sel?: string) {
              ctx._select = sel;
              return {
                single() {
                  const data = selectColumns(inserted, ctx._select);
                  return Promise.resolve({ data: data[0] ?? null, error: null });
                },
              };
            },
          };
          return builder as any;
        },
      } as any;
    },
    // Basic update/delete support used by CRUD pages
    update(values: Row) {
      return {
        eq(column: string, value: any) {
          try {
            const rows = getTable(table);
            const updated = rows.map((row) => {
              if (row[column] === value) {
                return { ...row, ...values, updated_at: new Date().toISOString() };
              }
              return row;
            });
            setTable(table, updated as any);
            return Promise.resolve({ error: null });
          } catch (e: any) {
            return Promise.resolve({ error: { message: e?.message || String(e) } });
          }
        },
      } as any;
    },
    delete() {
      return {
        eq(column: string, value: any) {
          try {
            const rows = getTable(table);
            const toDelete = rows.filter((row) => row[column] === value);
            const kept = rows.filter((row) => row[column] !== value);
            setTable(table, kept as any);

            // Cascate deletes to maintain local integrity
            const deletedIds = toDelete.map((r: any) => r.id).filter(Boolean);
            if (deletedIds.length > 0) {
              if (table === "activities") {
                // Remove subtarefas e vínculos de processo que apontam para atividades removidas
                const subActs = getTable("sub_activities");
                setTable(
                  "sub_activities",
                  (subActs as any).filter((sa: any) => !deletedIds.includes(sa.activity_id))
                );
                const procActs = getTable("process_activities");
                setTable(
                  "process_activities",
                  (procActs as any).filter((pa: any) => !deletedIds.includes(pa.activity_id))
                );
              } else if (table === "processes") {
                // Remover vínculos process_activities e workflow_processes para processos removidos
                const procActs = getTable("process_activities");
                setTable(
                  "process_activities",
                  (procActs as any).filter((pa: any) => !deletedIds.includes(pa.process_id))
                );
                const wfProcs = getTable("workflow_processes");
                setTable(
                  "workflow_processes",
                  (wfProcs as any).filter((wp: any) => !deletedIds.includes(wp.process_id))
                );
              } else if (table === "workflows") {
                // Remover vínculos workflow_processes para fluxos removidos
                const wfProcs = getTable("workflow_processes");
                setTable(
                  "workflow_processes",
                  (wfProcs as any).filter((wp: any) => !deletedIds.includes(wp.workflow_id))
                );
              }
            }
            return Promise.resolve({ error: null });
          } catch (e: any) {
            return Promise.resolve({ error: { message: e?.message || String(e) } });
          }
        },
      } as any;
    },
    // Local auth implementation to satisfy ProtectedRoute/Auth flows
    auth: {
      getSession: async () => ({ data: { session: readSession() }, error: null }),
      getUser: async () => ({ data: { user: readSession()?.user ?? null }, error: null }),
      onAuthStateChange: (cb: (event: string, session: any | null) => void) => {
        try { cb("SIGNED_IN", readSession()); } catch {}
        return { data: { subscription: { unsubscribe: () => {} } } } as any;
      },
      signInWithPassword: async ({ email }: { email: string; password: string }) => {
        const user = { id: "local-user", email };
        const session = { user };
        writeSession(session);
        return { data: { session }, error: null } as any;
      },
      signUp: async ({ email }: { email: string; password: string; options?: any }) => {
        const user = { id: crypto.randomUUID(), email };
        writeSession({ user });
        return { data: { user }, error: null } as any;
      },
      signOut: async () => {
        writeSession(null);
        return { error: null } as any;
      },
    },
  };
  return client as any;
}