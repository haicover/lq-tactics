"use client";

import { useState } from "react";
import { Coins, Scale } from "lucide-react";
import { getItem, items } from "@/lib/data";
import { ITEM_TYPE_META } from "@/data/roles";
import { ItemIcon } from "@/components/champion/ItemIcon";

export function ItemComparisonTool() {
  const [itemAId, setItemAId] = useState("thuong-longinus");
  const [itemBId, setItemBId] = useState("kiem-muramasa");

  const itemA = getItem(itemAId) ?? items[0];
  const itemB = getItem(itemBId) ?? items[1];

  const goldDiff = (itemA.gold ?? 0) - (itemB.gold ?? 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-start">
        {[
          { label: "Trang bị A", id: itemAId, setter: setItemAId, item: itemA },
          null,
          { label: "Trang bị B", id: itemBId, setter: setItemBId, item: itemB },
        ].map((slot, idx) =>
          slot === null ? (
            <div
              key={`vs-${idx}`}
              className="mx-auto my-auto flex size-12 items-center justify-center rounded-full border border-[#3DD6F5]/40 bg-[#3DD6F5]/12 text-[#3DD6F5]"
            >
              <Scale className="size-5" aria-hidden="true" />
            </div>
          ) : (
            <div
              key={slot.label}
              className="flex flex-col gap-4 rounded-[14px] border border-[#2A3145] bg-[#1A1F2E] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  {slot.label}
                </span>
                <select
                  value={slot.id}
                  onChange={(e) => slot.setter(e.target.value)}
                  className="h-9 max-w-[230px] rounded-lg border border-[#2A3145] bg-[#141926] px-2.5 text-xs font-medium text-white outline-none focus:border-[#F5C542]"
                >
                  {items.map((it) => (
                    <option key={it.id} value={it.id}>
                      {it.name} ({it.gold ?? 0}g)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4">
                <ItemIcon item={slot.item} size={72} showName={false} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-2xl leading-tight font-bold tracking-wide text-white uppercase">
                    {slot.item.name}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      style={{
                        color: ITEM_TYPE_META[slot.item.type].color,
                        backgroundColor: `${ITEM_TYPE_META[slot.item.type].color}1A`,
                      }}
                      className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                    >
                      {ITEM_TYPE_META[slot.item.type].label}
                    </span>
                    {slot.item.itemTier && (
                      <span className="rounded-md bg-[#141926] px-2 py-0.5 text-[11px] text-slate-300">
                        {slot.item.itemTier}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-bold text-[#F5C542]">
                      <Coins className="size-3.5" aria-hidden="true" />
                      {(slot.item.gold ?? 0).toLocaleString("vi-VN")} vàng
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#2A3145] bg-[#141926]/85 p-3.5">
                <p className="mb-1 text-[10px] font-bold tracking-wider text-[#3DD6F5] uppercase">
                  Chỉ số & Nội tại
                </p>
                <p className="text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                  {slot.item.desc}
                </p>
              </div>
            </div>
          )
        )}
      </div>

      {/* Gold comparison summary */}
      <div className="rounded-[14px] border border-[#2A3145] bg-[#1A1F2E]/90 p-4 text-center text-sm text-slate-200">
        {goldDiff === 0 ? (
          <span>
            <strong className="text-white">{itemA.name}</strong> và{" "}
            <strong className="text-white">{itemB.name}</strong> có cùng giá{" "}
            <strong className="text-[#F5C542]">
              {(itemA.gold ?? 0).toLocaleString("vi-VN")} vàng
            </strong>
            .
          </span>
        ) : goldDiff > 0 ? (
          <span>
            <strong className="text-white">{itemB.name}</strong> rẻ hơn{" "}
            <strong className="text-white">{itemA.name}</strong>{" "}
            <strong className="text-[#F5C542]">
              {Math.abs(goldDiff).toLocaleString("vi-VN")} vàng
            </strong>
            , giúp đạt ngưỡng sức mạnh sớm hơn.
          </span>
        ) : (
          <span>
            <strong className="text-white">{itemA.name}</strong> rẻ hơn{" "}
            <strong className="text-white">{itemB.name}</strong>{" "}
            <strong className="text-[#F5C542]">
              {Math.abs(goldDiff).toLocaleString("vi-VN")} vàng
            </strong>
            , giúp đạt ngưỡng sức mạnh sớm hơn.
          </span>
        )}
      </div>
    </div>
  );
}
