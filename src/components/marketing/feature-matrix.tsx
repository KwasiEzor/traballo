import { cn } from "@/lib/utils";
import { FEATURE_MATRIX } from "@/lib/marketing/plans";

const PLANS = ["Free", "Pro", "Business"] as const;

function label(value: string | boolean): string {
  if (value === true) return "Oui";
  if (value === false) return "Non";
  return value;
}

export function FeatureMatrix() {
  return (
    <div className="space-y-12">
      {FEATURE_MATRIX.map((group) => (
        <div key={group.title}>
          <h3 className="text-2xl font-bold">{group.title}</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse">
              <thead>
                <tr>
                  <th scope="col" className="text-left">
                    <span className="sr-only">Inclus</span>
                  </th>
                  {PLANS.map((p) => (
                    <th
                      key={p}
                      scope="col"
                      className={cn(
                        "w-1/5 px-3 py-3 text-center font-bold",
                        p === "Pro" && "rounded-t-lg bg-primary-subtle"
                      )}
                    >
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="py-4 pr-4 text-left font-medium">
                      {row.label}
                    </th>
                    {[row.free, row.pro, row.business].map((v, i) => (
                      <td
                        key={PLANS[i]}
                        className={cn(
                          "px-3 py-4 text-center",
                          v === false ? "text-muted-foreground" : "font-semibold",
                          i === 1 && "bg-primary-subtle"
                        )}
                      >
                        {label(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
