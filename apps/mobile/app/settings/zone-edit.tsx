import React, { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { formatCurrency, productsByCategory } from "@amazon-touch/core";
import { Screen } from "@/components/Screen";
import { SubHeader } from "@/components/SubHeader";
import { Icon, IconName } from "@/components/Icon";
import { Button, Card, Divider, Segmented, TextField, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

const ICON_OPTIONS: IconName[] = ["bath", "kitchen", "laundry", "pet", "nursery", "basket", "sparkle", "home"];
const TINT_OPTIONS = ["#FF9900", "#2E90FA", "#17B26A", "#F79009", "#9E77ED", "#F63D68", "#15B79E", "#475467"];

export default function ZoneEditScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { zones, members, addZone, updateZone, showToast } = useStore();
  const existing = id ? zones.find((z) => z.id === id) : undefined;
  const editing = Boolean(existing);

  const [name, setName] = useState(existing?.name ?? "");
  const [room, setRoom] = useState(existing?.room ?? "");
  const [icon, setIcon] = useState<IconName>((existing?.icon as IconName) ?? "basket");
  const [tint, setTint] = useState(existing?.tint ?? TINT_OPTIONS[0]);
  const [owner, setOwner] = useState<string>(existing?.ownerMemberId ?? "shared");
  const [productIds, setProductIds] = useState<string[]>(existing ? [...existing.productIds] : []);

  const groups = useMemo(() => productsByCategory(), []);

  const toggleProduct = (pid: string) =>
    setProductIds((prev) => (prev.includes(pid) ? prev.filter((x) => x !== pid) : [...prev, pid]));

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      showToast("Give your zone a name", "warning");
      return;
    }
    if (productIds.length === 0) {
      showToast("Add at least one item to the zone", "warning");
      return;
    }
    const ownerMemberId = owner === "shared" ? null : owner;
    if (editing && existing) {
      updateZone(existing.id, { name: trimmed, room: room.trim() || "Home", icon, tint, ownerMemberId, productIds });
      showToast(`Updated ${trimmed}`, "success");
    } else {
      addZone({ name: trimmed, room: room.trim() || "Home", icon, tint, ownerMemberId, productIds });
      showToast(`Added ${trimmed}`, "success");
    }
    router.back();
  };

  return (
    <Screen
      header={<SubHeader title={editing ? "Edit zone" : "Add a zone"} subtitle={editing ? existing?.name : "Set up a Touch tag"} />}
      footer={<Button label={editing ? "Save zone" : "Create zone"} variant="cta" icon="check" onPress={save} fullWidth />}
    >
      {/* Preview + name */}
      <Card style={{ gap: theme.spacing.lg }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
          <View style={{ width: 60, height: 60, borderRadius: theme.radii.lg, backgroundColor: tint + "1A", alignItems: "center", justifyContent: "center" }}>
            <Icon name={icon} size={32} color={tint} strokeWidth={1.9} />
          </View>
          <View style={{ flex: 1, gap: theme.spacing.sm }}>
            <TextField value={name} onChangeText={setName} placeholder="Zone name (e.g. Garage)" />
            <TextField value={room} onChangeText={setRoom} placeholder="Room or location" />
          </View>
        </View>
      </Card>

      {/* Icon */}
      <View style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          ICON
        </Txt>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
          {ICON_OPTIONS.map((opt) => {
            const active = opt === icon;
            return (
              <Pressable key={opt} onPress={() => setIcon(opt)} hitSlop={4}>
                <View
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: theme.radii.md,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: active ? tint + "1A" : theme.color.surface,
                    borderWidth: 1.5,
                    borderColor: active ? tint : theme.color.border,
                  }}
                >
                  <Icon name={opt} size={24} color={active ? tint : theme.color.textSecondary} strokeWidth={1.9} />
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Tint */}
      <View style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          COLOR
        </Txt>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md }}>
          {TINT_OPTIONS.map((opt) => (
            <Pressable key={opt} onPress={() => setTint(opt)} hitSlop={6}>
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: opt,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 3,
                  borderColor: tint === opt ? theme.color.textPrimary : "transparent",
                }}
              >
                {tint === opt ? <Icon name="check" size={18} color={theme.color.textInverse} strokeWidth={3} /> : null}
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Owner */}
      <View style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          ASSIGNED TO
        </Txt>
        <Segmented
          value={owner}
          onChange={setOwner}
          options={[{ value: "shared", label: "Shared" }, ...members.map((m) => ({ value: m.id, label: m.name }))]}
        />
      </View>

      {/* Products */}
      <View style={{ gap: theme.spacing.sm }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Txt variant="caption" color={theme.color.textSecondary} weight="700">
            DEFAULT ITEMS
          </Txt>
          <Txt variant="caption" color={theme.color.accentText} weight="700">
            {productIds.length} selected
          </Txt>
        </View>
        {groups.map((group) => (
          <Card key={group.category} padded={false} style={{ marginBottom: theme.spacing.sm }}>
            <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md }}>
              <Txt variant="caption" color={theme.color.textTertiary} weight="700">
                {group.label.toUpperCase()}
              </Txt>
            </View>
            <View style={{ paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.xs }}>
              {group.products.map((product, i) => {
                const on = productIds.includes(product.id);
                return (
                  <View key={product.id}>
                    {i > 0 ? <Divider /> : null}
                    <Pressable onPress={() => toggleProduct(product.id)} hitSlop={4}>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, paddingVertical: theme.spacing.sm }}>
                        <View
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 7,
                            borderWidth: 2,
                            borderColor: on ? theme.color.accent : theme.color.borderStrong,
                            backgroundColor: on ? theme.color.accent : "transparent",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {on ? <Icon name="check" size={15} color={theme.color.textInverse} strokeWidth={3} /> : null}
                        </View>
                        <Txt variant="h3">{product.image}</Txt>
                        <View style={{ flex: 1 }}>
                          <Txt variant="bodySm" weight="600" numberOfLines={1}>
                            {product.name}
                          </Txt>
                          <Txt variant="caption" color={theme.color.textTertiary}>
                            {product.brand} · {formatCurrency(product.basePrice)}
                          </Txt>
                        </View>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
