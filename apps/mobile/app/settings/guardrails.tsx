import React, { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { DELIVERY_MODES, MODE_META, PRODUCTS } from "@amazon-touch/core";
import { Screen } from "@/components/Screen";
import { SubHeader } from "@/components/SubHeader";
import { Icon } from "@/components/Icon";
import { Card, Divider, Segmented, TextField, ToggleRow, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

export default function GuardrailsScreen() {
  const { guardrails, setGuardrails, defaultMode, setDefaultMode } = useStore();
  const [cap, setCap] = useState(String(guardrails.maxBasket));
  const [highCost, setHighCost] = useState(String(guardrails.highCostThreshold));

  const allBrands = useMemo(() => Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort(), []);

  const commit = (text: string, key: "maxBasket" | "highCostThreshold") => {
    const n = parseFloat(text);
    if (!isNaN(n)) setGuardrails({ [key]: n });
  };

  const toggleBrand = (brand: string) => {
    const has = guardrails.approvedBrands.includes(brand);
    const next = has ? guardrails.approvedBrands.filter((b) => b !== brand) : [...guardrails.approvedBrands, brand];
    setGuardrails({ approvedBrands: next });
  };

  return (
    <Screen header={<SubHeader title="Guardrails" subtitle="Keep reorders in check" />}>
      {/* Spend caps */}
      <Card style={{ gap: theme.spacing.lg }}>
        <View style={{ gap: theme.spacing.sm }}>
          <Txt variant="label" weight="700">
            Max basket alert
          </Txt>
          <Txt variant="caption" color={theme.color.textTertiary}>
            Warn before placing any basket above this total.
          </Txt>
          <TextField value={cap} onChangeText={(t) => { setCap(t); commit(t, "maxBasket"); }} keyboardType="numeric" prefix="$" />
        </View>
        <Divider />
        <View style={{ gap: theme.spacing.sm }}>
          <Txt variant="label" weight="700">
            High-cost confirm
          </Txt>
          <Txt variant="caption" color={theme.color.textTertiary}>
            Orders at or above this always require a quick confirm.
          </Txt>
          <TextField value={highCost} onChangeText={(t) => { setHighCost(t); commit(t, "highCostThreshold"); }} keyboardType="numeric" prefix="$" />
        </View>
      </Card>

      {/* Toggles */}
      <Card>
        <ToggleRow
          label="Approved brands only"
          sublabel="Block reorders from brands not on the list"
          value={guardrails.approvedBrandsOnly}
          onValueChange={(v) => setGuardrails({ approvedBrandsOnly: v })}
        />
        <Divider />
        <ToggleRow
          label="Auto-apply coupons"
          sublabel="Always apply the best eligible deal"
          value={guardrails.autoCoupons}
          onValueChange={(v) => setGuardrails({ autoCoupons: v })}
        />
      </Card>

      {/* Default mode */}
      <Card style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          DEFAULT DELIVERY MODE
        </Txt>
        <Segmented value={defaultMode} onChange={setDefaultMode} options={DELIVERY_MODES.map((m) => ({ value: m, label: MODE_META[m].label }))} />
      </Card>

      {/* Approved brands */}
      <View style={{ gap: theme.spacing.sm }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Txt variant="caption" color={theme.color.textSecondary} weight="700">
            APPROVED BRANDS
          </Txt>
          <Txt variant="caption" color={theme.color.textTertiary}>
            {guardrails.approvedBrands.length} of {allBrands.length}
          </Txt>
        </View>
        <Card>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
            {allBrands.map((brand) => {
              const on = guardrails.approvedBrands.includes(brand);
              return (
                <Pressable key={brand} onPress={() => toggleBrand(brand)} hitSlop={4}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      paddingVertical: 7,
                      paddingHorizontal: 12,
                      borderRadius: theme.radii.pill,
                      backgroundColor: on ? theme.color.accentSoft : theme.color.surfaceSunken,
                      borderWidth: 1,
                      borderColor: on ? theme.color.accentSoftBorder : theme.color.border,
                    }}
                  >
                    <Icon name={on ? "check" : "plus"} size={14} color={on ? theme.color.accentText : theme.color.textTertiary} strokeWidth={2.6} />
                    <Txt variant="caption" weight="700" color={on ? theme.color.accentText : theme.color.textSecondary}>
                      {brand}
                    </Txt>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </View>
    </Screen>
  );
}
