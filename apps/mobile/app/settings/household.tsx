import React from "react";
import { View } from "react-native";
import { ACTIVITY, MemberRole } from "@amazon-touch/core";
import { Screen } from "@/components/Screen";
import { SubHeader } from "@/components/SubHeader";
import { Icon } from "@/components/Icon";
import { Badge, Button, Card, Divider, Segmented, Txt } from "@/components/ui";
import { useStore } from "@/store";
import { theme } from "@/theme";

const ROLES: { value: MemberRole; label: string }[] = [
  { value: "owner", label: "Owner" },
  { value: "adult", label: "Adult" },
  { value: "limited", label: "Limited" },
  { value: "guest", label: "Guest" },
];

const ROLE_HINT: Record<MemberRole, string> = {
  owner: "Manages zones, budgets, brands & members.",
  adult: "Can order; may confirm high-cost items.",
  limited: "Can order within limits (teen/roommate).",
  guest: "Time-bound, restricted ordering.",
};

export default function HouseholdScreen() {
  const { householdMode, setHouseholdMode, members, setMemberRole, showToast } = useStore();

  return (
    <Screen header={<SubHeader title="Household" subtitle="Members & roles" />}>
      {/* Mode */}
      <Card style={{ gap: theme.spacing.sm }}>
        <Txt variant="caption" color={theme.color.textSecondary} weight="700">
          ACCOUNT MODE
        </Txt>
        <Segmented
          value={householdMode}
          onChange={setHouseholdMode}
          options={[
            { value: "solo", label: "Solo" },
            { value: "shared", label: "Shared" },
          ]}
        />
        <Txt variant="caption" color={theme.color.textTertiary}>
          {householdMode === "shared" ? "Members share zones, orders and duplicate-buy prevention." : "Only you can see and place reorders."}
        </Txt>
      </Card>

      {/* Members */}
      <Txt variant="caption" color={theme.color.textSecondary} weight="700">
        MEMBERS
      </Txt>
      <View style={{ gap: theme.spacing.md }}>
        {members.map((member) => (
          <Card key={member.id} style={{ gap: theme.spacing.md }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: member.color, alignItems: "center", justifyContent: "center" }}>
                <Txt variant="label" color={theme.color.textInverse} weight="700">
                  {member.name.charAt(0)}
                </Txt>
              </View>
              <View style={{ flex: 1 }}>
                <Txt variant="label" weight="700">
                  {member.name}
                </Txt>
                <Txt variant="caption" color={theme.color.textTertiary}>
                  {ROLE_HINT[member.role]}
                </Txt>
              </View>
              {member.role === "owner" ? <Badge label="Owner" tone="accent" icon="shield" /> : null}
            </View>
            <Segmented value={member.role} onChange={(role) => setMemberRole(member.id, role)} options={ROLES} />
          </Card>
        ))}
      </View>

      <Button label="Invite a member" variant="secondary" icon="plus" onPress={() => showToast("Invite link copied (demo)", "info")} fullWidth />

      {/* Activity */}
      <Txt variant="caption" color={theme.color.textSecondary} weight="700" style={{ marginTop: theme.spacing.xs }}>
        RECENT ACTIVITY
      </Txt>
      <Card padded={false}>
        {ACTIVITY.map((entry, i) => (
          <View key={entry.id}>
            {i > 0 ? <Divider style={{ marginLeft: theme.spacing.lg }} /> : null}
            <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md, padding: theme.spacing.lg }}>
              <Icon name="checkCircle" size={20} color={theme.color.success} strokeWidth={2} />
              <Txt variant="bodySm" color={theme.color.textSecondary} style={{ flex: 1 }}>
                <Txt variant="bodySm" weight="700">
                  {entry.memberName}
                </Txt>{" "}
                reordered {entry.productName} {entry.daysAgo === 1 ? "yesterday" : `${entry.daysAgo} days ago`}
              </Txt>
            </View>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
