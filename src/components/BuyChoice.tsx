"use client";

import { useState } from "react";
import type { Option } from "@/lib/options";
import { formatMoney } from "@/lib/catalogue";
import { BuyLink } from "./BuyLink";

/**
 * For a listing whose photograph shows several items: tick the ones you want,
 * then one link pays for all of them. Each exists once, so there is no
 * quantity, and anything already sold stays in the list but cannot be ticked.
 */
export function BuyChoice({ slug, price, options }: { slug: string; price: number; options: Option[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  // Keep the order of the photograph, whatever order they were ticked in.
  const picked = options.filter((o) => chosen.includes(o.key));

  return (
    <div className="flex flex-col gap-4">
      <fieldset>
        <legend className="t-body">Which would you like?</legend>
        <ul className="mt-2">
          {options.map((o) => (
            <li key={o.key}>
              <label className={`t-body flex items-start gap-3 py-2 ${o.sold ? "text-ink-soft" : "cursor-pointer hover:text-clay"}`}>
                <input
                  type="checkbox"
                  className="choice"
                  checked={chosen.includes(o.key)}
                  disabled={o.sold}
                  onChange={(e) => setChosen((c) => (e.target.checked ? [...c, o.key] : c.filter((k) => k !== o.key)))}
                />
                <span>
                  {o.label}
                  {o.sold && <span className="text-clay"> Sold</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <BuyLink
        items={picked.map((o) => ({ slug, option: o.key }))}
        label={
          picked.length === 0
            ? "Tick the ones you would like"
            : `Buy ${picked.length === 1 ? "this one" : `these ${picked.length}`}, ${formatMoney(price * picked.length)}`
        }
      />
    </div>
  );
}
